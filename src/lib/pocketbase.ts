import PocketBase from "pocketbase";

/**
 * PocketBase endpoint, injected at build time by Vite (VITE_POCKETBASE_URL).
 * Falls back to localhost for `npm run dev` against a local instance.
 */
export const POCKETBASE_URL: string =
  (import.meta.env.VITE_POCKETBASE_URL as string | undefined)?.replace(/\/$/, "") ?? "http://127.0.0.1:8090";

export const pb = new PocketBase(POCKETBASE_URL);

// Public read-only content: don't persist auth, don't auto-cancel parallel reads.
pb.autoCancellation(false);

/** Build a public file URL from a record field, or "" when empty. */
export function fileUrl(record: { collectionId: string; id: string }, filename: string | undefined): string {
  if (!filename) return "";
  return pb.files.getURL(record as never, filename);
}
