# Changelog

All notable changes to Lyceum, in reverse chronological order.

Format loosely based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versions tag design iterations, not semver releases — all work is pre-1.0.

## [v0.30] — 2026-12-11

### Changed — Schole-aligned chrome refinement (no content change)
Pure visual polish. All 50 live modules untouched.

- **`.bg-weave`** now mask-fades at the bottom (linear-gradient mask-image
  55 % → transparent) so the dot-grid dissolves before the section border,
  stops the grid from fighting with content below. Density softened from
  7 %/20 px to 6 %/22 px.
- **Hero blobs** (`.hero-blob`): two blurred gradient circles (berry + teal,
  80 px blur, ~0.3 opacity) positioned absolute behind the hero copy. The
  signature Lovable/Schole "glow". Pure CSS, GPU-friendly, honours
  prefers-reduced-motion. Applied to FR + EN landing + FR discover.
- **Group headers** (3 subject tiles on landing): subject-tinted background
  (5 % mix into paper), border lightened to 1 px, rounded-3xl, shadow-soft.
  The panels feel like soft-tinted cards instead of hard-outlined blocks.
- **Parcours cards**: shadow-soft by default (was only on hover). Cards no
  longer sit flat on the page — subtle lift at rest, bigger lift on hover.

Grid background handled with care per direction — mask-faded, not louder.

## [v0.29] — 2026-12-11

### Added — ML 7 + Réseaux 4 + Probas 5 + Calcul 5 (50/120 live)
Ninth batch. No new widget — PyCell + Math only. Site crosses 50/120.

- **ML 7 — Arbres de décision** (~12 min): interpretability-first framing,
  medical-triage baby example, sklearn on Iris with `export_text` for
  readable rules, formal box on Gini/entropy and CART (Breiman 1984),
  bridge to random forests & gradient boosting.
- **Réseaux 4 — 6 degrés de séparation** (~12 min): Milgram 1967 + Dodds
  et al. 2003 + Backstrom 2012 (Facebook avg 4.7). `watts_strogatz_graph`
  with p ∈ {0, 0.1, 1} showing distance collapse while clustering holds.
  Formal box on Watts–Strogatz characterization ℓ ∼ log N + high C.
- **Probas 5 — Espérance et variance** (~12 min): fair die vs 4% lottery
  with same E[X] but 10× σ, numerical simulation of 10 000 trials.
  Formal box covers linearity of E, variance algebra, Markov, Chebyshev.
  Markowitz 1952 portfolio connection.
- **Calcul 5 — Théorème fondamental de l'analyse** (~12 min): Newton–Leibniz
  story, distance-velocity baby example, numeric verification on
  ∫₁³ 2x dx = b² - a². Formal box with both parts + sketch proof +
  bridge to Green/Stokes/Lebesgue.

Per-parcours: ML 6/12 → 7/12, Réseaux 3/12 → 4/12, Probas 4/12 → 5/12,
Calcul 4/12 → 5/12.
Site total: 50 modules live / 120 (42 % of catalogue).

## [v0.28] — 2026-12-11

### Added — 4 modules across under-populated parcours (46/120 live)
Eighth batch. Spread across Quantum, RL, TDA, IA gen.

- **Quantum 4 — Téléportation quantique** (~14 min):
  Bennett 1993 protocol in 4 steps (Bell prep → CNOT+H → 2-bit measurement
  → correction). Why it respects relativity. Experimental records (Zeilinger
  1997 lab, Pan 2017 China-satellite 1400 km).
- **Renforcement 3 — Et si l'état était continu ?** (~13 min):
  linear Q-function parameterization with 1D code, convergence to correct
  policy in continuous space, limits of linear approximation, DQN three-
  trick preview (replay buffer, target network, reward clipping).
- **TDA 3 — Dimensions supérieures** (~12 min): Betti numbers b₀/b₁/b₂
  explained intuitively, table of 7 canonical shapes (point, circle, sphere,
  torus, 8, ...), Euler characteristic formula, genus classification.
- **IA gen 3 — Variational Autoencoder** (~13 min): encode to (μ, σ) not
  z, reparam trick for differentiability, ELBO = reconstruction + KL,
  variants (β-VAE, VQ-VAE, conditional).

