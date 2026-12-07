"use client";

/**
 * "We don't have your booklet code yet: send us photos" (migration 0324,
 * RIMC December 2026 Phase 2). Signed-in only, so we can email the student
 * when the code is ready. The photos go straight to a private bucket through
 * signed links; the cover is never asked for (name, roll number).
 */
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Camera, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import { BOOKLET_BUCKET, BOOKLET_MAX_BYTES, BOOKLET_MAX_FILES, BOOKLET_MIME, type BookletCalculator } from "@/lib/scoreCalc/bookletUploads";

export default function BookletUpload({ calculator, code, page, pages }: { calculator: BookletCalculator; code: string; page: string; pages: string }) {
  const { signedIn, loading } = useSignedIn();
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function pick(list: FileList | null) {
    setError(null);
    const all = Array.from(list ?? []);
    const bad = all.find((f) => !(BOOKLET_MIME as readonly string[]).includes(f.type) || f.size > BOOKLET_MAX_BYTES);
    if (bad) {
      setError(`${bad.name}: send photos (JPEG, PNG, WebP or HEIC) of up to 10 MB each.`);
      return;
    }
    setFiles(all.slice(0, BOOKLET_MAX_FILES));
  }

  async function send() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/score/booklet-upload/start", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ calculator, code, files: files.map((f) => ({ type: f.type, size: f.size })) }),
      });
      const data = await res.json().catch(() => null);
      if (!data?.ok) throw new Error(data?.error ?? "Could not start the upload.");
      if (data.alreadySent) {
        setSent(true);
        return;
      }
      const storage = createSupabaseBrowserClient().storage.from(BOOKLET_BUCKET);
      for (let i = 0; i < data.uploads.length; i++) {
        const { path, token } = data.uploads[i] as { path: string; token: string };
        const { error: upErr } = await storage.uploadToSignedUrl(path, token, files[i], { contentType: files[i].type });
        if (upErr) throw new Error("A photo did not upload. Check your connection and try again.");
      }
      const sub = await fetch(`/api/score/booklet-upload/${data.uploadId}/submit`, { method: "POST" });
      const subData = await sub.json().catch(() => null);
      if (!subData?.ok) throw new Error(subData?.error ?? "Could not send your photos.");
      setSent(true);
      toast.success("Photos sent. We will email you when your code is ready.");
      trackFunnel("score_calc_booklet_upload", { calc: calculator, code });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Something went wrong. Try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className="mt-3 flex gap-3 rounded-lg border bg-card p-4 text-sm leading-relaxed">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" aria-hidden />
        <p>
          Thank you. We have your code {code} photos and will email you when code {code} can be marked. Your answers stay
          saved on this phone. Photos are deleted once the code is added.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-3 flex flex-col gap-3 rounded-lg border bg-card p-4">
      <p className="text-sm leading-relaxed">
        Each code can print the questions in a different order. Send us photos of your GK booklet&rsquo;s question pages ({pages})
        and we will add code {code}, usually within a day.
      </p>
      <p className="rounded-md bg-amber-50 p-3 text-sm leading-relaxed text-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
        Do not send the cover: it has your name and roll number. Only the question pages.
      </p>
      {loading ? null : !signedIn ? (
        <Button asChild size="lg">
          <Link href={`/login?next=${encodeURIComponent(page)}`}>Sign in to send photos</Link>
        </Button>
      ) : (
        <>
          <label htmlFor="booklet-photos" className="flex cursor-pointer flex-col items-center gap-1 rounded-lg border-2 border-dashed border-brand/40 bg-brand/5 p-4 text-center focus-within:ring-2 focus-within:ring-ring">
            <Camera className="h-6 w-6 text-brand-accent" aria-hidden />
            <span className="text-sm font-semibold text-brand-accent">Add photos of the question pages</span>
            <span className="text-xs text-muted-foreground">
              {files.length ? `${files.length} photo${files.length === 1 ? "" : "s"} chosen` : `Up to ${BOOKLET_MAX_FILES} photos`}
            </span>
            <input id="booklet-photos" type="file" accept="image/*" multiple className="sr-only" onChange={(e) => pick(e.target.files)} />
          </label>
          <Button size="lg" onClick={send} disabled={busy || files.length === 0}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {busy ? "Sending your photos" : "Send and tell me when it's ready"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">We&rsquo;ll email you. Photos are deleted once your code is added.</p>
        </>
      )}
      {error && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
