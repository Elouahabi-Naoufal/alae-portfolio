#!/usr/bin/env node
/**
 * Pulls the content out of PocketBase and writes src/content/fallback.json —
 * the offline snapshot the site falls back to when the API is unreachable.
 *
 *   PB_URL=https://pal.naoufalelouahabi.com npm run sync
 */
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PB = (process.env.PB_URL || "https://pal.naoufalelouahabi.com").replace(/\/+$/, "");
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "src/content/fallback.json");

async function list(collection, query = "") {
  const res = await fetch(`${PB}/api/collections/${collection}/records?perPage=500&${query}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`${collection}: HTTP ${res.status}`);
  return (await res.json()).items ?? [];
}

const fileUrl = (collection, record, name) =>
  name ? `${PB}/api/files/${collection}/${record.id}/${name}` : undefined;
const fileList = (collection, record, field) =>
  Array.isArray(record[field]) ? record[field].map((n) => fileUrl(collection, record, n)) : [];

const profileRec = (await list("profile", "perPage=1"))[0] ?? {};
const profile = {
  name: profileRec.name ?? "",
  title: profileRec.title ?? "",
  tagline: profileRec.tagline ?? "",
  availability: profileRec.availability ?? "",
  location: profileRec.location ?? "",
  email: profileRec.email ?? "",
  phone: profileRec.phone ?? "",
  github: profileRec.github ?? "",
  linkedin: profileRec.linkedin ?? "",
  summary: profileRec.summary ?? "",
  softSkills: profileRec.softSkills ?? [],
  photo: fileUrl("profile", profileRec, profileRec.photo) ?? "",
  photoAlt: profileRec.photoAlt ?? "",
  photoTitle: profileRec.photoTitle ?? "",
  photoCaption: profileRec.photoCaption ?? "",
};

const experience = (await list("experience", "sort=order")).map((r) => ({
  company: r.company ?? "",
  role: r.role ?? "",
  period: r.period ?? "",
  location: r.location ?? "",
  bullets: r.bullets ?? [],
  current: Boolean(r.current),
  order: r.order ?? 0,
}));

const projects = (await list("projects", "sort=order")).map((r) => ({
  slug: r.slug ?? "",
  num: r.num ?? "",
  title: r.title ?? "",
  category: r.category ?? "",
  org: r.org ?? "",
  period: r.period ?? "",
  summary: r.summary ?? "",
  context: r.context ?? "",
  description: r.description ?? "",
  bullets: r.bullets ?? [],
  architecture: r.architecture ?? "",
  features: r.features ?? [],
  metrics: r.metrics ?? [],
  approach: r.approach ?? [],
  tech: r.tech ?? [],
  cover: r.cover ?? "",
  featured: Boolean(r.featured),
  published: r.published !== false,
  link: r.link ?? "",
  repo: r.repo ?? "",
  github: r.github ?? "",
  coverImage: fileUrl("projects", r, r.coverImage),
  coverImageAlt: r.coverImageAlt ?? "",
  coverImageCaption: r.coverImageCaption ?? "",
  images: fileList("projects", r, "images"),
  order: r.order ?? 0,
}));

const articles = (await list("articles", "sort=-publishedAt")).map((r) => ({
  slug: r.slug ?? "",
  title: r.title ?? "",
  excerpt: r.excerpt ?? "",
  content: r.content ?? "",
  tags: r.tags ?? [],
  category: r.category ?? "",
  readingTime: r.readingTime ?? "",
  featured: Boolean(r.featured),
  publishedAt: r.publishedAt ?? "",
  seoTitle: r.seoTitle ?? "",
  seoDescription: r.seoDescription ?? "",
  projectSlug: r.projectSlug ?? "",
  coverImage: r.coverImage ?? fileUrl("articles", r, r.coverImage),
}));

const skills = (await list("skills", "sort=order")).map((r) => ({
  category: r.category ?? "",
  items: r.items ?? [],
  order: r.order ?? 0,
}));
const education = (await list("education", "sort=order")).map((r) => ({
  school: r.school ?? "",
  degree: r.degree ?? "",
  period: r.period ?? "",
  details: r.details ?? "",
  order: r.order ?? 0,
}));
const certifications = (await list("certifications", "sort=order")).map((r) => ({
  name: r.name ?? "",
  issuer: r.issuer ?? "",
  year: r.year ?? "",
  order: r.order ?? 0,
}));
const languages = (await list("languages", "sort=order")).map((r) => ({
  name: r.name ?? "",
  level: r.level ?? "",
  order: r.order ?? 0,
}));

const cvs = {};
for (const r of await list("cvs")) {
  if (r.pdf && (r.language === "en" || r.language === "fr")) cvs[r.language] = fileUrl("cvs", r, r.pdf);
}

const snapshot = {
  profile,
  experience,
  projects,
  articles,
  cvs,
  skills,
  education,
  certifications,
  languages,
};

await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, JSON.stringify(snapshot, null, 2) + "\n");

console.log(
  `fallback: ${projects.length} projects, ${articles.length} articles, ${Object.keys(cvs).length} CVs, ` +
    `${experience.length} experience, ${skills.length} skill groups`,
);
