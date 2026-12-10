# Lyceum — palette

Sub-brand d'AIRINA Labs. Volontairement distincte du navy/gold du catalogue courses, pour ancrer un public plus jeune (14–18 ans) sans tomber dans l'edtech saturé.

## Esprit
Papier chaud, encre profonde, un accent "berry" qui porte l'action, un "amber" qui porte la chaleur pédagogique (exemples bébé), un "teal" qui porte le formel (concepts, définitions).

## Tokens

| Token | Hex | Usage |
|---|---|---|
| `--color-ink` | `#0f172a` | Texte, titres, bouton primaire |
| `--color-berry` | `#be185d` | Liens, CTA, highlight d'action |
| `--color-berry-soft` | `#fce7f3` | Fond berry léger (badges, chips) |
| `--color-amber` | `#d97706` | Encadrés « exemple bébé », mise en valeur chaude |
| `--color-amber-soft` | `#fef3c7` | Fond amber léger |
| `--color-teal` | `#0d9488` | Encadrés « concept formel », info box |
| `--color-teal-soft` | `#ccfbf1` | Fond teal léger |
| `--color-cream` | `#fefcf7` | Fond de page (papier) |
| `--color-paper` | `#ffffff` | Cartes, surfaces élevées |
| `--color-ash` | `#64748b` | Texte secondaire, métadonnées |
| `--color-mist` | `#e2e8f0` | Bordures, séparateurs |

## Typographie

| Role | Famille | Fallback |
|---|---|---|
| Titres | Instrument Serif | Georgia, Times New Roman |
| Corps | Inter | system-ui, sans-serif |
| Code | JetBrains Mono | SF Mono, Menlo |

Instrument Serif + Inter : combo éditorial moderne, lisible au mobile, chaleureux au titre, neutre au corps. À brancher via Google Fonts ou en self-hosted.

## Accents par parcours

Chaque parcours porte un accent dérivé des trois couleurs vives, pour que la grille d'accueil ait du rythme sans devenir un arc-en-ciel.

- **Berry** : Quantum (02), Renforcement (04), Crypto (09)
- **Amber** : ML (03), Probas (07), IA générative (10)
- **Teal** : Python (01), TDA (05), Calcul (08)
- **Ink** : Réseaux (06)

Rotation volontaire, pas de logique sémantique forte. Si un parcours gagne une identité propre plus tard, on peut la couler en override local sans toucher aux autres.

## Guardrails

- Pas de gradient fort. Les plus-de-deux-couleurs sont bannis sauf illustrations.
- Pas de dark mode en v1.0. Public mobile de jour, papier chaud suffit.
- Pas de glow / ombre néon. Le "soft shadow" éditorial suffit.
- Les emojis ne remplacent pas les illustrations. Ils sont des stand-ins jusqu'à ce que les SVG arrivent.
