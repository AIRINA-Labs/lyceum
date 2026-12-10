# Lyceum

> **L'université, expliquée au lycée.**
> *University, told at high-school level.*

Plateforme pédagogique bilingue (FR / EN) qui prend 10 sujets universitaires de pointe — Python, quantique, machine learning, renforcement, topologie des données, réseaux, probabilités, calcul, cryptographie, IA générative — et les ramène au niveau d'un·e lycéen·ne curieux·se, sans sacrifier la rigueur.

Modèle d'inspiration : [Exo7](https://exo7.emath.fr) et [OpenYourMath](https://openyourmath.org), reconstruits pour le mobile, l'interactivité et le bilinguisme.

---

## Public

- Collégien·ne·s de 3e et lycéen·ne·s (14–18 ans).
- Prérequis : programme officiel de lycée (seconde minimum).
- Objectif : exposer à un concept universitaire, construire l'intuition, laisser le formalisme pour plus tard.

## Marque

- Nom : **Lyceum** (EN) / **Lycéum** (FR brand mark).
- Baseline FR : *« L'université, expliquée au lycée. »*
- Baseline EN : *« University, told at high-school level. »*
- Licence contenu : **CC BY-SA 4.0**.
- Licence code : **MIT**.

---

## Principes (non négociables)

1. **Mobile-first.** Lisible, scrollable, cliquable au doigt. Les PDF sont une sortie dérivée, pas le format primaire.
2. **Illustré partout.** Un visuel SVG construit à la main par concept. Palette unique, style unique. Aucune IA générative dans les figures pédagogiques.
3. **Interactif, pas vidéo.** Python tourne dans le navigateur (Pyodide). Circuits quantiques simulés dans la page. Modèles ML entraînés sur 50 points en direct.
4. **Multilingue au niveau de la page.** Toggle de langue dans le header. Infrastructure Astro i18n prête pour N locales ; v1.0 cible FR + EN. Fon, Yoruba et autres langues ouest-africaines sont les bienvenues — voir [`TRANSLATING.md`](./TRANSLATING.md) pour contribuer.
5. **Exemples bébé obligatoires.** Chaque concept s'introduit par la plus petite instance possible : 2 qubits max au premier contact, 5 points pour la régression, grille 4×4 pour le RL. L'extension universitaire est explicite en fin de module.
6. **Volet prof intégré.** Chaque parcours expose une page « Pour les profs » : séquence de 90 min, exos imprimables PDF, corrigés, prérequis réels.

---

## Catalogue — 10 parcours

| # | Titre FR | Titre EN | Angle d'entrée |
|---|---|---|---|
| 1 | Python pour comprendre le monde | Python to Understand the World | 15 mini-projets, chacun résout un problème visible |
| 2 | Quantum pour les curieux | Quantum for the Curious | 1 qubit = une pièce pile-ET-face ; matrices 2×2 dans la page |
| 3 | Machine Learning expliqué à ta sœur | Machine Learning, Told Simply | Tracer la "meilleure droite" à travers 5 points |
| 4 | Renforcement : apprendre à un robot à bouger | Reinforcement: Teaching a Robot to Move | Souris + fromage + chat sur grille 4×4, Q-learning animé |
| 5 | La forme des données (TDA) | The Shape of Data (TDA) | Détecter un trou dans un nuage de points |
| 6 | Réseaux : décoder ton feed Instagram | Networks: Decoding Your Instagram Feed | Mini-graphe de 10 amis, qui est central ? |
| 7 | Probas : pourquoi le loto t'arnaque | Probability: Why the Lottery Scams You | Monty Hall interactif, Bayes avec test de maladie rare |
| 8 | Calcul : de la vitesse à l'IA | Calculus: From Speed to AI | Dérivée comme pente d'une balle lancée, puis descente de gradient |
| 9 | Cryptographie : RSA sur un bout de papier | Cryptography: RSA on a Napkin | Caesar → Diffie-Hellman → mini-RSA avec p=11, q=13 |
| 10 | IA générative : comment Midjourney dessine | Generative AI: How Midjourney Draws | Partir du bruit, le "nettoyer" étape par étape |

---

## Anatomie d'un parcours

Un *parcours* = 12 à 15 **micro-modules**. Un micro-module tient dans une page scrollable de 8 à 12 min de lecture, structurée ainsi :

