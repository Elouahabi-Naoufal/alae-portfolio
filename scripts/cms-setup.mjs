/**
 * Full-CMS setup for the Alae portfolio: global settings (logo, favicon,
 * colours, SEO defaults), navigation, pages, per-page section copy/order/
 * visibility, and a draft/published flag on every content collection.
 *
 * Idempotent: creates what is missing, never deletes content.
 *
 *   PB_URL=https://pal.naoufalelouahabi.com \
 *   PB_SUPERUSER_EMAIL=... PB_SUPERUSER_PASSWORD=... \
 *   node scripts/cms-setup.mjs
 */
import PocketBase from "pocketbase";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const url = process.env.PB_URL || "http://127.0.0.1:8090";
const email = process.env.PB_SUPERUSER_EMAIL;
const password = process.env.PB_SUPERUSER_PASSWORD;
if (!email || !password) {
  console.error("Set PB_SUPERUSER_EMAIL and PB_SUPERUSER_PASSWORD.");
  process.exit(1);
}

const pb = new PocketBase(url);

const text = (name) => ({ name, type: "text", required: false });
const editor = (name) => ({ name, type: "editor", required: false });
const jsonf = (name) => ({ name, type: "json", required: false, maxSize: 0 });
const boolf = (name) => ({ name, type: "bool", required: false });
const numf = (name) => ({ name, type: "number", required: false });
const selectf = (name, values) => ({
  name,
  type: "select",
  required: false,
  maxSelect: 1,
  values,
});
const imagef = (name) => ({
  name,
  type: "file",
  required: false,
  maxSelect: 1,
  maxSize: 5242880,
  mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/svg+xml"],
});
const pdff = (name) => ({
  name,
  type: "file",
  required: false,
  maxSelect: 1,
  maxSize: 10485760,
  mimeTypes: ["application/pdf"],
});

const SETTINGS_FIELDS = [
  text("siteName"),
  text("seoTitle"),
  text("seoDescription"),
  text("footerNote"),
  text("copyright"),
  selectf("themeDefault", ["system", "light", "dark"]),
  imagef("logo"),
  imagef("favicon"),
  imagef("ogImage"),
  text("colorPrimary"),
  text("colorAccent"),
  text("colorBg"),
  text("colorFg"),
  text("colorMuted"),
  text("colorSurface"),
  text("colorBorder"),
  text("darkPrimary"),
  text("darkAccent"),
  text("darkBg"),
  text("darkFg"),
  text("darkMuted"),
  text("darkSurface"),
  text("darkBorder"),
];

const NAVIGATION_FIELDS = [
  selectf("area", ["header", "footer"]),
  text("group"),
  text("label"),
  text("href"),
  numf("order"),
  boolf("visible"),
  selectf("variant", ["link", "button"]),
  boolf("external"),
];

const PAGES_FIELDS = [
  text("key"),
  text("path"),
  text("eyebrow"),
  text("title"),
  text("titleAccent"),
  text("intro"),
  editor("body"),
  text("seoTitle"),
  text("seoDescription"),
  imagef("ogImage"),
  boolf("published"),
];

const SECTIONS_FIELDS = [
  text("page"),
  text("key"),
  selectf("type", ["builtin", "text", "quote", "stats", "gallery", "cta", "list"]),
  text("eyebrow"),
  text("title"),
  text("titleAccent"),
  text("intro"),
  editor("body"),
  text("ctaLabel"),
  text("ctaHref"),
  text("secondaryLabel"),
  text("secondaryHref"),
  jsonf("items"),
  numf("order"),
  boolf("visible"),
  boolf("published"),
];

