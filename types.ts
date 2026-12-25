// Type definitions for the portfolio website

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'design' | 'backend' | 'frontend' | 'qa';
  bio: string;
  skills: string[];
  image: string;
  social?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  /** One-line business benefit for cards. Not a tech label. */
  outcome?: string;
  /** Qualitative business impact. Never a made-up number. */
  impact?: string;
  /**
   * Optional real client metric. Leave undefined until Hasib has a verified figure.
   * Do not render a placeholder number on the live site.
   */
  metric?: string;
  image: string;
  gallery?: string[];
  /** "game" is Gulpy's stage. "phone" is a device mockup for an app concept. "design" is a Figma case study. */
  layout?: "site" | "game" | "phone" | "design";
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  link?: string;
  role?: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  image?: string;
  date?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  tagline: string;
  icon: string;
  color: string;
  accentColor: string;
  features: string[];
  longDescription?: string;
  benefits?: string[];
  process?: { step: string; description: string }[];
  technologies?: string[];
  deliverables?: string[];
}

export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface Technology {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'cloud';
}
