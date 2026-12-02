# Alae Moussa Laachiri — Portfolio

Portfolio personnel d'**Alae Moussa Laachiri**, élève ingénieure en Intelligence Artificielle & Sciences des Données
(EMSI Tanger). Site vitrine en français présentant son parcours, ses expériences, ses projets, ses compétences,
sa formation et ses certifications.

Tout le contenu — textes, images, navigation, SEO, couleurs, sections et pages — est géré dans **PocketBase**.
Le code ne contient ni snapshot, ni contenu de repli : ce qui s'affiche est ce que contient le CMS.

## Stack

| Couche | Technologie |
| --- | --- |
| Frontend | React 18, TypeScript, Vite 6 |
| Styles | Tailwind CSS v4 (tokens CSS, thème clair/sombre) |
| Backend / CMS | PocketBase (SDK JS) |
| Déploiement | Docker (nginx) sur Dokploy, derrière Traefik |

## Structure

```
src/
├── components/        # Sections et primitives UI (Hero, About, Projects, CustomSection…)
├── lib/
│   ├── content.ts         # couche de contenu unique : lecture PocketBase + mapping
│   ├── content-context.tsx # contexte React, SEO, thème, JSON-LD
│   ├── hooks.ts           # usePortfolio, useTheme
│   ├── pocketbase.ts      # client PocketBase + URL des fichiers
│   └── types.ts           # types du contenu
├── pages/             # Pages de route (Home, About, Blog, Article, Project, Cv, CustomPage…)
├── App.tsx
└── main.tsx
scripts/
├── cms-setup.mjs       # schéma CMS complet + seeds (settings, navigation, pages, sections)
├── extend-pocketbase.mjs # champs projets enrichis + collections articles/cvs
└── add-image-fields.mjs  # métadonnées SEO des images
```

## Développement local

```bash
npm install
VITE_POCKETBASE_URL=https://pal.naoufalelouahabi.com npm run dev
```

PocketBase doit être joignable : il n'y a pas de contenu local de secours. En cas d'erreur, la page
affiche un état « contenu momentanément indisponible » avec un bouton de rechargement.

## Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `VITE_POCKETBASE_URL` | URL publique de l'instance PocketBase (injectée au build) |

Vite fige les variables `VITE_*` dans le bundle : il faut reconstruire l'image quand l'URL change.

## Contenu (PocketBase)

### Collections de contenu

`profile`, `experience`, `projects`, `articles`, `cvs`, `skills`, `education`, `certifications`, `languages`.

Chaque collection de contenu possède un booléen `published` : décochez-le pour masquer l'enregistrement
sans le supprimer. Les articles conservent aussi leur `status`.

### Structure du site

| Collection | Rôle |
| --- | --- |
| `settings` | nom du site, SEO par défaut, logo, favicon, image OG, mentions de pied de page, couleur par défaut et jetons de couleurs (clair/sombre) |
| `navigation` | liens `header` / `footer`, libellés, ordre, visibilité, variante `link` / `button` |
| `pages` | SEO, en-tête et corps des pages ; `key` identifie une page intégrée (`home`, `about`, `blog`, `contact`, `cv`) |
| `sections` | copie, ordre, visibilité et type de chaque section, y compris `hero` |

Une section `sections` a un `type` :

- `builtin` : la section `key` correspond à un composant intégré (`hero`, `work`, `next`, `about`, `experience`,
  `skills`, `education`, `languages`, `list`, `contact`, `viewer`) ;
- `text`, `quote`, `stats`, `gallery`, `cta`, `list` : rendue par `CustomSection`.

Pour une page sur mesure : créez une entrée dans `pages` avec `path = /p/mon-slug`, puis ajoutez ses
sections avec `page = <key de la page>`. La page est servie sur `/p/mon-slug`.

### Images et référencement

| Champ | Rôle |
| --- | --- |
| `profile.photo` | portrait (JPEG, PNG ou WebP) |
| `profile.photoAlt` | texte alternatif |
| `profile.photoTitle` | infobulle |
| `profile.photoCaption` | légende sous le portrait |
| `settings.logo` | logo affiché dans la navigation |
| `settings.favicon` | favicon (SVG recommandé), injecté dans `<head>` |
| `settings.ogImage` | image sociale par défaut |

Le portrait alimente `og:image` et le bloc JSON-LD `Person`. Le favicon et les couleurs sont appliqués
au chargement depuis `settings` ; aucun favicon statique n'est codé en dur.

### Initialiser ou mettre à jour le schéma

```bash
PB_URL=https://pal.naoufalelouahabi.com \
PB_SUPERUSER_EMAIL=... PB_SUPERUSER_PASSWORD=... \
node scripts/cms-setup.mjs
```

Le script est idempotent : il crée les collections/champs manquants et seed les valeurs par défaut,
sans supprimer de contenu.

## Déploiement

Voir [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).
