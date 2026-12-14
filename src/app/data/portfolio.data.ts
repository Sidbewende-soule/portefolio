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
  role: 'Ingénieur Logiciel',
  location: 'Ouagadougou · Disponible partout à distance',
  availability: 'Disponible',
  bio: 'Ingénieur logiciel (web & mobile) orienté architecture système et fervent utilisateur de l’IA : je structure des sites et applications solides, rapides et durables.',
  email: 'sidbewendesoule@gmail.com',
  whatsappNumber: '22664548355',
  whatsappDisplay: '+226 64 54 83 55',
  whatsappUrl: 'https://wa.me/22664548355?s=p',
  copyright: '© 2026 Dominique SOULE — Ingénieur Logiciel',
  portraitImage: '/images/dominique-portrait.jpg',
  heroWords: [
    { text: 'Architecturer' },
    { text: 'des' },
    { text: 'produits', em: true },
    { text: 'digitaux' },
    { text: 'qui' },
    { text: 'marquent.', em: true },
  ],
  proofChips: [
    {
      key: 'projets',
      value: '6+',
      label: 'études de cas',
      short: 'projets',
      target: '#projets',
    },
    {
      key: 'expertise',
      value: 'Full-Stack',
      label: 'Angular & Laravel',
      short: 'Full-Stack',
      target: '#expertise',
    },
    {
      key: 'contact',
      value: '< 24h',
      label: 'réponse garantie',
      short: 'réponse',
      target: '#contact',
    },
  ],
  techStack: [
    'Angular',
    'TypeScript',
    'Laravel',
    'PHP',
    'Java',
    'Tailwind CSS',
    'Node.js',
    'NestJS',
    'PostgreSQL',
    'Flutter',
    'Figma',
    'Git',
    'JavaScript',
    'Claude',
    'Gemini',
    'Codex',
    'MySQL',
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
  heroTitleLine2: 'PROPULSÉ PAR L’IA',
  heroSubtitle:
    'Je conçois des sites et applications pensés comme de vrais systèmes : solides, rapides et durables — propulsés par l’intelligence artificielle.',
  heroCtaPrimary: 'Démarrer un projet',
  heroCtaSecondary: 'Projets',
  homeBannerEyebrow: 'Savoir-faire · Pratique · IA',
  homeBannerTitle: 'Ancré en Afrique, livré aux standards mondiaux.',
  aboutIntroHeadline: 'Je suis Dominique SOULE, ingénieur logiciel (web & mobile) à Ouagadougou.',
  aboutIntroBody:
    'Je pense architecture système : avant de coder, je structure les données, les échanges et la sécurité pour que votre outil reste fiable en grandissant. Fervent utilisateur de l’IA, je combine Claude, Gemini et Codex pour livrer vite et proprement.',
  aboutBadges: [
    '✦ Architecture système',
    '✦ Combinaison d’outils IA',
    '✦ De la conception à la mise en ligne',
  ],
  contactEyebrow: 'Réponse sous 24h',
  contactHeading: 'Parlons de votre projet',
  contactSubtitle: 'Écrivez-moi directement sur WhatsApp ou par email.',
  contactWhatsappDesc:
    'Envoyez un message vocal ou écrit directement pour échanger sur votre besoin.',
  contactEmailDesc:
    'Idéal si vous souhaitez joindre un cahier des charges, des maquettes ou des documents.',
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
    id: 'farakanlabs',
    title: 'Farakan Labs',
    domain: 'farakanlabs.com',
    category: 'Site vitrine & IA',
    filterGroup: 'Sites & IA',
    year: '2026',
    summary:
      'Site vitrine moderne et espace de démonstration pour présenter les solutions d’intelligence artificielle du studio.',
    image: '/projects/farakanlabs.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Figma'],
    glowColor: 'rgba(217, 155, 38, 0.36)',
    url: 'https://farakanlabs.com',
    isFeatured: true,
    caseStudy: {
      role: 'Développement web (en équipe)',
      duration: '5 semaines',
      context:
        'Farakan Labs avait besoin d’un site clair et moderne pour expliquer ses projets en intelligence artificielle et convaincre de nouveaux clients.',
      architecture:
        'Un site très rapide à ouvrir, avec des animations fluides qui restent confortables sur tous les écrans et des démonstrations concrètes de leurs outils IA.',
    },
  },
  {
    id: 'afri-code',
    title: 'Afri-Code',
    domain: 'afri-code.pages.dev',
    category: 'Site vitrine & Agence',
    filterGroup: 'Sites & IA',
    year: '2026',
    summary:
      'Site vitrine pensé pour présenter des solutions numériques africaines aux entreprises, communautés et porteurs de projets.',
    image: '/projects/africode.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Figma'],
    glowColor: 'rgba(214, 40, 40, 0.34)',
    url: 'https://afri-code.pages.dev/',
    isFeatured: true,
    caseStudy: {
      role: 'Design & développement web (en équipe)',
      duration: '3 semaines',
      context:
        'Offrir à Afri-Code un site chaleureux, moderne et très rapide, fidèle à son identité africaine et facile à consulter partout.',
      architecture:
        'Design sur mesure, pages légères hébergées au plus près des visiteurs et bouton de prise de contact toujours accessible.',
    },
  },
  {
    id: 'teely',
    title: 'Teely',
    domain: 'teely.net',
    category: 'Site vitrine · Épargne',
    filterGroup: 'Paiement & Fintech',
    year: '2026',
    summary:
      'Site vitrine d’une application d’épargne, pensé pour présenter simplement le service et inciter au téléchargement.',
    image: '/projects/teely.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS'],
    glowColor: 'rgba(18, 49, 40, 0.42)',
    url: 'https://teely.net',
    isFeatured: true,
    caseStudy: {
      role: 'Développement du site web (en équipe)',
      duration: '5 semaines',
      context:
        'L’application d’épargne Teely avait besoin d’un site vitrine clair et rassurant pour expliquer son fonctionnement et convaincre de nouveaux utilisateurs dès la première visite.',
      architecture:
        'Un site léger, rapide à charger sur mobile et structuré autour d’un message simple : présentation des fonctionnalités clés, réponses aux questions courantes et accès direct à l’application.',
    },
  },
  {
    id: 'novasol-refonte',
    title: 'Novasol Afrique — Refonte',
    domain: 'refonte.novasolafrique.com',
    category: 'Site vitrine & Industrie',
    filterGroup: 'Sites & IA',
    year: '2025',
    summary:
      'Refonte complète du site d’approvisionnement minier et industriel avec catalogue clair et demande de devis simplifiée.',
    image: '/projects/novasol.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Figma', 'Laravel'],
    glowColor: 'rgba(200, 85, 45, 0.36)',
    url: 'https://refonte.novasolafrique.com',
    isFeatured: true,
    caseStudy: {
      role: 'Design & développement web (en équipe)',
      duration: '4 semaines',
      context:
        'L’ancien site était difficile à lire sur téléphone et demandait un long formulaire pour obtenir un devis, ce qui décourageait les visiteurs.',
      architecture:
        'Nouvelle mise en page lisible sur mobile, catalogue facile à parcourir et formulaire de devis simplifié qui guide le client étape par étape.',
    },
  },
  {
    id: 'pengme',
    title: 'PengMe',
    domain: 'pengme.net',
    category: 'Site web & Plateforme',
    filterGroup: 'Paiement & Fintech',
    year: '2026',
    summary:
      'Participation à la création du site web PengMe et aux tests de la plateforme pour fiabiliser les parcours utilisateurs.',
    image: '/projects/pengme.png',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS'],
    glowColor: 'rgba(217, 155, 38, 0.34)',
    url: 'https://pengme.net',
    caseStudy: {
      role: 'Site web & tests plateforme (en équipe)',
      duration: '10 semaines',
      context:
        'Présenter clairement PengMe à travers un site web lisible et s’assurer que la plateforme fonctionne sans accroc pour les utilisateurs au quotidien.',
      architecture:
        'Participation en équipe à la création du site web, puis intervention en tant que testeur sur la plateforme : vérification des parcours, remontée des bugs et validation des correctifs.',
    },
  },
  {
    id: 'erp-factures',
    title: 'FacturERP — Gestion de Factures',
    domain: 'Demander une démo',
    category: 'Logiciel de facturation',
    filterGroup: 'Logiciels & Apps',
    year: '2026',
    summary:
      'Logiciel complet pour créer vos devis et factures PDF, suivre les paiements et relancer automatiquement vos clients grâce à l’IA.',
    image: '/projects/erp-factures.jpg',
    stack: ['Angular', 'TypeScript', 'Laravel', 'PostgreSQL'],
    glowColor: 'rgba(214, 40, 40, 0.36)',
    url: '/contact',
    caseStudy: {
      role: 'Développement web & serveur (en équipe)',
      duration: '8 semaines',
      context:
        'Remplacer les fichiers Excel éparpillés par un seul outil fiable pour gérer les devis, les factures avec TVA (18 %), les paiements Mobile Money et les impayés.',
      architecture:
        'Un tableau de bord clair relié à une base de données sécurisée : génération automatique des factures PDF, rappels clients automatiques et assistant IA pour repérer les retards.',
    },
  },
  {
    id: 'outil-converter',
    title: 'Outil Converter',
    domain: 'Essayer l’outil',
    category: 'Outil Web & Images',
    filterGroup: 'Logiciels & Apps',
    year: '2026',
    summary:
      'Outil web de conversion et compression d’images (PNG, JPG, WebP) rapide, gratuit et 100 % privé dans le navigateur.',
    image: '/projects/outil-converter.jpg',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    glowColor: 'rgba(234, 88, 12, 0.36)',
    url: '/outil-converter',
    caseStudy: {
      role: 'Conception & développement (solo)',
      duration: '1 semaine',
      context:
        'Permettre à n’importe qui d’alléger et convertir plusieurs images en WebP, JPEG ou PNG en un clic, sans créer de compte et sans envoyer ses photos sur un serveur.',
      architecture:
        'Traitement 100 % local directement dans le navigateur : glisser-déposer par lot, réglage de qualité en direct, redimensionnement proportionnel et comparaison avant/après.',
    },
  },
  {
    id: 'just-agro-group',
    title: 'Just Agro Group',
    domain: 'justagrogroup.com',
    category: 'Agro-industrie & Site web',
    filterGroup: 'Sites & IA',
    year: '2026',
    summary:
      'Site web et espace client dédiés à la structuration, l’exploitation et la sécurisation de projets agricoles à grande échelle.',
    image: '/projects/justagrogroup.png',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Laravel'],
    glowColor: 'rgba(22, 163, 74, 0.34)',
    url: 'https://justagrogroup.com',
    caseStudy: {
      role: 'Conception & développement (solo)',
      duration: '5 semaines',
      context:
        'Offrir à Just Agro Group un site professionnel crédible et un espace dédié (« Mon Espace Just ») pour présenter son expertise agro-industrielle et rassurer partenaires et investisseurs.',
      architecture:
        'Site rapide et lisible sur mobile comme ordinateur, présentation claire des activités agricoles, prise de contact directe et espace client dédié au suivi des projets.',
    },
  },
];

