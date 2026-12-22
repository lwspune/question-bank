"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { blockAction, unblockAction, type BlockActionResult } from "./actions";

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function useAction(run: (form: FormData) => Promise<BlockActionResult>) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [message, setMessage] = useState<BlockActionResult | null>(null);
  const submit = (form: FormData) =>
    start(async () => {
      let result: BlockActionResult;
      try {
        result = await run(form);
      } catch {
        result = { ok: false, message: "Something went wrong. Try again." };
      }
      setMessage(result);
      if (result.ok) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  return { pending, message, submit };
}

/**
 * Block one network or fingerprint: opens a one-line reason field first, so a block
 * is never one stray tap. The database has the last word (refusals come back as text).
 */
export function BlockButton({ kind, value, label }: { kind: "asn" | "ja4"; value: string; label: string }) {
  const [open, setOpen] = useState(false);
  const { pending, message, submit } = useAction(blockAction);
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Block ${label}`}
        className={`rounded-md border px-2 py-1 text-xs font-medium hover:bg-muted ${FOCUS}`}
      >
        Block
      </button>
    );
  }
  return (
    <form
      className="flex flex-wrap items-center justify-end gap-1.5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!pending) submit(new FormData(e.currentTarget));
      }}
    >
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="value" value={value} />
      <label className="sr-only" htmlFor={`reason-${kind}-${value}`}>
        Why block {label}
      </label>
      <input
        id={`reason-${kind}-${value}`}
        name="reason"
        required
        minLength={3}
        maxLength={200}
        autoFocus
        placeholder="Why (e.g. US one-view bot)"
        className={`w-44 rounded-md border bg-background px-2 py-1 text-xs ${FOCUS}`}
      />
      <button
        type="submit"
        disabled={pending}
        className={`rounded-md bg-primary px-2 py-1 text-xs font-medium text-primary-foreground disabled:opacity-60 ${FOCUS}`}
      >
        {pending ? "Blocking" : "Block 30 days"}
      </button>
      <button type="button" onClick={() => setOpen(false)} className={`rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted ${FOCUS}`}>
        Cancel
      </button>
      {message && !message.ok ? (
        <p role="alert" className="basis-full text-right text-xs text-destructive">
          {message.message}
        </p>
      ) : null}
    </form>
  );
}

export function UnblockButton({ id, label }: { id: number; label: string }) {
  const { pending, submit } = useAction(unblockAction);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!pending) submit(new FormData(e.currentTarget));
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={pending}
        aria-label={`Unblock ${label}`}
        className={`rounded-md border px-2 py-1 text-xs font-medium hover:bg-muted disabled:opacity-60 ${FOCUS}`}
      >
        {pending ? "Unblocking" : "Unblock"}
      </button>
    </form>
  );
}
