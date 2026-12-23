"use client";

import { MessageCircleQuestion } from "lucide-react";
import { ASK_HOW_BUTTONS, askHowLine, type AskHowMoment } from "@/lib/questions/teachingMoment";
import { askVAbout } from "@/lib/chat/askVEvent";
import { sendActivity } from "@/lib/activity/clientBeacon";
import { dismissMoment } from "./momentStore";

/**
 * "You picked (D). How did you get it?" under a wrong bank answer (2026-12-23,
 * owner-approved mockup, experiment ask-how-line). The words and the rule are
 * lib/questions/teachingMoment; the shown row is the practice route's (once per
 * question, ever). Tell V how opens V's window on this question with the pick
 * marked wrong, so it asks for the working (lib/chat/askFirst); Not now folds
 * the line away. Each tap is recorded (surface teaching_moment, moment ask_how).
 */
const BUTTON =
  "inline-flex min-h-9 items-center justify-center rounded-lg border bg-card px-3 py-1.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function AskHowLine({ moment }: { moment: AskHowMoment }) {
  const { questionId, chose } = moment;
  const { lead, rest } = askHowLine(chose);
  const track = (action: "tell" | "later") =>
    sendActivity({ kind: "surface_viewed", surface: "teaching_moment", moment: "ask_how", questionId, action });

  return (
    <div
      role="status"
      className="rounded-xl border border-dashed border-brand-accent/40 bg-brand-accent/5 px-3 py-3 font-sans text-sm leading-snug motion-safe:animate-fade-in-up"
    >
      <p className="flex items-start gap-2.5">
        <MessageCircleQuestion className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
        <span>
          <span className="font-semibold">{lead}</span>
          {rest}
        </span>
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-2 pl-6">
        <button
          type="button"
          className={BUTTON}
          onClick={() => {
            track("tell");
            askVAbout({ questionId, chose, wrong: true, from: "card_line" });
            dismissMoment(questionId);
          }}
        >
          {ASK_HOW_BUTTONS.tell}
        </button>
        <button
          type="button"
          className="inline-flex min-h-9 items-center rounded-lg px-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => {
            track("later");
            dismissMoment(questionId);
          }}
        >
          {ASK_HOW_BUTTONS.later}
        </button>
      </div>
    </div>
  );
}
