import Link from "next/link";
import { BACK_PATH, backHref, backLine, homeBack, type BackChapter } from "@/lib/basics/back";
import { TEACH_LABEL } from "@/lib/basics/teach";
import { istDayKey } from "@/lib/email/dueNudge";

const LINK =
  "text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded";

/** Chapters with their missed ideas, each with its Watch, Learn or Read link (lib/basics/teach): the Home card's rows and /me/basics. */
export function BackChapters({ chapters, today }: { chapters: readonly BackChapter[]; today: string }) {
  return (
    <div className="space-y-4">
      {chapters.map((c) => (
        <div key={c.chapterId}>
          <h3 className="text-sm font-semibold">
            {c.chapter} <span className="font-normal text-muted-foreground">· {c.place}</span>
          </h3>
          <ul className="divide-y">
            {c.ideas.map((idea) => (
              <li key={idea.concept} className="flex items-center justify-between gap-3 py-1.5">
                <div className="min-w-0">
                  <p className="text-sm">{idea.name}</p>
                  <p className="text-xs text-muted-foreground">{backLine(idea, today)}</p>
                </div>
                <Link href={backHref(idea.concept)} prefetch={false} aria-label={`${TEACH_LABEL[idea.teach ?? "read"]}: ${idea.name}`} className={`inline-flex min-h-11 shrink-0 items-center px-1 ${LINK}`}>
                  {TEACH_LABEL[idea.teach ?? "read"]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/**
 * Back to basics on Home (2026-12-30, 0398, lib/basics/back): the ideas behind
 * this student's mistakes that they got wrong in a quick question, by chapter.
 * Two chapters and two ideas in each; the rest is at /me/basics. Rendered only
 * with something on it.
 */
export default function BackToBasicsCard({ chapters }: { chapters: readonly BackChapter[] }) {
  const home = homeBack(chapters);
  if (home.total === 0) return null;
  return (
    <section aria-labelledby="back-heading" className="rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="back-heading" className="text-base font-semibold">
          Back to basics
        </h2>
        {home.more > 0 && (
          <Link href={BACK_PATH} prefetch={false} className={`inline-flex min-h-11 items-center ${LINK}`}>
            See all {home.total}
          </Link>
        )}
      </div>
      <p className="mb-3 text-sm text-muted-foreground">Ideas you missed in quick questions. Each takes a few minutes.</p>
      <BackChapters chapters={home.chapters} today={istDayKey(new Date())} />
    </section>
  );
}
