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
  architecture: string;
  role: string;
  duration: string;
}

export interface DeckProject {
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
  caseStudy: ProjectCaseStudy;
}

export interface ExpertisePillar {
  id: ProjectTypeKey;
  index: string;
  title: string;
  tagline: string;
  description: string;
  previewImage: string;
  previewDomain: string;
  deliverables: string[];
  stack: string[];
}

export interface TechStackCategory {
  id: string;
  label: string;
  items: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
  highlights: string[];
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
  whatsappUrl: string;
  copyright: string;
  heroWords: HeroWordToken[];
  proofChips: ProofChip[];
  techStack: string[];
  socials: SocialLinkItem[];
}
