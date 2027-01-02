/**
 * Attach a figure cropped from the UPSC print to an NDA question that has none.
 *
 *   npx tsx ../qb-nda-hindi/scripts/nda-hindi/attach-figures.ts <figures.json> [--apply]   (main checkout)
 *
 * figures.json: [{ "id": "<question uuid>", "label": "NDA 2024-II GAT Q67", "file": "<png path>" }]
 *
 * Uploads each PNG to `question-images` as nda/<question id>.png and stores that
 * bucket PATH in questions.image_url (the convention the render layer resolves).
 * DRY RUN by default. Refuses the whole run if any row already carries a
 * DIFFERENT image: a wrong figure is worse than none, and image_url is not in
 * content_hash, so nothing later would notice. Re-running is a no-op.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { assertNoWatermark } from "../lib/figures/upload";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
const BUCKET = "question-images";

type Job = { id: string; label: string; file: string };

async function main() {
  const args = process.argv.slice(2);
  const apply = args.includes("--apply");
  const [listPath] = args.filter((a) => !a.startsWith("--"));
  if (!listPath) throw new Error("usage: attach-figures.ts <figures.json> [--apply]");
  const jobs = JSON.parse(readFileSync(listPath, "utf8")) as Job[];
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  const plan: { job: Job; key: string }[] = [];
  const problems: string[] = [];
  for (const job of jobs) {
    if (!existsSync(job.file)) problems.push(`${job.label}: no file ${job.file}`);
    const key = `nda/${job.id}.png`;
    const { data, error } = await client.from("questions").select("id, image_url").eq("id", job.id).maybeSingle();
    if (error) throw new Error(`${job.label}: ${error.message}`);
    if (!data) problems.push(`${job.label}: no row ${job.id}`);
    else if (data.image_url === key) console.log(`  ${job.label}: already attached`);
    else if (data.image_url) problems.push(`${job.label}: already has ${data.image_url}, refusing`);
    else plan.push({ job, key });
  }
  for (const p of plan) console.log(`  ${p.job.label} -> ${p.key}`);
  if (problems.length) throw new Error(`refusing:\n  ${problems.join("\n  ")}`);
  if (!apply) return console.log(`[dry run] ${plan.length} figure(s) to attach; pass --apply.`);

  for (const p of plan) {
    await assertNoWatermark(p.job.file, p.key);
    const { error: upErr } = await client.storage
      .from(BUCKET)
      .upload(p.key, readFileSync(p.job.file), { contentType: "image/png", upsert: true });
    if (upErr) throw new Error(`${p.job.label}: upload failed: ${upErr.message}`);
    const { error } = await client.from("questions").update({ image_url: p.key }).eq("id", p.job.id).is("image_url", null);
    if (error) throw new Error(`${p.job.label}: update failed: ${error.message}`);
  }
  console.log(`attached ${plan.length} figure(s).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