const SETTINGS = {
  siteName: "Alae Moussa Laachiri",
  seoTitle: "Alae Moussa Laachiri — Ingénieure IA & Data Science",
  seoDescription:
    "Portfolio d'Alae Moussa Laachiri, élève ingénieure en Intelligence Artificielle et Sciences des Données à l'EMSI Tanger. Pipelines ETL, data warehouses, Machine Learning et IA générative (RAG).",
  footerNote: "Conçu avec React, Vite, Tailwind CSS & PocketBase.",
  copyright: "© {year} Alae Moussa Laachiri. Tous droits réservés.",
  themeDefault: "system",
  colorPrimary: "#b1557a",
  colorAccent: "#5c3a5e",
  colorBg: "#fbf7f5",
  colorFg: "#2b2129",
  colorMuted: "#8c7d84",
  colorSurface: "#ffffff",
  colorBorder: "#efe1e3",
  darkPrimary: "#e9a7c2",
  darkAccent: "#c9aad0",
  darkBg: "#161014",
  darkFg: "#f2e8ec",
  darkMuted: "#a5959d",
  darkSurface: "#1e161b",
  darkBorder: "#31252c",
};

const NAVIGATION = [
  { area: "header", group: "", label: "Projets", href: "/", order: 1, visible: true, variant: "link", external: false },
  { area: "header", group: "", label: "À propos", href: "/about", order: 2, visible: true, variant: "link", external: false },
  { area: "header", group: "", label: "Écrits", href: "/blog", order: 3, visible: true, variant: "link", external: false },
  { area: "header", group: "", label: "Contact", href: "/contact", order: 4, visible: true, variant: "link", external: false },
  { area: "header", group: "", label: "CV", href: "/cv", order: 5, visible: true, variant: "button", external: false },
  { area: "footer", group: "Navigation", label: "Projets", href: "/", order: 1, visible: true, variant: "link", external: false },
  { area: "footer", group: "Navigation", label: "À propos", href: "/about", order: 2, visible: true, variant: "link", external: false },
  { area: "footer", group: "Navigation", label: "Écrits", href: "/blog", order: 3, visible: true, variant: "link", external: false },
  { area: "footer", group: "Navigation", label: "Contact", href: "/contact", order: 4, visible: true, variant: "link", external: false },
  { area: "footer", group: "Navigation", label: "CV", href: "/cv", order: 5, visible: true, variant: "link", external: false },
];

const PAGES = [
  {
    key: "home",
    path: "/",
    eyebrow: "",
    title: "",
    titleAccent: "",
    intro: "",
    body: "",
    seoTitle: "Alae Moussa Laachiri — Ingénieure IA & Data Science",
    seoDescription:
      "Projets d'Alae Moussa Laachiri : détection d'intrusions, data warehousing, big data génomique et IA générative.",
    published: true,
  },
  {
    key: "about",
    path: "/about",
    eyebrow: "À propos",
    title: "Profil & démarche",
    titleAccent: "",
    intro: "",
    body: "",
    seoTitle: "À propos — Alae Moussa Laachiri",
    seoDescription:
      "Parcours, expériences, compétences techniques, formation et langues d'Alae Moussa Laachiri.",
    published: true,
  },
  {
    key: "blog",
    path: "/blog",
    eyebrow: "Écrits",
    title: "Articles",
    titleAccent: "",
    intro: "Notes techniques et retours d'expérience sur la donnée, l'IA et l'ingénierie.",
    body: "",
    seoTitle: "Écrits — Alae Moussa Laachiri",
    seoDescription: "Articles et notes techniques sur la data, l'IA et l'ingénierie.",
    published: true,
  },
  {
    key: "contact",
    path: "/contact",
    eyebrow: "Contact",
    title: "Travaillons",
    titleAccent: "ensemble.",
    intro: "",
    body: "",
    seoTitle: "Contact — Alae Moussa Laachiri",
    seoDescription: "Me contacter pour un stage PFE en IA, Data Science, Data Engineering ou BI.",
    published: true,
  },
  {
    key: "cv",
    path: "/cv",
    eyebrow: "Curriculum vitæ",
    title: "CV",
    titleAccent: "",
    intro: "",
    body: "",
    seoTitle: "CV — Alae Moussa Laachiri",
    seoDescription: "CV d'Alae Moussa Laachiri — IA & Sciences des Données.",
    published: true,
  },
];

