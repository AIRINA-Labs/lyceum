# Translating Lyceum

Lyceum is built bilingual-first (FR + EN) but structurally accepts any number of locales. This document explains how to add a new language, what we expect from contributors, and the glossary of technical terms we try to keep consistent across languages.

## Current state (as of 2026-12-10)

| Locale | Code | Home + chrome | Micro-modules | Status |
|---|---|---|---|---|
| Français | `fr` | ✅ complete | 7 / 7 live | **Canonical source** |
| English | `en` | ✅ complete | 0 / 7 | Pending — stub pages for all 10 parcours only |
| Fon (Fongbè) | `fon` | — | — | Wanted. Translator needed. |
| Yoruba | `yo` | — | — | Wanted. Translator needed. |
| Others (Hausa, Swahili, Wolof…) | — | — | — | Open — propose via issue. |

**The French version is canonical.** All other languages translate from French, not from English. This keeps the pedagogical nuance and sentence structure consistent — the author (Y.U. Gaba, AIRINA Labs) writes in French first.

## How the i18n is wired

Astro's built-in i18n routing with `prefixDefaultLocale: true` means every language lives under its own URL prefix:

```
/lyceum/fr/parcours/python/premier-programme/   ← French
/lyceum/en/parcours/python/first-program/       ← English (same slug tree, translated slugs)
/lyceum/fon/.../.../                            ← Future
/lyceum/yo/.../.../                             ← Future
```

### The five places a translator touches

1. **`astro.config.mjs`** — declare the locale in the `locales` array.
2. **`src/i18n/strings.ts`** — add a new top-level key with the localized UI strings (nav labels, hero copy, group titles, footer, module-stub status strings).
3. **`src/data/parcours.ts`** — add the locale to each parcours's `slug`, `title`, `tagline`, `domain` records.
4. **`src/data/modules.ts`** — add the locale to each existing module's `title` and `summary` records.
5. **`src/pages/<locale>/...`** — mirror the `src/pages/fr/` tree, translating every `.astro` module page. For now there are 7 module pages: ML ×2, Python ×2, Quantum ×1, Renforcement ×1, Probas ×1.

### The minimum viable translation

You do NOT have to translate everything at once. The pragmatic sequence:

1. **Home + chrome** (steps 1 and 2 above, plus `src/pages/<locale>/index.astro` mirroring `src/pages/fr/index.astro`). This gives a landing page.
2. **One pilot module** fully translated. Pick one that interests you. Mirror it under `src/pages/<locale>/parcours/<parcours-slug>/<module-slug>.astro`.
3. **Publish.** The 10-parcours catalogue will show the stub "Bientôt" / "Coming soon" badge on parcours without content in your language — that's fine. We prefer three honest translated pages over ten machine-translated ones.
4. **Grow incrementally** — module by module, parcours by parcours.

## What we accept, what we don't

### ✅ Accept

- Native-speaker translations, reviewed by at least one other native speaker when possible.
- Occasional loanwords for technical terms that have no established equivalent in the target language (mark these with a short footnote the first time they appear).
- Reformulation of examples that don't translate well (e.g., if a reference to "le loto" doesn't make cultural sense, substitute a locally meaningful lottery/game example).
- Adapted punctuation and typography conventions (quotes, decimal separators, etc.).

### ❌ Reject

- Machine-translated content without native-speaker review. DeepL, GPT, Google Translate are useful as a **starting draft** but their output must be rewritten by a human for publication.
- Fabricated technical terms. If a word doesn't exist in the target language, say so and borrow (with footnote) rather than invent.
- Loss of pedagogical tone. The site is casual-but-rigorous for 14–18 year olds, not formal-academic.
- Attribution to the translator that would include "Anthropic" or "Claude" or similar AI-tool credits. Open-source Contributor Covenant — human-only credits in `AUTHORS.md`.

## Glossary of technical terms (FR → ???)

Consistency matters. If "dérivée" is translated one way in module 1 and another way in module 2, the learner is confused. Keep a glossary. We maintain the French → target mapping here; translators are expected to extend it before starting.

### Mathématiques

