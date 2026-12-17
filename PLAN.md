# PLAN — Portfolio de Chaima Matoussi

Source unique : `CV Matoussi Chaima-3-0.pdf` (copié dans `public/cv-chaima-matoussi.pdf`).
Rien n'est inventé : pas de chiffres d'impact, de certifications ni de liens GitHub/démo — le CV n'en contient pas.

## 1. Analyse du CV

| Axe | Ce que dit le CV |
| --- | --- |
| Profil | Ingénieure informatique — Cloud, DevOps & Cybersécurité. Ariana (Tunisie), ouverte à la mobilité. |
| Objectif | Projets d'infrastructure, de transformation cloud et de fiabilisation des systèmes. |
| Expériences tech (2023 → 2025) | IT Consulting Paris (Cloud/DevOps, stage), VAS Cergy (cybersécurité, mission), SSS Innovation (logiciel, stage), ESPRIT (projet cloud), Tunisia Software Technologie (applicatif, stage). |
| Avant l'informatique | Technicienne automaticienne LEONI (2017), assistante de direction (2019–2020), responsable de production SICAM (2020–2022). |
| Formation | CY Tech (échange, cybersécurité, 2024–25) · ESPRIT (Architecture IT & Cloud, 2022–24) · ISSAT Licence informatique industrielle (2014–17). |
| Compétences | 6 catégories : Cloud & Infra, DevOps, Cybersécurité/DevSecOps, Monitoring, Dev & API, Bases de données. |
| Langues | Français, Anglais (TOEIC B2), Arabe. |
| Contact | e-mail, téléphone, LinkedIn `chaima-matoussi-9b604a229`. Pas de GitHub, pas de photo. |
| Résultats chiffrés | Aucun dans le CV → aucun affiché. |

## 2. Stratégie de contenu (lecture recruteur en 15 s)

1. **Qui** : nom + « Ingénieure Cloud, DevOps & Cybersécurité » en tête, au-dessus de la ligne de flottaison.
2. **Spécialité / technologies** : le visuel du hero est son pipeline de travail réel —
   Provisionner → Livrer → Sécuriser → Observer — chaque étape liste les outils tirés du CV.
3. **Preuves** : trois faits courts sous le hero (5 expériences d'ingénierie 2023–2025, double cursus
   France–Tunisie, anglais B2), puis les projets.
4. **Récit** : un parcours qui part de l'automatisme industriel et de la production avant l'ingénierie
   cloud — c'est authentique et différenciant, on le raconte dans « À propos ».
5. **Pourquoi l'appeler** : CTA « Télécharger le CV » + « Écrire un e-mail » toujours à portée.

## 3. Architecture

- Next.js 16 (App Router) + TypeScript + Tailwind v4 + Framer Motion + Lucide + simple-icons (logos).
- Bilingue par URL : `/` (FR) et `/en` (EN) — deux root layouts (`app/(fr)`, `app/(en)`) pour un
  `<html lang>` correct et un SEO propre (hreflang, OG par langue). Contenu dans `lib/content.ts`.
- Thème clair/sombre persistant (`localStorage`), appliqué par script inline avant le premier rendu.
- Pages entièrement pré-rendues (statiques) ; déploiement Vercel sans configuration.
- Études de cas : panneaux dépliables dans la section Projets (pas de pages vides à maintenir).
- Formulaire de contact : compose un e-mail (`mailto:`) — fonctionne sans backend.

## 4. Étapes

- [x] Analyse du CV, stratégie, identité visuelle (DESIGN.md)
- [x] Implémentation complète FR/EN
- [x] Tests Playwright responsive (mobile / tablette / desktop, clair/sombre, FR/EN)
- [x] Revue recruteur + corrections
- [x] Prêt pour Vercel (`npm run build` vert)

## 5. À fournir par Chaima pour aller plus loin

- Une photo professionnelle → `public/portrait.jpg` (emplacement prévu dans le hero, voir README).
- Liens GitHub / démos, captures d'écran, résultats chiffrés → à ajouter dans `lib/content.ts`.
- Certifications éventuelles (AZ-104, CKA…) seulement si obtenues.
