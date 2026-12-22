// Prepare a board subject for the repeat review: slots (a question, or a case
// study's parts together), one evidence file per chapter, and a slots.json.
//   npx tsx scripts/homework/prep.ts [--exam="Maharashtra HSC Class 12"] <Subject> generated-papers/homework/<slug>
// The exam defaults to CBSE Class 12, whose sittings are YEARS; a Maharashtra
// paper is its own sitting ("Feb 2024", "Jul 2024"), labelled by mhSittingLabel;
// so is an NDA paper (--exam="NDA": "NDA 1 2024"), labelled by ndaSittingLabel,
// an MHT-CET shift (--exam="MHT-CET": "10 May 2023 S1"), by cetSittingLabel,
// a CDS paper (--exam="CDS": "CDS 1 2024"), by cdsSittingLabel, and an SSC CGL
// shift (--exam="SSC CGL": "14 Jul 2023 S3", up to four a day), by sscSittingLabel, and
// a JEE Mains sitting (--exam="JEE Mains": "2 Apr 2026 S1", a 2022-2025 day "14 Jun 2022",
// a 2021 paper "2021 Paper 7"), by jeeSittingLabel, and a NEET paper (--exam="NEET":
// "NEET 2024", "Re-NEET 2024"), by neetSittingLabel.
// Then the review follows scripts/homework/REVIEW_BRIEF.md, and scripts/homework/assemble.ts builds the plan file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { reprintSittings } from "@/lib/homework/reprints";
import { isHomeworkPassage } from "@/lib/homework/slotContext";
import { neetSyllabusCut } from "@/lib/homework/neetSyllabus";
import { SHIFTS } from "../ssc-cgl/config";
import { compareSittings, sittingFor, sscSittingLabel } from "@/lib/homework/sittings";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

type Row = {
  id: string; question_number: string | null; text: string; context: string | null; question_format: string;
  pyq_year: number; pyq_month: string | null; source_file: string | null; pyq_note: string | null; image_url: string | null;
  chapter: { name: string } | null; subtopic: { name: string } | null;
  options: { label: string; text: string }[];
};

const qnum = (s: string | null) => {
  const m = /(\d+)/.exec(s ?? "");
  return m ? Number(m[1]) : 9999;
};

