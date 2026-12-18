import {
  BudgetOption,
  DeckProject,
  ExpertisePillar,
  PortfolioProfile,
  ProcessStep,
  ProjectFilterGroup,
  ProjectNeedOption,
  ProjectTypeOption,
  SiteCopy,
  TechStackCategory,
  TimelineOption,
} from '../models/portfolio.models';

/**
 * Fichier central du portfolio de Dominique.
 * Modifie tes informations personnelles, projets, liens et coordonnées ici.
 */
export const PORTFOLIO_PROFILE: PortfolioProfile = {
  brand: 'dom.dev',
  wordmark: 'DOMINIQUE',
  firstName: 'Dominique',
  fullName: 'Dominique SOULE',
  role: 'Ingénieur Logiciel & Architecte de solutions',
  location: 'Ouagadougou · Disponible partout à distance',
  availability: 'Disponible',
  bio: 'Ingénieur logiciel et architecte de solutions numériques (web, mobile & systèmes métier) à Ouagadougou : je conçois des plateformes solides, sécurisées et évolutives, avec l’IA comme accélérateur transversal.',
  email: 'sidbewendesoule@gmail.com',
  whatsappNumber: '22664548355',
  whatsappDisplay: '+226 64 54 83 55',
  whatsappUrl: 'https://wa.me/22664548355?s=p',
  copyright: '© 2026 Dominique SOULE — Ingénieur Logiciel',
  portraitImage: '/images/dominique-portrait.jpg',
  heroWords: [
    { text: 'Architecturer' },
    { text: 'des' },
    { text: 'solutions', em: true },
    { text: 'numériques' },
    { text: 'qui' },
    { text: 'durent.', em: true },
  ],
  proofChips: [
    {
      key: 'projets',
      value: '8',
      label: 'projets livrés (solo & équipe)',
      short: '8 projets livrés',
      target: '/projets',
    },
    {
      key: 'expertise',
      value: 'Web · Mobile · API',
      label: 'Architecture & systèmes métier',
      short: 'Web, Mobile & Systèmes',
      target: '/a-propos',
    },
    {
      key: 'contact',
      value: '< 24h',
      label: 'réponse ouvrée garantie',
      short: 'Ouagadougou · Remote',
      target: '/contact',
    },
  ],
  techStack: [
    'Angular',
    'TypeScript',
    'Laravel',
    'PHP',
    'PostgreSQL',
    'Tailwind CSS',
    'Flutter',
    'Node.js',
    'NestJS',
    'Java',
    'JavaScript',
    'MySQL',
    'Claude',
    'Gemini',
    'Codex',
    'Figma',
    'Git',
  ],
  socials: [
    { key: 'github', label: 'GitHub', href: 'https://github.com/Sidbewende-soule', icon: 'github' },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/dominique-soule-132354345?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
      icon: 'linkedin',
    },
  ],
};

export const DEFAULT_SITE_COPY: SiteCopy = {
  heroTitleLine1: 'INGÉNIEUR LOGICIEL',
  heroTitleLine2: 'ARCHITECTE DE SOLUTIONS',
  heroSubtitle:
    'Je conçois et livre des applications web, mobiles et logiciels métier pensés comme de vrais systèmes — avec l’IA comme accélérateur de conception et d’automatisation.',
  heroCtaPrimary: 'Démarrer un projet',
  heroCtaSecondary: 'Voir les études de cas',
  homeBannerEyebrow: 'Architecture · Ingénierie · IA',
  homeBannerTitle: 'Ancré en Afrique, pensé pour durer aux standards mondiaux.',
  aboutIntroHeadline:
    'Je suis Dominique SOULE, ingénieur logiciel & architecte de solutions numériques à Ouagadougou.',
  aboutIntroBody:
    'Mon parcours m’a appris qu’un produit durable commence avant le code : je modélise d’abord les données, les règles métier et la sécurité pour livrer des systèmes fiables qui grandissent sans friction. Que j’intervienne en solo ou au sein d’une équipe, j’utilise l’IA (Claude, Gemini, Codex) comme un levier transversal pour prototyper vite, sécuriser les livraisons et automatiser les tâches à faible valeur.',
  aboutBadges: [
    '✦ Architecture & systèmes métier',
    '✦ Web, Mobile & API',
    '✦ IA en accélérateur transversal',
  ],
  contactEyebrow: 'Réponse sous 24h ouvrées',
  contactHeading: 'Parlons de votre projet',
  contactSubtitle:
    'Applications métier, plateformes web/mobile, paiements ou refontes exigeantes — échangeons directement sur WhatsApp ou par email.',
  contactWhatsappDesc:
    'Idéal pour un premier échange rapide : le message s’adapte automatiquement au type de projet sélectionné.',
  contactEmailDesc:
    'Parfait si vous souhaitez transmettre un cahier des charges, des maquettes ou un contexte détaillé.',
  contactAvailabilityNote: 'Réponse garantie sous 24 heures ouvrées',
};

