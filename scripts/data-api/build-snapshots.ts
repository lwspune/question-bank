/**
 * The data API's snapshot files by hand (migration 0345). The nightly build
 * runs on the AWS stack at 00:30 IST (DataSnapshotRule); this is for a new
 * partner's first file during the day, or a rebuild after a big fix.
 *
 *   npm run data:snapshots                          # dry run: the files due tonight, and each one's newest file
 *   npm run data:snapshots -- --apply               # build every file due now (English and partners' languages)
 *   npm run data:snapshots -- --exam=jee-mains --apply   # build this exam's English file now, due or not
 *   npm run data:snapshots -- --exam=jee-mains --lang=hi,te --apply   # and these languages' files (migration 0347)
 *
 * Reads production (.env.local). Writes only with --apply.
 */
import { config } from "dotenv";
config({ path: ".env.local" });
import { createClient } from "@supabase/supabase-js";
import { examForSlug } from "../../src/lib/dataApi/service";
import { buildExamSnapshot, dueSnapshots, latestSnapshot } from "../../src/lib/dataApi/snapshotService";
import { isDataLanguage, type SnapshotLang } from "../../src/lib/dataApi/languages";

function arg(name: string): string | undefined {
  const p = `--${name}=`;
  return process.argv.find((a) => a.startsWith(p))?.slice(p.length);
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are needed (.env.local)");
  const admin = createClient(url, key, { auth: { persistSession: false } });
  const apply = process.argv.includes("--apply");

  const slug = arg("exam");
  let files: { examId: string; lang: SnapshotLang }[];
  if (slug) {
    const exam = await examForSlug(admin, slug);
    if (!exam) throw new Error(`No exam is called "${slug}".`);
    const langs = (arg("lang") ?? "").split(",").filter(Boolean);
    const bad = langs.filter((l) => !isDataLanguage(l));
    if (bad.length) throw new Error(`Unknown language: ${bad.join(", ")} (hi, mr, te, bn, ml)`);
    files = [{ examId: exam.id, lang: "en" }, ...langs.map((lang) => ({ examId: exam.id, lang: lang as SnapshotLang }))];
  } else {
    files = await dueSnapshots(admin);
  }

  const examIds = [...new Set(files.map((f) => f.examId))];
  const { data: names } = await admin.from("exams").select("id, name").in("id", examIds.length ? examIds : ["00000000-0000-0000-0000-000000000000"]);
  const nameOf = new Map((names ?? []).map((e) => [e.id as string, e.name as string]));
  const label = (f: { examId: string; lang: SnapshotLang }) => `${nameOf.get(f.examId) ?? f.examId} [${f.lang}]`;
  console.log(slug ? `exam ${slug}:` : `${files.length} file(s) due tonight:`);
  for (const f of files) {
    const last = await latestSnapshot(admin, f.examId, f.lang);
    console.log(`  ${label(f)}  newest file: ${last ? `${last.built_at} (${last.question_count} q)` : "none"}`);
  }
  if (!apply) {
    console.log("dry run: nothing built. Add --apply to build.");
    return;
  }
  for (const f of files) {
    const started = Date.now();
    const rec = await buildExamSnapshot(admin, f.examId, url, new Date(), f.lang);
    console.log(`  built ${label(f)}: ${rec.question_count} q, ${(rec.bytes / 1e6).toFixed(1)} MB, ${((Date.now() - started) / 1000).toFixed(1)} s`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