```
┌─ Grande question       ("Pourquoi un ordinateur quantique irait plus vite ?")
├─ Intuition visuelle    (1 SVG central, animé si pertinent)
├─ Exemple bébé          (code runnable OU widget, la plus petite instance possible)
├─ Petit exo immédiat    (check de compréhension, ~1 min)
├─ Concept formel        (la vraie définition, courte, en LaTeX)
├─ Exo challenge         (5–10 min, auto-corrigé en navigateur)
└─ Pont uni              ("Ce qu'on verra en L3 / M1 sur le même sujet")
```

Parcours terminé → **certificat SVG** téléchargeable (nom de l'élève, date, hash de vérification). Pas de note, pas de classement.

---

## Pile technique

| Couche | Choix | Pourquoi |
|---|---|---|
| Generator | **Astro + MDX** | Statique rapide, îlots interactifs React/Svelte au cas par cas |
| Interactivité Python | **Pyodide** | CPython + numpy/matplotlib en WASM, zéro serveur |
| Simulateur quantique | JS maison (~100 lignes) | 1–4 qubits suffisent pour tout Quantum 101 |
| Rendu math | **KaTeX** | Rapide, SSR, pas de FOUT |
| Illustrations | SVG hand-crafted | Palette et style uniques, pas de clipart, pas d'IA générative |
| Hébergement | **GitHub Pages** sous `airina-labs.github.io/lyceum/` | Cohérent avec l'écosystème AIRINA (ou domaine propre v1.0) |
| i18n | Routing `/fr/` et `/en/` par Astro i18n | Contenu dupliqué, UI partagée |
| Progression | **localStorage** uniquement | Zéro backend, zéro login, zéro RGPD |

---

## Position dans l'écosystème AIRINA Labs

- `AIRINA-Labs/courses` → catalogue universitaire L1→M2 (42 cours existants).
- `AIRINA-Labs/lyceum` → **rampe d'accès** pré-universitaire (ce projet).
- Chaque parcours Lyceum pointe vers son correspondant universitaire dans `AIRINA-Labs/courses` via la section « Pont uni » de chaque micro-module.
- `python-for-science` → volet universitaire Python auquel Lyceum #1 renvoie.

Le projet sert aussi d'argument pour un financement outreach (ANR éducation, Fondation Blaise Pascal, CFM, La main à la pâte).

---

## Roadmap

### v0.1 — fondations (actuelle)
- [x] README de cadrage (ce fichier)
- [ ] Scaffold Astro avec i18n FR/EN, KaTeX, layout de base
- [ ] Page d'accueil + 10 pages de parcours vides
- [ ] Palette + typo dérivées de `phaseA-palette-system.md`

### v0.2 — pilote
- [x] Parcours #3 (ML) : 2 micro-modules bout-en-bout en FR
- [ ] Même 2 micro-modules traduits en EN *(en attente — voir `TRANSLATING.md`)*
- [x] Widget régression linéaire interactif (5 points, droite ajustable)
- [x] Déploiement GitHub Pages

### v0.3 — profondeur sur un parcours
- [ ] Parcours #3 complet (12–15 micro-modules, FR+EN)
- [ ] Page « Pour les profs » + PDF exos + corrigés
- [ ] Certificat SVG fonctionnel

### v1.0 — catalogue complet
- [ ] 10 parcours complets, FR+EN, déployés
- [ ] Analytics opt-in (Plausible, pas Google)
- [ ] Domaine propre (optionnel)

---

## Structure du dépôt (prévue)

```
Univ-au-ColLycee/
├── README.md                    (ce fichier)
├── LICENSE-CONTENT              (CC BY-SA 4.0)
├── LICENSE-CODE                 (MIT)
├── astro.config.mjs
├── package.json
├── public/
│   ├── fonts/
│   └── illustrations/           (SVG hand-crafted)
├── src/
│   ├── layouts/
│   ├── components/
│   │   ├── interactive/         (Pyodide cell, quantum sim, regression widget…)
│   │   └── pedagogy/            (BabyExample, FormalBox, UniBridge…)
│   ├── content/
│   │   ├── fr/
│   │   │   ├── 01-python/
│   │   │   ├── 02-quantum/
│   │   │   └── …
│   │   └── en/
│   │       └── (miroir)
│   └── pages/
└── scripts/
    └── build-pdfs.mjs           (export PDF prof depuis le MDX)
```

---

## Identité Git

Repo cible : **`AIRINA-Labs/lyceum`** (identité `ai-technipreneurs`, SSH alias `github-airina-labs`).
Pas de `Co-Authored-By: Claude` dans les commits. Pas d'attribution Anthropic dans aucun fichier. Standard umbrella `CLAUDE-LE-TOUT`.