const SECTIONS = [
  // ── home ────────────────────────────────────────────────────────────────
  {
    page: "home", key: "hero", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "", title: "", titleAccent: "", intro: "",
    ctaLabel: "Découvrir mes projets", ctaHref: "#projets",
    secondaryLabel: "Me contacter", secondaryHref: "/contact",
    items: [],
  },
  {
    page: "home", key: "work", type: "builtin", order: 2, visible: true, published: true,
    eyebrow: "Réalisations", title: "Projets phares",
    intro:
      "Des projets académiques menés de bout en bout, du traitement de la donnée à la mise en service.",
    items: [],
  },
  {
    page: "home", key: "next", type: "builtin", order: 3, visible: true, published: true,
    eyebrow: "Et ensuite", title: "Vous voulez en savoir plus", titleAccent: "sur moi ?",
    intro:
      "Mon parcours, mes compétences et ma formation sont détaillés sur la page À propos.",
    ctaLabel: "À propos", ctaHref: "/about",
    secondaryLabel: "Me contacter", secondaryHref: "/contact",
    items: [],
  },
  // ── about ───────────────────────────────────────────────────────────────
  {
    page: "about", key: "about", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "À propos", title: "Profil & démarche", titleAccent: "",
    intro: "Compétences interpersonnelles",
    items: [{ group: "recherche", label: "Recherche", value: "Stage PFE — IA / Data" }],
  },
  {
    page: "about", key: "experience", type: "builtin", order: 2, visible: true, published: true,
    eyebrow: "Parcours", title: "Expérience professionnelle",
    intro:
      "Des stages où j'ai construit des systèmes réels, de la donnée à l'application.",
    items: [],
  },
  {
    page: "about", key: "skills", type: "builtin", order: 3, visible: true, published: true,
    eyebrow: "Boîte à outils", title: "Compétences techniques",
    intro:
      "De la donnée brute au modèle et au tableau de bord — la chaîne complète.",
    items: [],
  },
  {
    page: "about", key: "education", type: "builtin", order: 4, visible: true, published: true,
    eyebrow: "Formation", title: "Diplômes & certifications", intro: "", items: [],
  },
  {
    page: "about", key: "languages", type: "builtin", order: 5, visible: true, published: true,
    eyebrow: "Langues", title: "Langues parlées", intro: "", items: [],
  },
  // ── blog ────────────────────────────────────────────────────────────────
  {
    page: "blog", key: "list", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "Écrits", title: "Articles",
    intro:
      "Notes techniques et retours d'expérience sur la donnée, l'IA et l'ingénierie.",
    items: [],
  },
  // ── contact ─────────────────────────────────────────────────────────────
  {
    page: "contact", key: "contact", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "Contact", title: "Travaillons", titleAccent: "ensemble.",
    intro:
      "Je recherche un stage de fin d'études (PFE) en IA, Data Science, Data Engineering ou BI à partir de février 2027. N'hésitez pas à me contacter — je serais ravie d'échanger.",
    items: [],
  },
  // ── cv ──────────────────────────────────────────────────────────────────
  {
    page: "cv", key: "viewer", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "Curriculum vitæ", title: "CV", intro: "", body: "", items: [],
  },
];

async function ensureCollection(name, fields) {
  try {
    const collection = await pb.collections.getOne(name);
    const existing = new Set(collection.fields.map((field) => field.name));
    const added = [];
    for (const field of fields) {
      if (!existing.has(field.name)) {
        collection.fields.push(field);
        added.push(field.name);
      }
    }
    if (added.length) {
      await pb.collections.update(collection.id, { fields: collection.fields });
      console.log(`  ✓ "${name}": added ${added.join(", ")}`);
    } else {
      console.log(`  · "${name}" already complete`);
    }
    return collection;
  } catch {
    const created = await pb.collections.create({
      name,
      type: "base",
      listRule: "",
      viewRule: "",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields,
    });
    console.log(`  ✓ created "${name}"`);
    return created;
  }
}

