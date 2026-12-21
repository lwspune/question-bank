/**
 * npm run v:photos:purge: delete the photos students sent V (photo questions,
 * migration 0364) 30 days after they were sent, the promise made on /privacy.
 * The text read from each photo stays.
 *
 *   npm run v:photos:purge                         # DRY RUN: how many are due
 *   npm run v:photos:purge -- --apply              # delete them
 *   npm run v:photos:purge -- --apply --limit=200  # at most 200 this run
 *
 * --apply lives in .github/workflows/v-photos-purge.yml (daily) and nowhere
 * else. Idempotent: a purged photo carries photo_deleted_at and is skipped.
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { createClient } from "@supabase/supabase-js";
import { purgeOldPhotos } from "../../src/lib/chat/photoAdmin";
import { PHOTO_KEEP_DAYS, photoPurgeCutoff } from "../../src/lib/chat/photo";

async function main() {
  const apply = process.argv.includes("--apply");
  const limitArg = process.argv.find((a) => a.startsWith("--limit="));
  const limit = limitArg ? Number(limitArg.slice("--limit=".length)) : undefined;
  if (limit !== undefined && !(Number.isInteger(limit) && limit > 0)) throw new Error("--limit must be a whole number above 0");
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const cutoff = photoPurgeCutoff(new Date());
  const { due, deleted } = await purgeOldPhotos(admin, cutoff, { apply, limit });
  console.log(`${due} photo(s) sent before ${cutoff.toISOString()} (${PHOTO_KEEP_DAYS} days) still on file.`);
  if (!apply) {
    console.log("Dry run. Add -- --apply to delete.");
    return;
  }
  console.log(`Deleted ${deleted}; their text stays.`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