| Français | English (official) | Fon | Yoruba |
|---|---|---|---|
| dérivée | derivative | — | — |
| dérivée partielle | partial derivative | — | — |
| intégrale | integral | — | — |
| pente | slope | — | — |
| fonction | function | — | — |
| équation | equation | — | — |
| moindres carrés | least squares | — | — |
| probabilité | probability | — | — |
| probabilité conditionnelle | conditional probability | — | — |
| Bayes | Bayes (loanword OK) | — | — |
| loi des grands nombres | law of large numbers | — | — |
| aléatoire | random | — | — |

### Programmation

| Français | English | Fon | Yoruba |
|---|---|---|---|
| variable | variable | — | — |
| fonction | function | — | — |
| boucle | loop | — | — |
| condition | condition / `if` | — | — |
| type (int, str, bool) | type | — | — |
| chaîne de caractères | string | — | — |
| programme | program | — | — |
| algorithme | algorithm | — | — |

### Intelligence artificielle

| Français | English | Fon | Yoruba |
|---|---|---|---|
| apprentissage automatique | machine learning | — | — |
| apprentissage par renforcement | reinforcement learning | — | — |
| régression linéaire | linear regression | — | — |
| descente de gradient | gradient descent | — | — |
| taux d'apprentissage | learning rate | — | — |
| réseau de neurones | neural network | — | — |
| modèle | model | — | — |
| agent | agent | — | — |
| environnement | environment | — | — |
| récompense | reward | — | — |
| état | state | — | — |
| action | action | — | — |
| politique | policy | — | — |
| Q-table | Q-table (loanword) | — | — |

### Physique quantique

| Français | English | Fon | Yoruba |
|---|---|---|---|
| qubit | qubit (loanword) | — | — |
| amplitude | amplitude | — | — |
| mesure | measurement | — | — |
| superposition | superposition | — | — |
| état quantique | quantum state | — | — |
| probabilité de mesure | measurement probability | — | — |
| porte quantique | quantum gate | — | — |

Translators: when you commit your first module, please extend the two empty columns for your target language. A PR that adds a locale without extending the glossary will be asked to add it before merge.

## Font support check

Before committing to a translation, verify the characters your target language needs render correctly in our fonts:

- **Body** — Inter Variable (ships Latin, Latin Extended, Cyrillic, Greek, Vietnamese subsets via `unicode-range`).
- **Display** — Bricolage Grotesque Variable (Latin + Latin Extended).
- **Code** — JetBrains Mono Variable (Latin + Cyrillic + Greek).

**Known gaps** :
- **Fon (Fongbè)** uses `ɖ` (U+0256 LATIN SMALL LETTER D WITH TAIL) and `ɛ` (U+025B LATIN SMALL LETTER OPEN E). Inter covers these. Bricolage Grotesque is less certain — **test these glyphs in display sizes** on the home h1 before committing. If missing, we may need to add a tertiary display font or fall back to Inter for those words.
- **Yoruba** uses `ẹ ọ ṣ` (dot below) and combining tone marks. Both Inter and Bricolage cover Latin Extended Additional — should work.

## How to submit a translation

### Starting a new locale

1. Open a GitHub issue: `Translating Lyceum to <language>`. Introduce yourself briefly: who you are, your relationship to the language, any technical background. We'll confirm there's no duplicate effort, then assign you the issue.

2. Fork the repo. Create a branch: `i18n/<locale-code>`.

3. Make a `[WIP]` PR early (first commit: config + home + ONE module). We'd rather review a small vertical slice than a giant drop.

4. Follow the glossary. Extend it as needed.

### Updating an existing translation

1. Open an issue identifying the file(s) and the correction needed.
2. Small fixes: PR directly with the fix.
3. Significant rewrites (e.g., tone shift, example replacement): discuss in the issue first.

### Credit

Translators are credited in:
- A new `AUTHORS.md` file at the repo root (added when the first translator contributes).
- Each translated page's footer: "Traduit par <nom> · Révisé par <nom>" / equivalent in each language.
- `package.json` — only for translators who contribute 3+ complete modules.

## Contact

Primary maintainer: Y.U. Gaba (via GitHub issues on `AIRINA-Labs/lyceum`).
AIRINA Labs contact for institutional partnerships: see `https://airina-labs.github.io/`.
AJMDS (Afrique — Journal of Math & Data Science) may be a channel to recruit technically-literate translators across French-speaking Africa.
