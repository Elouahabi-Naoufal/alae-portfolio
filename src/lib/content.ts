import fallbackJson from "@/content/fallback.json";
import { fileUrl, pb } from "./pocketbase";
import type {
  Certification,
  Education,
  Experience,
  Language,
  PortfolioContent,
  Profile,
  Project,
  SkillGroup,
} from "./types";

const FALLBACK = fallbackJson as PortfolioContent;

/* ── coercion helpers (PocketBase records are loosely typed) ────── */
const str = (v: unknown, d = ""): string => (typeof v === "string" ? v : d);
const num = (v: unknown, d = 0): number => (typeof v === "number" ? v : Number.isFinite(Number(v)) ? Number(v) : d);
const bool = (v: unknown, d = false): boolean => (typeof v === "boolean" ? v : d);
const arr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

type Rec = Record<string, unknown>;

async function fetchAll(collection: string, sort = "order"): Promise<Rec[]> {
  const records = await pb.collection(collection).getFullList({ sort, requestKey: null });
  return records as unknown as Rec[];
}

function mapProfile(r: Rec): Profile {
  return {
    name: str(r.name),
    title: str(r.title),
    tagline: str(r.tagline),
    availability: str(r.availability),
    location: str(r.location),
    email: str(r.email),
    phone: str(r.phone),
    github: str(r.github),
    linkedin: str(r.linkedin),
    summary: str(r.summary),
    softSkills: arr(r.softSkills),
    photo: r.photo ? fileUrl(r as never, str(r.photo)) : "",
  };
}

const mapExperience = (r: Rec): Experience => ({
  company: str(r.company),
  role: str(r.role),
  period: str(r.period),
  location: str(r.location),
  bullets: arr(r.bullets),
  current: bool(r.current),
  order: num(r.order),
});

const mapProject = (r: Rec): Project => ({
  title: str(r.title),
  category: str(r.category),
  period: str(r.period),
  description: str(r.description),
  bullets: arr(r.bullets),
  tech: arr(r.tech),
  featured: bool(r.featured),
  link: str(r.link),
  repo: str(r.repo),
  order: num(r.order),
});

const mapSkill = (r: Rec): SkillGroup => ({
  category: str(r.category),
  items: arr(r.items),
  order: num(r.order),
});

const mapEducation = (r: Rec): Education => ({
  school: str(r.school),
  degree: str(r.degree),
  period: str(r.period),
  details: str(r.details),
  order: num(r.order),
});

const mapCertification = (r: Rec): Certification => ({
  name: str(r.name),
  issuer: str(r.issuer),
  year: str(r.year),
  order: num(r.order),
});

const mapLanguage = (r: Rec): Language => ({
  name: str(r.name),
  level: str(r.level),
  order: num(r.order),
});

export interface LoadResult {
  content: PortfolioContent;
  source: "pocketbase" | "fallback";
}

/**
 * Load the whole portfolio from PocketBase. If the backend is unreachable
 * (or the profile collection is empty), fall back to the bundled snapshot so
 * the site never renders empty.
 */
export async function loadPortfolio(): Promise<LoadResult> {
  try {
    const profiles = await pb.collection("profile").getFullList({ requestKey: null });
    if (!profiles.length) throw new Error("profile collection is empty");

    const [experience, projects, skills, education, certifications, languages] = await Promise.all([
      fetchAll("experience"),
      fetchAll("projects"),
      fetchAll("skills"),
      fetchAll("education"),
      fetchAll("certifications"),
      fetchAll("languages"),
    ]);

    return {
      source: "pocketbase",
      content: {
        profile: mapProfile(profiles[0] as unknown as Rec),
        experience: experience.map(mapExperience),
        projects: projects.map(mapProject),
        skills: skills.map(mapSkill),
        education: education.map(mapEducation),
        certifications: certifications.map(mapCertification),
        languages: languages.map(mapLanguage),
      },
    };
  } catch (error) {
    console.warn("[content] PocketBase unavailable — using bundled fallback snapshot.", error);
    return { content: FALLBACK, source: "fallback" };
  }
}
