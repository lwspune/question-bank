/**
 * Replace the figure of ONE question on a paper that is already live (commit.ts refuses a
 * PUBLIC paper). Uploads the current figures/<paper>/Qnnn.png and points the row at it; the
 * old object is left in storage (a cached page may still link it).
 *
 *   npx tsx --env-file=.env.local ../qb-apeap/scripts/ap-eapcet/refigure.ts <paper> <n> [--apply]
 */
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync } from "node:fs";
import { uploadImage } from "../../src/lib/storage/images";
import { ORG_ID, figurePath } from "./config";
import { apSitting } from "./lib";

async function main() {
  const [paper, nArg] = process.argv.slice(2);
  const n = Number(nArg);
  if (!paper || !Number.isInteger(n)) throw new Error("usage: refigure.ts <paper> <n> [--apply]");
  const apply = process.argv.includes("--apply");
  const sitting = apSitting(paper);
  const f = figurePath(paper, n);
  if (!existsSync(f)) throw new Error(`${f} not found (run figures.py ${paper})`);

  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const { data: exam } = await client.from("exams").select("id").eq("name", sitting.examName).single();
  const { data: rows, error } = await client
    .from("questions")
    .select("id, image_url")
    .eq("exam_id", exam!.id)
    .eq("source_file", sitting.sourceFile)
    .eq("question_number", String(n));
  if (error) throw new Error(error.message);
  if (rows?.length !== 1) throw new Error(`expected 1 row for Q${n} of ${sitting.sourceFile}, found ${rows?.length ?? 0}`);
  console.log(`Q${n} ${rows[0].id}: image now ${rows[0].image_url ?? "none"}`);
  if (!apply) return console.log("DRY RUN: pass --apply to upload and repoint.");

  const url = await uploadImage(client, ORG_ID, readFileSync(f), "image/png");
  const { error: uErr } = await client.from("questions").update({ image_url: url }).eq("id", rows[0].id);
  if (uErr) throw new Error(uErr.message);
  console.log(`Q${n}: image -> ${url}`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
