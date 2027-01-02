"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

/** Join the class behind this link, then land on the homework it brings (an institute's app: on Home). */
export default function JoinClass({ code, next = "/me/homework", label = "Join class" }: { code: string; next?: string; label?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function join() {
    setBusy(true);
    try {
      const res = await fetch("/api/batches/respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "join_code", code }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; batchName?: string; already?: boolean };
      if (!res.ok) {
        toast.error(json.error ?? "Could not join. Please try again.");
        setBusy(false);
        return;
      }
      toast.success(json.already ? `You are already in ${json.batchName}.` : `Joined ${json.batchName}.`);
      router.push(next);
    } catch {
      toast.error("Could not reach the server. Please try again.");
      setBusy(false);
    }
  }

  return (
    <Button variant="brand" className="h-11 w-full sm:w-auto" disabled={busy} onClick={() => void join()}>
      {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {label}
    </Button>
  );
}
