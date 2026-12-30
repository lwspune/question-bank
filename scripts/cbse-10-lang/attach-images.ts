/**
 * Crop a paper's figures and attach them to its committed rows.
 *   npx tsx --env-file=../Question_Bank/.env.local scripts/cbse-10-lang/attach-images.ts <id> [--apply]
 * data/<id>.figs.json: [{ "refs": ["Q2(i)", ...], "page": 5, "bbox": [x0,y0,x1,y1], "watermark"?: "none" }]
 * page is 0-based (as in out/<id>/pNN.png), bbox is in fractions of the page.
 * Look at the crops in out/<id>-figs before --apply. A row with an image is left alone.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { uploadImage } from "../../src/lib/storage/images";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { DATA, EXAM_NAME, ORG_ID, parseId } from "./config";

type Fig = { refs: string[]; page: number; bbox: [number, number, number, number]; watermark?: string };

async function main() {
  const id = process.argv[2];
  const apply = process.argv.includes("--apply");
  const p = parseId(id);
  const figs = JSON.parse(readFileSync(join(DATA, `${id}.figs.json`), "utf8")) as Fig[];
  const dir = join(__dirname, "out", `${id}-figs`);
  mkdirSync(dir, { recursive: true });
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data: exam, error: eErr } = await client.from("exams").select("id").eq("name", EXAM_NAME).single();
  if (eErr) throw new Error(eErr.message);
  for (const [i, f] of figs.entries()) {
    const out = join(dir, `fig-${i}.png`);
    execFileSync("python", ["-P", join(__dirname, "prep.py"), id, `--crop=${f.page}:${f.bbox.join(",")}:${out}`]);
    const issue = figureWatermarkIssue(f.refs[0], await checkFigureFile(out), f.watermark);
    if (issue) throw new Error(issue);
    console.log(`${f.refs.join(", ")} -> ${out}`);
    if (!apply) continue;
    const { data: rows, error } = await client.from("questions").select("id, question_number, image_url").eq("exam_id", exam.id).eq("source_file", p.sourceFile).in("question_number", f.refs);
    if (error) throw new Error(error.message);
    if (rows!.length !== f.refs.length) throw new Error(`${id}: ${rows!.length} rows found for ${f.refs.length} refs`);
    const bare = rows!.filter((r) => !r.image_url).map((r) => r.id as string);
    if (!bare.length) continue;
    const path = await uploadImage(client, ORG_ID, readFileSync(out), "image/png");
    const { error: uErr } = await client.from("questions").update({ image_url: path }).in("id", bare);
    if (uErr) throw new Error(uErr.message);
    console.log(`  attached to ${bare.length} row(s)`);
  }
  if (!apply) console.log("[dry run] look at the crops, then --apply");
}
main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
