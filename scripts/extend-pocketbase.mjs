/**
 * Bring Alae's PocketBase up to feature parity with Naoufal's instance:
 *   - extend `projects` with the rich case-study fields + a publish workflow
 *   - add `articles` (blog) and `cvs` (per-language PDF) collections
 *
 * Existing collections and records are preserved. Idempotent.
 *
 * Usage:
 *   PB_URL=https://pal.naoufalelouahabi.com PB_SUPERUSER_EMAIL=... PB_SUPERUSER_PASSWORD=... \
 *   node scripts/extend-pocketbase.mjs
 */
import PocketBase from "pocketbase";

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
const datef = (name) => ({ name, type: "date", required: false });
const urlf = (name) => ({ name, type: "url", required: false });

const FILE_IMAGE = { type: "file", required: false, maxSelect: 1, maxSize: 5242880, mimeTypes: ["image/jpeg", "image/png", "image/webp"] };

// Fields Naoufal's projects carry and Alae's did not.
const PROJECT_FIELDS = [
  text("slug"),
  text("num"),
  text("org"),
  text("context"),
  text("architecture"),
  jsonf("features"),
  jsonf("metrics"),
  jsonf("approach"),
  text("cover"),
  boolf("published"),
  urlf("github"),
  { name: "coverImage", ...FILE_IMAGE },
  text("coverImageAlt"),
  text("coverImageCaption"),
  { name: "images", type: "file", required: false, maxSelect: 20, maxSize: 5242880, mimeTypes: ["image/jpeg", "image/png", "image/webp"] },
];

const ARTICLES_FIELDS = [
  text("title"),
  text("slug"),
  text("excerpt"),
  editor("content"),
  text("coverImage"),
  jsonf("tags"),
  text("category"),
  text("readingTime"),
  { name: "status", type: "select", required: false, maxSelect: 1, values: ["published", "draft"] },
  boolf("featured"),
  datef("publishedAt"),
  text("seoTitle"),
  text("seoDescription"),
  text("projectSlug"),
  { name: "images", type: "file", required: false, maxSelect: 20, maxSize: 5242880, mimeTypes: ["image/jpeg", "image/png", "image/webp"] },
];

const CVS_FIELDS = [
  { name: "language", type: "select", required: false, maxSelect: 1, values: ["en", "fr"] },
  text("label"),
  { name: "pdf", type: "file", required: false, maxSelect: 1, maxSize: 10485760, mimeTypes: ["application/pdf"] },
];

function slugify(value) {
  return (value || "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

async function extendProjects() {
  const collection = await pb.collections.getOne("projects");
  const existing = new Set(collection.fields.map((f) => f.name));
  const added = [];
  for (const field of PROJECT_FIELDS) {
    if (!existing.has(field.name)) {
      collection.fields.push(field);
      added.push(field.name);
    }
  }
  await pb.collections.update(collection.id, { fields: collection.fields });
  console.log(`  ✓ projects: added ${added.length} field(s): ${added.join(", ") || "none"}`);

  const records = await pb.collection("projects").getFullList();
  for (const r of records) {
    const patch = {};
    if (!r.slug) patch.slug = slugify(r.title) || r.id;
    if (r.published !== true) patch.published = true;
    if (r.features === undefined) patch.features = [];
    if (r.metrics === undefined) patch.metrics = [];
    if (r.approach === undefined) patch.approach = [];
    if (Object.keys(patch).length) await pb.collection("projects").update(r.id, patch);
  }
  console.log(`  ✓ projects: backfilled ${records.length} record(s) with slug + published`);

  // Enforce the publish workflow publicly
  await pb.collections.update(collection.id, { listRule: "published = true", viewRule: "published = true" });
  console.log("  ✓ projects: list/view rules set to published = true");
}

async function ensureCollection(name, fields) {
  try {
    const existing = await pb.collections.getOne(name);
    console.log(`  · "${name}" already exists (${existing.fields.length} fields) — leaving as is`);
    return;
  } catch {
    /* create */
  }
  await pb.collections.create({
    name,
    type: "base",
    listRule: "",
    viewRule: "",
    createRule: null,
    updateRule: null,
    deleteRule: null,
    fields,
  });
  console.log(`  ✓ created "${name}" (${fields.length} fields)`);
}

async function main() {
  console.log(`→ ${url}`);
  await pb.collection("_superusers").authWithPassword(email, password);

  await extendProjects();
  await ensureCollection("articles", ARTICLES_FIELDS);
  await ensureCollection("cvs", CVS_FIELDS);

  console.log("\n✓ Done.");
}

main().catch((error) => {
  console.error("Failed:", error?.response?.data || error?.message || error);
  process.exit(1);
});
