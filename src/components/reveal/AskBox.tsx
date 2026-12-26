"use client";

import { useEffect, useId, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { Loader2, MessageCircleQuestion } from "lucide-react";
import { sendActivity, sendActivityOnce } from "@/lib/activity/clientBeacon";
import { askVAbout } from "@/lib/chat/askVEvent";
import { newConversationId, readStoredChat } from "@/lib/chat/localChat";
import { CHAT_MESSAGE_MAX } from "@/lib/chat/validate";
import { invalidatePulse } from "@/lib/viewer/usePulse";
import {
  ASK_BOX_COPY,
  ASK_BOX_REASONS,
  askBoxLead,
  askBoxRequest,
  cardExchangeTurns,
  reasonLine,
  type AskBoxReason,
} from "@/lib/questions/askBox";
import { useFeaturePreview } from "@/components/featurePreview/useFeaturePreview";

// V's reply renderer (KaTeX) loads only once a reply comes back.
const VReplyText = dynamic(() => import("@/components/chat/VReplyText"), { ssr: false });
// The first-time preview popup (lib/featurePreview) loads only once the claim route says show.
const FeaturePreview = dynamic(() => import("@/components/featurePreview/FeaturePreview"), { ssr: false });

type Action = "shown" | "sent" | AskBoxReason | "solution" | "more" | "relink";

type Reply = { id: string; text: string; links: string[]; explained: boolean };

type Phase =
  | { kind: "ask" }
  | { kind: "sending" }
  | { kind: "replied"; text: string; reply: Reply; conversationId: string; understood: boolean | null }
  | { kind: "closed"; note: string | null };

const OUTLINE =
  "inline-flex items-center justify-center gap-1.5 rounded-lg border border-input bg-background px-3 py-1.5 font-sans text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
const LINK =
  "font-sans text-sm font-medium text-brand-accent underline underline-offset-2 hover:no-underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * "How did you get it?" under a wrong pick on a bank MCQ (lib/questions/askBox, experiment ask-box-card).
 * Three reasons (no V message: each records the reason and opens the solution with its line), a box whose
 * line goes to V with V's reply shown here, and Show solution. The card holds its solution until one is used.
 */
export default function AskBox({
  questionId,
  chose,
  hasSolution,
  solutionOpen,
  onShowSolution,
}: {
  questionId: string;
  chose: string;
  hasSolution: boolean;
  solutionOpen: boolean;
  onShowSolution: () => void;
}) {
  const pathname = usePathname();
  const inputId = useId();
  const [phase, setPhase] = useState<Phase>({ kind: "ask" });
  const [text, setText] = useState("");
  // The first time a student meets the box, a short preview of it (once per account ever).
  const preview = useFeaturePreview("ask_box", phase.kind === "ask");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [ringed, setRinged] = useState(false);
  useEffect(() => {
    if (!ringed) return;
    const t = window.setTimeout(() => setRinged(false), 1600);
    return () => window.clearTimeout(t);
  }, [ringed]);

  const track = (action: Action) => sendActivity({ kind: "surface_viewed", surface: "ask_box", questionId, action });

  useEffect(() => {
    sendActivityOnce(`ask_box:shown:${questionId}`, { kind: "surface_viewed", surface: "ask_box", questionId, action: "shown" });
  }, [questionId]);

  function openSolution() {
    if (hasSolution && !solutionOpen) onShowSolution();
  }

  // The box moving on (a reason, Show solution, Send to V) takes the preview with it, with no event.
  function pickReason(id: AskBoxReason) {
    preview.hide();
    track(id);
    setPhase({ kind: "closed", note: hasSolution ? `${ASK_BOX_COPY.noted} ${reasonLine(id)}` : ASK_BOX_COPY.noted });
    openSolution();
  }

  function showSolution() {
    preview.hide();
    track("solution");
    setPhase({ kind: "closed", note: null });
    openSolution();
  }

  async function send() {
    const conversationId = readStoredChat()?.conversationId ?? newConversationId();
    const req = askBoxRequest({ questionId, chose, text, conversationId, pagePath: pathname ?? null });
    if (!req.ok) return;
    preview.hide();
    track("sent");
    setPhase({ kind: "sending" });
    try {
      const res = await fetch("/api/chat/typed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      });
      const j = (await res.json().catch(() => null)) as {
        ok?: boolean;
        reply?: string | null;
        links?: string[];
        id?: string;
        explained?: boolean;
        hourlyLimit?: { line?: string };
      } | null;
      if (res.status === 429 && j?.hourlyLimit?.line) {
        setPhase({ kind: "closed", note: j.hourlyLimit.line });
        openSolution();
        return;
      }
      if (!res.ok || !j?.ok || !j.reply || !j.id) throw new Error(String(res.status));
      setPhase({
        kind: "replied",
        text: req.body.message,
        reply: { id: j.id, text: j.reply, links: j.links ?? [], explained: j.explained === true },
        conversationId,
        understood: null,
      });
    } catch {
      toast.error("V couldn't reply just now. Here is the solution.");
      setPhase({ kind: "closed", note: null });
      openSolution();
    }
  }

  async function answerHelped(value: boolean) {
    if (phase.kind !== "replied") return;
    const at = phase;
    setPhase({ ...at, understood: value });
    try {
      const res = await fetch("/api/chat/understood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: at.reply.id, conversationId: at.conversationId, value }),
      });
      if (!res.ok) throw new Error(String(res.status));
      // A No sends the question to Fix your mistakes: refresh the header badge and /me.
      if (!value) invalidatePulse();
    } catch {
      setPhase({ ...at, understood: null });
      toast.error("Couldn't save that. Please try again.");
    }
  }

  function askMore() {
    if (phase.kind !== "replied") return;
    track("more");
    askVAbout({
      questionId,
      chose,
      wrong: true,
      carry: {
        conversationId: phase.conversationId,
        turns: cardExchangeTurns({ questionId, chose, text: phase.text, reply: phase.reply, understood: phase.understood }),
      },
    });
  }

  if (phase.kind === "closed") {
    return (
      <div className="space-y-1.5" aria-live="polite">
        {phase.note && <p className="font-sans text-sm leading-snug text-foreground">{phase.note}</p>}
        {solutionOpen && (
          <button
            type="button"
            className={LINK}
            onClick={() => {
              track("relink");
              setPhase({ kind: "ask" });
            }}
          >
            {ASK_BOX_COPY.relink}
          </button>
        )}
      </div>
    );
  }

  if (phase.kind === "replied") {
    return (
      <section
        aria-label="V's reply"
        className="space-y-3 rounded-xl border border-dashed border-brand-accent/40 bg-brand-accent/5 px-3 py-3 font-sans text-sm leading-snug motion-safe:animate-fade-in-up"
      >
        <p className="text-muted-foreground">
          <span className="font-semibold text-foreground">You:</span> {phase.text}
        </p>
        <div className="whitespace-pre-wrap break-words text-sm leading-relaxed text-foreground" aria-live="polite">
          <VReplyText text={phase.reply.text} links={phase.reply.links} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {phase.understood === null ? (
            <>
              <span className="text-muted-foreground">{ASK_BOX_COPY.helped}</span>
              <button type="button" className={OUTLINE} onClick={() => void answerHelped(true)}>
                {ASK_BOX_COPY.yes}
              </button>
              <button type="button" className={OUTLINE} onClick={() => void answerHelped(false)}>
                {ASK_BOX_COPY.notYet}
              </button>
            </>
          ) : (
            <span className="text-muted-foreground" role="status">
              {ASK_BOX_COPY.noted}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <button type="button" className={LINK} onClick={askMore}>
            {ASK_BOX_COPY.more}
          </button>
          {hasSolution && !solutionOpen && (
            <button type="button" className={LINK} onClick={showSolution}>
              {ASK_BOX_COPY.solution}
            </button>
          )}
        </div>
      </section>
    );
  }

  const sending = phase.kind === "sending";
  return (
    <div>
      <section
        aria-label={ASK_BOX_COPY.label}
        className={`space-y-3 rounded-xl border border-dashed border-brand-accent/40 bg-brand-accent/5 px-3 py-3 font-sans text-sm leading-snug transition-shadow motion-safe:animate-fade-in-up ${
          ringed ? "ring-2 ring-brand ring-offset-2 ring-offset-background" : ""
        }`}
      >
        <p className="flex items-start gap-2 font-semibold text-foreground">
          <MessageCircleQuestion className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
          {askBoxLead(chose)}
        </p>
        <div className="flex flex-wrap gap-2">
          {ASK_BOX_REASONS.map((r) => (
            <button key={r.id} type="button" className={OUTLINE} disabled={sending} onClick={() => pickReason(r.id)}>
              {r.label}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          <label htmlFor={inputId} className="sr-only">
            {ASK_BOX_COPY.label}
          </label>
          <textarea
            ref={textareaRef}
            id={inputId}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                void send();
              }
            }}
            rows={2}
            maxLength={CHAT_MESSAGE_MAX}
            disabled={sending}
            placeholder={ASK_BOX_COPY.placeholder}
            className="block w-full resize-y rounded-lg border border-input bg-background px-3 py-2 font-sans text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={OUTLINE} disabled={sending || text.trim() === ""} onClick={() => void send()}>
              {sending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
              {ASK_BOX_COPY.send}
            </button>
            {hasSolution && !solutionOpen && (
              <button type="button" className={OUTLINE} disabled={sending} onClick={showSolution}>
                {ASK_BOX_COPY.solution}
              </button>
            )}
            {sending && (
              <span className="text-xs text-muted-foreground" role="status">
                V is reading your working…
              </span>
            )}
          </div>
        </div>
      </section>
      {preview.show && (
        <FeaturePreview
          feature="ask_box"
          onGotIt={() => {
            preview.close("got_it");
            textareaRef.current?.focus();
            setRinged(true);
          }}
          onClose={() => preview.close("closed")}
        />
      )}
    </div>
  );
}
