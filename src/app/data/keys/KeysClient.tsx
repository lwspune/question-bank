"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, KeyRound, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cancelKeyAction, createKeyAction } from "./actions";

/** The New key form, and the new key shown this one time. */
export function NewKeyForm({ atCap, max }: { atCap: boolean; max: number }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [made, setMade] = useState<{ raw: string; name: string } | null>(null);
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const r = await createKeyAction(name);
    setBusy(false);
    if (!r.ok) {
      setError(r.error);
      toast.error(r.error);
      return;
    }
    setMade({ raw: r.raw, name: r.name });
    setCopied(false);
    setName("");
    toast.success("Key made. Copy it now.");
    router.refresh();
  }

  async function onCopy() {
    if (!made) return;
    try {
      await navigator.clipboard.writeText(made.raw);
      setCopied(true);
      toast.success("Copied");
    } catch {
      toast.error("Copy failed: select the key and copy it by hand.");
    }
  }

  return (
    <div className="rounded-lg border bg-card p-6">
      {made ? (
        <div role="status" className="mb-6 rounded-md border border-amber-300 bg-amber-50 p-4 dark:bg-amber-950">
          <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
            Your new key &ldquo;{made.name}&rdquo;. Copy it now: it is shown this one time and we cannot show it again.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <code className="break-all rounded bg-background px-2 py-1.5 font-mono text-sm" data-testid="new-key">{made.raw}</code>
            <Button type="button" size="sm" variant="outline" onClick={onCopy} aria-label="Copy the new key">
              {copied ? <Check className="mr-1.5 h-4 w-4" aria-hidden /> : <Copy className="mr-1.5 h-4 w-4" aria-hidden />}
              {copied ? "Copied" : "Copy"}
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setMade(null)}>
              I have saved it
            </Button>
          </div>
        </div>
      ) : null}

      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <KeyRound className="h-4 w-4" aria-hidden />
        New key
      </h2>
      {atCap ? (
        <p className="mt-2 text-sm text-muted-foreground">
          You have {max} working keys, the most a company can hold. Cancel one you no longer use to make another.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-3 flex flex-wrap items-end gap-3">
          <div className="min-w-[14rem] flex-1">
            <Label htmlFor="key-name">Name</Label>
            <Input
              id="key-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Production server"
              maxLength={60}
              required
              aria-describedby={error ? "key-name-error" : undefined}
              className="mt-1"
            />
          </div>
          <Button type="submit" disabled={busy}>
            <Plus className="mr-1.5 h-4 w-4" aria-hidden />
            {busy ? "Making..." : "Make key"}
          </Button>
          {error ? (
            <p id="key-name-error" className="w-full text-sm text-destructive">{error}</p>
          ) : null}
        </form>
      )}
    </div>
  );
}

/** Cancel one key, after an in-page "are you sure". */
export function CancelKeyButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onCancel() {
    setBusy(true);
    const r = await cancelKeyAction(id);
    setBusy(false);
    if (!r.ok) {
      toast.error(r.error ?? "The key could not be cancelled.");
      return;
    }
    setAsking(false);
    toast.success(`Key "${name}" cancelled`);
    router.refresh();
  }

  if (!asking) {
    return (
      <Button type="button" size="sm" variant="outline" onClick={() => setAsking(true)} aria-label={`Cancel the key ${name}`}>
        Cancel key
      </Button>
    );
  }
  return (
    <div role="group" aria-label={`Cancel the key ${name}?`} className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
      <span className="text-sm text-muted-foreground">Every call with it stops at once.</span>
      <Button type="button" size="sm" variant="destructive" onClick={onCancel} disabled={busy}>
        {busy ? "Cancelling..." : "Yes, cancel it"}
      </Button>
      <Button type="button" size="sm" variant="ghost" onClick={() => setAsking(false)} disabled={busy}>
        Keep it
      </Button>
    </div>
  );
}