async function addPublished(name) {
  const collection = await pb.collections.getOne(name);
  const has = collection.fields.some((field) => field.name === "published");
  if (!has) {
    collection.fields.push(boolf("published"));
    await pb.collections.update(collection.id, { fields: collection.fields });
    console.log(`  ✓ "${name}": added published`);
  }
  const records = await pb.collection(name).getFullList();
  for (const record of records) {
    if (record.published !== true) await pb.collection(name).update(record.id, { published: true });
  }
}

/** Upload the bundled favicon once, so the site never needs a code-side fallback. */
async function seedFavicon() {
  const [settings] = await pb.collection("settings").getFullList();
  if (!settings || settings.favicon) return;
  const file = resolve(process.cwd(), "public/favicon.svg");
  const data = await readFile(file);
  const form = new FormData();
  form.append("favicon", new Blob([data], { type: "image/svg+xml" }), "favicon.svg");
  await pb.collection("settings").update(settings.id, form);
  console.log("  ✓ settings: favicon uploaded");
}

async function main() {
  console.log(`→ ${url}`);
  await pb.collection("_superusers").authWithPassword(email, password);

  await ensureCollection("settings", SETTINGS_FIELDS);
  await ensureCollection("navigation", NAVIGATION_FIELDS);
  await ensureCollection("pages", PAGES_FIELDS);
  await ensureCollection("sections", SECTIONS_FIELDS);
  await ensureCollection("certifications", [
    text("name"),
    text("issuer"),
    text("year"),
    numf("order"),
    pdff("pdf"),
  ]);

  for (const name of [
    "experience",
    "skills",
    "education",
    "certifications",
    "languages",
    "articles",
  ]) {
    await addPublished(name);
  }

  if (!(await pb.collection("settings").getFullList()).length) {
    await pb.collection("settings").create(SETTINGS);
    console.log("  ✓ settings record seeded");
  }
  await seedFavicon();
  if (!(await pb.collection("navigation").getFullList()).length) {
    for (const item of NAVIGATION) await pb.collection("navigation").create(item);
    console.log(`  ✓ navigation: ${NAVIGATION.length} items seeded`);
  }
  if (!(await pb.collection("pages").getFullList()).length) {
    for (const page of PAGES) await pb.collection("pages").create(page);
    console.log(`  ✓ pages: ${PAGES.length} pages seeded`);
  }

  const existingSections = await pb.collection("sections").getFullList();
  const seen = new Set(existingSections.map((record) => `${record.page}:${record.key}`));
  let created = 0;
  for (const section of SECTIONS) {
    if (seen.has(`${section.page}:${section.key}`)) continue;
    await pb.collection("sections").create(section);
    created += 1;
  }
  if (created) console.log(`  ✓ sections: ${created} records seeded`);

  for (const record of existingSections) {
    if (!record.type) await pb.collection("sections").update(record.id, { type: "builtin" });
  }

  // Backfill copy added after the first seed.
  for (const record of await pb.collection("sections").getFullList({
    filter: `page = "about" && key = "about"`,
  })) {
    const patch = {};
    if (!record.intro) patch.intro = "Compétences interpersonnelles";
    const items = Array.isArray(record.items) ? record.items : [];
    if (!items.some((item) => item && item.group === "recherche")) {
      patch.items = [...items, { group: "recherche", label: "Recherche", value: "Stage PFE — IA / Data" }];
    }
    if (Object.keys(patch).length) await pb.collection("sections").update(record.id, patch);
  }

  console.log("\n✓ CMS ready. Edit settings, navigation, pages and sections in the admin.");
}

main().catch((error) => {
  console.error("Failed:", error?.response?.data || error?.message || error);
  process.exit(1);
});
