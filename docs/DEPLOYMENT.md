# Déploiement — Portfolio Alae

Ce document décrit l'architecture de contenu, la préparation d'une instance PocketBase et le
déploiement de l'application sur Dokploy.

## 1. Architecture

- **Frontend** : React 18 + Vite 6, servi par nginx dans un conteneur Docker.
- **CMS** : PocketBase, instance dédiée `https://pal.naoufalelouahabi.com`.
- **Lecture seule côté site** : le frontend n'écrit jamais dans PocketBase. Toutes les
  modifications passent par l'admin PocketBase.
- **Source unique** : `src/lib/content.ts` lit PocketBase et rien d'autre. Il n'existe ni
  `fallback.json`, ni snapshot, ni contenu par défaut dans le code.

Flux :

```
Admin PocketBase ──► API REST ──► src/lib/content.ts ──► React ──► navigateur
```

## 2. Prérequis

- Node.js 20+
- Accès superutilisateur à l'instance PocketBase
- CLI Dokploy configurée
- Le domaine public de l'application

## 3. PocketBase

### 3.1 Collections

Le schéma complet est créé par `scripts/cms-setup.mjs` :

| Collection | Contenu |
| --- | --- |
| `profile` | identité, coordonnées, résumé, compétences interpersonnelles, portrait |
| `experience` | expériences professionnelles |
| `projects` | projets et études de cas |
| `articles` | blog |
| `cvs` | PDF du CV par langue |
| `skills`, `education`, `certifications`, `languages` | blocs du CV |
| `settings` | identité du site, SEO, logo, favicon, OG, couleurs, pied de page |
| `navigation` | liens d'en-tête et de pied de page |
| `pages` | SEO et en-tête des pages, y compris pages sur mesure |
| `sections` | copie, ordre, visibilité et type des sections de chaque page |

Toutes les collections de contenu exposent un booléen `published`.

### 3.2 Initialisation / migration

```bash
cd alae-portfolio
PB_URL=https://pal.naoufalelouahabi.com \
PB_SUPERUSER_EMAIL=admin@naoufalelouahabi.com \
PB_SUPERUSER_PASSWORD='…' \
node scripts/cms-setup.mjs
```

Le script :

1. crée les collections `settings`, `navigation`, `pages`, `sections` si nécessaire ;
2. ajoute `published` aux collections existantes et passe les enregistrements à `true` ;
3. seed les valeurs globales, la navigation, les pages et les sections si elles sont absentes ;
4. remplit la copie de la section `about` (libellé « Compétences interpersonnelles », ligne
   « Recherche »).

Il est idempotent et ne supprime jamais de contenu.

Pour une instance neuve, exécuter aussi, dans cet ordre :

```bash
node scripts/extend-pocketbase.mjs   # champs projets enrichis + articles + cvs
node scripts/add-image-fields.mjs    # champs SEO des images
```

### 3.3 Règles d'accès

Les collections de contenu doivent être lisibles publiquement :

- `listRule` et `viewRule` : `""` (public)
- `createRule`, `updateRule`, `deleteRule` : `null` (admin uniquement)

`cms-setup.mjs` applique ces règles aux collections qu'il crée. Vérifiez-les dans
**Settings → Collections** après une migration manuelle.

### 3.4 CORS

Le domaine de production doit être autorisé par PocketBase si l'instance restreint les origines.
Par défaut PocketBase accepte toutes les origines ; sinon, ajoutez le domaine dans les réglages
de l'instance.

### 3.5 Sauvegarde

Avant toute migration :

```bash
# Depuis l'admin PocketBase : Settings → Backups → Create backup
```

Conservez une copie hors de l'instance (S3 ou téléchargement local).

## 4. Build

```bash
VITE_POCKETBASE_URL=https://pal.naoufalelouahabi.com npm run build
```

Vérifications avant déploiement :

```bash
npx tsc --noEmit
VITE_POCKETBASE_URL=https://pal.naoufalelouahabi.com npm run build
```

L'image Docker reprend le build :

```bash
docker build --build-arg VITE_POCKETBASE_URL=https://pal.naoufalelouahabi.com -t alae-portfolio .
```

## 5. Dokploy

Paramètres de l'application :

| Paramètre | Valeur |
| --- | --- |
| Projet | `xw7V5yAKb8vNjDkPw8baX` |
| Environnement | `wDypnnmVl3mRWsyNw65PA` |
| Application | `uMrzkNzJk1W3hgXWf9N9Z` |

Le build Arg `VITE_POCKETBASE_URL` doit être défini dans Dokploy avec l'URL publique de
PocketBase. Un changement d'URL impose un redéploiement complet (la valeur est figée dans le
bundle).

Déploiement :

```bash
dokploy application deploy --applicationId uMrzkNzJk1W3hgXWf9N9Z
```

Suivi :

```bash
dokploy application one --applicationId uMrzkNzJk1W3hgXWf9N9Z
```

Attendre `"applicationStatus": "done"`, puis vérifier :

- `/`, `/about`, `/blog`, `/contact`, `/cv` répondent en 200 ;
- un slug inexistant (`/p/inconnu`) affiche la page 404 ;
- la navigation, le favicon et les couleurs correspondent à `settings` / `navigation` ;
- une modification de test dans l'admin apparaît après rechargement.

## 6. Modification du contenu

1. Ouvrir `https://pal.naoufalelouahabi.com/_/` et se connecter.
2. Modifier la collection voulue.
3. Pour masquer sans supprimer : décocher `published` (ou `visible` pour une section / un lien).
4. Pour réordonner : modifier `order`.
5. Pour ajouter une page : créer `pages` (`path = /p/slug`), puis ses `sections` avec
   `page = key`.

Aucun redéploiement n'est nécessaire : le site lit PocketBase à chaque chargement.

## 7. Dépannage

| Symptôme | Cause probable | Action |
| --- | --- | --- |
| « Contenu momentanément indisponible » | PocketBase injoignable, CORS, règle de lecture | vérifier l'URL, CORS et `listRule` |
| 404 sur une page intégrée | `pages.published = false` | republier la page |
| Section absente | `sections.visible = false` ou `published = false` | réactiver |
| Ancien favicon / couleurs | cache navigateur ou `settings` vide | recharger, vérifier les champs |
| Ancienne URL PocketBase dans le bundle | build Arg absente au build | redéployer avec `VITE_POCKETBASE_URL` |
