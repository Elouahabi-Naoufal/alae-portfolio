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
  title: string;
  category: string;
  period: string;
  description: string;
  bullets: string[];
  tech: string[];
  featured: boolean;
  link: string;
  repo: string;
  order: number;
}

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
}

export interface Language {
  name: string;
  level: string;
  order: number;
}

export interface PortfolioContent {
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  certifications: Certification[];
  languages: Language[];
}
