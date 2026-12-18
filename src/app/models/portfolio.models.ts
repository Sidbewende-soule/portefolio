export type ProjectTypeKey = 'saas' | 'vitrine' | 'ecommerce' | 'mobile' | 'ia' | 'design';

export type ProjectFilterGroup = 'Tous' | 'Logiciels & Apps' | 'Paiement & Fintech' | 'Sites & IA';

export type TimelineKey = 'urgent' | '1mois' | '2-3mois' | 'flexible';

export type BudgetKey = 'starter' | 'growth' | 'scale' | 'custom';

export interface HeroWordToken {
  text: string;
  em?: boolean;
}

export interface ProofChip {
  key: string;
  value: string;
  label: string;
  short: string;
  target: string;
}

export interface ProjectCaseStudy {
  context: string;
  problem?: string;
  architecture: string;
  features?: string[];
  outcomes?: string[];
  role: string;
  duration: string;
  statusNote?: string;
}

export interface DeckProject {
  dbId?: number;
  id: string;
  title: string;
  domain: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'Tous'>;
  year: string;
  summary: string;
  image: string;
  stack: string[];
  glowColor: string;
  url: string;
  sortOrder?: number;
  isFeatured?: boolean;
  isPublished?: boolean;
  caseStudy: ProjectCaseStudy;
}

export interface ExpertisePillar {
  dbId?: number;
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  previewImage: string;
  previewDomain: string;
  deliverables: string[];
  stack: string[];
  sortOrder?: number;
}

export interface TechStackCategory {
  id: string;
  label: string;
  description?: string;
  items: string[];
}

export interface ProcessStep {
  dbId?: number;
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
  highlights: string[];
  sortOrder?: number;
}

export interface ProjectTypeOption {
  key: ProjectTypeKey;
  short: string;
  label: string;
  previewImage: string;
  previewDomain: string;
}

export interface ProjectNeedOption {
  id: string;
  label: string;
}

export interface TimelineOption {
  key: TimelineKey;
  label: string;
  short: string;
  estimate: string;
}

export interface BudgetOption {
  key: BudgetKey;
  label: string;
}

export interface SocialLinkItem {
  key: string;
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'x' | 'youtube';
}

export interface PortfolioProfile {
  brand: string;
  wordmark: string;
  firstName: string;
  fullName: string;
  role: string;
  location: string;
  availability: string;
  bio: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay?: string;
  whatsappUrl: string;
  copyright: string;
  portraitImage?: string;
  heroWords?: HeroWordToken[];
  proofChips?: ProofChip[];
  techStack: string[];
  socials: SocialLinkItem[];
}

export interface SiteCopy {
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  homeBannerEyebrow: string;
  homeBannerTitle: string;
  aboutIntroHeadline: string;
  aboutIntroBody: string;
  aboutBadges: string[];
  contactEyebrow: string;
  contactHeading: string;
  contactSubtitle: string;
  contactWhatsappDesc: string;
  contactEmailDesc: string;
  contactAvailabilityNote: string;
}

export interface PortfolioPayload {
  profile: PortfolioProfile;
  siteCopy: SiteCopy;
  techStackCategories: TechStackCategory[];
  projects: DeckProject[];
  expertisePillars: ExpertisePillar[];
  processSteps: ProcessStep[];
  projectFilters?: ProjectFilterGroup[];
  updatedAt?: string | null;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  is_admin: boolean;
}

export interface AuthLoginResponse {
  token: string;
  expires_at: string;
  user: AdminUser;
}
