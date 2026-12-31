/**
 * What the homework page shows for a day. Pure.
 * Spec: tests/homework-display.test.ts.
 */
import { EXAM_REGISTRY } from "@/lib/exam/examContext";

/** The plan builder's note, cut to a chip ("asked 6×"). */
export function shortNote(note: string): string {
  const type = /^This type asked (\d+) times/.exec(note);
  if (type) return `type asked ${type[1]}×`;
  const again = /^Asked (\d+) times/.exec(note);
  if (again) return `asked ${again[1]}×`;
  if (note.startsWith("Asked once")) return "asked once";
  return note;
}

/** "most" = repeats and types, ranked together by count; "once" = asked once. */
export type DaySection<D> = { kind: "most" | "once"; from: number; to: number; days: D[] };

/**
 * Consecutive days grouped by their first question: asked most often (parts 1
 * and 2, which interleave since repeats and types are ranked together,
 * 2026-11-04) or asked once (part 3).
 */
export function sectionsOf<D extends { day: number; items: { part: 1 | 2 | 3 }[] }>(days: D[]): DaySection<D>[] {
  const out: DaySection<D>[] = [];
  for (const d of days) {
    const kind = (d.items[0]?.part ?? 3) === 3 ? "once" : "most";
    const last = out[out.length - 1];
    if (last && last.kind === kind) {
      last.days.push(d);
      last.to = d.day;
    } else {
      out.push({ kind, from: d.day, to: d.day, days: [d] });
    }
  }
  return out;
}

/**
 * The link under a slot's note to every question of its group (2026-11-04),
 * worded from the note the plan builder wrote. Null when there is no group to show.
 */
export function seeAllLabel(note: string): string | null {
  const type = /^This type asked (\d+) times/.exec(note) ?? /same type asked (\d+) times/.exec(note);
  if (type) return `See all ${type[1]} of this type`;
  const again = /^Asked (\d+) times/.exec(note);
  if (again) return `See all ${again[1]} times it was asked`;
  return null;
}

/**
 * The heading of the panel a slot's See all opens on the same page
 * (2026-11-16), from the same note: the count as the title, the papers below
 * it. A type's "This one: X" is left out, since the panel's first line says
 * which paper the student's question was. Null when the note has no group.
 */
export function groupPanelText(note: string): { title: string; description: string } | null {
  const type = /^(This type asked \d+ times)(?::\s*(.*?))?(?:\.\s*This one:.*)?$/.exec(note);
  if (type) return { title: type[1], description: type[2] ?? "" };
  const onceOfType = /same type asked (\d+) times/.exec(note);
  if (/^Asked once/.test(note)) {
    return onceOfType ? { title: `This type asked ${onceOfType[1]} times`, description: "" } : null;
  }
  const again = /^(Asked \d+ times)(?::\s*(.*))?$/.exec(note);
  if (again) return { title: again[1], description: again[2] ?? "" };
  return null;
}

type PlanWording ={ asker: string; questions: string; papers: string; answers: string };

/**
 * Plans whose papers no board sets (2026-11-04 on): UPSC sets NDA and CDS, the
 * State CET Cell sets MHT-CET (2026-11-06; its plans said "board" until then),
 * SSC sets SSC CGL (2026-11-06) and SSC CHSL and CPO (2026-11-16), NTA sets JEE Mains (2026-11-06)
 * and NEET (2026-11-17; its plans said "board" from 2026-11-14 until then).
 * UPSC sets CAPF (AC) (2026-11-16). Italy's university ministry sets IMAT (2026-11-17).
 * RRB sets RRB NTPC, both levels (2026-12-22). The Air Force sets AFCAT, UPSC the
 * Civil Services prelims (2026-12-22). The third 2026-12-22 wave adds thirteen entrance
 * exams, each named by who sets it (MSTA runs Homi Bhabha, CBSE runs CTET); the fourth
 * adds eighteen more (CEE Kerala runs KEAM, the state councils the EAPCETs). MPSC sets
 * its ten exams; their 54 plans said "board" until 2026-12-22.
 */
