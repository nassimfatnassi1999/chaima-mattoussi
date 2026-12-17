# Portfolio — Chaima Matoussi

Site personnel bilingue (FR `/`, EN `/en`) d'une ingénieure Cloud, DevOps & Cybersécurité.
Next.js 16 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide · simple-icons.

- Contenu : `lib/content.ts` (tout vient du CV, copié dans `public/cv-chaima-matoussi.pdf`).
- Choix de contenu et de design : `PLAN.md`, `DESIGN.md`.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production (pages 100 % statiques)
npm test           # tests Playwright : mobile, tablette, desktop
```

Les tests utilisent Google Chrome installé (`channel: "chrome"` dans `playwright.config.ts`).
Sans Chrome : `npx playwright install chromium` puis retirer `channel`. Captures pleine page
générées dans `test-results/shots/`.

## Personnaliser

- **Photo** : déposer `public/portrait.jpg` (carrée, ≥ 300 px) — elle apparaît dans le hero au prochain build.
- **Liens GitHub / démos, captures, résultats chiffrés, certifications** : ajouter dans `lib/content.ts`
  uniquement ce qui existe réellement.
- **Domaine** : sur Vercel l'URL de production est détectée automatiquement
  (`VERCEL_PROJECT_PRODUCTION_URL`) pour le SEO, le sitemap et l'Open Graph. Hors Vercel,
  modifier `profile.siteUrl` dans `lib/content.ts`.

## Déployer sur Vercel

1. Pousser ce dossier sur un dépôt GitHub.
2. Sur vercel.com : *Add New → Project*, importer le dépôt. Aucun réglage : framework Next.js détecté.
3. Ou en ligne de commande : `npx vercel` puis `npx vercel --prod`.

Le formulaire de contact ouvre la messagerie du visiteur avec le message prérempli (`mailto:`) :
pas de backend ni de clé d'API à configurer.
