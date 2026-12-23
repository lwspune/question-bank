"use client";

import Link from "next/link";
import { GraduationCap } from "lucide-react";
import type { ExamSlug } from "@/lib/exam/examContext";
import { splitBoardIndex, type BoardIndexCard, type BoardIndexGroup } from "@/lib/board/examIndex";
import { useViewerSession } from "@/lib/viewer/useViewerSession";
import FeedSections from "@/components/exam/FeedSections";

/**
 * The /board index list. A signed-in student who chose a board class sees their
 * board first with that class marked "Your class", and the other board folded
 * under "Browse other boards (N)". A student whose chosen exams include no board
 * class sees every board folded (the page's notice says what their exam has);
 * a student who chose nothing sees the plain list.
 *
 * The page is cached and reads no identity, so the first render is always the
 * plain list (hydration matches the server HTML) and the personal view appears
 * once the session arrives. See splitBoardIndex for why this is not the tier
 * feed that /mock, /notes and /guide use.
 */
export default function BoardFeedList({ groups }: { groups: BoardIndexGroup[] }) {
  const { session } = useViewerSession();
  const split = session ? splitBoardIndex(groups, session.targetExams) : null;

  if (!split) {
    if (!session || session.targetExams.length === 0) return <GroupList groups={groups} yours={NONE} />;
    return (
      <FeedSections
        eyebrow="Your board"
        primary={null}
        otherLabel={`Browse other boards (${groups.length})`}
        other={<GroupList groups={groups} yours={NONE} className="!mt-4" />}
      />
    );
  }

  const yours = new Set(split.yourClasses);
  return (
    <FeedSections
      eyebrow="Your board"
      primary={<GroupList groups={split.mine} yours={yours} className="!mt-3" />}
      otherLabel={`Browse other boards (${split.other.length})`}
      other={split.other.length > 0 ? <GroupList groups={split.other} yours={NONE} className="!mt-4" /> : null}
    />
  );
}

const NONE: ReadonlySet<ExamSlug> = new Set();

function GroupList({
  groups,
  yours,
  className,
}: {
  groups: BoardIndexGroup[];
  yours: ReadonlySet<ExamSlug>;
  className?: string;
}) {
  return (
    <div className={["space-y-8", className].filter(Boolean).join(" ")}>
      {groups.map((group) => {
        if (group.kind === "family") {
          const headingId = `board-${group.key.toLowerCase().replace(/\s+/g, "-")}`;
          return (
            <section key={group.key} aria-labelledby={headingId}>
              <h2
                id={headingId}
                className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground"
              >
                {group.label}
              </h2>
              {/* Two classes a row on a phone (UI audit wave 2, 2026-12-23): one a
                  row, the list ran about three screens. */}
              <ul className="grid gap-3 max-sm:grid-cols-2 max-sm:gap-2">
                {group.classes.map((cls) => (
                  <li key={cls.slug}>
                    <BoardLink card={cls} yours={yours.has(cls.slug)} />
                  </li>
                ))}
              </ul>
            </section>
          );
        }
        // A board exam that could not be grouped: listed standalone rather
        // than dropped; see boardIndexNodes.
        return (
          <ul key={group.key} className="grid gap-3 max-sm:grid-cols-2 max-sm:gap-2">
            <li>
              <BoardLink card={group.card} yours={yours.has(group.card.slug)} />
            </li>
          </ul>
        );
      })}
    </div>
  );
}

/**
 * One destination row. `ariaLabel` re-attaches the board, because a row reading
 * "Class 9" does not say whose Class 9 once the board has moved up into the
 * heading. It replaces the link's visible text for screen readers, so the
 * "Your class" badge has to be added to it too.
 */
function BoardLink({ card, yours }: { card: BoardIndexCard; yours: boolean }) {
  const ariaLabel = card.ariaLabel && yours ? `${card.ariaLabel}, your class` : card.ariaLabel;
  return (
    <Link
      href={`/board/${card.slug}`}
      aria-label={ariaLabel}
      className="group flex h-full items-center gap-3 rounded-lg border bg-card px-4 py-4 transition-colors hover:border-brand-accent/40 hover:bg-brand-accent/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 max-sm:flex-col max-sm:items-start max-sm:gap-1.5 max-sm:px-3.5 max-sm:py-3"
    >
      {/* On a phone the tile is a column: label, then its badges; no icon. */}
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-accent/10 text-brand-accent max-sm:hidden">
        <GraduationCap className="h-5 w-5" aria-hidden />
      </span>
      <span className="font-medium text-foreground">{card.label}</span>
      {card.tag && (
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
            card.tag === "NCERT book" ? "bg-brand-accent/10 text-brand-accent" : "bg-muted text-muted-foreground"
          }`}
        >
          {card.tag}
        </span>
      )}
      {yours && (
        <span className="ml-auto shrink-0 rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-brand-foreground max-sm:ml-0">
          Your class
        </span>
      )}
    </Link>
  );
}