Per-parcours: Quantum 3/12 → 4/12, RL 2/12 → 3/12, TDA 2/12 → 3/12,
IA gen 2/12 → 3/12.
Site total: 46 modules live / 120.

## [v0.27] — 2026-12-11

### Added — Python FULLY DONE + Calcul 4 + Crypto 4 (42/120 live)
Seventh batch. Python parcours reaches 12/12 live — first parcours complete.

- **Python 11 — Classes : modéliser un petit monde** (~14 min):
  Voiture example with marque/modele/kilometrage/rouler, self explained
  as "which instance", three OOP pillars (encapsulation, inheritance,
  polymorphism), dunder methods catalog, @dataclass shortcut.
- **Python 12 — Projet : analyser des vraies données** (~15 min):
  10-country African PIB/population dataset, 5-step data science pipeline
  (load, clean, explore, model, communicate), three project challenges.
  Closes the Python parcours.
- **Calcul 4 — L'intégrale : une somme infinie** (~13 min):
  rectangle approximation in Python (converges to 1/3 for ∫x² from 0 to 1),
  fundamental theorem derivation, usual primitives, 4 physical
  interpretations (distance, probability, revenue, volume).
- **Crypto 4 — XOR et masque jetable** (~12 min):
  XOR truth table, Vernam 1917 + Shannon 1949 perfect secrecy, 3 real
  problems (entropy generation, key distribution, no-reuse), VENONA
  cryptanalysis as historical lesson.

Per-parcours: Python 10/12 → **12/12 (COMPLET)**, Calcul 3/12 → 4/12,
Crypto 3/12 → 4/12.
Site total: 42 modules live / 120.

## [v0.26] — 2026-12-11

### Added — Python 10, ML 6, Quantum 3, IA gen 2 promoted to live (38/120)
Sixth batch.

- **Python 10 — Matplotlib** (~12 min): plot / scatter / hist, subplots grid,
  honest note about matplotlib in Pyodide (plots don't render inline but code
  runs). Formal box: Figure/Axes anatomy, pyplot vs OO API, 7 commands to know,
  seaborn / plotly / altair alternatives.
- **ML 6 — Validation croisée** (~11 min): K-fold protocol in numpy, mean +
  std over 5 folds, LOOCV / stratified / time-series-split variations, two
  uses (estimation vs model selection), train/val/test trap explained.
- **Quantum 3 — Portes quantiques** (~12 min): X, H, Z 1-qubit gates, CNOT
  2-qubit, Bell state in 2 gates (H + CNOT), universality of {H, T, CNOT}.
  Challenge: HZH = X derivation.
- **IA gen 2 — Autoencoder** (~13 min): encoder/decoder architecture, latent
  space, manifold hypothesis, bottleneck necessity, VAE / contrastive /
  tokenizer variants. Challenge: latent-space arithmetic on faces.

Per-parcours: Python 9/12 → 10/12, ML 5/12 → 6/12, Quantum 2/12 → 3/12,
IA gen 1/12 → 2/12.
Site total: 38 modules live / 120.

## [v0.25] — 2026-12-11

### Added — Python 9, Probas 3-4, Réseaux 3 promoted to live (34/120)
Fifth batch. Reuses PyCell + NetworkWidget, zero new widget.

- **Python 9 — NumPy : calculer sur des tableaux** (~13 min):
  vectorization vs Python loops (100x speedup demonstrated with timer),
  broadcast, reshape as view not copy, mask indexing. Formal box: 4 rules
  of NumPy + ecosystem (pandas, scipy, scikit, PyTorch).
- **Probas 3 — Événements indépendants et conjoints** (~11 min):
  P(A∩B) = P(A)P(B) if independent, conditional P(A|B) = P(A∩B)/P(B),
  with/without replacement subtlety, 2-children puzzle in challenge.
  Formal box: product rule + independence vs incompatible distinction.
- **Probas 4 — Variables aléatoires** (~12 min):
  discrete vs continuous, expectation and variance with formulas,
  linearity of E (always), variance of sum (iid only), √n magic.
  Challenge: biased die, sum of two dice.
