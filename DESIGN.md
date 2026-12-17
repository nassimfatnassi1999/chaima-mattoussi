# DESIGN — identité visuelle

## Idée directrice

Le métier de Chaima, c'est faire circuler du code de façon sûre jusqu'à la production :
provisionner, livrer, sécuriser, observer. Le site emprunte ce vocabulaire — un **schéma
d'infrastructure** — plutôt que l'esthétique « terminal hacker » attendue pour un profil cyber.
Un seul élément audacieux : le **pipeline du hero**, interactif, qui dit en un regard ce qu'elle
fait et avec quels outils. Tout le reste est calme, aligné à gauche, très lisible.

## Couleurs

| Nom | Clair | Sombre | Rôle |
| --- | --- | --- | --- |
| Pétrole | `#0F3B47` | `#E3ECEA` | texte principal, titres (repris du bandeau du CV) |
| Minéral | `#EEF2F1` | `#0B1D23` | fond de page (gris-vert froid, pas de crème) |
| Surface | `#FFFFFF` | `#11272E` | panneaux, nœuds du schéma |
| Ardoise | `#55696F` | `#93A9AD` | texte secondaire |
| Signal | `#9A5806` | `#F2B35C` | accent unique : étape active, focus, liens — « voyant d'état » ambre |
| Verre | `#2F7D78` | `#6FC1B8` | connecteurs du schéma, états « OK » |

Contrastes vérifiés AA sur leur fond respectif. Pas de dégradés décoratifs : un seul halo très
discret derrière le pipeline.

## Typographie

- **Schibsted Grotesk** (400/500/700/800) pour tout : grotesque dense, éditoriale, ni Inter ni serif.
  Échelle 1.25 : 14 · 16 · 20 · 25 · 31 · 39 · 61 (hero, `clamp`). Interlignage 1.55 au corps,
  1.05 aux grands titres, approche négative (-0.02em) au-delà de 31 px.
- **IBM Plex Mono** uniquement pour les noms d'outils dans le pipeline et les puces techniques —
  ce sont littéralement des identifiants techniques, pas des étiquettes décoratives.
- Pas de capitales espacées, pas de mot isolé en couleur dans les titres. Lignes ≤ 70 caractères.

## Mise en page

```
┌ header : nom · nav · FR/EN · thème ───────────────────────────┐
│ Hero (gauche, 7 col)            │ Pipeline vertical (5 col)    │
│ nom / titre / phrase / CTA      │ ① Provisionner ─ outils      │
│ 3 faits courts                  │ ② Livrer       ─ outils      │
│                                 │ ③ Sécuriser    ─ outils      │
│                                 │ ④ Observer     ─ outils      │
├ À propos : texte 7 col + bento 5 col (forces) ────────────────┤
├ Parcours : frise verticale, entrées dépliables ──────────────┤
├ Projets : 2 études de cas larges (schéma SVG) + 3 cartes ─────┤
├ Compétences : bento, tailles selon le nombre d'outils ────────┤
├ Formation & langues ─────────────────────────────────────────┤
└ Contact : coordonnées + formulaire e-mail ───────────────────┘
```

Mobile : une colonne ; le pipeline passe sous le texte du hero, en liste compacte.
Rayons hiérarchisés : nœuds de schéma 6 px, panneaux 14 px, pastilles 999 px. Bordures 1 px
plutôt qu'ombres.

## Mouvement

- Une seule séquence non déclenchée : au chargement, un « paquet » parcourt le pipeline et
  allume chaque étape tour à tour.
- Le reste ne bouge qu'en réponse à l'utilisateur : ouverture d'une expérience, d'une étude de cas,
  survol d'une étape. `prefers-reduced-motion` coupe tout (MotionConfig `reducedMotion="user"`).

## Principes

1. Crédibilité avant décor : chaque élément visuel porte une information issue du CV.
2. Numérotation seulement là où il y a une séquence (étapes du pipeline).
3. Pas de jauge de compétences, pas de pourcentages.
4. Focus clavier visible (anneau ambre), cibles tactiles ≥ 44 px.
