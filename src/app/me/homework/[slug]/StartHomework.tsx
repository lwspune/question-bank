"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { takeJustFinished } from "@/lib/mocks/justFinished";

/** Start or go on with homework: the mock engine's own start route. */
export default function StartHomework({ slug, started }: { slug: string; started: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  // Back from its result: this homework is handed in, so there is nothing left
  // to start here and the page only redirects to the result again.
  useEffect(() => {
    if (takeJustFinished(slug)) router.replace("/me/homework");
  }, [slug, router]);

  async function start() {
    setBusy(true);
    try {
      const res = await fetch(`/api/mock/${encodeURIComponent(slug)}/start`, { method: "POST" });
      const json = (await res.json().catch(() => ({}))) as { attemptId?: string; error?: string };
      if (!res.ok || !json.attemptId) {
        toast.error(json.error ?? "Could not start. Please try again.");
        setBusy(false);
        router.refresh();
        return;
      }
      router.push(`/mock/${encodeURIComponent(slug)}/attempt/${json.attemptId}`);
    } catch {
      toast.error("Could not reach the server. Please try again.");
      setBusy(false);
    }
  }

  return (
    <Button variant="brand" size="lg" className="w-full sm:w-auto" disabled={busy} onClick={() => void start()}>
      {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {started ? "Continue" : "Start"}
    </Button>
  );
}