export const TECH_STACK_CATEGORIES: TechStackCategory[] = [
  {
    id: 'front',
    label: 'Interface & Design',
    items: ['Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Figma'],
  },
  {
    id: 'back',
    label: 'Serveurs, Apps & Paiements',
    items: ['Laravel', 'PHP', 'Java', 'Node.js', 'NestJS', 'Flutter'],
  },
  {
    id: 'infra',
    label: 'IA, Bases de données & Outils',
    items: ['Claude', 'Gemini', 'Codex', 'PostgreSQL', 'Git', 'MySQL'],
  },
];

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'ia',
    index: '01',
    title: 'Livraison accélérée par l’IA',
    tagline: 'Claude · Gemini · Codex',
    description:
      'J’utilise et je combine au quotidien Claude, Gemini et Codex (code, design, automatisation) pour avancer plus vite et intégrer des fonctions utiles à vos projets.',
    previewImage: '/projects/farakanlabs.jpg',
    previewDomain: 'farakanlabs.com',
    deliverables: [
      'Prototypes rapides pour voir et tester votre idée très tôt',
      'Automatisation des tâches répétitives (relances, résumés, tri)',
      'Intégration d’outils IA pratiques directement dans vos sites et logiciels',
    ],
    stack: ['Claude', 'Gemini', 'Codex', 'TypeScript'],
  },
  {
    id: 'saas',
    index: '02',
    title: 'Architecture système & logiciels métier',
    tagline: 'Structure, données & sécurité',
    description:
      'Je conçois l’ensemble du système — interface, serveur, base de données et sécurité — pour des applications solides qui évoluent facilement avec votre activité.',
    previewImage: '/projects/teely.jpg',
    previewDomain: 'teely.net',
    deliverables: [
      'Organisation claire des données, des accès et des échanges entre modules',
      'Serveurs et bases de données pensés pour rester rapides en grandissant',
      'Espaces clients et tableaux de bord simples à prendre en main',
    ],
    stack: ['Angular', 'TypeScript', 'Laravel', 'PostgreSQL'],
  },
  {
    id: 'ecommerce',
    index: '03',
    title: 'Paiement en ligne & Mobile',
    tagline: 'Mobile Money & cartes',
    description:
      'Des boutiques, cagnottes et applications mobiles qui encaissent facilement par Mobile Money ou carte bancaire.',
    previewImage: '/projects/pengme.png',
    previewDomain: 'pengme.net',
    deliverables: [
      'Paiements Orange Money, Wave, Moov et cartes bancaires',
      'Parcours de paiement rapide en 2 étapes sur téléphone',
      'Suivi des commandes et reçus automatiques pour vos clients',
    ],
    stack: ['Laravel', 'PHP', 'PostgreSQL', 'Flutter'],
  },
  {
    id: 'vitrine',
    index: '04',
    title: 'Sites vitrines & refontes',
    tagline: 'Image de marque & clarté',
    description:
      'Un site moderne qui met votre activité en valeur, s’affiche vite sur téléphone et donne envie de vous contacter.',
    previewImage: '/projects/novasol.jpg',
    previewDomain: 'refonte.novasolafrique.com',
    deliverables: [
      'Design sur mesure, lisible sur smartphone et ordinateur',
      'Textes et parcours pensés pour générer plus de contacts',
      'Bonne visibilité sur Google dès la mise en ligne',
    ],
    stack: ['Angular', 'Tailwind CSS', 'Figma', 'TypeScript'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'On clarifie votre besoin',
    duration: 'Jours 1–2',
    summary:
      'On définit ensemble l’objectif, les fonctions prioritaires et un calendrier clair, sans réunions inutiles.',
    deliverable: 'Plan simple et planning daté',
    highlights: ['Objectifs clairs', 'Priorités validées', 'Planning daté'],
  },
  {
    number: '02',
    title: 'Architecture système & maquette',
    duration: 'Semaine 1',
    summary:
      'Avant de coder, je structure les données, les flux et le design pour poser des bases saines et éviter tout blocage par la suite.',
    deliverable: 'Schéma du système + design validé',
    highlights: ['Architecture claire', 'Base de données solide', 'Sécurité intégrée'],
  },
  {
    number: '03',
    title: 'Création rapide avec l’IA',
    duration: 'Chaque semaine',
    summary:
      'Je combine mon expertise technique et plusieurs outils IA pour avancer vite, avec un lien de démonstration pour suivre le projet en direct.',
    deliverable: 'Démos régulières en ligne',
    highlights: ['Avancement rapide', 'Code propre et vérifié', 'Tests automatiques'],
  },
  {
    number: '04',
    title: 'Mise en ligne et prise en main',
    duration: 'Lancement',
    summary:
      'Je mets votre site ou application en ligne, je vérifie tout et je vous montre comment l’utiliser facilement.',
    deliverable: 'Projet en ligne et clé en main',
    highlights: ['Rapide sur mobile', 'Guide simple', 'Suivi réactif'],
  },
];

