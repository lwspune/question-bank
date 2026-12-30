/**
 * Publish the notes to the database (migration 0376, ARCHITECTURE_SPEC.md 1.2).
 *
 * Builds every chapter's text from the `.ts` source with the same writer as the content files
 * (src/lib/notes/contentFilesBuild.ts), compares hashes with `notes_chapters`, and writes only
 * new and changed chapters. The table's trigger keeps each change in notes_chapter_versions.
 * Beside each chapter it stores the chapter's summary (migration 0379, src/lib/notes/chapterMeta.ts:
 * names and structure, read by V's lists); a chapter whose summary alone changed gets only its
 * summary columns written, so `published_at` still says when its content was published. A content
 * write also sets `content_changed_at` (migration 0380), the sitemap's lastmod for its pages.
 *
 * A chapter in a second language (src/lib/notes/translationIndex.ts) goes to
 * `notes_chapter_translations` (migration 0397) in the same run, after the English rows it hangs off.
 *
 * DRY RUN by default: reads the table and prints the plan. `--apply` writes. `--target=test`
 * uses the test project (.env.test.local); the default is production (.env.local, or the
 * settings already in the environment, e.g. `--env-file=../Question_Bank/.env.local` from a
 * worktree). `--prune` also deletes rows for chapters the registry no longer has (they stay
 * in the history). `--check` writes nothing and exits 1 unless the table matches the source
 * exactly (ARCHITECTURE_SPEC.md 1.3). `--only=<subjectRoute>` limits it to one subject.
 *
 * The live notes pages read this table (src/lib/notes/chapterSource.ts), so after `--apply` the
 * changed chapters' pages must be rebuilt: `--refresh=<site url>` POSTs them to
 * /api/notes/revalidate (bearer CRON_SECRET from the environment), and
 * `--cloudfront-paths-out=<file>` writes the CloudFront paths to clear as a JSON array (the
 * workflows pass it to `aws cloudfront create-invalidation`). ARCHITECTURE_SPEC.md 1.4-1.5.
 *
 *   npm run notes:publish                          # dry run against production
 *   npm run notes:publish -- --target=test --apply
 *   npm run notes:publish -- --check
 *   npm run notes:publish -- --apply --prune --refresh=https://www.pyqvault.com --cloudfront-paths-out=paths.json
 */
import { execSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { buildContentFiles } from "@/lib/notes/contentFilesBuild";
import { contentFileName } from "@/lib/notes/contentFiles";
import { buildChapterMeta, serializeChapterMeta } from "@/lib/notes/chapterMeta";
import { chaptersToRefresh, planNotesPublish, publishRowsFromFiles, type ChapterKey, type PublishRow, type RemoteChapter, type RowKey } from "@/lib/notes/publishPlan";
import { loadAllTranslations } from "@/lib/notes/translationSource";
import type { NotesAltLang } from "@/lib/notes/translation";
import { notesCloudFrontPaths } from "@/lib/notes/refreshPaths";
import { readAllPages } from "@/lib/supabase/readAllPages";

const PROD_REF = "wunvtnqlzjrkvolslbnm";
const BATCH_BYTES = 1_500_000;
const BATCH_ROWS = 25;
const META_CONCURRENCY = 20;

const args = process.argv.slice(2);
const flag = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=");
const apply = args.includes("--apply");
const check = args.includes("--check");
const prune = args.includes("--prune");
const only = flag("only");
const target = flag("target") ?? "prod";
const refresh = flag("refresh");
const pathsOut = flag("cloudfront-paths-out");

if (!["prod", "test"].includes(target) || (apply && check) || ((refresh || pathsOut) && !apply)) {
  console.error(
    "usage: npm run notes:publish -- [--target=test] [--apply | --check] [--prune] [--only=<subjectRoute>] [--refresh=<site url>] [--cloudfront-paths-out=<file>] (the last two need --apply)",
  );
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

function sourceCommit(): string {
  try {
    const sha = execSync("git rev-parse HEAD", { encoding: "utf8" }).trim();
    const dirty = execSync("git status --porcelain -- src/app/notes", { encoding: "utf8" }).trim() !== "";
    return dirty ? `${sha}-dirty` : sha;
  } catch {
    return "unknown";
  }
}

function batches(rows: readonly PublishRow[]): PublishRow[][] {
  const out: PublishRow[][] = [];
  let cur: PublishRow[] = [];
  let bytes = 0;
  for (const r of rows) {
    const b = Buffer.byteLength(r.text);
    if (cur.length && (bytes + b > BATCH_BYTES || cur.length >= BATCH_ROWS)) {
      out.push(cur);
      cur = [];
      bytes = 0;
    }
    cur.push(r);
    bytes += b;
  }
  if (cur.length) out.push(cur);
  return out;
}

async function readRemote(): Promise<RemoteChapter[]> {
  const rows = await readAllPages<{ subject_route: string; chapter_slug: string; content_sha256: string; meta_sha256: string | null }>((from, to) => {
    let q = db.from("notes_chapters").select("subject_route, chapter_slug, content_sha256, meta_sha256");
    if (only) q = q.eq("subject_route", only);
    return q.order("subject_route").order("chapter_slug").range(from, to);
  });
  const translated = await readAllPages<{ subject_route: string; chapter_slug: string; lang: string; content_sha256: string }>((from, to) => {
    let q = db.from("notes_chapter_translations").select("subject_route, chapter_slug, lang, content_sha256");
    if (only) q = q.eq("subject_route", only);
    return q.order("subject_route").order("chapter_slug").order("lang").range(from, to);
  });
  return [
    ...rows.map((r) => ({ subjectRoute: r.subject_route, chapterSlug: r.chapter_slug, sha256: r.content_sha256, metaSha256: r.meta_sha256 })),
    ...translated.map((r) => ({ subjectRoute: r.subject_route, chapterSlug: r.chapter_slug, lang: r.lang as NotesAltLang, sha256: r.content_sha256 })),
  ];
}

/** Marks the changed chapters' pages stale on the live site. Throws if the site refuses. */
async function refreshPages(site: string, chapters: ChapterKey[]): Promise<void> {
  const secret = process.env.CRON_SECRET;
  if (!secret) throw new Error("--refresh needs CRON_SECRET in the environment");
  const res = await fetch(new URL("/api/notes/revalidate", site), {
    method: "POST",
    headers: { authorization: `Bearer ${secret}`, "content-type": "application/json" },
    body: JSON.stringify({ chapters }),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`refreshing pages on ${site}: ${res.status} ${body.slice(0, 200)}`);
  console.log(`  refreshed pages on ${site}: ${body}`);
}

async function main() {
  const started = Date.now();
  const chapters = only ? NOTES_CHAPTERS.filter((c) => c.subjectRoute === only) : NOTES_CHAPTERS;
  if (only && chapters.length === 0) throw new Error(`no notes chapters for subject "${only}"`);
  // First registration of a key wins, as in the content files (buildContentFiles refuses duplicates).
  const metas = new Map<string, string>();
  for (const c of chapters) {
    const name = contentFileName(c.subjectRoute, c.chapterSlug);
    if (!metas.has(name)) metas.set(name, serializeChapterMeta(buildChapterMeta(c)));
  }
  const local = publishRowsFromFiles(buildContentFiles([...chapters, ...(await loadAllTranslations(chapters))]).files, metas);
  const remote = await readRemote();
  const plan = planNotesPublish(local, remote);
  const mb = (rows: readonly PublishRow[]) => (rows.reduce((n, r) => n + Buffer.byteLength(r.text), 0) / 1e6).toFixed(1);

  console.log(`${target} (${new URL(url!).hostname}): ${local.length} chapters in the source, ${remote.length} rows in the table`);
  console.log(
    `  new ${plan.inserts.length} (${mb(plan.inserts)} MB) · changed ${plan.updates.length} (${mb(plan.updates)} MB) · summary only ${plan.metaUpdates.length} · unchanged ${plan.unchanged} · rows with no chapter ${plan.removals.length}`,
  );
  const show = (label: string, keys: RowKey[]) => {
    for (const k of keys.slice(0, 15)) console.log(`  ${label} ${k.subjectRoute}/${k.chapterSlug}${k.lang ? ` (${k.lang})` : ""}`);
    if (keys.length > 15) console.log(`  ... and ${keys.length - 15} more ${label}`);
  };
  show("changed", plan.updates);
  show("summary only", plan.metaUpdates);
  show("no chapter", plan.removals);

  if (check) {
    const ok = plan.inserts.length === 0 && plan.updates.length === 0 && plan.metaUpdates.length === 0 && plan.removals.length === 0;
    console.log(ok ? "The table matches the source exactly." : "The table does NOT match the source: run notes:publish -- --apply (and --prune).");
    // exitCode, not exit(): process.exit() with a request socket still closing aborts Node on Windows.
    process.exitCode = ok ? 0 : 1;
    return;
  }
  if (!apply) {
    console.log(`\nDry run: nothing written. Add --apply to write to ${target}${plan.removals.length ? " (and --prune to delete rows with no chapter)" : ""}.`);
    return;
  }

  const commit = sourceCommit();
  const publishedAt = new Date().toISOString();
  const changedRows = [...plan.inserts, ...plan.updates];
  const toWrite = changedRows.filter((r) => !r.lang);
  const translations = changedRows.filter((r) => r.lang);
  let written = 0;
  for (const batch of batches(toWrite)) {
    const { error } = await db.from("notes_chapters").upsert(
      batch.map((r) => ({
        subject_route: r.subjectRoute,
        chapter_slug: r.chapterSlug,
        content: JSON.parse(r.text),
        content_sha256: r.sha256,
        meta: JSON.parse(r.metaText!),
        meta_sha256: r.metaSha256!,
        source_commit: commit,
        published_at: publishedAt,
        // The sitemap's lastmod for this chapter's pages (migration 0380): only content writes reach here.
        content_changed_at: publishedAt,
      })),
      { onConflict: "subject_route,chapter_slug" },
    );
    if (error) throw new Error(`writing ${batch[0].subjectRoute}/${batch[0].chapterSlug} and ${batch.length - 1} more: ${error.message}`);
    written += batch.length;
    process.stdout.write(`\r  written ${written}/${toWrite.length}`);
  }
  if (toWrite.length) process.stdout.write("\n");

  // After the English rows: each translation references its chapter's row.
  for (const batch of batches(translations)) {
    const { error } = await db.from("notes_chapter_translations").upsert(
      batch.map((r) => ({
        subject_route: r.subjectRoute,
        chapter_slug: r.chapterSlug,
        lang: r.lang!,
        content: JSON.parse(r.text),
        content_sha256: r.sha256,
        source_commit: commit,
        published_at: publishedAt,
      })),
      { onConflict: "subject_route,chapter_slug,lang" },
    );
    if (error) throw new Error(`writing the translation of ${batch[0].subjectRoute}/${batch[0].chapterSlug} and ${batch.length - 1} more: ${error.message}`);
  }
  if (translations.length) console.log(`  translations written ${translations.length}`);

  // Summary-only changes: the two summary columns alone (an upsert would need the content too, and
  // would move published_at for a chapter whose content did not change).
  let metaWritten = 0;
  const queue = [...plan.metaUpdates];
  await Promise.all(
    Array.from({ length: Math.min(META_CONCURRENCY, queue.length) }, async () => {
      for (let r = queue.shift(); r; r = queue.shift()) {
        const { error } = await db
          .from("notes_chapters")
          .update({ meta: JSON.parse(r.metaText!), meta_sha256: r.metaSha256! })
          .eq("subject_route", r.subjectRoute)
          .eq("chapter_slug", r.chapterSlug);
        if (error) throw new Error(`writing the summary of ${r.subjectRoute}/${r.chapterSlug}: ${error.message}`);
        metaWritten++;
        process.stdout.write(`\r  summaries written ${metaWritten}/${plan.metaUpdates.length}`);
      }
    }),
  );
  if (plan.metaUpdates.length) process.stdout.write("\n");

  if (prune && plan.removals.length) {
    for (const r of plan.removals) {
      const del = db.from(r.lang ? "notes_chapter_translations" : "notes_chapters").delete().eq("subject_route", r.subjectRoute).eq("chapter_slug", r.chapterSlug);
      const { error } = await (r.lang ? del.eq("lang", r.lang) : del);
      if (error) throw new Error(`deleting ${r.subjectRoute}/${r.chapterSlug}: ${error.message}`);
    }
    console.log(`  deleted ${plan.removals.length} rows with no chapter`);
  }

  const changed = chaptersToRefresh(plan, { pruned: prune });
  if (pathsOut) {
    const paths = notesCloudFrontPaths(changed);
    writeFileSync(pathsOut, JSON.stringify(paths));
    console.log(`  ${paths.length} CloudFront paths to clear -> ${pathsOut}`);
  }
  if (refresh && changed.length) await refreshPages(refresh, changed);
  console.log(`done in ${((Date.now() - started) / 1000).toFixed(1)} s (commit ${commit.slice(0, 12)})`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
