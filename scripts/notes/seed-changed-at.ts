/**
 * Seed notes_chapters.content_changed_at (migration 0380, ARCHITECTURE_SPEC.md 1.6) from each
 * chapter's git date, ONCE, so no notes page's sitemap date moves when the sitemap starts reading the
 * database. Fills only rows that have no date yet; after this, `notes:publish` keeps the column.
 *
 * The git date is the one contentDates.generated.ts held for that page (scripts/seo/gitDates.ts,
 * notesGitDates): run it on a full clone. A chapter with no git date stays NULL (its pages inherit
 * their subject's date, as before).
 *
 * DRY RUN by default. `--apply` writes. `--target=test` uses the test project (.env.test.local);
 * the default is production (.env.local or the environment), like notes:publish.
 *
 *   npx tsx scripts/notes/seed-changed-at.ts --target=test --apply
 */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { notesGitDates } from "../seo/gitDates";

const PROD_REF = "wunvtnqlzjrkvolslbnm";
const args = process.argv.slice(2);
const apply = args.includes("--apply");
const target = args.find((a) => a.startsWith("--target="))?.split("=")[1] ?? "prod";
if (!["prod", "test"].includes(target)) {
  console.error("usage: npx tsx scripts/notes/seed-changed-at.ts [--target=test] [--apply]");
  process.exit(1);
}
const envFile = join(process.cwd(), target === "test" ? ".env.test.local" : ".env.local");
if (existsSync(envFile)) config({ path: envFile, override: target === "test", quiet: true });
const url = target === "test" ? process.env.TEST_SUPABASE_URL : process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = target === "test" ? process.env.TEST_SUPABASE_SERVICE_ROLE_KEY : process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error(`Supabase settings for ${target} are missing (${envFile}).`);
  process.exit(1);
}
if (target === "test" && url.includes(PROD_REF)) {
  console.error("--target=test points at the production project; refusing.");
  process.exit(1);
}
const db = createClient(url, key, { auth: { persistSession: false } });

type Row = { subject_route: string; chapter_slug: string; content_changed_at: string | null };

async function main() {
  const git = notesGitDates();
  const rows = await readAllPages<Row>((from, to) =>
    db.from("notes_chapters").select("subject_route, chapter_slug, content_changed_at").order("subject_route").order("chapter_slug").range(from, to),
  );
  const keys = new Set(rows.map((r) => `/notes/${r.subject_route}/${r.chapter_slug}`));
  const toSet = rows.filter((r) => !r.content_changed_at && git[`/notes/${r.subject_route}/${r.chapter_slug}`]);
  const already = rows.filter((r) => r.content_changed_at).length;
  const noGit = rows.filter((r) => !r.content_changed_at && !git[`/notes/${r.subject_route}/${r.chapter_slug}`]).length;
  const gitNoRow = Object.keys(git).filter((k) => !keys.has(k));
  console.log(`${target} (${new URL(url!).hostname}): ${rows.length} rows, ${Object.keys(git).length} git dates`);
  console.log(`  to set ${toSet.length} · already dated ${already} · no git date (stays empty) ${noGit} · git dates with no row ${gitNoRow.length}`);
  for (const k of gitNoRow.slice(0, 10)) console.log(`  no row: ${k}`);
  if (!apply) {
    console.log("\nDry run: nothing written. Add --apply to write.");
    return;
  }
  const queue = [...toSet];
  let done = 0;
  await Promise.all(
    Array.from({ length: Math.min(20, queue.length) }, async () => {
      for (let r = queue.shift(); r; r = queue.shift()) {
        const iso = git[`/notes/${r.subject_route}/${r.chapter_slug}`];
        const { error } = await db
          .from("notes_chapters")
          .update({ content_changed_at: iso })
          .eq("subject_route", r.subject_route)
          .eq("chapter_slug", r.chapter_slug)
          .is("content_changed_at", null);
        if (error) throw new Error(`${r.subject_route}/${r.chapter_slug}: ${error.message}`);
        process.stdout.write(`\r  written ${++done}/${toSet.length}`);
      }
    }),
  );
  if (toSet.length) process.stdout.write("\n");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