export const NAV_ITEMS = [
  { index: '01', label: 'Projets', hash: '#projets', section: 'projets' },
  { index: '02', label: 'Savoir-faire', hash: '#savoir-faire', section: 'savoir-faire' },
  { index: '03', label: 'À propos', hash: '#apropos', section: 'apropos' },
  { index: '04', label: 'Contact', hash: '#contact', section: 'contact' },
];

export const PROJECT_FILTERS: ProjectFilterGroup[] = [
  'Tous',
  'Logiciels & Apps',
  'Paiement & Fintech',
  'Sites & IA',
];

export const DECK_PROJECTS: DeckProject[] = [
  {
    id: 'erp-factures',
    title: 'FacturERP — Gestion de Factures',
    domain: 'Demander une démo',
    category: 'Logiciel métier · Facturation',
    filterGroup: 'Logiciels & Apps',
    year: '2026',
    summary:
      'Logiciel métier pour structurer les devis, la facturation avec TVA (18 %), le suivi de trésorerie Mobile Money et les relances clients assistées par l’IA.',
    image: '/projects/erp-factures.jpg',
    stack: ['Angular', 'TypeScript', 'Laravel', 'PostgreSQL'],
    glowColor: 'rgba(214, 40, 40, 0.36)',
    url: '/contact',
    isFeatured: true,
    caseStudy: {
      role: 'Développement web & serveur (en équipe)',
      duration: '8 semaines',
      statusNote:
        'Produit métier & démonstration technique — les montants et tableaux de bord visibles sur l’aperçu reposent sur des données de démonstration.',
      context:
        'De nombreuses PME gèrent encore leurs devis, factures et suivis d’encaissement dans des fichiers Excel dispersés, ce qui entraîne des erreurs de numérotation, des oublis de relance et une mauvaise visibilité sur la trésorerie.',
      problem:
        'Unifier dans un seul système fiable le cycle complet devis → facture PDF conforme (TVA 18 %) → suivi des règlements (dont Mobile Money) → relances des impayés, tout en restant simple pour une équipe non technique.',
      architecture:
        'Architecture découplée avec API REST Laravel, base relationnelle PostgreSQL (clients, devis, lignes de facturation, échéances, règlements) et interface Angular réactive. Génération serveur de factures PDF reproductibles, contrôle d’accès par rôles et module d’analyse IA pour signaler les retards à prioriser.',
      features: [
        'Cycle complet devis → conversion en facture PDF numérotée avec calcul automatique de la TVA (18 %)',
        'Tableau de bord de suivi des encaissements, statuts de paiement et impayés',
        'Rappels clients automatisés et aide à la rédaction de relances via l’IA',
        'Modélisation PostgreSQL stricte garantissant l’intégrité comptable des documents émis',
      ],
      outcomes: [
        'Base technique démontrable de bout en bout (front Angular + API Laravel + PostgreSQL)',
        'Réduction des risques d’incohérence liés aux tableurs manuels grâce aux statuts et numérotations verrouillés',
        'Enseignement clé : séparer clairement les documents brouillons des factures validées immuables simplifie l’audit et les exports',
      ],
    },
  },
  {
    id: 'farakanlabs',
    title: 'Farakan Labs',
    domain: 'farakanlabs.com',
    category: 'Plateforme vitrine & IA',
    filterGroup: 'Sites & IA',
    year: '2026',
    summary:
      'Site vitrine et espace de démonstration conçu pour rendre lisibles les solutions d’intelligence artificielle du studio auprès de décideurs techniques et métiers.',
    image: '/projects/farakanlabs.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Figma'],
    glowColor: 'rgba(217, 155, 38, 0.36)',
    url: 'https://farakanlabs.com',
    isFeatured: true,
    caseStudy: {
      role: 'Développement web (en équipe)',
      duration: '5 semaines',
      context:
        'Farakan Labs développait des solutions d’intelligence artificielle mais avait besoin d’une vitrine claire et crédible pour expliquer ses cas d’usage à des clients et partenaires sans jargon excessif.',
      problem:
        'Présenter des produits IA techniques avec un rendu visuel moderne et animé, sans sacrifier la rapidité de chargement ni la lisibilité sur mobile.',
      architecture:
        'Intégration en équipe sur Angular + TypeScript + Tailwind CSS à partir des maquettes Figma : découpage en composants réutilisables, animations maîtrisées respectant les préférences de mouvement, et sections de démonstration orientées cas concrets.',
      features: [
        'Architecture de composants modulaires facilitant l’ajout de nouvelles démonstrations IA',
        'Mise en scène visuelle des cas d’usage avec hiérarchie typographique claire',
        'Interface responsive pensée pour les connexions mobiles et écrans haute densité',
        'Parcours orienté prise de contact directe depuis chaque présentation de solution',
      ],
      outcomes: [
        'Plateforme mise en ligne sur farakanlabs.com dans le calendrier prévu (5 semaines)',
        'Discours produit clarifié autour de cas d’usage concrets plutôt que de promesses abstraites',
        'Enseignement clé : sur des sujets IA, montrer concrètement le flux résolu convainc beaucoup plus que multiplier les effets visuels',
      ],
    },
  },
  {
    id: 'afri-code',
    title: 'Afri-Code',
    domain: 'afri-code.pages.dev',
    category: 'Plateforme vitrine & Agence',
    filterGroup: 'Sites & IA',
    year: '2026',
    summary:
      'Plateforme vitrine sur mesure alliant identité africaine contemporaine, légèreté technique et déploiement edge pour présenter les solutions numériques d’Afri-Code.',
    image: '/projects/africode.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Figma'],
    glowColor: 'rgba(214, 40, 40, 0.34)',
    url: 'https://afri-code.pages.dev/',
    isFeatured: true,
    caseStudy: {
      role: 'Design & développement web (en équipe)',
      duration: '3 semaines',
      context:
        'Afri-Code souhaitait disposer d’une présence en ligne affirmée, chaleureuse et professionnelle pour présenter ses solutions numériques aux entreprises, communautés et porteurs de projets.',
      problem:
        'Trouver l’équilibre entre une identité visuelle africaine forte et une interface moderne, rapide et sobre, capable de rester fluide même sur des réseaux mobiles contraints.',
      architecture:
        'Co-conception des écrans sur Figma puis intégration Angular / Tailwind CSS en équipe, avec un design system resserré, des assets optimisés et un déploiement statique sur Cloudflare Pages pour une diffusion rapide en bordure de réseau.',
      features: [
        'Direction artistique contemporaine intégrant des repères visuels africains sans surcharge',
        'Navigation épurée mettant en avant les offres et réalisations dès les premiers écrans',
        'Point de contact accessible en permanence sans friction',
        'Hébergement edge sur Cloudflare Pages pour des temps de réponse réduits',
      ],
      outcomes: [
        'Livraison complète en 3 semaines, aujourd’hui en ligne sur afri-code.pages.dev',
        'Identité de marque cohérente et immédiatement différenciante face aux templates génériques',
        'Enseignement clé : la retenue graphique renforce l’aspect haut de gamme bien plus que l’accumulation de motifs',
      ],
    },
  },
  {
    id: 'teely',
    title: 'Teely',
    domain: 'teely.net',
    category: 'Site produit · Épargne & Fintech',
    filterGroup: 'Paiement & Fintech',
    year: '2026',
    summary:
      'Site produit d’une application d’épargne, pensé pour instaurer la confiance, vulgariser le parcours financier et faciliter le passage vers l’application.',
    image: '/projects/teely.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS'],
    glowColor: 'rgba(18, 49, 40, 0.42)',
    url: 'https://teely.net',
    isFeatured: true,
    caseStudy: {
      role: 'Développement du site web (en équipe)',
      duration: '5 semaines',
      context:
        'Dans le domaine de l’épargne numérique, la première visite conditionne la confiance : Teely avait besoin d’un site clair pour expliquer son fonctionnement et rassurer de futurs utilisateurs.',
      problem:
        'Rendre compréhensible en quelques secondes le fonctionnement de l’épargne sur Teely, lever les questions fréquentes et guider naturellement les visiteurs mobiles vers le téléchargement.',
      architecture:
        'Développement front-end Angular en équipe avec une approche mobile-first : sections pédagogiques séquencées, composants légers sans dépendances superflues et appels à l’action placés aux moments clés de lecture.',
      features: [
        'Parcours narratif étape par étape expliquant l’épargne et la sécurité du service',
        'Section réponses aux questions courantes pour lever les freins avant inscription',
        'Accès direct vers l’application adapté aux usages smartphone majoritaires',
        'Code Angular typé et structuré pour faciliter les mises à jour marketing',
      ],
      outcomes: [
        'Site produit déployé sur teely.net avec un parcours lisible sur mobile et ordinateur',
        'Message financier clarifié autour de bénéfices concrets pour l’utilisateur final',
        'Enseignement clé : dans la fintech grand public, la clarté du parcours et la réassurance priment sur la densité d’informations',
      ],
    },
  },
  {
    id: 'just-agro-group',
    title: 'Just Agro Group',
    domain: 'justagrogroup.com',
    category: 'Agro-industrie & Espace client',
    filterGroup: 'Sites & IA',
    year: '2026',
    summary:
      'Site institutionnel et espace client (« Mon Espace Just ») conçus en solo pour structurer la présentation et le suivi de projets agro-industriels.',
    image: '/projects/justagrogroup.webp',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Laravel'],
    glowColor: 'rgba(22, 163, 74, 0.34)',
    url: 'https://justagrogroup.com',
    isFeatured: false,
    caseStudy: {
      role: 'Conception & développement (solo)',
      duration: '5 semaines',
      context:
        'Just Agro Group souhaitait présenter son expertise agro-industrielle auprès de partenaires et investisseurs tout en offrant un espace dédié au suivi des projets.',
      problem:
        'Réunir une vitrine institutionnelle crédible et un portail client structuré (« Mon Espace Just ») dans un délai court, avec un seul interlocuteur technique.',
      architecture:
        'Conception et développement complets en solo : front-end Angular + Tailwind CSS relié à un backend Laravel gérant les données de l’espace client et les prises de contact.',
      features: [
        'Présentation structurée des activités agro-industrielles et des engagements',
        'Espace dédié « Mon Espace Just » pour le suivi des dossiers clients',
        'Mise en page responsive conçue pour une consultation fluide sur téléphone',
        'Back-end Laravel structuré pour faire évoluer les fonctionnalités métier',
      ],
      outcomes: [
        'Livraison complète en autonomie de la conception à la mise en ligne sur justagrogroup.com',
        'Base évolutive permettant d’enrichir l’espace client sans refondre la vitrine',
      ],
    },
  },
  {
    id: 'pengme',
    title: 'PengMe',
    domain: 'pengme.net',
    category: 'Site web & QA Plateforme',
    filterGroup: 'Paiement & Fintech',
    year: '2026',
    summary:
      'Contribution au développement du site web PengMe puis mission de tests et fiabilisation des parcours utilisateurs sur la plateforme.',
    image: '/projects/pengme.webp',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS'],
    glowColor: 'rgba(217, 155, 38, 0.34)',
    url: 'https://pengme.net',
    isFeatured: false,
    caseStudy: {
      role: 'Site web & tests plateforme (en équipe)',
      duration: '10 semaines',
      context:
        'PengMe devait à la fois disposer d’un site web clair pour présenter son service et sécuriser la qualité de ses parcours utilisateurs en conditions réelles.',
      problem:
        'Fiabiliser des parcours transactionnels sensibles en identifiant les cas limites et anomalies avant qu’ils n’affectent les utilisateurs quotidiens.',
      architecture:
        'Double intervention sur 10 semaines : participation en équipe au développement du site web Angular, puis campagne de tests fonctionnels sur la plateforme avec scénarios reproductibles, remontée structurée des bugs et validation des correctifs.',
      features: [
        'Intégration de pages et composants responsives du site pengme.net',
        'Vérification systématique des parcours utilisateurs critiques et cas limites',
        'Documentation précise des anomalies et contrôle de non-régression après correction',
      ],
      outcomes: [
        'Site publié sur pengme.net et parcours plateforme stabilisés avant diffusion élargie',
        'Enseignement clé : intervenir côté QA renforce directement la rigueur de conception côté développement',
      ],
    },
  },
  {
    id: 'novasol-refonte',
    title: 'Novasol Afrique — Refonte',
    domain: 'refonte.novasolafrique.com',
    category: 'Refonte industrielle & Devis',
    filterGroup: 'Sites & IA',
    year: '2025',
    summary:
      'Refonte complète d’un site d’approvisionnement minier et industriel avec catalogue lisible sur mobile et demande de devis simplifiée.',
    image: '/projects/novasol.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Figma', 'Laravel'],
    glowColor: 'rgba(200, 85, 45, 0.36)',
    url: 'https://refonte.novasolafrique.com',
    isFeatured: false,
    caseStudy: {
      role: 'Design & développement web (en équipe)',
      duration: '4 semaines',
      context:
        'Novasol Afrique intervient dans l’approvisionnement minier et industriel, mais son site précédent ne reflétait plus son niveau d’exigence et freinait les demandes de devis.',
      problem:
        'L’ancien site était peu lisible sur smartphone et imposait un formulaire trop long, décourageant les prospects professionnels en déplacement.',
      architecture:
        'Refonte UX/UI en équipe sous Figma puis développement Angular + Laravel : hiérarchisation du catalogue produits, navigation claire sur mobile et parcours de demande de devis découpé en étapes simples.',
      features: [
        'Catalogue produits industriels restructuré et consultable confortablement sur mobile',
        'Parcours de demande de devis guidé étape par étape',
        'Interface plus lisible adaptée aux décideurs achats et terrain',
      ],
      outcomes: [
        'Nouvelle version livrée en 4 semaines sur refonte.novasolafrique.com',
        'Parcours de prise de contact nettement plus direct que sur l’ancienne plateforme',
      ],
    },
  },
  {
    id: 'outil-converter',
    title: 'Outil Converter',
    domain: 'Essayer l’outil',
    category: 'Outil Web · Traitement local',
    filterGroup: 'Logiciels & Apps',
    year: '2026',
    summary:
      'Outil web gratuit de conversion et compression d’images (PNG, JPG, WebP) exécuté à 100 % dans le navigateur, sans envoi de fichiers sur serveur.',
    image: '/projects/outil-converter.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    glowColor: 'rgba(234, 88, 12, 0.36)',
    url: '/outil-converter',
    isFeatured: false,
    caseStudy: {
      role: 'Conception & développement (solo)',
      duration: '1 semaine',
      context:
        'Beaucoup d’utilisateurs et d’équipes web ont besoin d’alléger rapidement des images en WebP ou JPEG sans créer de compte ni envoyer leurs fichiers privés sur un serveur tiers.',
      problem:
        'Offrir un traitement par lot rapide, sûr (avec rejet des fichiers SVG à risque) et intuitif, entièrement côté client.',
      architecture:
        'Application Angular autonome utilisant les API natives Canvas et Blob du navigateur : validation stricte des types MIME, redimensionnement proportionnel, compression réglable en temps réel et comparaison avant/après.',
      features: [
        'Conversion et compression par lot vers WebP, JPEG ou PNG sans upload serveur',
        'Réglage en direct de la qualité, du redimensionnement et mesure du gain de poids',
        'Validation stricte côté client avec rejet des fichiers SVG non autorisés',
      ],
      outcomes: [
        'Outil directement testable sur ce portfolio (/outil-converter) avec tests unitaires dédiés',
        'Démonstration concrète de maîtrise des API Web natives et des bonnes pratiques de sécurité front-end',
      ],
    },
  },
];

