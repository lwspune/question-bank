"use client";

/**
 * The teacher site's download box (TEACHER_SITE_SPEC.md Phase 2): the question
 * paper or its answer key, from the current filters, the picked questions, or
 * a saved paper. The server decides (lib/teacher/exportAccess): the Teacher
 * Plan gets Word or PDF with the teacher's name and logo, everyone else their
 * one free paper as a PDF. This box only says which, and asks.
 */
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { extensionForContentType, filenameFromDisposition } from "@/lib/export/fileType";
import { teacherAuthNext } from "@/lib/sites/teacher";
import type { Filters } from "@/lib/questions/filters";

export type TeacherDownloadAccess = {
  signedIn: boolean;
  /** The Teacher Plan (or institute staff). */
  hasPlan: boolean;
  /** The account's one free paper is unused; null when not signed in. */
  freeLeft: boolean | null;
};

export type TeacherDownloadSource = { filters: Filters } | { questionIds: string[] };

const MAX_QUESTIONS = 200;

export default function TeacherDownload({
  source,
  count,
  access,
  defaultTitle = "Question paper",
  trigger,
  returnTo = "/browse",
}: {
  source: TeacherDownloadSource;
  count: number;
  access: TeacherDownloadAccess;
  defaultTitle?: string;
  /** The button that opens the box; a default "Download" button when absent. */
  trigger?: ReactNode;
  /** Where sign-in brings the teacher back to. */
  returnTo?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(defaultTitle);
  const [includeSolutions, setIncludeSolutions] = useState(true);
  const [format, setFormat] = useState<"docx" | "pdf">("docx");
  const [busy, setBusy] = useState<"paper" | "key" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const tooMany = count > MAX_QUESTIONS;
  const empty = count === 0;

  async function download(kind: "paper" | "key") {
    setBusy(kind);
    setError(null);
    try {
      const options = { title: title.trim() || defaultTitle, includeSolutions, groupBySubtopic: false, format };
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...source, options }),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        const msg = json.error ?? `Download failed (${res.status})`;
        setError(msg);
        toast.error(msg);
        return;
      }
      const blob = await res.blob();
      const ext = extensionForContentType(res.headers.get("Content-Type"), access.hasPlan ? format : "pdf");
      const name = filenameFromDisposition(
        res.headers.get("Content-Disposition"),
        `${kind === "paper" ? "QP" : "Answers"}_paper.${ext}`
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success(kind === "paper" ? "Question paper downloaded" : "Answer key downloaded");
      // The free paper is now spent: the page re-reads what is left.
      if (!access.hasPlan) router.refresh();
    } catch (e) {
      const msg = "Download failed. Please try again.";
      setError(msg);
      toast.error(msg);
      console.error("teacher download failed", e);
    } finally {
      setBusy(null);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button size="sm" disabled={empty}>
            <Download className="h-4 w-4" aria-hidden />
            Download
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Download the paper</DialogTitle>
          <DialogDescription>
            {count.toLocaleString("en-IN")} question{count === 1 ? "" : "s"}. The question paper and its answer key
            are separate files.
          </DialogDescription>
        </DialogHeader>

        {!access.signedIn ? (
          <div className="space-y-3 text-sm">
            <p>Sign in with your teacher account to download. Your first paper and its key are free.</p>
            <Button asChild>
              <Link href={`/login?next=${encodeURIComponent(teacherAuthNext(returnTo))}`}>Sign in</Link>
            </Button>
          </div>
        ) : tooMany ? (
          <p className="text-sm">
            A paper holds at most {MAX_QUESTIONS} questions. Narrow the filters or pick fewer questions.
          </p>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="teacher-paper-title">Title printed on the paper</Label>
              <Input
                id="teacher-paper-title"
                value={title}
                maxLength={120}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {access.hasPlan ? (
              <fieldset className="space-y-1.5">
                <legend className="text-sm font-medium">File type</legend>
                <div className="flex gap-2">
                  {(["docx", "pdf"] as const).map((f) => (
                    <label
                      key={f}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm has-[:checked]:border-brand has-[:checked]:bg-accent has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
                    >
                      <input
                        type="radio"
                        name="teacher-format"
                        value={f}
                        checked={format === f}
                        onChange={() => setFormat(f)}
                        className="sr-only"
                      />
                      <FileText className="h-4 w-4" aria-hidden />
                      {f === "docx" ? "Word (edit it)" : "PDF (print it)"}
                    </label>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Your name and logo print at the top. Set them in{" "}
                  <Link href="/settings" className="font-medium text-brand-accent underline-offset-4 hover:underline">
                    Settings
                  </Link>
                  .
                </p>
              </fieldset>
            ) : access.freeLeft ? (
              <p className="rounded-lg border bg-muted/40 p-3 text-sm">
                Your free paper: a PDF of the paper and its key, with the PYQ Vault mark. The{" "}
                <Link href="/pricing" className="font-medium text-brand-accent underline-offset-4 hover:underline">
                  Teacher Plan
                </Link>{" "}
                gives every paper in Word or PDF with your own name and logo.
              </p>
            ) : (
              <p className="rounded-lg border bg-muted/40 p-3 text-sm">
                You have used your free paper. Every paper and key, in Word or PDF with your name and logo, comes with
                the{" "}
                <Link href="/pricing" className="font-medium text-brand-accent underline-offset-4 hover:underline">
                  Teacher Plan
                </Link>
                .
              </p>
            )}

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={includeSolutions}
                onChange={(e) => setIncludeSolutions(e.target.checked)}
                className="h-4 w-4 rounded border focus-visible:ring-2 focus-visible:ring-ring"
              />
              Worked solutions in the answer key
            </label>

            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              <Button onClick={() => download("paper")} disabled={busy !== null}>
                {busy === "paper" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Download className="h-4 w-4" aria-hidden />}
                Question paper
              </Button>
              <Button variant="outline" onClick={() => download("key")} disabled={busy !== null}>
                {busy === "key" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Download className="h-4 w-4" aria-hidden />}
                Answer key
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