- **Réseaux 3 — Communautés : qui est avec qui** (~13 min):
  modularity Q with Newman's formula, Louvain algorithm walkthrough,
  brute force vs scalable approach, limitations (resolution limit,
  instability). Challenge: compute Q on a 2-triangle dumbbell.

Par-parcours: Python 8/12 → 9/12, Probas 2/12 → 4/12, Réseaux 2/12 → 3/12.
Site total: 34 modules live / 120.

## [v0.24] — 2026-12-11

### Added — Python 7-8 + ML 4-5 promoted to live (30/120 live now)
Fourth batch. All reuse existing PyCell / numpy. No new widgets.

- **Python 7 — Fichiers : lire et écrire sur disque** (~12 min):
  `with open(…)`, read/write/append modes, iteration line-by-line for
  memory efficiency. Formal box: encoding (UTF-8), CSV/JSON/Parquet
  primer, bridge to data engineering.
- **Python 8 — Erreurs : lire un message rouge sans paniquer** (~10 min):
  the 5 beginner errors (IndexError, KeyError, TypeError, ZeroDivisionError,
  NameError), try/except/finally, exception hierarchy, 3 rules of error
  handling. Challenge: `lire_age` robust parser.
- **ML 4 — Classification : oui ou non ?** (~13 min):
  spam classifier toy with suspicious-word scoring, score → threshold →
  decision pipeline, linear decision boundary intuition. Formal box:
  logistic regression + sigmoid + cross-entropy, why not SSE.
- **ML 5 — Le piège du surapprentissage** (~12 min):
  polynomial fit on train vs test, degree sweep showing test error
  bottoming then exploding, train/test split protocol, four remedies
  (reduce capacity, regularization, more data, early stopping).
  Formal box: bias-variance decomposition.

Per-parcours: Python 6/12 → 8/12, ML 3/12 → 5/12.
Site total: 30 modules live / 120.

## [v0.23] — 2026-12-11

### Added — 4 more modules promoted to live (26/120 live now)
Third batch. Reuses the existing widgets (RegressionWidget via PyCell with
numpy, GridWorldWidget, TDAWidget, NetworkWidget).

- **ML 3 — Et si les données ne sont pas en ligne droite ?** (~12 min):
  polynomial regression via np.polyfit, degree 1 vs 2 vs 10, first contact
  with overfitting. Formal box explains polynomial regression IS linear
  regression on new features (φᵢ = xⁱ).
- **Renforcement 2 — Grille plus grande, plus d'obstacles** (~12 min):
  curse of dimensionality quantified (4×4 = 64 Q-values, 10×10 = 400,
  50×50 = 10 000, real robot ≈ 10M). Sample complexity formal box with
  Jin et al. 2018 bound. Three mitigations: generalization, hierarchy,
  directed exploration.
- **TDA 2 — Le diagramme de persistance** (~12 min): plot each hole as
  (birth, death), persistence = distance from diagonal. Stability
  theorem (Cohen-Steiner-Edelsbrunner-Harer 2007) with bottleneck
  distance bound. Vectorization primers (landscapes, images).
- **Réseaux 2 — Betweenness : les ponts d'un réseau** (~11 min):
  dumbbell graph baby example makes the C vs A contrast crisp. Brandes
  algorithm O(VE) complexity. PyCell shows networkx usage (illustrative,
  requires loadPackage in Pyodide).

Par-parcours: ML 2/12 → 3/12, Renforcement 1/12 → 2/12, TDA 1/12 → 2/12,
Réseaux 1/12 → 2/12.
Site: 26 modules live / 120.

## [v0.22] — 2026-12-11

### Added — 4 more planned modules promoted to live
Second batch. No new widget — reuses DerivativeWidget, PyCell, Math.

- **Calcul 2 — Les règles de dérivation** (~12 min): règle des puissances,
  linéarité, produit, quotient, composition (chain rule). Baby example:
  dériver (3x² + 1) · sin(x). Challenge sur polynômes, produit, composition.
