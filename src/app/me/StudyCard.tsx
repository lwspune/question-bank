import Link from "next/link";
import VFace from "@/components/chat/VFace";
import { STUDY_PATH, studyHref, whyLine, type HomeStudy } from "@/lib/study/core";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const LINK = `inline-flex min-h-11 items-center rounded px-1 text-sm font-medium text-brand-accent underline-offset-4 hover:underline ${FOCUS}`;

/** Each kind's words, its button and the quiet links beside it. */
function copy(s: HomeStudy): { title: string; line: string; button: string; href: string; links: { label: string; href: string }[] } {
  if (s.kind === "carryOn") {
    return {
      title: `Carry on with ${s.chapter}`,
      line: `About ${s.minutes} ${s.minutes === 1 ? "minute" : "minutes"} left. I kept your place.`,
      button: "Carry on",
      href: STUDY_PATH,
      links: [{ label: "Another lesson", href: studyHref({ minutes: 20 }) }],
    };
  }
  if (s.kind === "recall") {
    return {
      title: "Do you still remember?",
      line: `One quick question on ${s.idea ?? s.chapter}, from your last lesson.`,
      button: "Try it",
      href: `${STUDY_PATH}?recall=1`,
      links: [{ label: "A new lesson", href: studyHref({ minutes: 20 }) }],
    };
  }
  return {
    title: `${s.chapter}, 20 minutes`,
    line: whyLine(s.waiting),
    button: "Start",
    href: studyHref({ chapterId: s.chapterId }),
    links: [
      { label: "Only 10 minutes", href: studyHref({ chapterId: s.chapterId, minutes: 10 }) },
      { label: "Another chapter", href: `${studyHref({ chapterId: s.chapterId })}#other-chapters` },
    ],
  };
}

/**
 * Study with V on Home (2026-12-31, 0401, lib/study): the lesson left open, or
 * the question kept for a later day, or a new lesson on their weakest chapter.
 * It stands where "Next in Maths" / Start next does, never beside it. The
 * filled button on Home is the Today card's, so this one is outlined.
 */
export default function StudyCard({ study }: { study: HomeStudy }) {
  const c = copy(study);
  return (
    <section aria-labelledby="study-heading" className="rounded-xl border bg-card p-4">
      <h2 id="study-heading" className="flex items-center gap-2 text-base font-semibold">
        <VFace avatar="talk" className="h-7 w-7 shrink-0 object-contain" />
        Study with V
      </h2>
      <p className="mt-2 text-sm font-semibold">{c.title}</p>
      <p className="mt-0.5 text-sm text-muted-foreground">{c.line}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
        <Link
          href={c.href}
          prefetch={false}
          className={`inline-flex min-h-11 items-center justify-center rounded-lg border px-6 text-sm font-semibold transition-colors hover:bg-accent ${FOCUS}`}
        >
          {c.button}
        </Link>
        {c.links.map((l) => (
          <Link key={l.label} href={l.href} prefetch={false} className={LINK}>
            {l.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
