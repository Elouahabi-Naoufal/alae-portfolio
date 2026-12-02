# Alae Moussa Laachiri — Portfolio

Portfolio personnel d'**Alae Moussa Laachiri**, élève ingénieure en Intelligence Artificielle & Sciences des Données
(EMSI Tanger). Site vitrine élégant, en français, présentant son parcours, ses expériences, ses projets, ses
compétences, sa formation et ses certifications.

Le contenu est **géré par PocketBase** (CMS), consommé côté client via le SDK JavaScript officiel.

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
├── components/        # Sections et primitives UI (Hero, About, Projects, …)
├── content/           # fallback.json — snapshot hors ligne du contenu
├── lib/
│   ├── content.ts     # chargement depuis PocketBase + repli sur le snapshot
│   ├── hooks.ts       # usePortfolio (états loading/error), useTheme
│   ├── pocketbase.ts  # client PocketBase + helper d'URL de fichier
│   └── types.ts       # types du contenu
├── App.tsx
└── main.tsx
scripts/
└── seed-pocketbase.mjs  # crée les collections et insère le contenu
```

## Développement local

```bash
npm install
VITE_POCKETBASE_URL=http://127.0.0.1:8090 npm run dev
```

Sans PocketBase joignable, le site s'affiche automatiquement à partir de `src/content/fallback.json`
(un bandeau « version hors ligne » apparaît alors).

## Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `VITE_POCKETBASE_URL` | URL publique de l'instance PocketBase (injectée au build) |

## Contenu (PocketBase)

Collections publiques en lecture : `profile`, `experience`, `projects`, `articles`, `cvs`,
`skills`, `education`, `certifications`, `languages`.

Les projets suivent un **workflow de publication** (`published`) et disposent d'une page
d'étude de cas (`/projet/:slug`). Les articles alimentent le blog (`/blog`, `/blog/:slug`),
et la collection `cvs` alimente la page CV (`/cv`).

Pour (re)générer le contenu :

```bash
PB_URL=https://pal.naoufalelouahabi.com \
PB_SUPERUSER_EMAIL=... PB_SUPERUSER_PASSWORD=... \
node scripts/seed-pocketbase.mjs       # collections CV (première fois)
node scripts/extend-pocketbase.mjs     # articles + cvs + projets enrichis
PB_URL=https://pal.naoufalelouahabi.com npm run sync   # régénère le snapshot hors ligne
```

Les images (portrait, captures de projets) sont volontairement laissées vides et pourront être
ajoutées via l'interface d'administration PocketBase.

## Déploiement

Voir [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).
