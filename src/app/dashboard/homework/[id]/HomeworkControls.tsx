"use client";

/** Open, close, move the due date, delete: what a teacher does to homework
 *  after setting it. Assigned mocks share it without the draft step. */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { HomeworkState } from "@/lib/homework/core";
import { toLocalInput } from "@/lib/homework/view";

export default function HomeworkControls({
  id,
  state,
  dueAt,
  homework,
}: {
  id: string;
  state: HomeworkState;
  dueAt: string;
  homework: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [ask, setAsk] = useState<"close" | "delete" | "due" | null>(null);
  const [due, setDue] = useState("");

  async function post(body: Record<string, unknown>, done: string): Promise<boolean> {
    setBusy(true);
    try {
      const res = await fetch("/api/homework", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, assignmentId: id }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        toast.error(json.error ?? "Could not save.");
        return false;
      }
      toast.success(done);
      setAsk(null);
      return true;
    } catch {
      toast.error("Could not reach the server. Please try again.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function setState(next: HomeworkState, done: string) {
    if (await post({ action: "state", state: next }, done)) router.refresh();
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {state === "draft" && (
          <Button
            variant="brand"
            className="h-11"
            disabled={busy}
            onClick={() => void setState("open", "Homework set. Students can see it now.")}
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            Set homework
          </Button>
        )}
        {state === "open" && (
          <Button variant="outline" className="h-11" disabled={busy} onClick={() => setAsk("close")}>
            Close
          </Button>
        )}
        {state === "closed" && (
          <Button variant="outline" className="h-11" disabled={busy} onClick={() => void setState("open", "Open again.")}>
            Open again
          </Button>
        )}
        {state !== "closed" && (
          <Button
            variant="outline"
            className="h-11"
            disabled={busy}
            onClick={() => {
              setDue(toLocalInput(dueAt));
              setAsk("due");
            }}
          >
            Change due date
          </Button>
        )}
        <Button variant="ghost" className="h-11 text-destructive hover:text-destructive" disabled={busy} onClick={() => setAsk("delete")}>
          Delete
        </Button>
      </div>

      <Dialog open={ask !== null} onOpenChange={(v) => !v && !busy && setAsk(null)}>
        <DialogContent className="sm:max-w-md">
          {ask === "due" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!due) return;
                void post({ action: "due", dueAt: new Date(due).toISOString() }, "Due date changed.").then((ok) => ok && router.refresh());
              }}
            >
              <DialogHeader>
                <DialogTitle>Change due date</DialogTitle>
                <DialogDescription>Students see the new date at once.</DialogDescription>
              </DialogHeader>
              <label className="mt-4 grid gap-1 text-sm font-medium">
                Due
                <input
                  type="datetime-local"
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                  className="h-11 rounded-md border border-input bg-background px-3 text-sm font-normal dark:[color-scheme:dark] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </label>
              <DialogFooter className="mt-4 gap-2 sm:gap-0">
                <Button type="button" variant="outline" disabled={busy} onClick={() => setAsk(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="brand" disabled={busy || !due}>
                  Save
                </Button>
              </DialogFooter>
            </form>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>{ask === "delete" ? "Delete this?" : "Close this?"}</DialogTitle>
                <DialogDescription>
                  {ask === "delete"
                    ? "It leaves this batch and this page is gone. Students who finished it keep their own result."
                    : homework
                      ? "Nobody can start it after this. Work a student has begun is handed in as it stands."
                      : "Students can no longer start it from this batch."}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter className="gap-2 sm:gap-0">
                <Button variant="outline" disabled={busy} onClick={() => setAsk(null)}>
                  Cancel
                </Button>
                {ask === "delete" ? (
                  <Button
                    variant="destructive"
                    disabled={busy}
                    onClick={() =>
                      void post({ action: "delete" }, "Deleted.").then((ok) => {
                        if (!ok) return;
                        router.push("/dashboard/homework");
                        router.refresh();
                      })
                    }
                  >
                    {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                    Delete
                  </Button>
                ) : (
                  <Button variant="brand" disabled={busy} onClick={() => void setState("closed", "Closed.")}>
                    {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                    Close
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
