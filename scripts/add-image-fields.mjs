/**
 * Adds the image-metadata fields used for SEO to the `profile` collection
 * (and `projects` cover images). Idempotent: existing fields are left alone.
 *
 *   PB_URL=https://pal.naoufalelouahabi.com \
 *   PB_SUPERUSER_EMAIL=... PB_SUPERUSER_PASSWORD=... \
 *   node scripts/add-image-fields.mjs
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

/** Fields that make an image indexable: alt, title and a visible caption. */
const IMAGE_META = [text("photoAlt"), text("photoTitle"), text("photoCaption")];
const COVER_META = [text("coverImageAlt"), text("coverImageCaption")];

async function addFields(collectionName, fields) {
  let collection;
  try {
    collection = await pb.collections.getOne(collectionName);
  } catch {
    console.log(`  · "${collectionName}" does not exist — skipped`);
    return;
  }
  const existing = new Set(collection.fields.map((f) => f.name));
  const added = [];
  for (const field of fields) {
    if (!existing.has(field.name)) {
      collection.fields.push(field);
      added.push(field.name);
    }
  }
  if (!added.length) {
    console.log(`  · "${collectionName}" already has every image field`);
    return;
  }
  await pb.collections.update(collection.id, { fields: collection.fields });
  console.log(`  ✓ "${collectionName}": added ${added.join(", ")}`);
}

async function main() {
  console.log(`→ ${url}`);
  await pb.collection("_superusers").authWithPassword(email, password);
  await addFields("profile", IMAGE_META);
  await addFields("projects", COVER_META);
  console.log("\n✓ Done. Edit the fields in the PocketBase admin (profile → photoAlt …).");
}

main().catch((error) => {
  console.error("Failed:", error?.response?.data || error?.message || error);
  process.exit(1);
});
