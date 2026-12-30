/**
 * Second pass over the doubtful MPSC answers (owner, 2026-12-30).
 * Three derived answers corrected (MPSC published no key for these papers):
 *   State Services Mains 2016 Q12: C -> B (MPSC keys the same passive कर्मकर्तरी in ssm-2018 Q30, same options).
 *   State Services Mains 2016 Q26: B -> D (a prefix comes before the word; तद्धित endings do join pronouns).
 *   STI Mains 2014 Q17: C -> B (MPSC keys the indirect object as विधेयपूरक in aso-2013 Q36 and gbm-p1-2024 Q32).
 * Three solutions corrected, answer unchanged: 2017-c-clerk Q22, ssm-2017 Q13, ssp-2024 Q28 (English and Marathi).
 *
 *   npx tsx scripts/mpsc-mains/fix-answers-2026-12-30b.ts > fix.sql   # reads the rows, prints the SQL
 *   psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f fix.sql             # one guarded transaction
 *
 * Run it BEFORE apply-notices.ts: ssp-2024 Q28's notice goes above the corrected working.
 * Refuses unless each stored hash, key and old line are as reviewed. Undo a key: swap `from` and `to`.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const KEYS = [
  {
    id: "f07cfe66-6900-46a5-b776-993fc53a829b",
    from: "C",
    to: "B",
    note: "'दिली जाईल' is the जा passive; MPSC keys it कर्मकर्तरी (ssm-2018 Q30).",
    solution: `'दिली जाईल' हे क्रियापद मुख्य धातूचे भूतकाळी रूप (दिली) + 'जा' या धातूचे रूप (जाईल) असे बनले आहे. कर्ता वाक्यात सांगितलेला नाही, आणि क्रियापद 'समज' या कर्माप्रमाणे स्त्रीलिंगी एकवचनी आहे.
अशा रचनेला कर्मकर्तरी (नवीन कर्मणी) प्रयोग म्हणतात, उदा. 'पारध्याकडून मोर पकडला गेला'.
शक्यकर्मणीत क्रिया करण्याचे सामर्थ्य दिसते (त्याला काम करवते); येथे तसा अर्थ नाही.
म्हणून उत्तर (B) कर्मकर्तरी.`,
  },
  {
    id: "8af0f983-3df3-4bed-aa13-957bc38f5f87",
    from: "B",
    to: "D",
    note: "(a) is false (a prefix comes before the word); (b) and (c) are true.",
    solution: `(a) चूक: उपसर्ग शब्दाच्या आधी लागतो, उदा. अप + यश = अपयश. शब्दाच्या शेवटी लागतो तो प्रत्यय.
(b) बरोबर: धातू सोडून इतर शब्दांना, म्हणजे नाम, सर्वनाम, विशेषण व अव्यय यांना, लागणारे प्रत्यय तद्धित असतात, उदा. आपला + पणा = आपलेपणा.
(c) बरोबर: धातूला लागणारे ते कृत् प्रत्यय आणि इतर शब्दांना लागणारे ते तद्धित प्रत्यय.
म्हणून उत्तर (D) फक्त (b) व (c) बरोबर.`,
  },
  {
    id: "c1dc239d-ba9d-4bd2-83ef-b74272da02e5",
    from: "C",
    to: "B",
    note: "गुरुदक्षिणा is the कर्म; MPSC keys the indirect object as विधेयपूरक (aso-2013 Q36, gbm-p1-2024 Q32).",
    solution: `वाक्याचे भाग पाहू.
श्रीकृष्णाने: देणारा, म्हणजे कर्ता (उद्देश्य).
गुरुदक्षिणा: काय दिले, म्हणजे कर्म.
दिली: क्रियापद (विधेय).
सांदीपनींना: कोणाला दिली हे सांगून विधेयाचा अर्थ पूर्ण करणारा शब्द, म्हणजे विधेय पूरक.
आयोगाने 'यशोदाने श्रीकृष्णाला लोणी दिले' या तशाच वाक्यात 'श्रीकृष्णाला' हे विधेय पूरक मानले आहे (ASO मुख्य परीक्षा 2013).
म्हणून उत्तर (B) सांदीपनींना.`,
  },
] as const;

/** [table, id, old line, new line]: the old line must be there exactly once. */
const LINES: { table: "questions" | "question_translations"; id: string; from: string; to: string }[] = [
  {
    table: "questions",
    id: "8a102f02-75d6-4cd2-a728-5ce0355e3a67",
    from: "पारंपरिक मराठी वर्णमालेत 12 स्वर (स्वरादी धरून) आणि 36 व्यंजने आहेत: 12 + 36 = 48 वर्ण.",
    to: "पारंपरिक मराठी वर्णमालेत 12 स्वर, 2 स्वरादी (अनुस्वार व विसर्ग) आणि 34 व्यंजने आहेत: 12 + 2 + 34 = 48 वर्ण.",
  },
  {
    table: "questions",
    id: "9c04c976-4379-4d73-a6da-d172e12f2f02",
    from: "(d) यणादेश: प्रति + अर्थ = प्रीत्यर्थ (इ चा य्), (i).",
    to: "(d) यणादेश: प्रीति + अर्थ = प्रीत्यर्थ (इ चा य्), (i).",
  },
  {
    table: "questions",
    id: "310b3f93-55a5-4165-8374-457652293135",
    from: "(c) is true: literacy is 82.91 percent.\n(d) is false: the 2011 sex ratio of Maharashtra is 929, not 925.\nSo the true statements are (a), (b) and (c).",
    to: "(c) is taken as true: 82.91 percent was the first figure of the 2011 census. The later figure is 82.34 percent.\n(d) is taken as false: the later figure is 929. The first figure was 925.",
  },
  {
    table: "question_translations",
    id: "310b3f93-55a5-4165-8374-457652293135",
    from: "(c) सत्य: साक्षरता 82.91 टक्के आहे.\n(d) असत्य: 2011 मध्ये महाराष्ट्राचे लिंग गुणोत्तर 925 नसून 929 आहे.\nम्हणून (a), (b) आणि (c) ही विधाने बरोबर आहेत.",
    to: "(c) सत्य धरले आहे: 82.91 टक्के हा 2011 च्या जनगणनेचा सुरुवातीचा आकडा आहे. नंतरचा आकडा 82.34 टक्के आहे.\n(d) असत्य धरले आहे: नंतरचा आकडा 929 आहे. सुरुवातीचा आकडा 925 होता.",
  },
];

const RUN = "mpsc-doubtful-121-2026-12-30";
const lit = (s: string) => `'${s.replace(/'/g, "''")}'`;

async function main() {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const out = ["begin;", "set local lock_timeout = '3s';"];
  for (const f of KEYS) {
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
  for (const l of LINES) {
    const where = l.table === "questions" ? `id = ${lit(l.id)}` : `question_id = ${lit(l.id)} and lang = 'mr'`;
    out.push(`do $fix$ declare n int; begin
  update public.${l.table} set solution = replace(solution, ${lit(l.from)}, ${lit(l.to)}) where ${where} and position(${lit(l.from)} in solution) > 0;
  get diagnostics n = row_count; if n <> 1 then raise exception 'line ${l.table} ${l.id}'; end if;
end $fix$;`);
  }
  out.push("commit;");
  console.log(out.join("\n"));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
