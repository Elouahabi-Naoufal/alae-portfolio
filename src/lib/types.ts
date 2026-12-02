export interface Profile {
  name: string;
  title: string;
  tagline: string;
  availability: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  /** Paragraphs separated by a blank line (\n\n). */
  summary: string;
  softSkills: string[];
  /** Optional image URL (left empty until provided). */
  photo: string;
  /** SEO metadata for the portrait, editable in PocketBase. */
  photoAlt: string;
  photoTitle: string;
  photoCaption: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  current: boolean;
  order: number;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  org: string;
  period: string;
  summary: string;
  context: string;
  description: string;
  bullets: string[];
  architecture: string;
  features: string[];
  metrics: string[];
  approach: { title: string; body: string }[];
  tech: string[];
  featured: boolean;
  published: boolean;
  link: string;
  repo: string;
  github: string;
  order: number;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  category: string;
  readingTime: string;
  publishedAt: string;
  seoTitle: string;
  seoDescription: string;
  projectSlug: string;
}

export type CvFiles = { en?: string; fr?: string };

export interface SkillGroup {
  category: string;
  items: string[];
  order: number;
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  details: string;
  order: number;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  order: number;
  pdf?: string;
}

export interface Language {
  name: string;
  level: string;
  order: number;
}

/** Colour tokens editable from the `settings` collection. */
export type ThemeColors = {
  primary: string;
  accent: string;
  bg: string;
  fg: string;
  muted: string;
  surface: string;
  border: string;
};

export type Settings = {
  siteName: string;
  seoTitle: string;
  seoDescription: string;
  footerNote: string;
  copyright: string;
  themeDefault: "system" | "light" | "dark";
  logo?: string;
  favicon?: string;
  ogImage?: string;
  light: ThemeColors;
  dark: ThemeColors;
};

export type NavItem = {
  id: string;
  area: "header" | "footer";
  group: string;
  label: string;
  href: string;
  order: number;
  visible: boolean;
  variant: "link" | "button";
  external: boolean;
};

export type Page = {
  key: string;
  path: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  body: string;
  seoTitle: string;
  seoDescription: string;
  ogImage?: string;
  published: boolean;
};

export type SectionItem = {
  group?: string;
  title?: string;
  text?: string;
  label?: string;
  value?: string;
  href?: string;
  src?: string;
  alt?: string;
};

/** `builtin` renders the component registered for `key`; other types render a content block. */
export type SectionType = "builtin" | "text" | "quote" | "stats" | "gallery" | "cta" | "list";

/** One editable section of a page: copy, order, visibility and optional items. */
export type Section = {
  id: string;
  page: string;
  key: string;
  type: SectionType;
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  items: SectionItem[];
  order: number;
  visible: boolean;
  published: boolean;
};

export interface PortfolioContent {
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  articles: Article[];
  cvs: CvFiles;
  skills: SkillGroup[];
  education: Education[];
  certifications: Certification[];
  languages: Language[];
  settings: Settings;
  navigation: NavItem[];
  pages: Page[];
  sections: Section[];
}
