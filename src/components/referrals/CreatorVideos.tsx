"use client";

/**
 * "Free Practice Pass" inside a creator's panel on /me (migration 0319): the
 * reels and shorts they posted, each waiting for the owner's check, and the
 * field to add the next. Five checked videos and the owner turns the pass on.
 */
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { CreatorVideosBlock } from "@/lib/creators/apply";

const STATUS = { pending: "Waiting", ok: "Checked", invalid: "Not valid" } as const;

export default function CreatorVideos({ initial }: { initial: CreatorVideosBlock }) {
  const [block, setBlock] = useState(initial);
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/me/creator/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = (await res.json().catch(() => ({}))) as { videos?: CreatorVideosBlock; error?: string };
      if (!res.ok || !json.videos) throw new Error(json.error ?? "Could not add the video. Try again.");
      setBlock(json.videos);
      setUrl("");
      toast.success("Video added. We will check it.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add the video. Try again.");
    } finally {
      setBusy(false);
    }
  }

  const shown = Math.min(block.checked, block.need);
  return (
    <div className="space-y-3 border-t pt-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold">Free Practice Pass</h3>
        {!block.passActive && (
          <span className="text-xs text-muted-foreground tabular-nums">
            {shown} of {block.need} videos
          </span>
        )}
      </div>
      {!block.passActive && (
        <div
          className="h-2 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={block.need}
          aria-valuenow={shown}
          aria-label="Checked videos toward the Practice Pass"
        >
          <div className="h-full rounded-full bg-brand" style={{ width: `${(shown / block.need) * 100}%` }} />
        </div>
      )}
      <p className={block.passActive ? "text-sm font-semibold text-emerald-700 dark:text-emerald-400" : "text-sm text-muted-foreground"}>
        {block.line}
      </p>

      {block.items.length > 0 && (
        <ul className="space-y-1 text-sm">
          {block.items.map((v) => (
            <li key={v.url} className="flex items-baseline justify-between gap-2">
              <a className="min-w-0 truncate text-brand-accent underline-offset-2 hover:underline" href={v.url} target="_blank" rel="noopener noreferrer">
                {v.url.replace(/^https:\/\/(www\.)?/, "")}
              </a>
              <span className="shrink-0 text-xs text-muted-foreground">
                {STATUS[v.status]}
                {v.reason ? `: ${v.reason}` : ""}
              </span>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={add} className="space-y-2">
        <label htmlFor="creator-video-url" className="text-xs font-medium text-muted-foreground">
          Add a video link
        </label>
        <input
          id="creator-video-url"
          type="text"
          inputMode="url"
          autoComplete="off"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://www.instagram.com/reel/..."
          className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          required
        />
        <Button type="submit" variant="outline" className="min-h-11 w-full" disabled={busy || !url.trim()}>
          {busy ? "Adding…" : "Add video"}
        </Button>
      </form>
    </div>
  );
}
