"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { TEACH_LABEL } from "@/lib/plus/ask";
import { PLUS_PATH } from "@/lib/plus/path";
import { useVPlus } from "@/lib/viewer/useVPlus";

/**
 * What V's window has only for a student with V+ (0406): today's idea under the
 * name, and "Teach me this now" under an explanation. Nobody else's window asks
 * the server for anything.
 */
type Offer = { name: string; why: string };

async function ask<T>(query: string, key: "offer" | "today"): Promise<T | null> {
  try {
    const res = await fetch(`/api/plus/idea${query}`, { cache: "no-store" });
    return res.ok ? (((await res.json()) as Record<string, T | null>)[key] ?? null) : null;
  } catch {
    return null;
  }
}

export function VPlusToday({ otherwise }: { otherwise: string }) {
  const plus = useVPlus();
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    if (!plus) return;
    let active = true;
    void ask<string>("", "today").then((t) => active && setToday(t));
    return () => {
      active = false;
    };
  }, [plus]);
  return <>{today ? `Today: ${today}` : plus ? "Your own tutor" : otherwise}</>;
}

export function VPlusTeach({ questionId, disabled, onGo, onShown }: { questionId: string; disabled: boolean; /** Close the window. */ onGo: () => void; /** It arrives after the reply: keep it in view. */ onShown: () => void }) {
  const plus = useVPlus();
  const router = useRouter();
  const [offer, setOffer] = useState<Offer | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!plus) return;
    let active = true;
    setOffer(null);
    void ask<Offer>(`?question=${questionId}`, "offer").then((o) => active && setOffer(o));
    return () => {
      active = false;
    };
  }, [plus, questionId]);
  const shown = useRef(onShown);
  shown.current = onShown;
  useEffect(() => {
    if (offer) shown.current();
  }, [offer]);
  if (!offer) return null;

  async function go() {
    setBusy(true);
    try {
      const res = await fetch("/api/plus", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "teach-me", questionId }) });
      if (!res.ok) throw new Error(((await res.json()) as { error?: string }).error);
      onGo();
      router.push(PLUS_PATH);
      router.refresh();
    } catch (err) {
      toast.error((err instanceof Error && err.message) || "Could not open the lesson. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="mt-2 rounded-2xl border bg-card p-3">
      <p className="text-xs font-semibold text-brand-accent">V+</p>
      <p className="mt-0.5 text-sm font-medium">{offer.name}</p>
      <p className="text-xs text-muted-foreground">{offer.why}</p>
      <button
        type="button"
        disabled={disabled || busy}
        onClick={() => void go()}
        className="mt-2 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-brand/40 bg-card px-3.5 py-1.5 text-xs font-semibold text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
      >
        <GraduationCap className="h-3.5 w-3.5" aria-hidden />
        {TEACH_LABEL}
      </button>
    </div>
  );
}
