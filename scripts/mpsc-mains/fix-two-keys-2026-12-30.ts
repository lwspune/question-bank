/**
 * Two derived answers corrected (owner, 2026-12-30). MPSC published no key for
 * either paper; both answers were ours and both were wrong.
 *   State Services Mains 2016 Q27: C -> D (all three splits are correct).
 *   STI Mains 2014 Q36: A -> B (the only option whose four pairs all match).
 *
 *   npx tsx scripts/mpsc-mains/fix-two-keys-2026-12-30.ts > fix.sql   # reads the rows, prints the SQL
 *   psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f fix.sql             # one guarded transaction
 *
 * It refuses unless the stored hash can be reproduced from the stored text and
 * old key. Undo: swap `from` and `to`. A re-commit of either paper
 * (commit.ts) writes the no-key line over the solution: run this again after it.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const FIXES = [
  {
    id: "ac63bce2-578c-46c9-89d8-c91eec16643f",
    from: "C",
    to: "D",
    note: "All three sandhi splits are correct; our derived key had marked only (c).",
    solution: `व्यंजनसंधीत पुढचे व्यंजन कठोर असेल तर आधीचे व्यंजन कठोर होते, आणि पुढे अनुनासिक असेल तर आधीचे व्यंजन त्याच वर्गातील अनुनासिक होते.
(a) वाग् + ताडन: 'त' कठोर असल्याने 'ग्' चा 'क्' होतो, म्हणून वाक्ताडन. बरोबर.
(b) क्षुध् + पिपासा: 'प' कठोर असल्याने 'ध्' चा 'त्' होतो, म्हणून क्षुत्पिपासा. बरोबर.
(c) षट् + मास: 'म' अनुनासिक असल्याने 'ट्' चा 'ण्' होतो, म्हणून षण्मास. बरोबर.
म्हणून उत्तर (D) (a), (b), (c) बरोबर.`,
  },
  {
    id: "820fa881-a548-4688-a43c-9f09ab2070bb",
    from: "A",
    to: "B",
    note: "Only option B matches all four letter-shape pairs; our derived key had marked A.",
    solution: `प्रत्येक गटातील अक्षरांचा आकार पाहू.
A. शेवटी उभादंड (अक्षराला जोडलेला): ख, घ. म्हणून A-II.
B. अर्धादंड असणारी पण अर्धी होऊ न शकणारी: ट, ठ. जोडाक्षरात ती पाय मोडून लिहितात. म्हणून B-IV.
C. शेवटी स्वतंत्र उभादंड (अक्षरापासून सुटा): ग, ण. म्हणून C-I.
D. मध्ये उभादंड: क, फ. म्हणून D-III.
म्हणून उत्तर (B) A-II, B-IV, C-I, D-III.`,
  },
] as const;

const RUN = "mpsc-mains-two-keys-2026-12-30";
const lit = (s: string) => `'${s.replace(/'/g, "''")}'`;

async function main() {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const out = ["begin;", "set local lock_timeout = '3s';"];
  for (const f of FIXES) {
    const { data, error } = await db
      .from("questions")
      .select("text, content_hash, options(label, text, is_correct)")
      .eq("id", f.id)
      .single();
    if (error) throw error;
    const opts = [...(data.options as { label: string; text: string; is_correct: boolean }[])].sort((a, b) =>
      a.label.localeCompare(b.label)
    );
    const key = opts.filter((o) => o.is_correct).map((o) => o.label).join(",");
    if (key !== f.from) throw new Error(`${f.id}: key is ${key}, reviewed ${f.from}`);
    const texts = opts.map((o) => o.text);
    const oldHash = data.content_hash as string;
    if (contentHash(data.text as string, texts, f.from) !== oldHash) throw new Error(`${f.id}: hash not reproducible`);
    const newHash = contentHash(data.text as string, texts, f.to);
    out.push(`do $fix$ declare n int; begin
  update public.options set is_correct = false where question_id = ${lit(f.id)} and label = ${lit(f.from)} and is_correct;
  get diagnostics n = row_count; if n <> 1 then raise exception 'old key'; end if;
  update public.options set is_correct = true where question_id = ${lit(f.id)} and label = ${lit(f.to)} and not is_correct;
  get diagnostics n = row_count; if n <> 1 then raise exception 'new key'; end if;
  update public.questions set content_hash = ${lit(newHash)}, solution = ${lit(f.solution)} where id = ${lit(f.id)} and content_hash = ${lit(oldHash)};
  get diagnostics n = row_count; if n <> 1 then raise exception 'question'; end if;
  insert into public.question_reviews (question_id, reviewed_content_hash, method, verdict, run_label, note)
    values (${lit(f.id)}, ${lit(newHash)}, 'blind_rederivation', 'key_fixed', ${lit(RUN)}, ${lit(f.note)});
end $fix$;`);
  }
  out.push("commit;");
  console.log(out.join("\n"));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
