"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarPlus, GraduationCap, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { TEACH_LABEL } from "@/lib/plus/ask";
import { PLAN_ADD, PLAN_ADDED, PLAN_ASK } from "@/lib/plus/choice";
import { PLUS_PATH } from "@/lib/plus/path";
import { useVPlus } from "@/lib/viewer/useVPlus";

/**
 * What V's window has only for a student with V+ (0406): today's idea under the
 * name, and "Teach me this now" under an explanation, with "Shall I put this in
 * your plan?" when they say they are stuck (0408). Nobody else's window asks
 * the server for anything.
 */
type Offer = { idea: string; name: string; why: string; /** "ask": they are stuck on it. "in": in the plan already. */ plan: "ask" | "in" | null };

async function ask<T>(query: string, key: "offer" | "today"): Promise<T | null> {
  try {
    const res = await fetch(`/api/plus/idea${query}`, { cache: "no-store" });
    return res.ok ? (((await res.json()) as Record<string, T | null>)[key] ?? null) : null;
  } catch {
    return null;
  }
}

/** The idea they put in may be today's now. */
const PLAN_CHANGED = "v-plus-plan";

async function act(body: Record<string, unknown>, failed: string): Promise<boolean> {
  try {
    const res = await fetch("/api/plus", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) return true;
    toast.error(((await res.json()) as { error?: string }).error ?? failed);
  } catch {
    toast.error(failed);
  }
  return false;
}

const BUTTON =
  "inline-flex min-h-9 items-center gap-1.5 rounded-full border border-brand/40 bg-card px-3.5 py-1.5 text-xs font-semibold text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

export function VPlusToday({ otherwise }: { otherwise: string }) {
  const plus = useVPlus();
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    if (!plus) return;
    let active = true;
    const read = () => void ask<string>("", "today").then((t) => active && setToday(t));
    read();
    window.addEventListener(PLAN_CHANGED, read);
    return () => {
      active = false;
      window.removeEventListener(PLAN_CHANGED, read);
    };
  }, [plus]);
  return <>{today ? `Today: ${today}` : plus ? "Your own tutor" : otherwise}</>;
}

export function VPlusTeach({ replyId, questionId, disabled, onGo, onShown }: { /** V's stored reply. */ replyId?: string; /** The question it explained. */ questionId?: string; disabled: boolean; /** Close the window. */ onGo: () => void; /** It arrives after the reply: keep it in view. */ onShown: () => void }) {
  const plus = useVPlus();
  const router = useRouter();
  const [offer, setOffer] = useState<Offer | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!plus || !(replyId || questionId)) return;
    let active = true;
    setOffer(null);
    const query = new URLSearchParams({ ...(questionId ? { question: questionId } : {}), ...(replyId ? { reply: replyId } : {}) });
    void ask<Offer>(`?${query}`, "offer").then((o) => active && setOffer(o));
    return () => {
      active = false;
    };
  }, [plus, replyId, questionId]);
  const shown = useRef(onShown);
  shown.current = onShown;
  useEffect(() => {
    if (offer) shown.current();
  }, [offer]);
  if (!offer) return null;

  async function go() {
    setBusy(true);
    if (await act({ action: "teach-me", questionId: questionId ?? null, idea: offer!.idea }, "Could not open the lesson. Please try again.")) {
      onGo();
      router.push(PLUS_PATH);
      router.refresh();
    } else setBusy(false);
  }
  async function plan(to: "in" | "back") {
    setBusy(true);
    if (await act({ action: "choose", to, idea: offer!.idea }, "Could not change your plan. Please try again.")) {
      setOffer((o) => o && { ...o, plan: to === "in" ? "in" : "ask" });
      window.dispatchEvent(new Event(PLAN_CHANGED));
    }
    setBusy(false);
  }

  return (
    <div className="mt-2 rounded-2xl border bg-card p-3">
      <p className="text-xs font-semibold text-brand-accent">V+</p>
      <p className="mt-0.5 text-sm font-medium">{offer.name}</p>
      <p className="text-xs text-muted-foreground" role="status">
        {offer.plan === "ask" ? PLAN_ASK : offer.plan === "in" ? PLAN_ADDED : offer.why}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {offer.plan === "ask" && (
          <button type="button" disabled={busy} onClick={() => void plan("in")} className={BUTTON}>
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden />
            {PLAN_ADD}
          </button>
        )}
        <button type="button" disabled={disabled || busy} onClick={() => void go()} className={BUTTON}>
          <GraduationCap className="h-3.5 w-3.5" aria-hidden />
          {TEACH_LABEL}
        </button>
        {offer.plan === "in" && (
          <button type="button" disabled={busy} onClick={() => void plan("back")} className={BUTTON}>
            <Undo2 className="h-3.5 w-3.5" aria-hidden />
            Undo
          </button>
        )}
      </div>
    </div>
  );
}
