export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface PillFeature {
  id: string;
  title: string;
  icon: string;
}

export interface AudienceTab {
  id: string;
  label: string;
  title?: string;
  description?: string;
  tagline?: string;
}

export interface BentoFeature {
  id: string;
  tag: string;
  title: string;
  description: string;
  badge?: string;
  variant: 'large' | 'card' | 'wide';
}

export interface PersonaFeature {
  id: string;
  name: string;
  description: string;
  quote: string;
  statValue: string;
  statLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  role: string;
  avatar: string;
  title: string;
  content: string;
  rating: number;
  date: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaVariant: 'primary' | 'outline';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface HowItWorksStep {
  number: number;
  title: string;
  description: string;
  badge: string;
  details: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export interface SiteMetadata {
  name: string;
  tagline: string;
  description: string;
  year: number;
}
