import fallbackJson from "@/content/fallback.json";
import { fileUrl, pb } from "./pocketbase";
import type {
  Article,
  Certification,
  CvFiles,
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
const num = (v: unknown, d = 0): number =>
  typeof v === "number" ? v : Number.isFinite(Number(v)) ? Number(v) : d;
const bool = (v: unknown, d = false): boolean => (typeof v === "boolean" ? v : d);
const arr = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

type Rec = Record<string, unknown> & { id: string; collectionId?: string };

async function fetchAll(collection: string, sort = "order"): Promise<Rec[]> {
  try {
    const records = await pb.collection(collection).getFullList({ sort, requestKey: null });
    return records as unknown as Rec[];
  } catch (error) {
    // A single bad collection must not blank the whole site.
    console.warn(`[content] collection "${collection}" unavailable`, error);
    return [];
  }
}

function filesUrl(collection: string, record: Rec, field: string): string[] {
  const value = record[field];
  if (!Array.isArray(value)) return [];
  return value
    .filter((name): name is string => typeof name === "string" && !!name)
    .map((name) => `${pb.baseUrl}/api/files/${collection}/${record.id}/${name}`);
}

function oneFile(collection: string, record: Rec, field: string): string | undefined {
  const value = record[field];
  if (typeof value !== "string" || !value) return undefined;
  return `${pb.baseUrl}/api/files/${collection}/${record.id}/${value}`;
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
    photoAlt: str(r.photoAlt),
    photoTitle: str(r.photoTitle),
    photoCaption: str(r.photoCaption),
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

function mapProject(r: Rec): Project {
  return {
    slug: str(r.slug),
    num: str(r.num),
    title: str(r.title),
    category: str(r.category),
    org: str(r.org),
    period: str(r.period),
    summary: str(r.summary),
    context: str(r.context),
    description: str(r.description),
    bullets: arr(r.bullets),
    architecture: str(r.architecture),
    features: arr(r.features),
    metrics: arr(r.metrics),
    approach: Array.isArray(r.approach)
      ? (r.approach as { title?: unknown; body?: unknown }[])
          .filter((s) => s && typeof s.title === "string" && typeof s.body === "string")
          .map((s) => ({ title: String(s.title), body: String(s.body) }))
      : [],
    tech: arr(r.tech),
    cover: str(r.cover),
    featured: bool(r.featured),
    published: bool(r.published, true),
    link: str(r.link),
    repo: str(r.repo),
    github: str(r.github),
    coverImage: oneFile("projects", r, "coverImage"),
    coverImageAlt: str(r.coverImageAlt),
    coverImageCaption: str(r.coverImageCaption),
    images: filesUrl("projects", r, "images"),
    order: num(r.order),
  };
}

function mapArticle(r: Rec): Article {
  return {
    slug: str(r.slug),
    title: str(r.title),
    excerpt: str(r.excerpt),
    content: str(r.content),
    tags: arr(r.tags),
    category: str(r.category),
    readingTime: str(r.readingTime),
    featured: bool(r.featured),
    publishedAt: str(r.publishedAt),
    seoTitle: str(r.seoTitle),
    seoDescription: str(r.seoDescription),
    projectSlug: str(r.projectSlug),
    coverImage: oneFile("articles", r, "coverImage"),
  };
}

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

    const [experience, projects, articles, skills, education, certifications, languages, cvRecords] =
      await Promise.all([
        fetchAll("experience"),
        fetchAll("projects"),
        fetchAll("articles", "-publishedAt"),
        fetchAll("skills"),
        fetchAll("education"),
        fetchAll("certifications"),
        fetchAll("languages"),
        fetchAll("cvs", "language"),
      ]);

    const cvs: CvFiles = {};
    for (const r of cvRecords) {
      const language = str(r.language);
      const url = r.pdf ? `${pb.baseUrl}/api/files/cvs/${r.id}/${str(r.pdf)}` : undefined;
      if (url && (language === "en" || language === "fr")) cvs[language] = url;
    }

    return {
      source: "pocketbase",
      content: {
        profile: mapProfile(profiles[0] as unknown as Rec),
        experience: experience.map(mapExperience),
        projects: projects.map(mapProject),
        articles: articles.map(mapArticle),
        skills: skills.map(mapSkill),
        education: education.map(mapEducation),
        certifications: certifications.map(mapCertification),
        languages: languages.map(mapLanguage),
        cvs,
      },
    };
  } catch (error) {
    console.warn("[content] PocketBase unavailable — using bundled fallback snapshot.", error);
    return { content: FALLBACK, source: "fallback" };
  }
}
