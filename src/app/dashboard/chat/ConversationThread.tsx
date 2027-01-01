"use client";

import { useState, type ReactNode } from "react";
import type { ConversationTurn } from "@/lib/chat/conversation";
import MathText from "@/components/chat/MathText";
import VAskedCard from "@/components/chat/VAskedCard";
import { VTurnHead } from "@/components/chat/VFace";
import VReplyText from "@/components/chat/VReplyText";
import VStepReply from "@/components/chat/VStepReply";
import VReactionBadge from "@/components/chat/VReactionBadge";
import { vReactionView } from "@/lib/chat/reaction";
import { replyParts } from "@/lib/chat/stepChips";
import { USER_BUBBLE, V_BUBBLE } from "@/components/chat/chatStyles";

export type ThreadTurn = Pick<
  ConversationTurn,
  "question" | "reply" | "reaction" | "source" | "feedback" | "page" | "at" | "links" | "asked" | "quote" | "understood" | "stepped"
>;

function when(at: string): string {
  return new Date(at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
}

const SOURCE_LABEL: Record<NonNullable<ThreadTurn["source"]>, string> = {
  ai: "AI",
  template: "button",
  followup: "late answer",
  fallback: "fixed reply",
  board: "board answer",
};

/**
 * One conversation on /dashboard/chat, drawn the way the student saw it
 * (owner, 2026-10-23): their messages and V's replies as the window's bubbles,
 * maths drawn, links tappable, the question card above an Ask V tap. Under
 * each reply, a line only staff see: where the reply came from, the thumbs,
 * the page and the time. The thread is drawn only once opened, so a closed
 * list does not fetch every question card.
 */
export default function ConversationThread({ summary, turns }: { summary: ReactNode; turns: ThreadTurn[] }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="group px-4 py-2" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className="cursor-pointer list-none rounded-sm text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {summary}
      </summary>
      {open && (
        <ol className="mt-3 max-w-xl space-y-4 pb-2">
          {turns.map((t, i) => (
            <li key={i} className="space-y-2">
              <div className={`flex flex-col${t.reaction ? " pb-3" : ""}`}>
                {t.asked && <VAskedCard asked={t.asked} />}
                <div className={`${USER_BUBBLE} relative`}>
                  {t.quote && (
                    <span className="mb-1 line-clamp-2 block border-l-2 border-white/70 pl-2 text-xs text-white/90">
                      <MathText text={t.quote} />
                    </span>
                  )}
                  {t.question}
                  {t.reaction && <VReactionBadge reaction={t.reaction} />}
                </div>
              </div>
              {/* V reacted instead of replying (0350): no reply bubble, only the staff line. */}
              {t.reaction ? (
                <p className="text-right text-xs text-muted-foreground">
                  V reacted {vReactionView(t.reaction).emoji}, no AI call
                  {t.page && ` · on ${t.page}`}
                  {" · "}
                  {when(t.at)}
                </p>
              ) : (
                <div>
                  {/* As the student saw it: V's face above the reply, the reply full width (2026-12-07). */}
                  <VTurnHead avatar="idle" plain />
                  {(() => {
                    // A bubble per step where the student saw one (step chips, 2026-11-15); never tappable here.
                    const parts = t.stepped ? replyParts(t.reply) : null;
                    return parts ? (
                      <VStepReply parts={parts} links={t.links} />
                    ) : (
                      <div className={`${V_BUBBLE} w-fit max-w-full`}>
                        <VReplyText text={t.reply} links={t.links} />
                      </div>
                    );
                  })()}
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t.source ? SOURCE_LABEL[t.source] : "fixed reply"}
                    {t.feedback === 1 && " · marked helpful"}
                    {t.feedback === -1 && " · marked not helpful"}
                    {t.understood === true && " · understood"}
                    {t.understood === false && " · did not understand"}
                    {t.page && ` · on ${t.page}`}
                    {" · "}
                    {when(t.at)}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </details>
  );
}
