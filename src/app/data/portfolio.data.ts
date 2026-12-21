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
      value: '9',
      label: 'projets livrés (solo & équipe)',
      short: '9 projets livrés',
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
    title: 'Système de Gestion de Factures',
    domain: 'Demander une démo',
    category: 'Logiciel métier · Gestion commerciale',
    filterGroup: 'Logiciels & Apps',
    year: '2026',
    summary:
      'Logiciel métier de gestion des ventes et de trésorerie : catalogue produits, clients, devis/proformas, bons de commande, bordereaux de livraison et suivi des comptes (banque, Mobile Money, espèces).',
    image: '/projects/erp-factures.jpg',
    stack: [],
    glowColor: 'rgba(214, 40, 40, 0.36)',
    url: '/contact',
    isFeatured: true,
    caseStudy: {
      role: 'Conception & développement produit (en équipe)',
      duration: '8 semaines',
      statusNote:
        'Produit métier & démonstration — les montants et tableaux de bord visibles sur l’aperçu reposent sur des données de démonstration.',
      context:
        'De nombreuses PME commerciales gèrent encore leur catalogue produits, leurs proformas, leurs bons de commande, leurs livraisons et leurs encaissements sur des tableurs dispersés, ce qui complique le suivi quotidien de la trésorerie.',
      problem:
        'Centraliser dans un seul espace clair tout le cycle commercial — clients, catalogue, devis/proformas, bons de commande clients, bordereaux de livraison — tout en offrant une vision immédiate du solde global, des recettes et des dépenses.',
      architecture:
        'Conception d’un tableau de bord opérationnel pensé pour une prise en main rapide : accès direct aux actions clés (nouvelle proforma, ajout client), filtrage mensuel des flux financiers et répartition lisible de la trésorerie entre comptes bancaires, Mobile Money et espèces.',
      features: [
        'Tableau de bord de pilotage avec solde global, recettes du mois, dépenses et courbe des flux financiers',
        'Gestion complète du cycle de vente : catalogue produits, catégories, clients, devis/proformas, BC clients et bordereaux de livraison',
        'Suivi multi-comptes regroupant banque, Mobile Money et espèces avec statistiques dédiées',
        'Parcours de démarrage guidé et filtres par période pour faciliter l’usage au quotidien',
      ],
      outcomes: [
        'Interface de gestion commerciale démontrable couvrant le suivi des ventes et de la trésorerie en un coup d’œil',
        'Réduction des erreurs de suivi grâce à la centralisation des documents commerciaux et des encaissements',
        'Enseignement clé : afficher dès l’accueil le solde global, les flux récents et les actions rapides accélère fortement l’adoption par les équipes',
      ],
    },
  },
  {
    id: 'pengme',
    title: 'PengMe',
    domain: 'pengme.net',
    category: 'Fintech · Avance sur salaire',
    filterGroup: 'Paiement & Fintech',
    year: '2026',
    summary:
      'Création du site vitrine PengMe (services financiers d’urgence et avance sur salaire par Mobile Money) et participation à la consolidation de la version web ainsi que de l’application mobile.',
    image: '/projects/pengme.webp',
    stack: [],
    glowColor: 'rgba(217, 155, 38, 0.34)',
    url: 'https://pengme.net',
    isFeatured: true,
    caseStudy: {
      role: 'Site web, consolidation web & mobile (en équipe)',
      duration: '10 semaines',
      context:
        'PengMe permet aux salariés d’entreprises partenaires d’accéder simplement et discrètement à une avance sur salaire par Mobile Money, sans alourdir la gestion RH ni mobiliser la trésorerie de l’employeur.',
      problem:
        'Présenter clairement la promesse aux deux audiences (Entreprises et Salariés) sur le site vitrine tout en consolidant la fiabilité des parcours sur la version web et l’application mobile.',
      architecture:
        'Intervention complète en équipe sur 10 semaines : réalisation du site vitrine (parcours Entreprises, expérience Salarié, preuves de réassurance), puis contribution active à la consolidation de la version web du projet et de l’application mobile à travers la vérification des parcours clés et la validation des correctifs.',
      features: [
        'Création du site vitrine avec parcours distincts « Équiper mon entreprise » et « Découvrir l’expérience salarié »',
        'Mise en avant des éléments de confiance : service encadré, versement Mobile Money sans compte bancaire, application disponible sur Google Play',
        'Participation à la consolidation de la version web du produit : fiabilisation des écrans et des parcours utilisateurs',
        'Participation à la consolidation de l’application mobile : vérification des fonctionnalités clés, remontée des anomalies et contrôle de non-régression',
      ],
      outcomes: [
        'Site publié sur pengme.net et version web comme application mobile consolidées avant diffusion élargie',
        'Expérience plus fluide et plus fiable sur l’ensemble des points de contact (site vitrine, web et mobile)',
        'Enseignement clé : intervenir à la fois sur la vitrine et sur la consolidation web/mobile garantit une vraie cohérence entre la promesse affichée et l’usage réel',
      ],
    },
  },
  {
    id: 'teely',
    title: 'Teely',
    domain: 'teely.net',
    category: 'Site produit · Épargne & Tontines',
    filterGroup: 'Paiement & Fintech',
    year: '2026',
    summary:
      'Site produit de l’application d’épargne Teely (coffres d’épargne, tontines entre proches et cagnottes solidaires via Mobile Money dès 500 F) et participation aux tests des fonctionnalités de l’application mobile.',
    image: '/projects/teely.jpg',
    stack: [],
    glowColor: 'rgba(18, 49, 40, 0.42)',
    url: 'https://teely.net',
    isFeatured: true,
    caseStudy: {
      role: 'Site web & testeur application mobile (en équipe)',
      duration: '5 semaines',
      context:
        'Teely propose d’épargner sans stress et de vivre sans dette grâce aux coffres d’épargne, tontines entre proches et cagnottes solidaires depuis Mobile Money. Le projet demandait à la fois une vitrine claire et des tests approfondis des parcours sur mobile.',
      problem:
        'Expliquer simplement les différents usages (coffres, tontines, cagnottes dès 500 F) pour encourager le téléchargement, tout en vérifiant la bonne tenue des différentes fonctionnalités directement dans l’application mobile.',
      architecture:
        'Double contribution en équipe : développement du site produit pensé d’abord pour le mobile (Avantages, FAQ, téléchargement Android & iOS) et participation en tant que testeur sur les différentes fonctionnalités de l’application mobile pour vérifier les parcours utilisateurs et remonter les points d’amélioration.',
      features: [
        'Présentation claire des trois usages clés : coffres d’épargne, tontines entre proches et cagnottes solidaires via Mobile Money',
        'Sections Avantages et FAQ conçues pour lever les questions courantes avant inscription',
        'Appels à l’action directs pour rejoindre une tontine ou télécharger l’application sur mobile',
        'Campagne de tests sur les différentes fonctionnalités de l’application mobile pour fiabiliser l’expérience utilisateur',
      ],
      outcomes: [
        'Site produit déployé sur teely.net avec un parcours lisible sur smartphone et ordinateur',
        'Parcours mobiles vérifiés et consolidés grâce aux retours de tests sur les fonctionnalités clés',
        'Enseignement clé : tester soi-même l’application mobile permet de concevoir un site produit beaucoup plus juste et rassurant pour les futurs utilisateurs',
      ],
    },
  },
  {
    id: 'farakanlabs',
    title: 'Farakan Labs',
    domain: 'farakanlabs.com',
    category: 'Studio numérique · Site vitrine',
    filterGroup: 'Sites & IA',
    year: '2026',
    summary:
      'Site vitrine immersif conçu pour présenter la vision et les solutions numériques utiles, inclusives et ancrées dans les réalités africaines du studio Farakan Labs.',
    image: '/projects/farakanlabs.jpg',
    stack: [],
    glowColor: 'rgba(217, 155, 38, 0.36)',
    url: 'https://farakanlabs.com',
    isFeatured: true,
    caseStudy: {
      role: 'Développement web (en équipe)',
      duration: '5 semaines',
      context:
        'Farakan Labs souhaitait affirmer son identité de studio numérique avec une vitrine forte, capable de traduire sa mission : concevoir des solutions utiles, inclusives et adaptées aux réalités africaines.',
      problem:
        'Allier une direction artistique sombre et marquante à une navigation simple et directe vers les solutions du studio et la prise de contact, tout en restant fluide sur mobile.',
      architecture:
        'Conception et intégration en équipe d’une vitrine éditoriale au contraste soigné : entrée visuelle forte dès le premier écran, navigation épurée (Accueil, Nos solutions, À propos) et bouton de contact accessible en permanence.',
      features: [
        'Mise en scène éditoriale affirmée reflétant l’identité africaine contemporaine du studio',
        'Présentation structurée des solutions numériques et de la démarche de Farakan Labs',
        'Navigation claire et épurée avec accès direct à la prise de contact',
        'Expérience responsive fluide pensée pour les écrans mobiles comme grands formats',
      ],
      outcomes: [
        'Plateforme mise en ligne sur farakanlabs.com dans le calendrier prévu (5 semaines)',
        'Positionnement de marque immédiatement identifiable dès le premier écran',
        'Enseignement clé : un message court adossé à une identité visuelle forte marque bien plus qu’une page surchargée de texte',
      ],
    },
  },
  {
    id: 'afri-code',
    title: 'Afri-Code',
    domain: 'afri-code.pages.dev',
    category: 'Agence digitale · Site vitrine',
    filterGroup: 'Sites & IA',
    year: '2026',
    summary:
      'Site vitrine lumineux et chaleureux présentant les solutions digitales d’Afri-Code pour accompagner les entreprises, communautés et talents africains.',
    image: '/projects/africode.jpg',
    stack: [],
    glowColor: 'rgba(214, 40, 40, 0.34)',
    url: 'https://afri-code.pages.dev/',
    isFeatured: false,
    caseStudy: {
      role: 'Design & développement web (en équipe)',
      duration: '3 semaines',
      context:
        'Afri-Code avait besoin d’une présence en ligne accueillante et professionnelle pour aider les entreprises, communautés et talents africains à donner à leur activité l’image numérique qu’elle mérite.',
      problem:
        'Trouver le juste équilibre entre une identité culturelle africaine chaleureuse et une interface d’agence digitale moderne, lisible et rapide à parcourir.',
      architecture:
        'Co-conception des écrans et intégration en équipe autour d’une palette lumineuse aux accents orange : message d’accroche direct, accès immédiat aux services et parcours orienté prise de contact.',
      features: [
        'Direction artistique chaleureuse mêlant repères culturels africains et codes visuels contemporains',
        'Navigation simple (Accueil, À propos, Nos Services) avec double appel à l’action dès l’ouverture',
        'Accès permanent à la prise de contact depuis l’en-tête et les sections clés',
        'Affichage rapide et lisible sur mobile comme sur ordinateur',
      ],
      outcomes: [
        'Livraison complète en 3 semaines, aujourd’hui en ligne sur afri-code.pages.dev',
        'Image de marque distincte, humaine et immédiatement différenciante face aux sites génériques',
        'Enseignement clé : la clarté du contraste et la retenue graphique renforcent l’aspect haut de gamme',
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
      'Plateforme institutionnelle et portail « Espace Just » conçus en solo pour présenter l’ingénierie agronomique de Just Agro Group aux propriétaires fonciers et partenaires industriels.',
    image: '/projects/justagrogroup.webp',
    stack: [],
    glowColor: 'rgba(22, 163, 74, 0.34)',
    url: 'https://justagrogroup.com',
    isFeatured: false,
    caseStudy: {
      role: 'Conception & développement (solo)',
      duration: '5 semaines',
      context:
        'Just Agro Group accompagne deux profils distincts — les propriétaires fonciers souhaitant valoriser leurs terres et les partenaires industriels — grâce à une ingénierie agronomique moderne.',
      problem:
        'Réunir dans un même site crédible un discours adapté à chaque cible (propriétaires fonciers / partenaires industriels), la présentation des pôles et processus, et un accès dédié « Espace Just ».',
      architecture:
        'Conception et réalisation complètes en autonomie : sélecteur de profil dès l’accueil, navigation complète (Nos pôles, Processus, Réalisations, Actualités), contact téléphonique rapide et accès direct à l’Espace Just.',
      features: [
        'Double entrée dédiée dès l’accueil pour les propriétaires fonciers et les partenaires industriels',
        'Présentation structurée des pôles d’activité, du processus opérationnel, des réalisations et actualités',
        'Portail dédié « Espace Just » pour le suivi des dossiers et échanges clients',
        'Mise en page responsive avec point de contact rapide accessible sur mobile',
      ],
      outcomes: [
        'Livraison complète en autonomie de la conception à la mise en ligne sur justagrogroup.com',
        'Parcours clarifié pour deux audiences aux attentes différentes sans alourdir la navigation',
      ],
    },
  },
  {
    id: 'novasol-refonte',
    title: 'Novasol Afrique — Refonte',
    domain: 'refonte.novasolafrique.com',
    category: 'Approvisionnement minier & Catalogue',
    filterGroup: 'Sites & IA',
    year: '2025',
    summary:
      'Refonte du site de Novasol Afrique, partenaire de référence pour l’approvisionnement minier : gamme produits structurée, catalogue téléchargeable et demande de devis directe.',
    image: '/projects/novasol.jpg',
    stack: [],
    glowColor: 'rgba(200, 85, 45, 0.36)',
    url: 'https://refonte.novasolafrique.com',
    isFeatured: false,
    caseStudy: {
      role: 'Design & développement web (en équipe)',
      duration: '4 semaines',
      context:
        'Novasol Afrique (« We master supply ») accompagne les acteurs du secteur minier dans leur approvisionnement, mais son ancien site ne reflétait plus son envergure industrielle et freinait les demandes de devis.',
      problem:
        'Donner une image industrielle forte et professionnelle, rendre la gamme produits facilement consultable sur mobile et simplifier l’accès au catalogue ainsi qu’à la demande de devis.',
      architecture:
        'Refonte complète de l’interface en équipe : visuel métier à fort impact dès l’ouverture, bouton « Demander un devis » immédiatement visible, accès direct au téléchargement du catalogue et navigation claire par gammes produits.',
      features: [
        'Mise en avant immédiate du positionnement minier et du bouton « Demander un devis »',
        'Catalogue produits restructuré avec téléchargement direct du catalogue complet depuis l’en-tête',
        'Interface lisible et adaptée aux décideurs achats et équipes terrain sur mobile',
      ],
      outcomes: [
        'Nouvelle version livrée en 4 semaines sur refonte.novasolafrique.com',
        'Accès au catalogue et parcours de demande de devis nettement plus directs que sur l’ancienne version',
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
      'Outil web gratuit pour alléger et convertir ses images par lot (WebP, JPEG, PNG) directement dans le navigateur, sans perte de netteté et sans envoi sur serveur.',
    image: '/projects/outil-converter.jpg',
    stack: [],
    glowColor: 'rgba(234, 88, 12, 0.36)',
    url: '/outil-converter',
    isFeatured: false,
    caseStudy: {
      role: 'Conception & développement (solo)',
      duration: '1 semaine',
      context:
        'Beaucoup d’utilisateurs et d’équipes web ont besoin d’alléger rapidement leurs images en WebP, JPEG ou PNG sans créer de compte ni envoyer leurs fichiers privés sur un serveur tiers.',
      problem:
        'Offrir une conversion par lot rapide, intuitive et 100 % locale permettant de visualiser instantanément le poids économisé et le rendu avant/après.',
      architecture:
        'Application web autonome conçue pour fonctionner entièrement dans le navigateur : sélection du format de sortie, curseur de qualité en direct, traitement de plusieurs images à la fois et téléchargement groupé.',
      features: [
        'Conversion et compression par lot vers WebP, JPEG ou PNG sans aucun envoi sur serveur',
        'Réglage en direct de la qualité, suivi du pourcentage économisé et du gain total en Mo',
        'Comparaison avant/après avec dimensions et poids de chaque image, puis téléchargement groupé',
      ],
      outcomes: [
        'Outil directement testable sur ce portfolio (/outil-converter)',
        'Démonstration concrète d’un utilitaire rapide, ergonomique et respectueux de la confidentialité des fichiers',
      ],
    },
  },
  {
    id: 'cahier-de-texte',
    title: 'Gestion de Cahiers de Texte',
    domain: 'Demander une démo',
    category: 'Logiciel scolaire · Suivi pédagogique',
    filterGroup: 'Logiciels & Apps',
    year: '2026',
    summary:
      'Application de gestion informatisée des cahiers de texte scolaires permettant aux enseignants de saisir leurs séances et à la direction de suivre l’avancement pédagogique en temps réel.',
    image: '/projects/cahier-de-texte.jpg',
    stack: [],
    glowColor: 'rgba(234, 88, 12, 0.36)',
    url: '/contact',
    isFeatured: false,
    caseStudy: {
      role: 'Conception & développement (solo)',
      duration: '6 semaines',
      statusNote:
        'Produit métier & démonstration — les séances et indicateurs visibles sur l’aperçu reposent sur des données de démonstration.',
      context:
        'Dans de nombreux établissements scolaires, les cahiers de texte papier se perdent, s’abîment ou restent difficiles à contrôler régulièrement, ce qui complique le suivi de l’avancement des programmes par la direction.',
      problem:
        'Digitaliser simplement la tenue des cahiers de texte par classe et par matière, tout en offrant à l’administration un tableau de bord clair pour suivre le taux de remplissage, consulter les dernières séances saisies et valider les cahiers.',
      architecture:
        'Conception en autonomie d’une interface claire et structurée autour du quotidien scolaire : navigation directe (Cahiers de texte, Classes & Matières, Enseignants, Emploi du temps, Rapports & Validation), filtrage par année scolaire et indicateurs immédiats sur les séances enregistrées et les cahiers à vérifier.',
      features: [
        'Saisie rapide des séances de cours par classe, matière et enseignant avec historique consultable à tout moment',
        'Tableau de bord de suivi pédagogique : séances enregistrées, taux de remplissage et cahiers en attente de validation',
        'Gestion centralisée des classes, matières, enseignants et emplois du temps par année scolaire',
        'Circuit de validation par la direction et génération de rapports de suivi pédagogique',
      ],
      outcomes: [
        'Solution complète conçue en solo pour remplacer durablement les cahiers de texte papier dans les écoles',
        'Visibilité instantanée pour l’administration sur l’avancement des cours et les validations à effectuer',
        'Enseignement clé : rendre la saisie d’une séance aussi rapide que sur papier est indispensable pour l’adhésion quotidienne des enseignants',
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
    previewDomain: '',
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
    previewDomain: '',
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
    previewDomain: '',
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
    previewDomain: '',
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
    previewDomain: '',
  },
  {
    key: 'mobile',
    short: 'App Web / Mobile',
    label: 'Application web, mobile ou paiements',
    previewImage: '/projects/pengme.webp',
    previewDomain: '',
  },
  {
    key: 'ia',
    short: 'Automatisation & IA',
    label: 'Automatisation ou intégration IA',
    previewImage: '/projects/farakanlabs.jpg',
    previewDomain: '',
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