export const TECH_STACK_CATEGORIES: TechStackCategory[] = [
  {
    id: 'core',
    label: 'Maîtrise principale',
    description: 'Stack utilisée au quotidien pour concevoir, structurer et livrer en production.',
    items: ['Angular', 'TypeScript', 'Laravel', 'PHP', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'secondary',
    label: 'Technologies complémentaires',
    description: 'Mobilisées selon le contexte technique : mobile, APIs Node/Java ou MySQL.',
    items: ['Flutter', 'Node.js', 'NestJS', 'Java', 'JavaScript', 'MySQL'],
  },
  {
    id: 'tools',
    label: 'Outils & accélérateurs IA',
    description: 'Conception d’interface, versioning et assistants IA intégrés au cycle de livraison.',
    items: ['Claude', 'Gemini', 'Codex', 'Figma', 'Git'],
  },
];

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'saas',
    index: '01',
    title: 'Architecture & développement logiciel',
    tagline: 'Web, Mobile & API',
    description:
      'Je conçois l’ensemble du système — modèle de données, API, sécurité et interface — pour livrer des applications web et mobiles fiables et évolutives.',
    previewImage: '/projects/teely.jpg',
    previewDomain: 'teely.net',
    deliverables: [
      'Modélisation claire des données, rôles et échanges entre modules',
      'APIs sécurisées et bases de données structurées pour tenir la charge',
      'Applications web (Angular) et mobiles (Flutter) maintenables dans la durée',
    ],
    stack: ['Angular', 'TypeScript', 'Laravel', 'PostgreSQL'],
  },
  {
    id: 'metier',
    index: '02',
    title: 'Logiciels métier & digitalisation',
    tagline: 'Processus, gestion & tableaux de bord',
    description:
      'Je transforme des processus manuels dispersés (tableurs, suivis papier, facturation) en outils métier centralisés, rapides et simples à prendre en main.',
    previewImage: '/projects/erp-factures.jpg',
    previewDomain: 'erp-factures.app',
    deliverables: [
      'Tableaux de bord opérationnels, espaces clients et portails d’administration',
      'Génération automatisée de documents métier (devis, factures PDF, reçus)',
      'Gestion des droits utilisateurs, historique et fiabilité des données',
    ],
    stack: ['Laravel', 'PHP', 'PostgreSQL', 'Angular'],
  },
  {
    id: 'ecommerce',
    index: '03',
    title: 'Paiements en ligne & plateformes mobiles',
    tagline: 'Mobile Money & cartes',
    description:
      'Intégration de parcours d’encaissement fluides adaptés aux réalités locales et internationales, pensés d’abord pour l’usage sur smartphone.',
    previewImage: '/projects/pengme.webp',
    previewDomain: 'pengme.net',
    deliverables: [
      'Parcours compatibles Orange Money, Wave, Moov et cartes bancaires',
      'Expérience de paiement rapide et rassurante sur mobile',
      'Suivi des transactions, statuts de commande et reçus automatiques',
    ],
    stack: ['Laravel', 'PHP', 'PostgreSQL', 'Flutter'],
  },
  {
    id: 'ia',
    index: '04',
    title: 'Automatisation IA & plateformes web',
    tagline: 'Productivité & fondamentaux SEO',
    description:
      'J’intègre l’IA là où elle apporte un gain concret (relances, tri, synthèse) et je livre des sites produits rapides bâtis sur des bases techniques propres.',
    previewImage: '/projects/farakanlabs.jpg',
    previewDomain: 'farakanlabs.com',
    deliverables: [
      'Automatisation de tâches répétitives et assistants intégrés à vos outils',
      'Prototypage rapide pour valider vos parcours métier très tôt',
      'Fondamentaux SEO techniques intégrés dès la conception (structure, performance, balisage)',
    ],
    stack: ['Claude', 'Gemini', 'Codex', 'Angular'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Cadrage du besoin métier',
    duration: 'Jours 1–2',
    summary:
      'On clarifie le problème à résoudre, les parcours prioritaires et un calendrier réaliste avant d’engager le développement.',
    deliverable: 'Périmètre validé et planning daté',
    highlights: ['Objectifs clairs', 'Priorités validées', 'Planning daté'],
  },
  {
    number: '02',
    title: 'Architecture système & maquette',
    duration: 'Semaine 1',
    summary:
      'Avant de coder, je structure la base de données, les échanges API, la sécurité et l’ergonomie pour poser des fondations durables.',
    deliverable: 'Schéma technique + maquettes validées',
    highlights: ['Architecture claire', 'Base de données solide', 'Sécurité intégrée'],
  },
  {
    number: '03',
    title: 'Développement itératif accéléré par l’IA',
    duration: 'Chaque semaine',
    summary:
      'J’avance par incréments testés en m’appuyant sur les outils IA pour accélérer l’exécution, avec un lien de démonstration suivi en direct.',
    deliverable: 'Démos régulières et code vérifié',
    highlights: ['Avancement transparent', 'Code propre et vérifié', 'Tests automatisés'],
  },
  {
    number: '04',
    title: 'Mise en ligne & autonomie',
    duration: 'Lancement',
    summary:
      'Déploiement sécurisé, vérification des performances sur mobile et prise en main accompagnée pour que votre équipe soit autonome.',
    deliverable: 'Solution en production clé en main',
    highlights: ['Rapide sur mobile', 'Guide simple', 'Suivi réactif'],
  },
];

