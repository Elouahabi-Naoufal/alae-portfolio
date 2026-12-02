import { pb } from "./pocketbase";
import type {
  Article,
  Certification,
  CvFiles,
  Education,
  Experience,
  Language,
  NavItem,
  Page,
  PortfolioContent,
  Profile,
  Project,
  Section,
  SectionItem,
  SectionType,
  Settings,
  SkillGroup,
  ThemeColors,
} from "./types";

/**
 * Single content layer for the site.
 *
 * PocketBase is the only source of truth. There is no bundled snapshot and no
 * default content: if a collection is unreachable the load fails, so what is
 * rendered is always what the CMS holds.
 */

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const num = (v: unknown): number => (typeof v === "number" ? v : Number(v) || 0);
const bool = (v: unknown, fallback = false): boolean =>
  typeof v === "boolean" ? v : fallback;
const arr = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

type Rec = Record<string, unknown> & { id: string; collectionId?: string };

const PUBLISHED = "published = true";

async function list(collection: string, sort: string, filter = ""): Promise<Rec[]> {
  return (await pb.collection(collection).getFullList({
    sort,
    filter,
    requestKey: null,
  })) as unknown as Rec[];
}

function fileUrl(collection: string, record: Rec, field: unknown): string | undefined {
  if (typeof field !== "string" || !field) return undefined;
  if (/^https?:\/\//.test(field)) return field;
  return `${pb.baseUrl}/api/files/${collection}/${record.id}/${field}`;
}

function fileUrls(collection: string, record: Rec, field: unknown): string[] {
  if (!Array.isArray(field)) return [];
  return field
    .filter((name): name is string => typeof name === "string" && !!name)
    .map((name) => `${pb.baseUrl}/api/files/${collection}/${record.id}/${name}`);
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
    photo: fileUrl("profile", r, r.photo) ?? "",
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
  const coverImage = fileUrl("projects", r, r.coverImage);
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
          .filter((step) => step && typeof step.title === "string" && typeof step.body === "string")
          .map((step) => ({ title: String(step.title), body: String(step.body) }))
      : [],
    tech: arr(r.tech),
    cover: str(r.cover),
    featured: bool(r.featured),
    published: bool(r.published, true),
    link: str(r.link),
    repo: str(r.repo),
    github: str(r.github),
    ...(coverImage ? { coverImage } : {}),
    coverImageAlt: str(r.coverImageAlt),
    coverImageCaption: str(r.coverImageCaption),
    images: fileUrls("projects", r, r.images),
    order: num(r.order),
  };
}

function mapArticle(r: Rec): Article {
  const coverImage = fileUrl("articles", r, r.coverImage);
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
    ...(coverImage ? { coverImage } : {}),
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

const COLOR = /^(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)|oklch\([^)]*\))$/;
const cssColor = (v: unknown): string => {
  const value = str(v).trim();
  return COLOR.test(value) ? value : "";
};

function mapSettings(r: Rec): Settings {
  const logo = fileUrl("settings", r, r.logo);
  const favicon = fileUrl("settings", r, r.favicon);
  const ogImage = fileUrl("settings", r, r.ogImage);
  return {
    siteName: str(r.siteName),
    siteTagline: str(r.siteTagline),
    seoTitle: str(r.seoTitle),
    seoDescription: str(r.seoDescription),
    footerNote: str(r.footerNote),
    copyright: str(r.copyright),
    themeDefault:
      r.themeDefault === "light" || r.themeDefault === "dark" ? r.themeDefault : "system",
    ...(logo ? { logo } : {}),
    ...(favicon ? { favicon } : {}),
    ...(ogImage ? { ogImage } : {}),
    light: {
      primary: cssColor(r.colorPrimary),
      accent: cssColor(r.colorAccent),
      bg: cssColor(r.colorBg),
      fg: cssColor(r.colorFg),
      muted: cssColor(r.colorMuted),
      surface: cssColor(r.colorSurface),
      border: cssColor(r.colorBorder),
    },
    dark: {
      primary: cssColor(r.darkPrimary),
      accent: cssColor(r.darkAccent),
      bg: cssColor(r.darkBg),
      fg: cssColor(r.darkFg),
      muted: cssColor(r.darkMuted),
      surface: cssColor(r.darkSurface),
      border: cssColor(r.darkBorder),
    },
  };
}

function mapNav(r: Rec): NavItem {
  return {
    id: r.id,
    area: r.area === "footer" ? "footer" : "header",
    group: str(r.group),
    label: str(r.label),
    href: str(r.href),
    order: num(r.order),
    visible: r.visible !== false,
    variant: r.variant === "button" ? "button" : "link",
    external: r.external === true,
  };
}

function mapPage(r: Rec): Page {
  const ogImage = fileUrl("pages", r, r.ogImage);
  return {
    key: str(r.key),
    path: str(r.path),
    eyebrow: str(r.eyebrow),
    title: str(r.title),
    titleAccent: str(r.titleAccent),
    intro: str(r.intro),
    body: str(r.body),
    seoTitle: str(r.seoTitle),
    seoDescription: str(r.seoDescription),
    ...(ogImage ? { ogImage } : {}),
    published: r.published !== false,
  };
}

const SECTION_TYPES: SectionType[] = [
  "builtin",
  "text",
  "quote",
  "stats",
  "gallery",
  "cta",
  "list",
];