export const PROJECT_TYPE_OPTIONS: ProjectTypeOption[] = [
  {
    key: 'saas',
    short: 'Logiciel / Web App',
    label: 'Logiciel ou application web',
    previewImage: '/projects/teely.jpg',
    previewDomain: 'teely.net',
  },
  {
    key: 'vitrine',
    short: 'Site vitrine',
    label: 'Site vitrine sur mesure',
    previewImage: '/projects/novasol.jpg',
    previewDomain: 'refonte.novasolafrique.com',
  },
  {
    key: 'ecommerce',
    short: 'Boutique en ligne',
    label: 'Boutique en ligne',
    previewImage: '/projects/erp-factures.jpg',
    previewDomain: 'erp-factures.app',
  },
  {
    key: 'mobile',
    short: 'App mobile',
    label: 'Application mobile / Fintech',
    previewImage: '/projects/pengme.png',
    previewDomain: 'pengme.net',
  },
  {
    key: 'ia',
    short: 'Automatisation / IA',
    label: 'Automatisation et outils IA',
    previewImage: '/projects/farakanlabs.jpg',
    previewDomain: 'farakanlabs.com',
  },
  {
    key: 'design',
    short: 'Refonte de site',
    label: 'Modernisation d’un site existant',
    previewImage: '/projects/africode.jpg',
    previewDomain: 'afri-code.pages.dev',
  },
];

