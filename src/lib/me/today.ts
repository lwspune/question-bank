/**
 * The /me "Today" card: ONE lead action, and the greeting above it.
 * Spec: tests/me-today.test.ts.
 *
 * The card leads with the first of: a mock left open, the place the student was
 * last working, mistakes waiting in the drill, a timed mock. The mistakes sit
 * on a quiet line under any other lead, tagged `today` (61 of the 132 students
 * who drilled from this card in 30 days drilled from nowhere else).
 *
 * Continue leads since 2026-12-30: when the 100 busiest students went from Home
 * to a PYQ chapter, 89% went back to the one they had just left, from a small
 * text link under the syllabus bars, which led from 2026-12-08.
 */
import { drillHref } from "@/lib/drill/from";
import { isShowableName } from "@/lib/results/check";

export type TodayAction = {
  kind: "resume" | "drill" | "continue" | "mock";
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** The lead button. */
  cta: string;
  href: string;
  secondary?: { label: string; href: string };
  /** The quiet "N mistakes waiting" line under the lead. */
  fix?: { label: string; href: string };
};

type Reading = { title: string; chapter: string; href: string };

export function pickTodayAction(input: {
  resume?: { title: string; href: string };
  /** Mistakes due in the drill; null while unknown (still loading). */
  due: number | null;
  cont?: Reading;
  mockHref: string;
}): TodayAction {
  const { resume, due, cont, mockHref } = input;
  const secondary = cont ? { label: cont.title, href: cont.href } : undefined;
  const fix =
    due !== null && due > 0
      ? { label: `${due} ${due === 1 ? "mistake" : "mistakes"}`, href: drillHref("today") }
      : undefined;

  if (resume) {
    return { kind: "resume", eyebrow: "Mock in progress", title: resume.title, cta: "Resume", href: resume.href, secondary, fix };
  }
  if (cont) {
    return { kind: "continue", eyebrow: "Continue", title: cont.title, subtitle: cont.chapter, cta: "Continue", href: cont.href, fix };
  }
  if (due !== null && due > 0) {
    return {
      kind: "drill",
      eyebrow: "Today",
      title: `Fix ${due} ${due === 1 ? "mistake" : "mistakes"}`,
      subtitle: "From your practice and mocks, five at a time.",
      cta: "Start fixing",
      href: drillHref("today"),
    };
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
