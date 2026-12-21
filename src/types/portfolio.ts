export interface Link {
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  shortName: string;
  title: string;
  email: string;
  location: string;
  description: string;
  portrait: string | null;
  socials: Link[];
}

export interface EmploymentPeriod {
  start: string;
  end?: string;
}

export interface Experience {
  company: string;
  location: string;
  logo: string;
  period: EmploymentPeriod;
  current: boolean;
  context?: string;
  roles: {
    title: string;
    period: EmploymentPeriod;
    description: string;
    points: string[];
    tags: string[];
    caseStudy?: string;
  }[];
}

export interface EarlierExperience {
  company: string;
  location: string;
  logo: string;
  title: string;
  period: EmploymentPeriod;
  description: string;
  points: string[];
  tags: string[];
}

export interface ProjectImage {
  src: string;
  description: string;
}

interface ProjectDetails {
  slug: string;
  name: string;
  category: string;
  headline: string;
  summary: string;
  status: string;
  visual: 'nativo' | 'linkseek' | 'proxy' | 'agents';
  images: ProjectImage[];
  featured: boolean;
  tags: string[];
  links: Link[];
  sourceNote: string;
  overview: string;
  decisions: { title: string; text: string }[];
}

export type Project = ProjectDetails & (
  | { format?: undefined; howItWorks: string[] }
  | { format: 'case-study'; problem: string; contributions: string[]; outcome: string; next: string }
);

export type ProductStage = 'available' | 'beta' | 'early';

export interface Product {
  name: string;
  kind: string;
  stage: ProductStage;
  description: string;
  stack: string[];
  website?: string;
  source?: string;
  /** May be empty: the card then shows `icon` in a placeholder frame. */
  images: ProjectImage[];
  icon?: string;
}

export interface AdditionalWork {
  name: string;
  description: string;
  tag: string;
  url?: string;
}

export interface PullRequest {
  number: number;
  summary: string;
  state: 'merged' | 'open' | 'closed';
}

export interface OpenSourceContribution {
  project: string;
  /** GitHub `owner/name`; the repository and pull request URLs are derived from it. */
  repo: string;
  about: string;
  logo: string;
  pulls: PullRequest[];
}
