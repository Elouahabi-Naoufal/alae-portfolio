/**
 * Seed the Alae portfolio PocketBase instance.
 *
 * Creates the public collections and inserts the CV content. Idempotent:
 * existing collections of the same name are dropped and recreated.
 *
 * Usage:
 *   PB_URL=https://pal.naoufalelouahabi.com \
 *   PB_SUPERUSER_EMAIL=... PB_SUPERUSER_PASSWORD=... \
 *   node scripts/seed-pocketbase.mjs
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import PocketBase from "pocketbase";

const __dirname = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(__dirname, "../src/content/fallback.json"), "utf8"));

const url = process.env.PB_URL || "http://127.0.0.1:8090";
const email = process.env.PB_SUPERUSER_EMAIL;
const password = process.env.PB_SUPERUSER_PASSWORD;

if (!email || !password) {
  console.error("Set PB_SUPERUSER_EMAIL and PB_SUPERUSER_PASSWORD.");
  process.exit(1);
}

const pb = new PocketBase(url);

const PUBLIC = ""; // empty rule => public read

function text(name, opts = {}) {
  return { name, type: "text", required: false, ...opts };
}
const jsonField = (name) => ({ name, type: "json", required: false, maxSize: 0 });
const boolField = (name) => ({ name, type: "bool", required: false });
const numberField = (name) => ({ name, type: "number", required: false });

const COLLECTIONS = [
  {
    name: "profile",
    fields: [
      text("name"),
      text("title"),
      text("tagline"),
      text("availability"),
      text("location"),
      { name: "email", type: "email", required: false },
      text("phone"),
      { name: "github", type: "url", required: false },
      { name: "linkedin", type: "url", required: false },
      { name: "summary", type: "editor", required: false },
      jsonField("softSkills"),
      { name: "photo", type: "file", required: false, maxSelect: 1, maxSize: 5242880, mimeTypes: ["image/jpeg", "image/png", "image/webp"] },
      text("photoAlt"),
      text("photoTitle"),
      text("photoCaption"),
    ],
    records: [data.profile],
  },
  {
    name: "experience",
    fields: [
      text("company"),
      text("role"),
      text("period"),
      text("location"),
      jsonField("bullets"),
      boolField("current"),
      numberField("order"),
    ],
    records: data.experience,
  },
  {
    name: "projects",
    fields: [
      text("title"),
      text("category"),
      text("period"),
      { name: "description", type: "editor", required: false },
      jsonField("bullets"),
      jsonField("tech"),
      boolField("featured"),
      { name: "link", type: "url", required: false },
      { name: "repo", type: "url", required: false },
      numberField("order"),
    ],
    records: data.projects,
  },
  {
    name: "skills",
    fields: [text("category"), jsonField("items"), numberField("order")],
    records: data.skills,
  },
  {
    name: "education",
    fields: [text("school"), text("degree"), text("period"), text("details"), numberField("order")],
    records: data.education,
  },
  {
    name: "certifications",
    fields: [text("name"), text("issuer"), text("year"), numberField("order")],
    records: data.certifications,
  },
  {
    name: "languages",
    fields: [text("name"), text("level"), numberField("order")],
    records: data.languages,
  },
];

async function main() {
  console.log(`→ Authenticating superuser on ${url}`);
  await pb.collection("_superusers").authWithPassword(email, password);

  for (const def of COLLECTIONS) {
    // Drop existing collection with the same name (idempotent reseed)
    try {
      const existing = await pb.collections.getOne(def.name);
      await pb.collections.delete(existing.id);
      console.log(`  · dropped existing "${def.name}"`);
    } catch {
      /* not found — fine */
    }

    const created = await pb.collections.create({
      name: def.name,
      type: "base",
      listRule: PUBLIC,
      viewRule: PUBLIC,
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: def.fields,
    });
    console.log(`  ✓ created "${def.name}" (${def.fields.length} fields)`);

    let count = 0;
    for (const record of def.records) {
      await pb.collection(created.name).create(record);
      count += 1;
    }
    console.log(`    inserted ${count} record(s)`);
  }

  console.log("\n✓ Seed complete.");
}

main().catch((error) => {
  console.error("Seed failed:", error?.response?.data || error?.message || error);
  process.exit(1);
});
