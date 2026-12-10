export const strings = {
  fr: {
    siteTitle: 'Lyceum',
    siteTagline: 'L’université, expliquée au lycée.',
    nav: {
      parcours: 'Parcours',
      profs: 'Pour les profs',
      about: 'À propos',
    },
    navPaths: {
      profs: '/pour-les-profs/',
      about: '/a-propos/',
    },
    home: {
      heroKicker: 'Pour les lycéen·ne·s d’Afrique',
      heroTitle: 'L’université, expliquée au lycée.',
      heroTitleStart: 'L’université,',
      heroTitleAccent: 'expliquée au lycée.',
      heroSub:
        'Dix parcours pour découvrir des idées de niveau universitaire — Python, quantique, apprentissage automatique, renforcement, topologie des données, réseaux, probabilités, calcul, cryptographie, IA générative — avec des exemples bébé, des visuels, et une interactivité directe dans le navigateur.',
      ctaExplore: 'Explorer les parcours',
      ctaStart: 'Commencer',
      ctaPhilosophy: 'Notre approche',
      openTrack: 'Ouvrir le parcours',
      statParcours: 'parcours ouverts',
      statModules: 'micro-modules en ligne',
      statLanguages: 'langues (FR + EN)',
      catalogueTitle: 'Trois univers, dix parcours.',
      catalogueSub: 'Chaque parcours tient dans 12 à 15 micro-modules de 10 min.',
      groups: {
        math: {
          title: 'Mathématiques',
          tagline: 'La discipline qui apprend à raisonner, à démontrer, à voir juste.',
        },
        prog: {
          title: 'Programmation',
          tagline: 'Donner des ordres à la machine, et comprendre comment elle garde nos secrets.',
        },
        ai: {
          title: 'IA & physique quantique',
          tagline: 'Les machines qui apprennent, celles qui hésitent, et celles qui dessinent.',
        },
      },
      philosophyTitle: 'Comment ça marche',
      philosophyItems: [
        {
          title: 'Mobile d’abord',
          body: 'Tout se lit, se clique, se fait au doigt. Les PDF viennent après.',
        },
        {
          title: 'Illustré partout',
          body: 'Un visuel pour chaque concept. Dessiné à la main, pas généré.',
        },
        {
          title: 'Interactif, pas en vidéo',
          body: 'Python tourne dans la page. Les circuits quantiques se simulent en direct.',
        },
        {
          title: 'Exemples bébé',
          body: '2 qubits, 5 points, grille 4×4. Le plus petit cas qui porte l’idée.',
        },
        {
          title: 'Bilingue FR / EN',
          body: 'Chaque page bascule entre le français et l’anglais en un clic.',
        },
        {
          title: 'Pont vers la fac',
          body: 'À la fin de chaque module, on dit ce qui vient après, en L3 ou en M1.',
        },
      ],
    },
    parcours: {
      status: 'En préparation',
      microModules: 'micro-modules',
      startingSoon: 'Les premiers micro-modules arriveront ici bientôt.',
    },
    footer: {
      madeBy: 'Un projet AIRINA Labs',
      license: 'Contenu CC BY-SA 4.0 · Code MIT',
      switchLang: 'English',
    },
  },
  en: {
    siteTitle: 'Lyceum',
    siteTagline: 'University, told at high-school level.',
    nav: {
      parcours: 'Tracks',
      profs: 'For teachers',
      about: 'About',
    },
    navPaths: {
      profs: '/for-teachers/',
      about: '/about/',
    },
    home: {
      heroKicker: 'For high-schoolers across Africa',
      heroTitle: 'University, told at high-school level.',
      heroTitleStart: 'University,',
      heroTitleAccent: 'told at high-school level.',
      heroSub:
        'Ten tracks to meet university-grade ideas — Python, quantum, machine learning, reinforcement, topology of data, networks, probability, calculus, cryptography, generative AI — with baby examples, visuals, and in-browser interactivity.',
      ctaExplore: 'Explore the tracks',
      ctaStart: 'Start now',
      ctaPhilosophy: 'Our approach',
      openTrack: 'Open the track',
      statParcours: 'open tracks',
      statModules: 'micro-modules live',
      statLanguages: 'languages (FR + EN)',
      catalogueTitle: 'Three worlds, ten tracks.',
      catalogueSub: 'Each track is 12 to 15 micro-modules of ~10 min.',
      groups: {
        math: {
          title: 'Mathematics',
          tagline: 'The discipline that teaches how to reason, prove, and see clearly.',
        },
        prog: {
          title: 'Programming',
          tagline: 'Give the machine orders, and learn how it keeps our secrets.',
        },
        ai: {
          title: 'AI & Quantum',
          tagline: 'Machines that learn, machines that hesitate, and machines that draw.',
        },
      },
      philosophyTitle: 'How it works',
      philosophyItems: [
        {
          title: 'Mobile first',
          body: 'Everything reads, clicks, works with a thumb. PDFs come later.',
        },
        {
          title: 'Illustrated throughout',
          body: 'One visual per concept. Hand-drawn, not generated.',
        },
        {
          title: 'Interactive, not video',
          body: 'Python runs in the page. Quantum circuits simulate live.',
        },
        {
          title: 'Baby examples',
          body: '2 qubits, 5 points, a 4×4 grid. The smallest case that carries the idea.',
        },
        {
          title: 'Bilingual FR / EN',
          body: 'Every page switches between French and English in one click.',
        },
        {
          title: 'Bridge to university',
          body: 'At the end of each module, we point to what comes next, at L3 or M1 level.',
        },
      ],
    },
    parcours: {
      status: 'In preparation',
      microModules: 'micro-modules',
      startingSoon: 'The first micro-modules will land here soon.',
    },
    footer: {
      madeBy: 'An AIRINA Labs project',
      license: 'Content CC BY-SA 4.0 · Code MIT',
      switchLang: 'Français',
    },
  },
} as const;

export type Lang = keyof typeof strings;
