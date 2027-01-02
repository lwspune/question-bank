"use client";

import { type FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ADMIN_API, callApi } from "@/lib/videoComputers/client";
import { pairNumber } from "@/lib/videoComputers/pair";
import type { State } from "@/lib/videoComputers/status";

const ASK_MS = 2_000;
/** The computer asks every three seconds, so a minute without an answer means its page is gone. */
const GIVE_UP_MS = 60_000;

export default function AddComputer({ code, suggested }: { code: string; suggested: string }) {
  const [name, setName] = useState(suggested);
  const [busy, setBusy] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const [link, setLink] = useState<"waiting" | "yes" | "no">("waiting");

  useEffect(() => {
    if (!added || link !== "waiting") return;
    const end = Date.now() + GIVE_UP_MS;
    const timer = setInterval(async () => {
      const state = await callApi<State>(ADMIN_API).catch(() => null);
      if (state?.computers.find((c) => c.id === added)?.joined) setLink("yes");
      else if (Date.now() > end) setLink("no");
    }, ASK_MS);
    return () => clearInterval(timer);
  }, [added, link]);

  async function add(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      setAdded(await callApi<string>(ADMIN_API, { action: "approve", code, name }));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add it.");
    } finally {
      setBusy(false);
    }
  }

  if (added) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight">{link === "yes" ? `${name} is added` : `Adding ${name}`}</h1>
        <p role="status" className="flex items-start gap-2">
          {link === "yes" && <Check className="mt-1 h-4 w-4 shrink-0 text-result-right" aria-hidden="true" />}
          {link === "waiting" && <Loader2 className="mt-1 h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />}
          {link === "yes"
            ? "Now open the small file it just downloaded. That is the last step on that computer."
            : link === "no"
              ? "The computer did not answer. Reload its page and scan the new code."
              : "Waiting for the computer."}
        </p>
        <Button asChild variant="outline" className="h-11">
          <Link href="/dashboard/video-computers">See all computers</Link>
        </Button>
      </div>
    );
  }
  return (
    <form onSubmit={add} className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Add this computer?</h1>
      <div>
        <p className="text-sm text-muted-foreground">The computer&apos;s screen must show this number</p>
        <p className="text-7xl font-semibold tabular-nums">{pairNumber(code)}</p>
      </div>
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Name
        </label>
        <Input id="name" value={name} maxLength={40} required onChange={(e) => setName(e.target.value)} className="mt-1 h-11 text-base" />
      </div>
      <Button type="submit" variant="brand" className="h-11 w-full" disabled={busy || name.trim() === ""}>
        {busy ? "Adding" : "Add"}
      </Button>
    </form>
  );
}
