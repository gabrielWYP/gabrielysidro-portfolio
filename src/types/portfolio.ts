export const SECTION_IDS = ['overview', 'experience', 'projects', 'credentials', 'contact'] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export type Locale = 'en' | 'es';

export interface LocalizedText {
  en: string;
  es: string;
}

export type ProjectCategory = 'ml-vision' | 'quant-data' | 'agents-ai' | 'k3s-infra';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  category: ProjectCategory;
  status: 'LIVE' | 'RESEARCH' | 'INFRA';
  year: string;
  badge?: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  architecture: string[];
  metrics: ProjectMetric[];
  stack: string[];
  liveUrl?: string;
  liveHost?: string;
  repoUrl?: string;
  repoPrivate?: boolean;
  highlightColor: 'acid' | 'phosphor';
}

export interface ExperienceItem {
  id: string;
  company: string;
  client?: string;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  domain: string;
  problem: LocalizedText;
  architecture: LocalizedText;
  impact: {
    metric: string;
    detail: LocalizedText;
  }[];
  stack: string[];
}

export interface CertificationItem {
  id: string;
  provider: 'AWS' | 'OCI' | 'AI / GPU';
  name: string;
  issued: string;
  credentialUrl: string;
  featured?: boolean;
}

export interface SkillNode {
  id: string;
  name: string;
  layer: 'data-cloud' | 'ml-llmops' | 'agents-backend' | 'k8s-iac';
  proofRefs: string[];
}
