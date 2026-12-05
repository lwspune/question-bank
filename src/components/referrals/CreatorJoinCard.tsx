"use client";

/**
 * "Join the creator program" on /me (owner, 2026-12-05; migration 0319): a
 * graduate applies, the owner approves on /dashboard/creators. The API decides
 * who sees it (college, or a graduate-tier exam, seats left, not already a
 * creator, www only); nothing renders until its answer lands. Once approved
 * the row goes and the "Creator program" card (InviteFriendCard) takes over.
 */
import { useEffect, useState } from "react";
import { Video } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import InfoRowPanel from "@/components/home/InfoRowPanel";
import { CREATOR_JOIN_TITLE, CREATOR_MIN_FOLLOWERS, CREATOR_PLATFORMS, CREATOR_PLATFORM_LABELS, type CreatorPlatform } from "@/lib/creators/apply";
import { cn } from "@/lib/utils";

type State =
  | { show: "join"; subtitle: string; offer: string; rules: string; mobile: string | null }
  | { show: "pending" }
  | { show: "rejected" };

const FIELD =
  "h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

async function readState(): Promise<State | null> {
  try {
    const res = await fetch("/api/me/creator", { cache: "no-store" });
    if (!res.ok) return null;
    const body = (await res.json()) as State | { show: "none" };
    return body.show === "none" ? null : body;
  } catch {
    return null;
  }
}

export default function CreatorJoinCard() {
  const [state, setState] = useState<State | null>(null);
  const [subtitle, setSubtitle] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    void readState().then((s) => {
      if (!live || !s) return;
      setState(s);
      if (s.show === "join") setSubtitle(s.subtitle);
    });
    return () => {
      live = false;
    };
  }, []);

  if (!state) return null;

  return (
    <InfoRowPanel
      id="creator"
      icon={<Video className="h-4 w-4 text-brand-accent" />}
      headerIcon={<Video className="h-4 w-4 text-white" />}
      label={CREATOR_JOIN_TITLE}
      title={CREATOR_JOIN_TITLE}
      subtitle={subtitle || "Earn from your videos about PYQ Vault"}
      open={open}
      onOpenChange={setOpen}
    >
      {state.show === "join" && <JoinForm state={state} onSent={() => setState({ show: "pending" })} />}
      {state.show === "pending" && (
        <div className="space-y-2" role="status">
          <p className="text-sm font-semibold">Application sent</p>
          <p className="text-sm text-muted-foreground">
            We look at your profile and call or WhatsApp you on the number you gave. Once you are in, this becomes your
            creator card with your link.
          </p>
        </div>
      )}
      {state.show === "rejected" && (
        <p className="text-sm text-muted-foreground">
          We could not add you to the creator program this time. Thank you for applying.
        </p>
      )}
    </InfoRowPanel>
  );
}

function JoinForm({ state, onSent }: { state: Extract<State, { show: "join" }>; onSent: () => void }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState(state.mobile ?? "");
  const [platform, setPlatform] = useState<CreatorPlatform | null>(null);
  const [channel, setChannel] = useState("");
  const [followers, setFollowers] = useState("");
  const [graduate, setGraduate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/me/creator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, mobile, platform, channel, followers, graduate }),
      });
      const json = (await res.json().catch(() => ({}))) as { show?: string; error?: string };
      if (!res.ok || json.show !== "pending") throw new Error(json.error ?? "Could not send. Try again.");
      toast.success("Application sent");
      onSent();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not send. Try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={send} className="space-y-4" noValidate>
      <p className="text-sm text-muted-foreground">{state.offer}</p>

      <div className="space-y-1">
        <label htmlFor="cj-name" className="text-sm font-medium">
          Your name
        </label>
        <input id="cj-name" className={FIELD} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" />
      </div>

      <div className="space-y-1">
        <label htmlFor="cj-mobile" className="text-sm font-medium">
          Mobile number <span aria-hidden>*</span>
        </label>
        <input
          id="cj-mobile"
          className={FIELD}
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          inputMode="tel"
          autoComplete="tel-national"
          aria-required="true"
          aria-describedby="cj-mobile-help"
        />
        <p id="cj-mobile-help" className="text-xs text-muted-foreground">
          Needed. We call or WhatsApp you about the program and your payouts.
        </p>
      </div>

      <fieldset className="space-y-1">
        <legend className="text-sm font-medium">Where will you post?</legend>
        <div className="flex flex-wrap gap-2">
          {CREATOR_PLATFORMS.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={platform === p}
              onClick={() => setPlatform(p)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                platform === p ? "border-brand-accent bg-brand/10 text-brand-accent" : "bg-card text-foreground hover:bg-muted"
              )}
            >
              {CREATOR_PLATFORM_LABELS[p]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="space-y-1">
        <label htmlFor="cj-channel" className="text-sm font-medium">
          Your handle or channel link
        </label>
        <input
          id="cj-channel"
          className={FIELD}
          value={channel}
          onChange={(e) => setChannel(e.target.value)}
          maxLength={200}
          placeholder="@yourhandle"
          autoComplete="off"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="cj-followers" className="text-sm font-medium">
          Followers or subscribers <span aria-hidden>*</span>
        </label>
        <input
          id="cj-followers"
          className={FIELD}
          value={followers}
          onChange={(e) => setFollowers(e.target.value)}
          inputMode="numeric"
          aria-required="true"
          aria-describedby="cj-followers-help"
        />
        <p id="cj-followers-help" className="text-xs text-muted-foreground">
          At least {CREATOR_MIN_FOLLOWERS.toLocaleString("en-IN")} needed. We check it on your profile.
        </p>
      </div>

      <label className="flex items-start gap-3 text-sm">
        <input
          type="checkbox"
          checked={graduate}
          onChange={(e) => setGraduate(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-input accent-[hsl(var(--brand))]"
        />
        <span>I have finished my graduation and I am 18 or older.</span>
      </label>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <Button
        type="submit"
        className="min-h-11 w-full bg-brand font-semibold text-brand-foreground hover:bg-brand hover:opacity-90"
        disabled={busy}
      >
        {busy ? "Sending…" : "Send application"}
      </Button>
      <p className="text-xs text-muted-foreground">{state.rules}</p>
    </form>
  );
}
