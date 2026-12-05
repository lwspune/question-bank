"use client";

/**
 * The owner's buttons on /dashboard/creators (POST /api/admin/creators): each
 * toasts the result and refreshes the page's server data.
 */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const BTN =
  "inline-flex h-9 items-center rounded-md border border-border bg-card px-3 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60";
const PRIMARY =
  "inline-flex h-9 items-center rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60";
const FIELD =
  "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function useCreatorAction() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function act(body: Record<string, unknown>, done: (json: Record<string, unknown>) => string): Promise<boolean> {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/creators", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
      if (!res.ok) throw new Error(typeof json.error === "string" ? json.error : "Could not save.");
      toast.success(done(json));
      router.refresh();
      return true;
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  return { busy, act };
}

export function ApplicationButtons({ id, name }: { id: string; name: string }) {
  const { busy, act } = useCreatorAction();
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");

  if (rejecting) {
    return (
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void act({ action: "reject", id, reason }, () => `${name} rejected.`);
        }}
      >
        <input
          className={`${FIELD} w-48`}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          maxLength={300}
          placeholder="Reason (only you see it)"
          aria-label={`Reason for rejecting ${name}`}
        />
        <button type="submit" className={BTN} disabled={busy}>
          Reject
        </button>
        <button type="button" className={BTN} onClick={() => setRejecting(false)} disabled={busy}>
          Cancel
        </button>
      </form>
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        className={PRIMARY}
        disabled={busy}
        onClick={() => void act({ action: "approve", id }, (j) => `${name} is a creator: code ${String(j.handle ?? "")}.`)}
      >
        Approve
      </button>
      <button type="button" className={BTN} disabled={busy} onClick={() => setRejecting(true)}>
        Reject
      </button>
    </div>
  );
}

export function VideoButtons({ id }: { id: string }) {
  const { busy, act } = useCreatorAction();
  const [invalid, setInvalid] = useState(false);
  const [reason, setReason] = useState("");

  if (invalid) {
    return (
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void act({ action: "video", id, ok: false, reason }, () => "Marked not valid.");
        }}
      >
        <input
          className={`${FIELD} w-44`}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          maxLength={200}
          placeholder="Why (they see it)"
          aria-label="Why the video is not valid"
        />
        <button type="submit" className={BTN} disabled={busy}>
          Not valid
        </button>
        <button type="button" className={BTN} onClick={() => setInvalid(false)} disabled={busy}>
          Cancel
        </button>
      </form>
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" className={BTN} disabled={busy} onClick={() => void act({ action: "video", id, ok: true }, () => "Video checked.")}>
        Looks fine
      </button>
      <button type="button" className={BTN} disabled={busy} onClick={() => setInvalid(true)}>
        Not valid
      </button>
    </div>
  );
}

export function PassButton({ userId, ready }: { userId: string; ready: boolean }) {
  const { busy, act } = useCreatorAction();
  return (
    <button
      type="button"
      className={PRIMARY}
      disabled={busy || !ready}
      onClick={() => void act({ action: "pass", userId }, () => "Practice Pass turned on.")}
    >
      Give Practice Pass
    </button>
  );
}

export function PayoutForm({ userId }: { userId: string }) {
  const { busy, act } = useCreatorAction();
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  return (
    <form
      className="flex flex-wrap items-end gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await act({ action: "payout", userId, amount, reference }, () => "Payout recorded.")) {
          setAmount("");
          setReference("");
        }
      }}
    >
      <label className="space-y-1 text-xs text-muted-foreground">
        <span className="block">Amount (₹)</span>
        <input className={`${FIELD} w-28`} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} required />
      </label>
      <label className="space-y-1 text-xs text-muted-foreground">
        <span className="block">UPI reference</span>
        <input className={`${FIELD} w-44`} value={reference} onChange={(e) => setReference(e.target.value)} maxLength={100} required />
      </label>
      <button type="submit" className={PRIMARY} disabled={busy}>
        Record payout
      </button>
    </form>
  );
}

export function EndCreatorButton({ userId, handle }: { userId: string; handle: string }) {
  const { busy, act } = useCreatorAction();
  return (
    <button
      type="button"
      className={BTN}
      disabled={busy}
      onClick={() => {
        if (!window.confirm(`End ${handle}? Commission stops now and their Practice Pass from the program ends. Their seat stays used.`)) return;
        void act({ action: "end", userId }, () => `${handle} ended.`);
      }}
    >
      End creator
    </button>
  );
}
