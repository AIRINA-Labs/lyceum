/**
 * Catalogue des 10 parcours Lyceum.
 * Source de vérité pour les routes dynamiques et la home.
 */

export type Lang = 'fr' | 'en';
export type ParcoursGroup = 'math' | 'prog' | 'ai';

export interface Parcours {
  order: number;
  slug: Record<Lang, string>;
  title: Record<Lang, string>;
  tagline: Record<Lang, string>;
  domain: Record<Lang, string>;
  accent: 'berry' | 'amber' | 'teal' | 'ink';
  group: ParcoursGroup;
}

export const parcours: Parcours[] = [
  {
    order: 1,
    slug: { fr: 'python', en: 'python' },
    title: {
      fr: 'Python pour comprendre le monde',
      en: 'Python to Understand the World',
    },
    tagline: {
      fr: '15 mini-projets qui résolvent chacun un problème visible.',
      en: '15 mini-projects, each solving a visible problem.',
    },
    domain: { fr: 'Programmation', en: 'Programming' },
    accent: 'teal',
    group: 'prog',
  },
  {
    order: 2,
    slug: { fr: 'quantum', en: 'quantum' },
    title: {
      fr: 'Quantum pour les curieux',
      en: 'Quantum for the Curious',
    },
    tagline: {
      fr: 'Un qubit, c’est une pièce qui est pile ET face tant qu’on ne regarde pas.',
      en: 'A qubit is a coin that is both heads and tails until you look.',
    },
    domain: { fr: 'Physique & information', en: 'Physics & information' },
    accent: 'berry',
    group: 'ai',
  },
  {
    order: 3,
    slug: { fr: 'ml', en: 'ml' },
    title: {
      fr: 'Machine Learning expliqué à ta sœur',
      en: 'Machine Learning, Told Simply',
    },
    tagline: {
      fr: 'Tracer la meilleure droite à travers 5 points. Pourquoi celle-ci ?',
      en: 'Draw the best line through 5 points. Why this one?',
    },
    domain: { fr: 'Intelligence artificielle', en: 'Artificial intelligence' },
    accent: 'amber',
    group: 'ai',
  },
  {
    order: 4,
    slug: { fr: 'renforcement', en: 'reinforcement' },
    title: {
      fr: 'Renforcement : apprendre à un robot à bouger',
      en: 'Reinforcement: Teaching a Robot to Move',
    },
    tagline: {
      fr: 'Souris, fromage et chat sur une grille 4×4. Q-learning animé.',
      en: 'Mouse, cheese and cat on a 4×4 grid. Q-learning animated.',
    },
    domain: { fr: 'Intelligence artificielle', en: 'Artificial intelligence' },
    accent: 'berry',
    group: 'ai',
  },
  {
    order: 5,
    slug: { fr: 'tda', en: 'tda' },
    title: {
      fr: 'La forme des données',
      en: 'The Shape of Data',
    },
    tagline: {
      fr: 'Détecter qu’un nuage de points a un trou au milieu.',
      en: 'Detect that a point cloud has a hole in the middle.',
    },
    domain: { fr: 'Mathématiques appliquées', en: 'Applied mathematics' },
    accent: 'teal',
    group: 'math',
  },
  {
    order: 6,
    slug: { fr: 'reseaux', en: 'networks' },
    title: {
      fr: 'Réseaux : décoder ton feed Instagram',
      en: 'Networks: Decoding Your Instagram Feed',
    },
    tagline: {
      fr: 'Mini-graphe de 10 amis. Qui est central ? Comment PageRank classe le web ?',
      en: 'Mini-graph of 10 friends. Who is central? How does PageRank rank the web?',
    },
    domain: { fr: 'Théorie des graphes', en: 'Graph theory' },
    accent: 'ink',
    group: 'math',
  },
  {
    order: 7,
    slug: { fr: 'probas', en: 'probability' },
    title: {
      fr: 'Probas : pourquoi le loto t’arnaque',
      en: 'Probability: Why the Lottery Scams You',
    },
    tagline: {
      fr: 'Monty Hall interactif. Bayes avec un test de maladie rare.',
      en: 'Interactive Monty Hall. Bayes with a rare-disease test.',
    },
    domain: { fr: 'Mathématiques', en: 'Mathematics' },
    accent: 'amber',
    group: 'math',
  },
  {
    order: 8,
    slug: { fr: 'calcul', en: 'calculus' },
    title: {
      fr: 'Calcul : de la vitesse à l’IA',
      en: 'Calculus: From Speed to AI',
    },
    tagline: {
      fr: 'Dérivée = pente d’une balle lancée. Puis la boule qui descend : gradient descent.',
      en: 'Derivative = slope of a thrown ball. Then the rolling ball: gradient descent.',
    },
    domain: { fr: 'Mathématiques', en: 'Mathematics' },
    accent: 'teal',
    group: 'math',
  },
  {
    order: 9,
    slug: { fr: 'crypto', en: 'crypto' },
    title: {
      fr: 'Cryptographie : RSA sur un bout de papier',
      en: 'Cryptography: RSA on a Napkin',
    },
    tagline: {
      fr: 'Caesar → Diffie-Hellman → mini-RSA avec p = 11, q = 13.',
      en: 'Caesar → Diffie-Hellman → mini-RSA with p = 11, q = 13.',
    },
    domain: { fr: 'Informatique théorique', en: 'Theoretical CS' },
    accent: 'berry',
    group: 'prog',
  },
  {
    order: 10,
    slug: { fr: 'ia-generative', en: 'generative-ai' },
    title: {
      fr: 'IA générative : comment Midjourney dessine',
      en: 'Generative AI: How Midjourney Draws',
    },
    tagline: {
      fr: 'Partir du bruit, le nettoyer étape par étape. Auto-encoder sur chiffres 8×8.',
      en: 'Start from noise, clean it step by step. Autoencoder on 8×8 digits.',
    },
    domain: { fr: 'Intelligence artificielle', en: 'Artificial intelligence' },
    accent: 'amber',
    group: 'ai',
  },
];

export function getParcoursForLang(lang: Lang) {
  return parcours.map((p) => ({
    order: p.order,
    slug: p.slug[lang],
    title: p.title[lang],
    tagline: p.tagline[lang],
    domain: p.domain[lang],
    accent: p.accent,
    group: p.group,
    allSlugs: p.slug,
  }));
}

export type ParcoursForLang = ReturnType<typeof getParcoursForLang>[number];

export function groupParcours(list: ParcoursForLang[]) {
  return {
    math: list.filter((p) => p.group === 'math'),
    prog: list.filter((p) => p.group === 'prog'),
    ai:   list.filter((p) => p.group === 'ai'),
  };
}

export const GROUP_ORDER: ReadonlyArray<ParcoursGroup> = ['math', 'prog', 'ai'];