- **Calcul 3 — Trouver les maximums et minimums** (~12 min): points
  critiques, tableau de variations vs dérivée seconde, local vs global.
  Baby example: la boîte en carton 20×20 → découpe optimale x = 10/3.
  Challenge sur optimisation géométrique + cas limite f'' = 0.
- **Probas 2 — Pile ou face** (~10 min): fréquence vs probabilité, loi
  des grands nombres empirique, PyCell simulant 10 à 1 000 000 lancers.
  FormalBox axiomes de Kolmogorov + interprétation fréquentiste.
- **Crypto 3 — Vigenère** (~12 min): chiffre + déchiffre codés en Python,
  casse de Kasiski (longueur de clé par distances de répétitions),
  pourquoi 26^ℓ clés n'est pas une sécurité. Lien vers AES et masque
  jetable (modules à venir).

Par parcours: Calcul 1/12 → 3/12, Probas 1/12 → 2/12, Crypto 2/12 → 3/12.
Site total: 22 modules live sur 120 (était 18/120 en v0.21).

## [v0.21] — 2026-12-11

### Added — Python modules 4, 5, 6 promoted from planned to live
First batch of real content for the planned-module backlog. Three Python
modules now have full pedagogy pages (BigQuestion → baby example → formal
box → challenge → UniBridge) with PyCell interactive cells throughout.

- **Python 4 — Les listes** (~12 min): sum/len/index/slice, append/remove,
  for loop over a list, three graded challenges on class grades.
- **Python 5 — Fonctions** (~13 min): def, parameter vs argument, scope,
  default values, multiple return. Challenge: est_pair, maximum_de_trois,
  est_bissextile.
- **Python 6 — Dictionnaires** (~11 min): key-value, in-check, update, del,
  iteration over keys/values/items. Formal box on hash tables + O(1) lookup
  vs O(n) list search. Challenge: count letters in a word, invert a dict.

