/**
 * V's exam_dates tool (2026-12-21). "when are cbse class 12 boards" got "I
 * don't have the dates" and "how many days do i have" got "I can't see today's
 * date", while public.exam_sittings (0281) held the dates. The tool gives the
 * next sittings of an exam with the count of days already worked out, because
 * a model counting days across months gets them wrong; V is told today's date
 * too (istTodayLine, in the per-message tail).
 *
 * Pure apart from the deps. Spec: tests/chat-exam-dates.test.ts.
 */
import type { VTool } from "./anthropic";
import { examsNamed, type ChapterSearchRow } from "./chapterSearch";
import { daysUntilIst, type SittingEntry } from "@/lib/exam/calendar";
import { EXAM_REGISTRY } from "@/lib/exam/examContext";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const IST_OFFSET_MS = 5.5 * 3_600_000;
/** NDA has two sittings a year: the next two answer "when is it" without listing a whole year. */
const MAX_SITTINGS = 2;

function longDate(d: Date): string {
  return `${DAY_NAMES[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "Monday 21 December 2026" from a YYYY-MM-DD (an IST calendar day). */
function prettyDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return longDate(new Date(Date.UTC(y, m - 1, d)));
}

/** Today's date in India, for V's tail: V cannot see a clock. */
export function istTodayLine(now: Date): string {
  return `Today is ${longDate(new Date(now.getTime() + IST_OFFSET_MS))} (India time).`;
}

function whenLine(days: number): string {
  if (days === 0) return "today";
  if (days === 1) return "tomorrow";
  return `${days} days from today`;
}

/** Each exam's next sittings, or a line saying we have none. */
export function examDatesText(exams: readonly { slug: string; name: string }[], calendar: readonly SittingEntry[], now: Date): string {
  const lines = [`${istTodayLine(now)} Use these dates and day counts as given; never work out a count yourself.`];
  for (const e of exams) {
    const next = calendar
      .filter((s) => s.exam === e.slug && daysUntilIst(s.date, now) >= 0)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, MAX_SITTINGS);
    if (next.length === 0) {
      lines.push(`${e.name}: no upcoming date on our calendar yet. Say you do not have it, and that the board's website announces it.`);
      continue;
    }
    for (const s of next) {
      const status = s.official ? "announced" : "expected: not announced yet";
      lines.push(`${s.label}: ${prettyDate(s.date)}, ${whenLine(daysUntilIst(s.date, now))} (${status}).`);
    }
  }
  return lines.join("\n");
}

export type ExamDatesDeps = {
  loadCalendar: () => Promise<readonly SittingEntry[]>;
  loadChapters: () => Promise<readonly ChapterSearchRow[]>;
  /** student_profiles.target_exams, used when the student names no exam. */
  profileExamSlugs: readonly string[];
  now: () => Date;
};

function orList(names: readonly string[]): string {
  return names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} or ${names[names.length - 1]}`;
}

export function examDatesTool(deps: ExamDatesDeps): VTool {
  return {
    name: "exam_dates",
    logResult: true,
    description:
      "The date of an exam's next sittings and how many days are left until each, from our exam calendar, with today's date. Use it for when an exam is, its date, and how many days are left. Leave exam out for the exams on the student's profile.",
    input_schema: {
      type: "object",
      properties: {
        exam: { type: "string", description: "The exam, e.g. 'CBSE Class 12', 'JEE Mains', 'NDA'. Leave it out for their profile's exams." },
      },
    },
    run: async (input) => {
      const i = (input ?? {}) as { exam?: unknown };
      const named = typeof i.exam === "string" ? i.exam.trim() : "";
      let exams: { slug: string; name: string }[];
      if (named) {
        exams = examsNamed(await deps.loadChapters(), named);
        if (exams.length === 0) return `No exam matched "${named}". Ask which exam they mean.`;
        if (exams.length > 1) return `That fits ${orList(exams.map((e) => e.name))}. Ask which one they mean.`;
      } else {
        exams = deps.profileExamSlugs.flatMap((slug) => {
          const e = EXAM_REGISTRY.find((x) => x.slug === slug);
          return e ? [{ slug, name: e.displayName }] : [];
        });
        if (exams.length === 0) return "No exam was given and their profile lists none. Ask which exam they mean.";
      }
      let calendar: readonly SittingEntry[];
      try {
        calendar = await deps.loadCalendar();
      } catch (err) {
        console.error("V: exam calendar unavailable", err);
        return "The exam dates are unavailable right now. Say you cannot check the date at the moment.";
      }
      return examDatesText(exams, calendar, deps.now());
    },
  };
}