async function main() {
  const [subject, out] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const examName = process.argv.find((a) => a.startsWith("--exam="))?.slice("--exam=".length) ?? "CBSE Class 12";
  const isMh = examName.startsWith("Maharashtra");
  const isNda = examName === "NDA";
  const isCet = examName === "MHT-CET";
  // SSC CHSL and CPO (2026-11-16) name shifts as CGL does; their reprints sit in
  // the same repeats.json under their own prefix.
  const sscPrefix = ({ "SSC CGL": "t1-", "SSC CHSL": "chsl-t1-", "SSC CPO": "cpo-t1-" } as Record<string, string>)[examName];
  const isSsc = sscPrefix !== undefined;
  const isSscT2 = examName === "SSC CGL Tier II";
  const isJee = examName === "JEE Mains";
  const isNeet = examName === "NEET";
  // UPSC CAPF (AC) (2026-11-16): one Paper I a year, so its paper is its year.
  const isCapf = examName === "UPSC CAPF (AC)";
  // RRB NTPC (2026-12-22): one CBT 1 shift per paper, named by its date.
  const isRrb = examName === "RRB NTPC" || examName === "RRB NTPC Undergraduate";
  // AFCAT (2026-12-22): two papers a year, read from the note. UPSC CSE: a
  // subject sits in one of the year's two papers, so its paper is its year.
  // CTET, UGC NET and Homi Bhabha (2026-12-22) hold several papers a year, each
  // named by its day (lib/homework/sittings.ts), so the sitting is the paper too.
  // KEAM, CUSAT, NEST, the EAPCETs, RIMC, CLAT and AILET (2026-12-22) likewise.
  const isPaperExam = [
    "AFCAT", "UPSC CSE (Prelims)", "CTET Paper I", "CTET Paper II", "UGC NET", "Homi Bhabha Class 9",
    "KEAM Engineering", "KEAM Pharmacy", "CUSAT CAT", "NEST", "TS EAPCET Engineering", "TS EAPCET Agriculture and Pharmacy",
    "AP EAPCET Engineering", "AP EAPCET Agriculture and Pharmacy", "RIMC", "CLAT", "AILET",
  ].includes(examName);
  const sittingOf = (r: Row) => sittingFor(examName, r);
  // SSC CGL keeps one row for a question a later shift reprinted; repeats.json
  // names the reprints, so they count as sittings (lib/homework/reprints.ts).
  const reprints = isSsc
    ? reprintSittings(
        JSON.parse(readFileSync(join(process.cwd(), "scripts/ssc-cgl/repeats.json"), "utf8")),
        (key) => (SHIFTS[key] ? sscSittingLabel(SHIFTS[key].pyqNote) : undefined),
        sscPrefix
      )
    : new Map<string, string[]>();
  const c = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data: ex } = await c.from("exams").select("id").eq("name", examName).single();
  const { data: sub } = await c.from("subjects").select("id").eq("exam_id", ex!.id).eq("name", subject).single();
  const rows: Row[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await c.from("questions")
      .select("id,question_number,text,context,question_format,pyq_year,pyq_month,source_file,pyq_note,image_url,chapter:chapters(name),subtopic:subtopics(name),options(label,text)")
      .eq("exam_id", ex!.id).eq("subject_id", sub!.id).eq("question_kind", "pyq").eq("visibility", "PUBLIC")
      .order("id").range(from, from + 999);
    if (error) throw error;
    rows.push(...(data as unknown as Row[]));
    if (data.length < 1000) break;
  }
  // JEE Mains: the bank's pre-2021 rows are year-only reprints from a coaching
  // module, with no paper behind them, so they stay out of the plan (2026-11-06).
  // They are written to left-out.json, which assemble.ts carries into the plan's
  // exclusions, so the build knows they were left out on purpose.
  const leftOut: { id: string; reason: string }[] = [];
  if (isJee) {
    for (const r of rows.filter((r) => r.pyq_year < 2021)) {
      leftOut.push({ id: r.id, reason: `a ${r.pyq_year} question reprinted in a coaching module, with no paper or shift` });
    }
    rows.splice(0, rows.length, ...rows.filter((r) => r.pyq_year >= 2021));
    if (leftOut.length) console.log(`left out ${leftOut.length} pre-2021 reprint rows`);
  }
  // NEET: chapters cut from the 2024 syllabus keep only their 2024-on questions
  // (lib/homework/neetSyllabus.ts), recorded in left-out.json like JEE's reprints.
  if (isNeet) {
    const cut = neetSyllabusCut(rows);
    leftOut.push(...cut.leftOut);
    rows.splice(0, rows.length, ...cut.kept);
    if (cut.leftOut.length) console.log(`left out ${cut.leftOut.length} rows from chapters cut in 2024`);
  }

  // A case study = rows of one paper sharing a real passage (not an instruction,
  // including a board section instruction such as Geography's "Give geographical
  // reasons (Any FOUR) :", see lib/homework/slotContext.ts).
  const slots = new Map<string, Row[]>();
  for (const r of rows) {
    const passage = isHomeworkPassage(r.context);
    const key = passage ? `cs|${r.source_file}|${r.context!.trim()}` : `q|${r.id}`;
    (slots.get(key) ?? slots.set(key, []).get(key)!).push(r);
  }
  const paperOf = (r: Row) =>
    isMh || isNda || isCet || isSsc || isSscT2 || isJee || isNeet || isCapf || isRrb || isPaperExam ? sittingOf(r) : /question paper ([\d/A-Z-]+)/.exec(r.pyq_note ?? "")?.[1] ?? r.source_file ?? "?";
  const slotList = [...slots.values()].map((rs) => {
    rs.sort((a, b) => qnum(a.question_number) - qnum(b.question_number) || (a.question_number ?? "").localeCompare(b.question_number ?? ""));
    const lead = rs[0];
    return {
      id: lead.id, rows: rs.map((r) => r.id), year: sittingOf(lead), paper: paperOf(lead),
      qno: lead.question_number ?? "", chapter: lead.chapter?.name ?? "(none)", subtopic: lead.subtopic?.name ?? "",
      caseStudy: rs.length > 1 || isHomeworkPassage(lead.context),
      ...(reprints.has(lead.id) ? { also: reprints.get(lead.id)! } : {}), rs,
    };
  });

  mkdirSync(join(out, "evidence"), { recursive: true });
  const byChapter = new Map<string, typeof slotList>();
  for (const s of slotList) (byChapter.get(s.chapter) ?? byChapter.set(s.chapter, []).get(s.chapter)!).push(s);
  const index: { chapter: string; file: string; slots: number }[] = [];
  for (const [ch, list] of [...byChapter.entries()].sort()) {
    list.sort((a, b) => a.subtopic.localeCompare(b.subtopic) || compareSittings(a.year, b.year));
    const file = ch.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".md";
    let md = `# ${subject} | ${ch} | ${list.length} items\n\n`;
    for (const s of list) {
      const fig = s.rs.some((r) => r.image_url) ? " | [has a figure you cannot see]" : "";
      md += `### ${s.id} | ${s.year} | paper ${s.paper} Q.${s.qno} | ${s.subtopic}${s.caseStudy ? " | CASE STUDY" : ""}${fig}${"also" in s && s.also ? ` | reprinted word for word in ${s.also.join(", ")}` : ""}\n`;
      if (s.caseStudy && s.rs[0].context) md += `Passage: ${s.rs[0].context.replace(/\s+/g, " ").trim()}\n`;
      // An instruction decides what is asked ("Differentiate between" vs "Write short notes on").
      else if (s.rs[0].context?.trim()) md += `Instruction: ${s.rs[0].context.replace(/\s+/g, " ").trim()}\n`;
      for (const r of s.rs) {
        md += `${s.rs.length > 1 ? `Part ${r.question_number}: ` : ""}${r.text.replace(/\s+/g, " ").trim()}\n`;
        for (const o of [...r.options].sort((a, b) => a.label.localeCompare(b.label))) md += `  (${o.label}) ${o.text.replace(/\s+/g, " ").trim()}\n`;
      }
      md += "\n";
    }
    writeFileSync(join(out, "evidence", file), md);
    index.push({ chapter: ch, file, slots: list.length });
  }
  writeFileSync(join(out, "left-out.json"), JSON.stringify(leftOut, null, 1));
  writeFileSync(join(out, "slots.json"), JSON.stringify(slotList.map(({ rs, ...s }) => s), null, 1));
  writeFileSync(join(out, "index.json"), JSON.stringify(index, null, 1));
  const years: Record<string, number> = {};
  slotList.forEach((s) => (years[s.year] = (years[s.year] ?? 0) + 1));
  console.log(`${rows.length} rows -> ${slotList.length} items (${slotList.filter((s) => s.rows.length > 1).length} multi-part case studies) in ${byChapter.size} chapters`, years);
  for (const i of index) console.log(`  ${i.slots}\t${i.chapter}`);
}
main().catch((e) => { console.error(e); process.exit(1); });
