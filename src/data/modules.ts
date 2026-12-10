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
  ],
  python: [
    {
      order: 1,
      slug: 'premier-programme',
      title: { fr: 'Faire parler un ordinateur' },
      summary: {
        fr: 'Un programme, c’est un ordre écrit que la machine suit à la lettre. On en écrit un en 4 lignes et on le lance — pour de vrai, dans ton navigateur.',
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
  ],
  ml: [
    {
      order: 1,
      slug: 'meilleure-droite',
      title: { fr: 'La meilleure droite' },
      summary: {
        fr: 'Parmi toutes les droites qui traversent un nuage de 5 points, laquelle est la meilleure ? On la cherche à la main, et on découvre ce qui fait d’une droite une « bonne » droite.',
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
