import type { Lang } from './parcours';

export interface MicroModule {
  order: number;
  slug: string;
  title: Partial<Record<Lang, string>>;
  summary: Partial<Record<Lang, string>>;
  durationMin: number;
}

/**
 * Micro-modules indexed by the canonical (FR) parcours slug.
 * v0.2 pilot: ML has 2 modules, FR only. Other parcours fill in later.
 */
export const modulesByParcours: Record<string, MicroModule[]> = {
  tda: [
    {
      order: 1,
      slug: 'compte-les-trous',
      title: { fr: 'Compte les trous' },
      summary: {
        fr: 'Un donut a un trou, une boule n’en a pas. On va voir comment une machine peut dire la même chose sur un nuage de points — et au passage, on fait des maths de niveau master en lycée.',
      },
      durationMin: 12,
    },
  ],
  reseaux: [
    {
      order: 1,
      slug: 'qui-est-central',
      title: { fr: 'Qui est important dans ton groupe ?' },
      summary: {
        fr: 'Dix ami·e·s, qui se connaissent plus ou moins. Qui est la personne clé — celle par qui tout passe ? L’algorithme qui répond est aussi celui qui range Google.',
      },
      durationMin: 10,
    },
  ],
  calcul: [
    {
      order: 1,
      slug: 'pente-courbe',
      title: { fr: 'La pente d’une courbe' },
      summary: {
        fr: 'Une droite a une pente. Une courbe aussi — mais elle change tout le temps. Comment mesurer la pente d’une courbe à un instant t ? Réponse : la dérivée.',
      },
      durationMin: 11,
    },
  ],
  crypto: [
    {
      order: 1,
      slug: 'cesar-et-les-romains' ,
      title: { fr: 'César et le secret des Romains' },
      summary: {
        fr: 'Comment dire quelque chose à un·e ami·e sans que les autres comprennent ? Le chiffre de César, 2000 ans d’âge, se casse en 5 minutes. On comprendra pourquoi — et pourquoi tes messages WhatsApp sont mieux protégés.',
      },
      durationMin: 10,
    },
    {
      order: 2,
      slug: 'rsa-bout-de-papier',
      title: { fr: 'RSA sur un bout de papier' },
      summary: {
        fr: 'Comment envoyer un secret à quelqu’un qu’on n’a jamais rencontré ? Impossible avec César. Possible avec RSA — et on va le vérifier avec deux nombres premiers de 2 chiffres et une calculatrice.',
      },
      durationMin: 14,
    },
  ],
  'ia-generative': [
    {
      order: 1,
      slug: 'bruit-devient-image',
      title: { fr: 'Le bruit qui devient image' },
      summary: {
        fr: 'Comment Midjourney, DALL·E et consorts fabriquent une image à partir de rien ? Spoiler : ils ne partent pas de rien, ils partent du bruit. Et ils le « nettoient » étape par étape.',
      },
      durationMin: 12,
    },
  ],
  probas: [
    {
      order: 1,
      slug: 'piege-intuitions',
      title: { fr: 'Le piège des intuitions (Monty Hall)' },
      summary: {
        fr: 'Trois portes, une voiture derrière une seule, et un jeu télé qui devient le paradoxe le plus célèbre des probabilités. Spoiler : ton instinct a tort — et on va le prouver en jouant.',
      },
      durationMin: 12,
    },
  ],
  renforcement: [
    {
      order: 1,
      slug: 'souris-fromage',
      title: { fr: 'La souris, le fromage, le chat' },
      summary: {
        fr: 'Une souris sur une grille 4×4. Un fromage dans un coin. Un chat qui traîne. On n’explique rien à la souris — elle apprend en essayant, se trompant, et se souvenant.',
      },
      durationMin: 12,
    },
  ],
  quantum: [
    {
      order: 1,
      slug: 'piece-qui-hesite',
      title: { fr: 'Un qubit, c’est une pièce qui hésite' },
      summary: {
        fr: 'Une pièce qu’on vient de lancer en l’air n’est ni pile ni face : elle hésite. Un qubit, c’est ça, mais écrit en maths — et on le fait s’effondrer sur 0 ou 1 par la mesure.',
      },
      durationMin: 12,
    },
    {
      order: 2,
      slug: 'intrication',
      title: { fr: 'Deux qubits et l’intrication' },
      summary: {
        fr: 'Deux pièces séparées, chacune à 50-50. On les intrique : elles tombent toujours ensemble. Mesurer l’une détermine l’autre, même séparées de 10 000 km. Einstein appelait ça « action fantôme à distance ».',
      },
      durationMin: 14,
    },
  ],
  python: [
    {
      order: 1,
      slug: 'premier-programme',
      title: {
        fr: 'Faire parler un ordinateur',
        en: 'Make the computer talk',
      },
      summary: {
        fr: 'Un programme, c’est un ordre écrit que la machine suit à la lettre. On en écrit un en 4 lignes et on le lance — pour de vrai, dans ton navigateur.',
        en: 'A program is a written order the machine follows to the letter. We write one in 4 lines and run it — for real, inside your browser.',
      },
      durationMin: 10,
    },
    {
      order: 2,
      slug: 'decider-repeter',
      title: { fr: 'Décider et répéter' },
      summary: {
        fr: 'Comment faire 1000 choses sans écrire 1000 lignes ? En apprenant à l’ordinateur à décider (si… sinon…) et à répéter (boucles). On compte les nombres premiers sous 20.',
      },
      durationMin: 12,
    },
    {
      order: 3,
      slug: 'dessiner-tortue',
      title: { fr: 'Dessiner avec la tortue' },
      summary: {
        fr: 'Un carré. Une étoile. Une spirale. En 10 lignes de Python, tu fais dessiner l’ordinateur. Et au passage, on utilise pour la première fois une boucle qui fait vraiment travailler la machine.',
      },
      durationMin: 12,
    },
  ],
  ml: [
    {
      order: 1,
      slug: 'meilleure-droite',
      title: {
        fr: 'La meilleure droite',
        en: 'The best line',
      },
      summary: {
        fr: 'Parmi toutes les droites qui traversent un nuage de 5 points, laquelle est la meilleure ? On la cherche à la main, et on découvre ce qui fait d’une droite une « bonne » droite.',
        en: 'Of all the lines that cross a 5-point cloud, which is the best? We hunt for it by hand and discover what makes a line "good".',
      },
      durationMin: 10,
    },
    {
      order: 2,
      slug: 'ordinateur-cherche',
      title: { fr: 'Laisser l’ordinateur chercher' },
      summary: {
        fr: 'La chasse à la main, c’est long. On va apprendre à l’ordinateur à descendre vers la meilleure droite tout seul. C’est le cœur de l’entraînement des IA modernes.',
      },
      durationMin: 12,
    },
  ],
};

export function modulesFor(parcoursSlugFr: string): MicroModule[] {
  return modulesByParcours[parcoursSlugFr] ?? [];
}

export function moduleAt(parcoursSlugFr: string, moduleSlug: string): MicroModule | undefined {
  return modulesByParcours[parcoursSlugFr]?.find((m) => m.slug === moduleSlug);
}

export function neighboringModules(parcoursSlugFr: string, moduleSlug: string) {
  const list = modulesFor(parcoursSlugFr);
  const idx = list.findIndex((m) => m.slug === moduleSlug);
  return {
    prev: idx > 0 ? list[idx - 1] : undefined,
    next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : undefined,
  };
}
