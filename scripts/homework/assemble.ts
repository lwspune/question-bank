/**
 * Assemble a homework plan file from a chapter-by-chapter repeat review.
 *
 *   npx tsx scripts/homework/assemble.ts <reviewDir> <out.json> --slug=<slug> --exam="<exam>" --subject="<subject>" --title="<title>" [--exclude-chapter="<name>" ...]
 *
 * --exclude-chapter leaves a chapter out of the plan (one off the syllabus, such
 * as CBSE's "Surface Chemistry [Outdated]"). Its rows are listed in the file's
 * `excluded`, so the builder knows they were left out on purpose.
 * --exclude-id="<id>:<reason>" leaves out one question that cannot be set as it
 * stands (e.g. its printed content was a drawing the bank does not hold). The
 * reason is kept in the file's `excludedQuestions`. --exclude-file=<json> gives
 * the same list as [{ id, reason }], for a list too long for the command line.
 *
 * <reviewDir> holds what scripts/homework/prep.ts wrote (slots.json: every
 * question, a case study as one slot with its parts) and the reviewers' output
 * in out/<chapter>.json (see scripts/homework/REVIEW_BRIEF.md). Sittings are
 * YEARS (owner, 2026-10-09: CBSE counts repeats across years, since the bank
 * keeps one row for a question several sets of one year shared). A year in a
 * repeat group is starred when every member from that year had its numbers
 * changed.
 *
 * Refuses, writing nothing, when a review names an id that is not a slot, puts
 * a slot in two repeat groups (across chapters too), or a group spans one year.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { addReprints, type AssembledGroup } from "@/lib/homework/reprints";
import { PLAN_INTRO_MAX, planIntro } from "@/lib/homework/intro";
import { compareSittings } from "@/lib/homework/sittings";
import { isBoardPlanExam, planWording } from "@/lib/homework/display";

type Slot = { id: string; rows: string[]; year: string; chapter: string; also?: string[] };
type Review = {
  chapter: string;
  repeats: { label: string; members: { id: string; changed: boolean }[] }[];
  types: { label: string; members: string[] }[];
};

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);

function main() {
  const [dir, out] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const slug = arg("slug"), examName = arg("exam"), subjectName = arg("subject"), title = arg("title");
  if (!dir || !out || !slug || !examName || !subjectName || !title) {
    throw new Error('usage: assemble.ts <reviewDir> <out.json> --slug=.. --exam=".." --subject=".." --title=".."');
  }
  const excludeChapters = new Set(
    process.argv.filter((a) => a.startsWith("--exclude-chapter=")).map((a) => a.slice("--exclude-chapter=".length))
  );
  const allSlots: Slot[] = JSON.parse(readFileSync(join(dir, "slots.json"), "utf8"));
  for (const c of excludeChapters) {
    if (!allSlots.some((s) => s.chapter === c)) throw new Error(`no chapter named "${c}" to exclude`);
  }
  const excludeIds = new Map(
    process.argv
      .filter((a) => a.startsWith("--exclude-id="))
      .map((a) => a.slice("--exclude-id=".length))
      .map((v) => [v.slice(0, v.indexOf(":")), v.slice(v.indexOf(":") + 1).trim()] as [string, string])
  );
  // --exclude-file=<json> takes the same list as [{ id, reason }]: a plan with
  // ~60 or more left-out questions overflows the Windows command line otherwise.
  const excludeFile = arg("exclude-file");
  if (excludeFile) {
    for (const e of JSON.parse(readFileSync(excludeFile, "utf8")) as { id: string; reason: string }[]) {
      excludeIds.set(e.id, (e.reason ?? "").trim());
    }
  }
  for (const [id, why] of excludeIds) {
    if (!allSlots.some((s) => s.id === id)) throw new Error(`no question ${id} to exclude`);
    if (!why) throw new Error(`--exclude-id=${id} needs a reason after a colon`);
  }
  // Rows prep.ts left out before review (JEE's pre-2021 coaching reprints) are
  // excluded too, with prep's reason, so the build knows they were left out on purpose.
  const leftOutPath = join(dir, "left-out.json");
  const leftOut: { id: string; reason: string }[] = existsSync(leftOutPath) ? JSON.parse(readFileSync(leftOutPath, "utf8")) : [];
  const dropped = (s: Slot) => excludeChapters.has(s.chapter) || excludeIds.has(s.id);
  const slots = allSlots.filter((s) => !dropped(s));
  const excluded = [...allSlots.filter(dropped).flatMap((s) => s.rows), ...leftOut.map((l) => l.id)];
  const byId = new Map(slots.map((s) => [s.id, s]));
  // Date order: a Maharashtra sitting is a paper ("Feb 2024"), which sorts wrong as text.
  const sittings = [...new Set(slots.map((s) => s.year))].sort(compareSittings);
  const isPapers = sittings.some((s) => /^[A-Z]/.test(s));
  const errors: string[] = [];
  const inRepeat = new Map<string, string>();
  const inType = new Map<string, string>();
  let groups: AssembledGroup[] = [];
  const files = readdirSync(join(dir, "out")).filter((f) => f.endsWith(".json")).sort();
  // A review of an excluded chapter is ignored, not merged.

  for (const f of files) {
    const r: Review = JSON.parse(readFileSync(join(dir, "out", f), "utf8"));
    if (excludeChapters.has(r.chapter)) continue;
    // A left-out question leaves its groups; a group still needs two years.
    for (const g of r.repeats) g.members = g.members.filter((m) => !excludeIds.has(m.id));
    for (const g of r.types) g.members = g.members.filter((id) => !excludeIds.has(id));
    r.repeats = r.repeats.filter((g) => g.members.length > 1);
    r.types = r.types.filter((g) => g.members.length > 1);
    for (const g of r.repeats) {
      const ids = g.members.map((m) => m.id);
      const years = new Map<string, boolean>(); // year -> every member of that year changed
      for (const m of g.members) {
        const s = byId.get(m.id);
        if (!s) { errors.push(`${f} "${g.label}": ${m.id} is not a slot`); continue; }
        if (inRepeat.has(m.id)) errors.push(`${f} "${g.label}": ${m.id} is also in ${inRepeat.get(m.id)}`);
        inRepeat.set(m.id, `${f} "${g.label}"`);
        years.set(s.year, (years.get(s.year) ?? true) && m.changed);
      }
      if (years.size < 2) errors.push(`${f} "${g.label}": spans ${years.size} year(s)`);
      const list = [...years.keys()].sort(compareSittings).map((y) => (years.get(y) ? `${y}*` : y));
      groups.push({ tier: "repeat", label: g.label, sittings: list, questionIds: ids });
    }
    for (const g of r.types) {
      const years = new Set<string>();
      for (const id of g.members) {
        const s = byId.get(id);
        if (!s) { errors.push(`${f} type "${g.label}": ${id} is not a slot`); continue; }
        if (inType.has(id)) errors.push(`${f} type "${g.label}": ${id} is also in ${inType.get(id)}`);
        inType.set(id, `${f} "${g.label}"`);
        years.add(s.year);
      }
      if (years.size < 2) errors.push(`${f} type "${g.label}": spans ${years.size} year(s)`);
      groups.push({ tier: "type", label: g.label, sittings: [...years].sort(compareSittings), questionIds: g.members });
    }
  }
  // A question a later shift reprinted counts those shifts too (SSC CGL repeats.json).
  groups = addReprints(groups, new Map(slots.filter((s) => s.also).map((s) => [s.id, s.also!])), (id) => byId.get(id)!.year);
  if (errors.length) {
    console.error(`REFUSED: ${errors.length} problem(s)\n  ${errors.slice(0, 40).join("\n  ")}`);
    process.exit(1);
  }

  const plan = {
    slug,
    examName,
    subjectName,
    title,
    // Repeats and types are ranked together by count since 2026-11-04 (lib/homework/plan.ts).
    summary: examName === "NDA" || examName === "CDS"
      ? `${examName} ${subjectName} past questions, ${sittings[0]} to ${sittings[sittings.length - 1]}, five a day. Questions UPSC asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A set of linked items counts as one question." : ""}`
      : examName === "UPSC CAPF (AC)"
      ? `CAPF (AC) Paper I ${subjectName} past questions, ${sittings[0]} to ${sittings[sittings.length - 1]}, five a day. Questions UPSC asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A set of linked items counts as one question." : ""}`
      : examName === "SSC CGL Tier II"
      ? `SSC CGL Tier II ${subjectName} past questions from ${sittings.length} papers, ${sittings[0].slice(-12, -8)} to ${sittings[sittings.length - 1].slice(-12, -8)}, five a day. Questions SSC asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A set of linked items counts as one question." : ""}`
      : examName === "SSC CHSL" || examName === "SSC CPO"
      ? `${examName} ${examName === "SSC CPO" ? "Paper I" : "Tier I"} ${subjectName} past questions from ${sittings.length} shifts, ${sittings[0].slice(-7, -3)} to ${sittings[sittings.length - 1].slice(-7, -3)}, five a day. Questions SSC asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A set of linked items counts as one question." : ""}`
      : examName === "SSC CGL"
      ? `SSC CGL Tier I ${subjectName} past questions from ${sittings.length} shifts, ${sittings[0].slice(-7, -3)} to ${sittings[sittings.length - 1].slice(-7, -3)}, five a day. Questions SSC asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A set of linked items counts as one question." : ""}`
      : examName === "JEE Mains"
      // Sittings mix 2021 papers, 2022-2025 days and 2026 shifts, so the summary names years only.
      ? `JEE Mains ${subjectName} past questions, ${/\d{4}/.exec(sittings[0])![0]} to ${/\d{4}/.exec(sittings[sittings.length - 1])![0]}, five a day. Questions NTA asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.`
      : examName === "NEET"
      ? `NEET ${subjectName} past questions from ${sittings.length} papers, ${/\d{4}/.exec(sittings[0])![0]} to ${/\d{4}/.exec(sittings[sittings.length - 1])![0]}, five a day. The Re-NEET retests of 2024 and 2026 count as papers. Questions NTA asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.`
      : examName === "IMAT"
      // One paper a year, set by Italy's university ministry (2026-11-17).
      ? `IMAT ${subjectName} past questions, ${sittings[0]} to ${sittings[sittings.length - 1]}, five a day. Questions the ministry asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A passage and its questions count as one question." : ""}`
      : examName.startsWith("MPSC")
      // MPSC (2026-12-07): each sitting is one paper named by its post and date.
      ? `${examName} ${subjectName} past questions from ${sittings.length} papers, ${/\d{4}$/.exec(sittings[0])![0]} to ${/\d{4}$/.exec(sittings[sittings.length - 1])![0]}, five a day. Questions MPSC asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A passage and its questions count as one question." : ""}`
      : examName === "RRB NTPC" || examName === "RRB NTPC Undergraduate"
      // RRB NTPC (2026-12-22): one CBT 1 shift per sitting, all sat in 2026 so far.
      ? `${examName} ${subjectName} past questions from ${sittings.length} CBT 1 shifts, ${[...new Set([sittings[0], sittings[sittings.length - 1]].map((x) => x.slice(-7, -3)))].join(" to ")}, five a day. Questions RRB asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A set of linked items counts as one question." : ""}`
      : examName === "AFCAT"
      // AFCAT (2026-12-22): two papers a year, "AFCAT 1 2015".
      ? `AFCAT ${subjectName} past questions from ${sittings.length} papers, ${sittings[0].slice(-4)} to ${sittings[sittings.length - 1].slice(-4)}, five a day. Questions the Air Force asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.`
      : examName === "UPSC CSE (Prelims)"
      // UPSC CSE (2026-12-22): a subject sits in one of the year's two papers, so its paper is its year.
      ? `UPSC Civil Services prelims ${subjectName} past questions, ${sittings[0]} to ${sittings[sittings.length - 1]}, five a day. Questions UPSC asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A passage and its questions count as one question." : ""}`
      : !isBoardPlanExam(examName) && examName !== "MHT-CET"
      // Entrance exams with no wording of their own (2026-12-22: UCEED, CTET, CUET UG, JEE
      // Advanced, ...): sittings mix years and days, so the summary names years only.
      // One year alone (AP EAPCET, all of May 2026) is named once, never "2026 to 2026".
      ? `${examName} ${subjectName} past questions, ${[...new Set([sittings[0], sittings[sittings.length - 1]].map((x) => /\d{4}/.exec(x)![0]))].join(" to ")}, five a day. Questions ${planWording(examName).asker} asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.${slots.some((s) => s.rows.length > 1) ? " A passage and its questions count as one question." : ""}`
      : examName === "MHT-CET"
      ? `MHT-CET ${subjectName} past questions from ${sittings.length} shifts, ${sittings[0].slice(-7, -3)} to ${sittings[sittings.length - 1].slice(-7, -3)}, five a day. Questions asked again in another shift and the question types that keep coming back come first, ranked together by how often they were asked, then every other question.`
      : isPapers
      ? `${examName} ${subjectName} board questions, ${sittings[0].slice(-4)} to ${sittings[sittings.length - 1].slice(-4)}, five a day. Questions the board asked again and the question types it keeps asking come first, ranked together by how often they were asked, then every other question.`
      : `${examName} ${subjectName} board questions, ${sittings[0]} to ${sittings[sittings.length - 1]}, five a day. Questions the board asked again in another year and the question types it keeps asking come first, ranked together by how often they were asked, then every other question. A case study counts as one question.`,
    perDay: 5,
    note: arg("note") ?? "Repeats are counted across years: the bank keeps one row for a question that several sets of one year shared. Groups were found by a chapter-by-chapter reading (scripts/homework/REVIEW_BRIEF.md) and checked.",
    sittings,
    ...(excluded.length
      ? {
          excludedChapters: [...excludeChapters],
          excludedQuestions: [...[...excludeIds].map(([id, reason]) => ({ id, reason })), ...leftOut],
          excluded,
        }
      : {}),
    questions: slots.map((s) => ({ id: s.id, sitting: s.year, ...(s.rows.length > 1 ? { rows: s.rows } : {}) })),
    groups,
  };
  // The page shows the summary's first sentence (lib/homework/intro.ts); a long
  // exam or subject name pushed three MPSC Reasoning plans past it (2026-12-08).
  // The exam and subject names must match the database, so the fix is to the
  // written summary itself (they dropped "Prelims"); tests/short-intros fails until then.
  writeFileSync(out, JSON.stringify(plan, null, 1) + "\n");
  const intro = planIntro(plan.summary);
  if (intro.length > PLAN_INTRO_MAX) {
    console.error(`STOP: the page intro is ${intro.length} characters, over ${PLAN_INTRO_MAX}. Shorten the summary's first sentence in ${out} before build-plan:\n  ${intro}`);
    process.exit(1);
  }
  const repeats = groups.filter((g) => (g as { tier: string }).tier === "repeat").length;
  console.log(`${files.length} chapter reviews -> ${slots.length} questions, ${repeats} repeat groups, ${groups.length - repeats} type groups -> ${out}`);
}

main();
