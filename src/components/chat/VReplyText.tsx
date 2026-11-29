"use client";

import Link from "next/link";
import { replyLinkAction } from "@/lib/chat/replyLinkAction";
import { linkLabel, splitReplyLinks } from "@/lib/chat/replyLinks";
import type { LessonTarget } from "@/lib/learn/links";
import MathText from "./MathText";

const LINK_CLASS =
  "break-words font-medium text-brand-accent underline underline-offset-2 hover:no-underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * V's reply with its allowed paths as links; everything else stays text. A
 * link shows a name, never its path (2026-11-21: a notes path ran over three
 * lines on a phone): `labels` from the tool where it gave one, else linkLabel's.
 * Shared by the chat window and /dashboard/chat, so the dashboard shows a
 * reply as the student saw it (2026-10-23).
 * With `onOpenNotes` (2026-11-27, the chat window) a link to one notes part opens
 * it in a panel over V instead of leaving the chat; with `onOpenLesson`
 * (2026-11-29) a Learn lesson link plays the lesson full screen over V
 * (lib/chat/replyLinkAction).
 */
export default function VReplyText({
  text,
  links,
  labels,
  onNavigate,
  onOpenNotes,
  onOpenLesson,
}: {
  text: string;
  links?: string[];
  labels?: Readonly<Record<string, string>>;
  onNavigate?: () => void;
  onOpenNotes?: (href: string, from: HTMLButtonElement) => void;
  onOpenLesson?: (target: LessonTarget) => void;
}) {
  if (!links || links.length === 0) return <MathText text={text} />;
  return (
    <>
      {splitReplyLinks(text, links).map((seg, i) => {
        if (seg.kind === "text") {
          return (
            <span key={i}>
              <MathText text={seg.text} />
            </span>
          );
        }
        const action = replyLinkAction(seg.href, { notes: !!onOpenNotes, lesson: !!onOpenLesson });
        const label = linkLabel(seg.href, labels);
        if (action.kind === "notes" && onOpenNotes) {
          return (
            <button key={i} type="button" onClick={(e) => onOpenNotes(seg.href, e.currentTarget)} className={`${LINK_CLASS} text-left`}>
              {label}
            </button>
          );
        }
        if (action.kind === "lesson" && onOpenLesson) {
          return (
            <button key={i} type="button" onClick={() => onOpenLesson(action.target)} className={`${LINK_CLASS} text-left`}>
              {label}
            </button>
          );
        }
        return (
          <Link key={i} href={seg.href} onClick={onNavigate} className={LINK_CLASS}>
            {label}
          </Link>
        );
      })}
    </>
  );
}