Python parcours now 6/12 live (was 3/12). Site: still 150 pages total
(the 3 new real pages replace their 3 skeleton siblings via the dynamic
route's `status === 'planned'` filter).

## [v0.20] — 2026-12-11

### Added — full 120-module catalogue (15 live, 105 skeletons)
See CHANGELOG from v0.20's commit message. modules.ts now carries every
planned module with a fixed title, summary, duration, and bigQuestion.
A dynamic route generates skeleton pages for the 105 planned modules,
which show the intended big question honestly with an "en cours de
rédaction" banner.

## [v0.19] — 2026-12-11

### Changed — landing closer to Schole/sahel-scholars reference
- Body font: Inter → Figtree Variable.
- New CSS tokens --color-subject-math/prog/ai (one color per thematic group).
- New SubjectIcon component with inlined Lucide paths (sigma, code-xml,
  sparkles, book-open, list-checks, timer, arrow-right).
- Catalogue section: each group intro is a Schole-style bordered card with
  subject-colored icon tile, subject-colored tagline, and a group-level
  progress bar that hydrates from localStorage.

## [v0.18] — 2026-12-10

### Added
- **Discovery quiz landing** at `/fr/decouvrir/` — 10 optional questions that score answers against the 10 parcours via weighted affinities (1–3 points per answer, mapping each answer to 1–3 parcours). Results screen shows the top 3 ranked parcours as clickable cards.
  - Each question is a card with 4 answers. Auto-advance on click. Previous / skip buttons on every step. Progress bar at top.
  - "Sauter et voir le catalogue" available at every step.
  - No backend, no localStorage, resets on reload — intentional: no persistent profile from a quick quiz.
- **EN stub** at `/en/discover/` — pointer to FR version, invites translation via `TRANSLATING.md`.
- **Home FR**: link under the hero — *« Pas sûr·e par où commencer ? Fais le mini-quiz (2 min, 10 questions) → »*

## [v0.17] — 2026-12-10

### Added — progress tracking
- `public/js/progress.js` exposing `window.lyceumProgress`: `getCompleted`, `isCompleted`, `setCompleted`, `toggleCompleted`, `countFor(parcoursSlug)`, `clearAll`. Fires `lyceum:progress-changed` event on writes.
- `BaseLayout` loads the script once per visit (`is:inline` tag).
- `MicroModuleLayout`: new `moduleSlug` prop, builds `moduleKey = "parcoursSlug:moduleSlug"`, renders a "Marquer comme terminé" button between content and prev/next nav. Toggle state reflects localStorage.
- `ParcoursCard`: new `parcoursKey` prop, renders a thin accent-colored progress bar below the tagline + "X sur N faits" text. Hydrates on initial load, on `astro:page-load`, and on `lyceum:progress-changed`.
- All 14 module pages updated to pass `moduleSlug`.

### Added — Quantum Module 2
- `TwoQubitWidget`: linear interpolation between product state `|++⟩` (t = 0) and Bell state `(|00⟩ + |11⟩)/√2` (t = 1). Four live probability bars, SVG with two qubits linked by thickening "entanglement" line, Measure and 100-mesures buttons with running A=B correlation counter.
- `/fr/parcours/quantum/intrication/` (~14 min): covers product vs entangled states, EPR / Bell inequalities, Aspect / Clauser / Zeilinger Nobel 2022, no-faster-than-light communication (as a Challenge). FormalBox: tensor product, Bell basis.

### Added — first EN translations
- `/en/parcours/python/premier-programme/` — Python Module 1 "Make the computer talk".
- `/en/parcours/ml/meilleure-droite/` — ML Module 1 "The best line".
- `modules.ts`: `python/premier-programme` and `ml/meilleure-droite` now have `title.en` + `summary.en`.
- `en/parcours/[slug].astro`: upgraded from stub to real module TOC when EN translations exist. Shows which modules are live in EN, flags how many more exist in FR with pointer to `TRANSLATING.md`.

## [v0.16] — 2026-12-10

### Changed — Schole-inspired polish
- Primary hero CTA: **Commencer** deep-links to `/fr/parcours/python/premier-programme/` (first Python module). Secondary CTA keeps the anchor jump.
- `ParcoursCard`: bottom "Ouvrir le parcours →" cue with arrow that translates on hover.
- `ParcoursCard`: tagline rendered in the card's accent color at medium weight.
- `ParcoursCard`: `focus-visible:ring-2` with accent color + offset for keyboard a11y.
- Hero h1 max bumped from `~4.5rem` to `~5.25rem`.

## [v0.15] — 2026-12-10

### Added — Python Module 3
- `TurtleCell` widget: Pyodide-backed Python cell with injected turtle shim (`forward`, `backward`, `left`, `right`, `penup`, `pendown`, `goto`, `home`, `color`). Moves recorded in Python, rendered side-by-side as SVG with auto-fit.
- `/fr/parcours/python/dessiner-tortue/` (~12 min): square → loop → hexagon → spiral → parametrized polygon via function → star / rosette / fractal tree as challenges.
- Inspired by Exo7's *Python au lycée* (Arnaud Bodin). License-aware attribution in `UniBridge` — their content is CC BY-NC-SA, we are CC BY-SA, so pedagogy is their lineage, prose and code written from scratch.

## [v0.14] — 2026-12-10

### Added — Crypto Module 2 (RSA)
- `RSAWidget`: toy-RSA with `p = 11, q = 13` → `n = 143, φ = 120, e = 7, d = 103`. Encrypt + decrypt small messages. "Voir les étapes" expands modular exponentiation via repeated squaring.
- `/fr/parcours/crypto/rsa-bout-de-papier/` (~14 min): asymmetric cryptography, Fermat-Euler correctness proof, factoring hardness, bridge to post-quantum.

## [v0.13] — 2026-12-10

### Added — institutional pages
- `/fr/a-propos/` (full): mission, author bio (Y.U. Gaba, IMSP), AIRINA Labs ecosystem links, 5 pedagogical commitments, ways to contribute, contact.
- `/fr/pour-les-profs/` (full): what Lyceum is vs isn't, prerequisites table per parcours, 90-min sample lesson plan on ML Module 1, printing instructions, CC BY-SA adoption rights, feedback.
- `/en/about/` + `/en/for-teachers/` (stubs): acknowledge FR canonical for now, key facts in English, pointer to `TRANSLATING.md`.
- Header: new nav entries "Pour les profs" and "À propos" (both locales), hidden on < md.

## [v0.12] — 2026-12-10

### Added — all 10 parcours now populated
Five new FR modules, each with a signature widget:
- **TDA** — Compte les trous (`TDAWidget`: Vietoris–Rips filtration on 8-point ring).
- **Réseaux** — Qui est important dans ton groupe (`NetworkWidget`: 10 named people + PageRank).
- **Calcul** — La pente d'une courbe (`DerivativeWidget`: parabola f(x) = x² − 2 + tangent).
- **Crypto** — César et les Romains (`CaesarWidget`: live cipher + brute-force view).
- **IA générative** — Le bruit qui devient image (`DenoiseWidget`: 3-canvas noise→target flower).

Site reaches 10/10 parcours populated, 12 modules live, 10 interactive widgets.

## [v0.11] — 2026-12-10

### Changed — catalogue restructure
- Hero eyebrow: dropped "francophone", now *« Pour les lycéen·ne·s d'Afrique »* / *« For high-schoolers across Africa »*.
- Catalogue section: no more flat 10-card grid under "Les 10 parcours". Now three big thematic groups:
  - 01 Mathématiques (Probas, Calcul, TDA, Réseaux)
  - 02 Programmation (Python, Crypto)
  - 03 IA & physique quantique (ML, RL, IA générative, Quantum)
- Each group has its own bold numbered h3, tagline, card grid. Main h2 becomes *« Trois univers, dix parcours. »*
- New `group` field on each parcours; new `groupParcours()` helper + `GROUP_ORDER` constant.

## [v0.10] — 2026-12-10

### Changed — Gen Z visual pivot
- Display font: Instrument Serif → **Bricolage Grotesque Variable** (weights 500–800). Still self-hosted via `@fontsource`.
- Default h1-h4 at `font-weight: 700`, `text-wrap: balance`, tighter letter-spacing. h1 at 800 with `-0.03em`.
- Stat numbers: `text-4xl semibold` → `text-5xl extrabold`.
- Philosophy section numerals: `text-[3rem] semibold` → `text-[3.5rem] extrabold`.
- Hero CTAs: pill (`rounded-full`), larger padding, bolder type, hover lift.
- `ParcoursCard`: `rounded-xl` → `rounded-2xl`, hover border snaps to accent.
- Philosophy cards: `rounded-xl` → `rounded-2xl` with border-highlight on hover.
- `LyceumMark`: SVG "L" at weight 800. Favicon synced.

## [v0.9] — 2026-12-10

### Added — identity chrome
- `LyceumMark.astro`: rounded ink square with serif "L" and berry dot. In Header (left) and Footer.
- `.bg-weave` — dot-grid paper texture via `radial-gradient`, scoped to hero.
- Hero h1 split into `heroTitleStart` + `heroTitleAccent` with `.hero-accent` utility coloring the accent in berry.
- Hero eyebrow pill text now audience-targeted.

## [v0.8] — 2026-12-10

### Added — Probas Module 1 (Monty Hall)
- `MontyHallWidget`: 3-door state machine (pick → reveal → result). Stay/Switch buttons, running win/total per strategy, auto-play 100 games per strategy.
- `/fr/parcours/probas/piege-intuitions/` (~12 min): Bayes-style decomposition of the 2/3 result, QuickCheck on the "host picks randomly" variant, 100-door generalization as Challenge.

## [v0.7] — 2026-12-10

### Added — Pyodide persistence + Schole-inspired chrome
- `<ClientRouter />` in BaseLayout: in-site navigations become DOM swaps; `window.__lyceumPyodide` cache survives navigation. Python initializes once per visit, not per page.
- `PyCell`: warm-up via `requestIdleCallback` as soon as any cell is present on the page.
- `dns-prefetch` + `preconnect` to jsdelivr for faster first touch.
- `astro:page-load` listener re-arms warm-up on ClientRouter navs.
- Sticky header with `backdrop-blur-md`.
- Language toggle becomes a segmented FR/EN pill.
- `ParcoursIcon.astro`: 10 Lucide-inspired custom SVG icons, one per parcours.
- Hero eyebrow becomes a rounded pill.
- Philosophy section: 6 items in a numbered list with giant faded `01, 02, …` numerals.

## [v0.6] — 2026-12-10

### Added — RL Module 1 (Q-learning grid)
- `GridWorldWidget`: 4×4 grid, mouse agent + cheese + cat obstacle. Deterministic transitions, ε-greedy with α = 0.3, γ = 0.9, ε = 0.1. Cells heat-colored by `max_a Q[s][a]`. Controls: 1 step, 1 episode, 100 episodes, reset. Rolling avg reward over last 20 episodes.
- `/fr/parcours/renforcement/souris-fromage/` (~12 min): supervised vs reinforcement framing, Q-table update rule, exploration-exploitation, reward-shaping pitfall. FormalBox: Bellman-ish update, bridge to DQN.

## [v0.5] — 2026-12-10

### Changed — home polish
- `HeroStack.astro`: 3 lightly rotated preview cards (Python snippet, ML best-line SVG, qubit state).
- Stats `<dl>` under hero, computed from data (open/total parcours, total modules, languages).
- `ParcoursCard`: status badge top-right — *"X modules dispo"* (teal, with dot) on populated parcours, *"Bientôt"* (muted) on stubs. Bilingual via `lang` prop.
- Both FR and EN homes use 2-column hero at `lg+`.

## [v0.4] — 2026-12-10

### Added — Quantum Module 1
- `QubitWidget`: draggable ball on a `|0⟩`–`|1⟩` track. Live state formula `α|0⟩ + β|1⟩` with θ readout. Two probability bars update live. Measure once (collapses with weighted random), 100 mesures batch, cumulative histogram.
- `/fr/parcours/quantum/piece-qui-hesite/` (~12 min): bit vs qubit, superposition, measurement, amplitude vs probability. FormalBox defers complex-phase treatment to Module 2.

## [v0.3] — 2026-12-10

### Added — Python pilot (2 modules + Pyodide infra)
- `PyCell` widget: textarea editor + Run/Reset buttons + captured stdout.
- Pyodide 0.27.0 loaded lazily from jsdelivr on first run; runtime cached on `window.__lyceumPyodide` so subsequent cells on the same page run instantly.
- `/fr/parcours/python/premier-programme/` (~10 min): `print`, variables, types.
- `/fr/parcours/python/decider-repeter/` (~12 min): `if/else`, `for`, `while`, FizzBuzz, primes under 20.

## [v0.2] — 2026-12-10

### Added — ML pilot (2 modules + regression widget + pedagogy infra)
- 6 pedagogy components: `BigQuestion`, `BabyExample`, `QuickCheck`, `FormalBox`, `Challenge`, `UniBridge`.
- `MicroModuleLayout`: breadcrumb + module header + prev/next nav.
- `Math.astro`: server-rendered KaTeX, zero client JS.
- `RegressionWidget`: 5-point cloud, draggable line handles (pointer events), live SSE, best-line reveal, animated gradient descent (`mode='descent'`). Respects `prefers-reduced-motion`.
- `/fr/parcours/ml/meilleure-droite/` (~10 min): regression as minimization of SSE.
- `/fr/parcours/ml/ordinateur-cherche/` (~12 min): gradient descent, partial derivatives, learning rate.
- ML parcours overview shows the 2-module TOC (others show "coming soon" stub).
- `.github/workflows/deploy.yml` for Astro build + GitHub Pages. Pages enabled via `gh api` with `build_type=workflow`.

## [v0.1] — 2026-12-10

### Added — scaffold
- README with mission, 10-track catalogue, roadmap.
- Astro 5 + Tailwind 4 + KaTeX.
- Bilingual FR/EN routing via Astro i18n (`prefixDefaultLocale: true`).
- Lyceum design tokens: ink, berry, amber, teal on cream.
- `BaseLayout`, `Header` with language toggle, `Footer`.
- Home page per locale: hero + 10-card catalogue + philosophy grid.
- Dynamic track pages per locale (stubs for all 10 parcours).
- Palette doc, licenses: content CC BY-SA 4.0, code MIT.
- Initial commit on `main`, identity `ai-technipreneurs <ai.technipreneurs@gmail.com>`.