export const PROJECT_TYPE_OPTIONS: ProjectTypeOption[] = [
  {
    key: 'saas',
    short: 'Logiciel métier',
    label: 'Logiciel métier ou tableau de bord',
    previewImage: '/projects/erp-factures.jpg',
    previewDomain: 'erp-factures.app',
  },
  {
    key: 'mobile',
    short: 'App Web / Mobile',
    label: 'Application web, mobile ou paiements',
    previewImage: '/projects/pengme.webp',
    previewDomain: 'pengme.net',
  },
  {
    key: 'ia',
    short: 'Automatisation & IA',
    label: 'Automatisation ou intégration IA',
    previewImage: '/projects/farakanlabs.jpg',
    previewDomain: 'farakanlabs.com',
  },
  {
    key: 'design',
    short: 'Site produit / Refonte',
    label: 'Site produit ou refonte exigeante',
    previewImage: '/projects/africode.jpg',
    previewDomain: 'afri-code.pages.dev',
  },
];

export const PROJECT_NEED_OPTIONS: ProjectNeedOption[] = [
  { id: 'design', label: 'Design UI/UX & Maquettes' },
  { id: 'api', label: 'API & Base de données' },
  { id: 'payments', label: 'Paiements / Mobile Money' },
  { id: 'motion', label: 'Animations & Micro-interactions' },
  { id: 'seo', label: 'SEO technique & Performance' },
  { id: 'ai', label: 'Assistant IA / Automatisation' },
];

export const TIMELINE_OPTIONS: TimelineOption[] = [
  { key: 'urgent', label: 'Urgent (< 2 sem.)', short: 'Urgent', estimate: 'Sprint express prioritaire' },
  { key: '1mois', label: 'Sous 1 mois', short: '1 mois', estimate: 'Lancement rapide structuré' },
  { key: '2-3mois', label: '2 à 3 mois', short: '2–3 mois', estimate: 'Produit complet & sur mesure' },
  { key: 'flexible', label: 'Flexible', short: 'Flexible', estimate: 'Planning adapté ensemble' },
];

export const BUDGET_OPTIONS: BudgetOption[] = [
  { key: 'starter', label: '< 500 000 FCFA' },
  { key: 'growth', label: '500k – 1,5M FCFA' },
  { key: 'scale', label: '1,5M – 3M+ FCFA' },
  { key: 'custom', label: 'À définir ensemble' },
];
