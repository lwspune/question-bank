"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Lightbulb } from "lucide-react";
import { stuckOfferButtons, stuckOfferLine, tryPanelTitle, type StuckOffer, type TryKind } from "@/lib/questions/stuckOffer";
import { askVText } from "@/lib/chat/askVEvent";
import { teachChapterMessage } from "@/lib/chat/teachChapter";
import { sendActivity, sendActivityOnce } from "@/lib/activity/clientBeacon";
import { dismissMoment } from "./momentStore";

// Loaded on the first Teach tap only (2026-11-15): most offers are never
// opened, and the notes blocks are not light.
const TeachPanel = dynamic(() => import("./TeachPanel"), { ssr: false });
// Where Learn teaches the topic (2026-11-22): its lesson, full screen, loaded on the tap.
const LearnLessonOverlay = dynamic(() => import("@/components/learn/LearnLessonOverlay"), { ssr: false });
// The question to try, in a panel (2026-12-24), loaded on the tap.
const TryPanel = dynamic(() => import("./TryPanel"), { ssr: false });

/**
 * "3 of your last 4 on <subtopic> were wrong. Want help with the idea behind
 * it?" under a bank answer (owner, 2026-11-10). The rule is
 * lib/questions/stuckOffer; it is one of the moments MomentLine draws (the one line under an answer).
 * Teach me the idea opens Learn's lesson for the topic full screen where Learn
 * teaches it (2026-11-22, owner: "open the relevant concept"; for a topic
 * no lesson is filed under, the Learn chapter in V, where the student
 * picks one); elsewhere our notes for the subtopic in a panel on the same
 * page (TeachPanel, 2026-11-15; until then it left for the notes page), then
 * offers "Now try one like it"; with no notes it asks V for the idea; Try an easier one opens an
 * easier question from the subtopic in a panel (TryPanel, 2026-12-24; until then V's try card
 * drew inside this box), and once it is closed the box offers Teach again but no second try
 * (lib/questions/stuckOffer stuckOfferButtons); Keep going folds it away. Each step is
 * recorded (surface stuck_offer) for the experiment.
 */
const BUTTON =
  "inline-flex min-h-9 items-center justify-center rounded-lg border bg-card px-3 py-1.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

type Action = "teach" | "easier" | "keep" | "teach_close" | "full_notes" | "try_after" | "learn_open" | "learn_close" | "easier_close";

export default function StuckOfferLine({
  offer,
  questionId,
  notesHref,
  onTeach,
}: {
  offer: StuckOffer;
  questionId: string;
  notesHref: string | null;
  /** Called as Teach me the idea opens the notes, so the card can save the way back. */
  onTeach?: (offer: { subtopic: string; easierId: string | null }) => void;
}) {
  // The question to try: which one is open in the panel, and whether one was tried (panel closed).
  const [tryKind, setTryKind] = useState<TryKind | null>(null);
  const [tryOpen, setTryOpen] = useState(false);
  const [tried, setTried] = useState(false);
  // Focus goes back to the box when the panel closes: the try button is gone by then.
  const box = useRef<HTMLDivElement>(null);
  const [teachOpen, setTeachOpen] = useState(false);
  const [teachMounted, setTeachMounted] = useState(false);
  const [taught, setTaught] = useState(false);
  const [learning, setLearning] = useState(false);
  const learn = offer.learn ?? null;

  useEffect(() => {
    sendActivityOnce(`stuck_offer:shown:${questionId}`, { kind: "surface_viewed", surface: "stuck_offer", questionId, action: "shown" });
  }, [questionId]);

  const track = (action: Action) => sendActivity({ kind: "surface_viewed", surface: "stuck_offer", questionId, action });
  const buttons = stuckOfferButtons({ hasEasier: Boolean(offer.easierId), taught, tried });
  const openTry = (kind: TryKind) => {
    track(kind === "easier" ? "easier" : "try_after");
    setTryKind(kind);
    setTryOpen(true);
  };

  return (
    <div
      ref={box}
      role="status"
      tabIndex={-1}
      className="rounded-xl border border-dashed border-brand-accent/40 bg-brand-accent/5 px-3 py-3 font-sans text-sm leading-snug motion-safe:animate-fade-in-up focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <p className="flex items-start gap-2.5">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
        <span>{stuckOfferLine(offer.subtopic, offer.history)}</span>
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-2 pl-6">
        {buttons.tryOne === "like" && (
          <button type="button" aria-haspopup="dialog" className={BUTTON} onClick={() => openTry("like")}>
            Now try one like it
          </button>
        )}
        {!buttons.teach ? null : learn ? (
          <button
            type="button"
            aria-haspopup={learn.kind === "lesson" ? "dialog" : undefined}
            className={BUTTON}
            onClick={() => {
              track("teach");
              if (learn.kind === "lesson") {
                track("learn_open");
                setLearning(true);
              } else {
                // No lesson filed under the topic: V's Learn map for the chapter, where the student picks one.
                askVText(teachChapterMessage({ chapter: learn.chapter, exam: learn.exam }));
                setTaught(true);
              }
            }}
          >
            Teach me the idea
          </button>
        ) : notesHref ? (
          <button
            type="button"
            aria-haspopup="dialog"
            className={BUTTON}
            onClick={() => {
              track("teach");
              setTeachMounted(true);
              setTeachOpen(true);
            }}
          >
            Teach me the idea
          </button>
        ) : (
          <button
            type="button"
            className={BUTTON}
            onClick={() => {
              track("teach");
              askVText(`Explain the idea behind ${offer.subtopic}.`);
            }}
          >
            Teach me the idea
          </button>
        )}
        {buttons.tryOne === "easier" && (
          <button type="button" aria-haspopup="dialog" className={BUTTON} onClick={() => openTry("easier")}>
            Try an easier one
          </button>
        )}
        <button
          type="button"
          className="inline-flex min-h-9 items-center rounded-lg px-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => {
            track("keep");
            dismissMoment(questionId);
          }}
        >
          Keep going
        </button>
      </div>
      {teachMounted && notesHref && (
        <TeachPanel
          open={teachOpen}
          onOpenChange={(next) => {
            if (!next) {
              track("teach_close");
              setTaught(true);
            }
            setTeachOpen(next);
          }}
          notesHref={notesHref}
          onFullNotes={() => {
            track("full_notes");
            onTeach?.({ subtopic: offer.subtopic, easierId: offer.easierId ?? null });
          }}
        />
      )}
      {learning && learn?.kind === "lesson" && (
        <LearnLessonOverlay
          target={{ chapter: learn.chapter, concept: learn.concept, course: learn.course }}
          onClose={() => {
            track("learn_close");
            setLearning(false);
            setTaught(true);
          }}
        />
      )}
      {tryKind && offer.easierId && (
        <TryPanel
          open={tryOpen}
          onOpenChange={(next) => {
            if (!next) {
              track("easier_close");
              setTried(true);
            }
            setTryOpen(next);
          }}
          questionId={offer.easierId}
          title={tryPanelTitle(tryKind, offer.subtopic)}
          returnFocusTo={box}
        />
      )}
    </div>
  );
}