export const PROJECT_NEED_OPTIONS: ProjectNeedOption[] = [
  { id: 'design', label: 'Design UI/UX & Maquettes' },
  { id: 'api', label: 'API & Base de données' },
  { id: 'payments', label: 'Paiements / Mobile Money' },
  { id: 'motion', label: 'Animations & Micro-interactions' },
  { id: 'seo', label: 'SEO & Performance SSR' },
  { id: 'ai', label: 'Assistant IA / Automatisation' },
];

export const TIMELINE_OPTIONS: TimelineOption[] = [
  { key: 'urgent', label: 'Urgent (< 2 sem.)', short: 'Urgent', estimate: 'Sprint express prioritaire' },
  { key: '1mois', label: '1 mois', short: '1 mois', estimate: 'Cadrage + première version solide' },
  { key: '2-3mois', label: '2–3 mois', short: '2-3 mois', estimate: 'Produit complet & finitions soignées' },
  { key: 'flexible', label: 'Flexible', short: 'Flexible', estimate: 'Planning adapté à vos jalons' },
];

export const BUDGET_OPTIONS: BudgetOption[] = [
  { key: 'starter', label: '< 1 500 €' },
  { key: 'growth', label: '1 500 – 4 000 €' },
  { key: 'scale', label: '4 000 – 10 000 €' },
  { key: 'custom', label: 'À définir ensemble' },
];
