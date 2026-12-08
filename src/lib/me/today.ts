/**
 * The /me "Today" card: ONE lead action, and the greeting above it.
 * Spec: tests/me-today.test.ts.
 *
 * /me used to show three full-width blue buttons before any progress. The
 * card now leads with the first of: a mock left open, mistakes waiting in the
 * drill, the topic being read, a timed mock. A topic in progress that is not
 * the lead stays as one quiet link.
 *
 * Syllabus bars (2026-12-08, owner): once the student has answered anything,
 * the card leads with how far they have got (lib/me/syllabus.ts) and the
 * mistakes drop to one quiet line, still tagged `today` (61 of the 132 students
 * who drilled from this card in 30 days drilled from nowhere else). An open
 * mock still leads. Without bars the card is as before.
 */
import { drillHref } from "@/lib/drill/from";
import { isShowableName } from "@/lib/results/check";

export type TodayAction = {
  kind: "resume" | "syllabus" | "drill" | "continue" | "mock";
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** The lead button; none when the bars lead. */
  cta?: string;
  href?: string;
  secondary?: { label: string; href: string };
  /** The quiet "N mistakes waiting" line under the bars. */
  fix?: { label: string; href: string };
};

type Reading = { title: string; chapter: string; href: string };

export function pickTodayAction(input: {
  resume?: { title: string; href: string };
  /** Mistakes due in the drill; null while unknown (still loading). */
  due: number | null;
  cont?: Reading;
  mockHref: string;
  /** Syllabus bars are on the card (the student has answered something). */
  bars?: boolean;
}): TodayAction {
  const { resume, due, cont, mockHref, bars = false } = input;
  const secondary = cont ? { label: cont.title, href: cont.href } : undefined;
  const fix =
    bars && due !== null && due > 0
      ? { label: `${due} ${due === 1 ? "mistake" : "mistakes"}`, href: drillHref("today") }
      : undefined;

  if (resume) {
    return { kind: "resume", eyebrow: "Mock in progress", title: resume.title, cta: "Resume", href: resume.href, secondary, fix };
  }
  if (bars) {
    return { kind: "syllabus", eyebrow: "Your syllabus", title: "How far you have got", secondary, fix };
  }
  if (due !== null && due > 0) {
    return {
      kind: "drill",
      eyebrow: "Today",
      title: `Fix ${due} ${due === 1 ? "mistake" : "mistakes"}`,
      subtitle: "From your practice and mocks, five at a time.",
      // Not a bare "Start": a reading link sits under the button, and "Start"
      // read as starting the reading (owner, 2026-10-05).
      cta: "Start fixing",
      href: drillHref("today"),
      secondary,
    };
  }
  if (cont) {
    return { kind: "continue", eyebrow: "Continue", title: cont.title, subtitle: cont.chapter, cta: "Continue", href: cont.href };
  }
  return {
    kind: "mock",
    eyebrow: "Today",
    title: "Sit a timed past paper",
    subtitle: "Your score and every answer the moment you finish.",
    cta: "Start a mock",
    href: mockHref,
  };
}

/** Greeting for an hour of the day in IST (0-23). Late night counts as evening. */
export function greetingFor(hourIst: number): string {
  if (hourIst >= 5 && hourIst < 12) return "Good morning";
  if (hourIst >= 12 && hourIst < 17) return "Good afternoon";
  return "Good evening";
}

/**
 * The first name to greet a student by, or null to greet without one.
 *
 * `preferred_name` first: the name the student set on /me ("Not you?"). The
 * account name (Google's full_name, else name) can be a parent's, and a Google
 * sign-in rewrites full_name, so the student's own choice lives in its own key.
 * Anything that looks like a handle or an email (digits, _ or @) is skipped.
 */
export function greetingName(meta: Record<string, unknown> | null | undefined): string | null {
  for (const raw of [meta?.preferred_name, meta?.full_name, meta?.name]) {
    if (typeof raw !== "string" || !isShowableName(raw)) continue;
    const first = raw.trim().split(/\s+/)[0];
    return first.charAt(0).toUpperCase() + first.slice(1);
  }
  return null;
}