const NOT_BOARD: Readonly<Record<string, PlanWording>> = {
  NDA: { asker: "UPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  CDS: { asker: "UPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MHT-CET": { asker: "the CET Cell", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "SSC CGL": { asker: "SSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "SSC CGL Tier II": { asker: "SSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "SSC CHSL": { asker: "SSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "SSC CPO": { asker: "SSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "JEE Mains": { asker: "NTA", questions: "past questions", papers: "Past", answers: "worked solutions" },
  NEET: { asker: "NTA", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "UPSC CAPF (AC)": { asker: "UPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  IMAT: { asker: "the ministry", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "RRB NTPC": { asker: "RRB", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "RRB NTPC Undergraduate": { asker: "RRB", questions: "past questions", papers: "Past", answers: "worked solutions" },
  AFCAT: { asker: "the Air Force", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "UPSC CSE (Prelims)": { asker: "UPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  UCEED: { asker: "IIT Bombay", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "Homi Bhabha Class 9": { asker: "MSTA", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "UGC NET": { asker: "NTA", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "CTET Paper I": { asker: "CBSE", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "CTET Paper II": { asker: "CBSE", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "IPMAT Indore": { asker: "IIM Indore", questions: "past questions", papers: "Past", answers: "worked solutions" },
  JIPMAT: { asker: "NTA", questions: "past questions", papers: "Past", answers: "worked solutions" },
  SPI: { asker: "the institute", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "CUET UG": { asker: "NTA", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "RMS CET Class 9": { asker: "RMS", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "AISSEE Class 9": { asker: "NTA", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "IISER IAT": { asker: "the IISERs", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "JEE Advanced": { asker: "the IITs", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "KEAM Engineering": { asker: "CEE Kerala", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "KEAM Pharmacy": { asker: "CEE Kerala", questions: "past questions", papers: "Past", answers: "worked solutions" },
  BITSAT: { asker: "BITS Pilani", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "CUSAT CAT": { asker: "CUSAT", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "TS EAPCET Engineering": { asker: "TGCHE", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "TS EAPCET Agriculture and Pharmacy": { asker: "TGCHE", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "AP EAPCET Engineering": { asker: "APSCHE", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "AP EAPCET Agriculture and Pharmacy": { asker: "APSCHE", questions: "past questions", papers: "Past", answers: "worked solutions" },
  RIMC: { asker: "RIMC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  AILET: { asker: "NLU Delhi", questions: "past questions", papers: "Past", answers: "worked solutions" },
  CLAT: { asker: "the Consortium", questions: "past questions", papers: "Past", answers: "worked solutions" },
  NEST: { asker: "NISER", questions: "past questions", papers: "Past", answers: "worked solutions" },
  WBJEE: { asker: "WBJEEB", questions: "past questions", papers: "Past", answers: "worked solutions" },
  KCET: { asker: "KEA", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "RMS CET Class 6": { asker: "RMS", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "AISSEE Class 6": { asker: "NTA", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "ISI B.Stat and B.Math": { asker: "ISI", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "CMI Entrance": { asker: "CMI", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "RPSC RAS (Prelims)": { asker: "RPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC Agriculture Service Prelims": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC ASO Mains": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC Forest Service Prelims": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC Group B & C Prelims": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC Group B Combined Mains": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC Group C Combined Mains": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC PSI Mains": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC State Services Mains": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC State Services Prelims": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
  "MPSC STI Mains": { asker: "MPSC", questions: "past questions", papers: "Past", answers: "worked solutions" },
};

const BOARD: PlanWording = { asker: "the board", questions: "board questions", papers: "Board", answers: "model answers" };

/** True for a plan whose papers a board sets, so its questions are "board" questions. */
export function isBoardPlanExam(examName: string | undefined): boolean {
  return examName === undefined || !(examName in NOT_BOARD);
}

/**
 * Who set a plan's papers, what to call its questions, its papers (a page
 * title's "Past Papers") and its answers (2026-11-04). The plans were all board
 * subjects until NDA Maths.
 */
export function planWording(examName: string): PlanWording {
  return NOT_BOARD[examName] ?? BOARD;
}

/**
 * Whether a plan's days come as a file to download (2026-11-17). An
 * international exam's homework is on screen only (owner): its pass sells no
 * downloads, and the download rules are www's Premium Pass.
 */
export function homeworkDownloads(examName: string): boolean {
  return EXAM_REGISTRY.find((e) => e.examName === examName)?.site !== "intl";
}
