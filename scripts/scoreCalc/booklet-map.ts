/**
 * Add a booklet code to a score calculator from students' photos (migration 0324).
 *
 *   npm run score:booklet-map -- --calculator=rimc --code=B                       # list the uploads waiting
 *   npm run score:booklet-map -- --calculator=rimc --code=B --download=<dir>      # save their photos to read
 *   npm run score:booklet-map -- --calculator=rimc --code=B --order=<file.json>   # dry run: check the order
 *   npm run score:booklet-map -- --calculator=rimc --code=B --order=<file.json> --apply
 *
 * <file.json> is { "ref": [d1, d2, ...] }: code B's question i+1 is code D
 * question ref[i], read off the photos by matching each question's WORDS to
 * code D's (never by guessing a pattern). Checked to name every question once
 * before anything is written; the database checks it again (is_full_order).
 *
 * --apply writes the order, marks every waiting upload of that code mapped,
 * deletes their photos and emails each student that their code can be marked.
 * Reads production (.env.local in the folder it runs from: the main checkout).
 * Download to the session scratchpad, never into the repo, and delete it after.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { BOOKLET_BUCKET, BOOKLET_CALCULATORS, type BookletCalculator } from "../../src/lib/scoreCalc/bookletUploads";
import { isBookletOrder, RIMC_PAPERS } from "../../src/lib/scoreCalc/rimc";
import { sendEmail, THROTTLE_MS } from "../../src/lib/email/resend";
import { SITE_URL } from "../../src/lib/brand";

const QUESTIONS: Record<BookletCalculator, number> = { rimc: RIMC_PAPERS.gk.questions };
const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const calculator = arg("calculator") as BookletCalculator;
  const code = arg("code") ?? "";
  if (!BOOKLET_CALCULATORS[calculator]) throw new Error("--calculator=rimc");
  if (!/^[A-Z]$/.test(code)) throw new Error("--code=<one capital letter>");
  const sitting = BOOKLET_CALCULATORS[calculator].sitting;
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  const { data: rows, error } = await db
    .from("score_booklet_uploads")
    .select("id, user_id, file_count, submitted_at")
    .eq("calculator", calculator)
    .eq("sitting", sitting)
    .eq("code", code)
    .eq("status", "submitted")
    .order("submitted_at");
  if (error) throw error;
  const waiting = rows ?? [];
  console.log(`${calculator} ${sitting} code ${code}: ${waiting.length} upload(s) waiting`);
  for (const r of waiting) console.log(`  ${r.id}  ${r.file_count} photo(s)  ${r.submitted_at}`);

  const dir = arg("download");
  if (dir) {
    for (const r of waiting) {
      const folder = `${calculator}/${sitting}/${code}/${r.id}`;
      const { data: files } = await db.storage.from(BOOKLET_BUCKET).list(folder, { limit: 100 });
      const out = join(dir, r.id);
      mkdirSync(out, { recursive: true });
      for (const f of files ?? []) {
        const { data, error: dlErr } = await db.storage.from(BOOKLET_BUCKET).download(`${folder}/${f.name}`);
        if (dlErr || !data) throw new Error(`download ${f.name}: ${dlErr?.message}`);
        writeFileSync(join(out, f.name), Buffer.from(await data.arrayBuffer()));
      }
      console.log(`  saved ${files?.length ?? 0} photo(s) to ${out}`);
    }
    return;
  }

  const orderFile = arg("order");
  if (!orderFile) return;
  const ref = (JSON.parse(readFileSync(orderFile, "utf8")) as { ref: number[] }).ref;
  if (!isBookletOrder(ref, QUESTIONS[calculator])) throw new Error(`the order must name each of questions 1-${QUESTIONS[calculator]} once`);
  const moved = ref.filter((d, i) => d !== i + 1).length;
  console.log(`order OK: ${moved} of ${ref.length} questions sit at a different number than in code D`);
  if (!process.argv.includes("--apply")) {
    console.log("DRY RUN: add --apply to save the order, mark the uploads, delete the photos and email the students.");
    return;
  }

  const { error: insErr } = await db.from("score_booklet_orders").upsert({ calculator, sitting, code, ref_numbers: ref });
  if (insErr) throw insErr;
  console.log(`saved the code ${code} order`);

  const page = `${SITE_URL}/score-calculator/${calculator}`;
  for (const r of waiting) {
    const folder = `${calculator}/${sitting}/${code}/${r.id}`;
    const { data: files } = await db.storage.from(BOOKLET_BUCKET).list(folder, { limit: 100 });
    const paths = (files ?? []).map((f) => `${folder}/${f.name}`);
    if (paths.length) await db.storage.from(BOOKLET_BUCKET).remove(paths);
    const now = new Date().toISOString();
    await db.from("score_booklet_uploads").update({ status: "mapped", mapped_at: now, photos_deleted_at: now }).eq("id", r.id);

    const { data: u } = await db.auth.admin.getUserById(r.user_id as string);
    const to = u?.user?.email;
    if (!to) continue;
    const text =
      `Thank you for the photos of your GK booklet. Code ${code} can now be marked.\n\n` +
      `Open the calculator on the same phone, pick code ${code} and tap See my score: your answers are still saved there.\n${page}\n\n` +
      `Your photos have been deleted. PYQ Vault`;
    const sent = await sendEmail({
      to,
      subject: `Your RIMC GK booklet code ${code} can now be marked`,
      text,
      html: `<p>${text.replace(/\n/g, "<br>").replace(page, `<a href="${page}">${page}</a>`)}</p>`,
    });
    if (sent.ok) await db.from("score_booklet_uploads").update({ notified_at: new Date().toISOString() }).eq("id", r.id);
    console.log(`  ${r.id}: photos deleted, email ${sent.ok ? "sent" : `FAILED (${sent.error})`}`);
    await new Promise((res) => setTimeout(res, THROTTLE_MS));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