function mapSection(r: Rec): Section {
  const type = r.type;
  return {
    id: r.id,
    page: str(r.page),
    key: str(r.key),
    type: SECTION_TYPES.includes(type as SectionType) ? (type as SectionType) : "builtin",
    eyebrow: str(r.eyebrow),
    title: str(r.title),
    titleAccent: str(r.titleAccent),
    intro: str(r.intro),
    body: str(r.body),
    ctaLabel: str(r.ctaLabel),
    ctaHref: str(r.ctaHref),
    secondaryLabel: str(r.secondaryLabel),
    secondaryHref: str(r.secondaryHref),
    items: Array.isArray(r.items) ? (r.items as SectionItem[]) : [],
    order: num(r.order),
    visible: r.visible !== false,
    published: r.published !== false,
  };
}

/** Theme CSS from the editable colour tokens (spacing and fonts stay in code). */
export function themeCss(settings: Settings): string {
  const declaration = (colors: ThemeColors) =>
    [
      ["--rose", colors.primary],
      ["--plum", colors.accent],
      ["--bg", colors.bg],
      ["--ink", colors.fg],
      ["--muted", colors.muted],
      ["--surface", colors.surface],
      ["--line", colors.border],
    ]
      .filter(([, value]) => value)
      .map(([name, value]) => `${name}:${value};`)
      .join("");
  return `:root{${declaration(settings.light)}}\n.dark{${declaration(settings.dark)}}`;
}

/** Replaces `{year}` in the editable copyright line. */
export function formatCopyright(settings: Settings): string {
  return settings.copyright.replace(/\{year\}/g, String(new Date().getFullYear()));
}

export async function getProfile(): Promise<Profile> {
  const result = await pb.collection("profile").getList(1, 1, { requestKey: null });
  const record = result.items[0] as unknown as Rec | undefined;
  if (!record) throw new Error("profile: no record");
  return mapProfile(record);
}

export async function getSettings(): Promise<Settings> {
  const result = await pb.collection("settings").getList(1, 1, { requestKey: null });
  const record = result.items[0] as unknown as Rec | undefined;
  if (!record) throw new Error("settings: no record");
  return mapSettings(record);
}

export async function getNavigation(): Promise<NavItem[]> {
  return (await list("navigation", "order")).map(mapNav);
}

export async function getPages(): Promise<Page[]> {
  return (await list("pages", "key", PUBLISHED)).map(mapPage);
}

export async function getSections(): Promise<Section[]> {
  return (await list("sections", "order", PUBLISHED)).map(mapSection);
}

export async function getExperience(): Promise<Experience[]> {
  return (await list("experience", "order", PUBLISHED)).map(mapExperience);
}

export async function getProjects(): Promise<Project[]> {
  return (await list("projects", "order", PUBLISHED)).map(mapProject);
}

export async function getArticles(): Promise<Article[]> {
  return (await list("articles", "-publishedAt", PUBLISHED)).map(mapArticle);
}

export async function getSkills(): Promise<SkillGroup[]> {
  return (await list("skills", "order", PUBLISHED)).map(mapSkill);
}

export async function getEducation(): Promise<Education[]> {
  return (await list("education", "order", PUBLISHED)).map(mapEducation);
}

export async function getCertifications(): Promise<Certification[]> {
  return (await list("certifications", "order", PUBLISHED)).map(mapCertification);
}

export async function getLanguages(): Promise<Language[]> {
  return (await list("languages", "order", PUBLISHED)).map(mapLanguage);
}

export async function getCvs(): Promise<CvFiles> {
  const records = await list("cvs", "language");
  const out: CvFiles = {};
  for (const record of records) {
    const language = str(record.language);
    const url = fileUrl("cvs", record, record.pdf);
    if (url && (language === "en" || language === "fr")) out[language] = url;
  }
  return out;
}

/** Load every collection the site renders, in one pass. */
export async function loadPortfolio(): Promise<PortfolioContent> {
  const [
    profile,
    settings,
    navigation,
    pages,
    sections,
    experience,
    projects,
    articles,
    skills,
    education,
    certifications,
    languages,
    cvs,
  ] = await Promise.all([
    getProfile(),
    getSettings(),
    getNavigation(),
    getPages(),
    getSections(),
    getExperience(),
    getProjects(),
    getArticles(),
    getSkills(),
    getEducation(),
    getCertifications(),
    getLanguages(),
    getCvs(),
  ]);

  return {
    profile,
    settings,
    navigation,
    pages,
    sections,
    experience,
    projects,
    articles,
    skills,
    education,
    certifications,
    languages,
    cvs,
  };
}

/** Sections that should actually render, in order. */
export function visibleSections(sections: Section[], page: string): Section[] {
  return sections
    .filter((section) => section.page === page && section.visible)
    .sort((a, b) => a.order - b.order);
}

/** Zero-padded index for the section label, based on its rendered position. */
export function sectionIndex(sections: Section[]): Map<string, string> {
  return new Map(
    sections.map((section, index) => [section.key, String(index + 1).padStart(2, "0")]),
  );
}

/** The published page record for a built-in page key. */
export function findPage(pages: Page[], key: string): Page | undefined {
  return pages.find((page) => page.key === key && page.published);
}
