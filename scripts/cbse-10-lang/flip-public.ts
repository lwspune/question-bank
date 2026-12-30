/**
 * Flip the answered rows of committed papers to PUBLIC. A row whose question
 * needs a printed picture (`_figure`) must carry it first, or the run refuses.
 *   npx tsx --env-file=../Question_Bank/.env.local scripts/cbse-10-lang/flip-public.ts <id...> [--apply]
 */
import { createClient } from "@supabase/supabase-js";
import { EXAM_NAME, parseId } from "./config";
import { readFile } from "./io";
import { isCopy } from "./lib";

async function main() {
  const apply = process.argv.includes("--apply");
  const ids = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data: exam, error: eErr } = await client.from("exams").select("id").eq("name", EXAM_NAME).single();
  if (eErr) throw new Error(eErr.message);
  for (const id of ids) {
    const { data: rows, error } = await client
      .from("questions")
      .select("id, question_number, question_format, solution, visibility, image_url, cancelled_note, options(is_correct)")
      .eq("exam_id", exam.id)
      .eq("source_file", parseId(id).sourceFile);
    if (error) throw new Error(error.message);
    const needsFigure = new Set(readFile(id).questions.flatMap((q) => (!isCopy(q) && q._figure ? [q.ref] : [])));
    const bare = rows!.filter((r) => needsFigure.has(r.question_number) && !r.image_url).map((r) => r.question_number);
    if (bare.length) throw new Error(`${id}: no figure on ${bare.join(", ")}`);
    const unanswered = rows!.filter((r) => !r.solution?.trim() || (r.question_format === "mcq" && !r.cancelled_note && r.options.filter((o) => o.is_correct).length !== 1));
    if (unanswered.length) throw new Error(`${id}: no answer on ${unanswered.map((r) => r.question_number).join(", ")}`);
    const flip = rows!.filter((r) => r.visibility !== "PUBLIC").map((r) => r.id as string);
    if (apply && flip.length) {
      const { error: uErr } = await client.from("questions").update({ visibility: "PUBLIC" }).in("id", flip);
      if (uErr) throw new Error(uErr.message);
    }
    console.log(`${id}: ${rows!.length} rows, ${flip.length} ${apply ? "made PUBLIC" : "to make PUBLIC"}`);
  }
  if (!apply) console.log("[dry run] --apply writes");
}
main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
