"use client";

/**
 * Set a published mock for this batch with a due date (ENGAGEMENT_SPEC.md C1).
 * Folded: homework is the everyday job, a whole mock the occasional one. Who has
 * sat it is on the mock's own page, /dashboard/homework/<id>.
 *
 * Writes go to /api/batches/assign through the caller's RLS client, so a teacher
 * of another branch is refused by the database.
 */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { defaultDueLocal } from "@/lib/homework/view";

export type MockChoice = { id: string; title: string };

const FIELD =
  "h-11 w-full rounded-md border border-input bg-background px-3 text-sm font-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function AssignMock({ batchId, mocks }: { batchId: string; mocks: MockChoice[] }) {
  const router = useRouter();
  const [mockId, setMockId] = useState(mocks[0]?.id ?? "");
  const [due, setDue] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  // The browser's clock, so it is set after the page loads.
  useEffect(() => setDue(defaultDueLocal()), []);

  async function assign() {
    if (!mockId || !due) return;
    setBusy(true);
    try {
      const res = await fetch("/api/batches/assign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create", batchId, mockId, dueAt: new Date(due).toISOString(), note }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        toast.error(json.error ?? "Could not save.");
        return;
      }
      toast.success("Mock set. Students see it on their Home.");
      setNote("");
      router.refresh();
    } catch {
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (mocks.length === 0) return null;
  return (
    <details className="rounded-lg border bg-card">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <span className="flex-1">Set a whole mock test instead</span>
        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
      </summary>
      <form
        className="grid gap-3 border-t p-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          void assign();
        }}
      >
        <label className="grid min-w-0 gap-1 text-sm font-medium sm:col-span-2">
          Mock test
          <select value={mockId} onChange={(e) => setMockId(e.target.value)} className={FIELD}>
            {mocks.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Due
          <input type="datetime-local" value={due} onChange={(e) => setDue(e.target.value)} className={`${FIELD} dark:[color-scheme:dark]`} />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Note for students (optional)
          <input type="text" value={note} maxLength={200} onChange={(e) => setNote(e.target.value)} className={FIELD} />
        </label>
        <div className="sm:col-span-2">
          <Button type="submit" variant="outline" className="h-11" disabled={busy || !mockId || !due}>
            {busy ? "Setting…" : "Set mock"}
          </Button>
        </div>
      </form>
    </details>
  );
}
