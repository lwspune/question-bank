/**
 * The data API's snapshot files by hand (migration 0345). The nightly build
 * runs on the AWS stack at 00:30 IST (DataSnapshotRule); this is for a new
 * partner's first file during the day, or a rebuild after a big fix.
 *
 *   npm run data:snapshots                          # dry run: the exams due tonight, and each one's newest file
 *   npm run data:snapshots -- --apply               # build every exam due now
 *   npm run data:snapshots -- --exam=jee-mains --apply   # build this exam now, due or not
 *
 * Reads production (.env.local). Writes only with --apply.
 */
import { config } from "dotenv";
config({ path: ".env.local" });
import { createClient } from "@supabase/supabase-js";
import { examForSlug } from "../../src/lib/dataApi/service";
import { buildExamSnapshot, dueSnapshotExams, latestSnapshot } from "../../src/lib/dataApi/snapshotService";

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
  let examIds: string[];
  if (slug) {
    const exam = await examForSlug(admin, slug);
    if (!exam) throw new Error(`No exam is called "${slug}".`);
    examIds = [exam.id];
  } else {
    examIds = await dueSnapshotExams(admin);
  }

  const { data: names } = await admin.from("exams").select("id, name").in("id", examIds.length ? examIds : ["00000000-0000-0000-0000-000000000000"]);
  const nameOf = new Map((names ?? []).map((e) => [e.id as string, e.name as string]));
  console.log(slug ? `exam ${slug}:` : `${examIds.length} exam(s) due tonight:`);
  for (const id of examIds) {
    const last = await latestSnapshot(admin, id);
    console.log(`  ${nameOf.get(id) ?? id}  newest file: ${last ? `${last.built_at} (${last.question_count} q)` : "none"}`);
  }
  if (!apply) {
    console.log("dry run: nothing built. Add --apply to build.");
    return;
  }
  for (const id of examIds) {
    const started = Date.now();
    const rec = await buildExamSnapshot(admin, id, url);
    console.log(`  built ${nameOf.get(id) ?? id}: ${rec.question_count} q, ${(rec.bytes / 1e6).toFixed(1)} MB, ${((Date.now() - started) / 1000).toFixed(1)} s`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
