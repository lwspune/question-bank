"use client";

import { type FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Check, ChevronDown, CircleOff, Clock, Link2, Loader2, Pause, Play, PowerOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { lessonHref } from "@/lib/learn/links";
import { ADMIN_API, callApi } from "@/lib/videoComputers/client";
import { pcNames } from "@/lib/videoComputers/pair";
import { averageMinutes, type Computer, computerStatus, type Lesson, type State, type Status as ComputerStatus } from "@/lib/videoComputers/status";

const REFRESH_MS = 15_000;
const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const STATUS: Record<ComputerStatus, { icon: keyof typeof ICONS; text: string }> = {
  working: { icon: "busy", text: "Making a video" },
  waiting: { icon: "wait", text: "Waiting for a lesson" },
  paused: { icon: "pause", text: "Paused" },
  away: { icon: "away", text: "Switched off" },
  off: { icon: "off", text: "Link switched off" },
  "not-started": { icon: "warn", text: "File not opened yet" },
  link: { icon: "link", text: "Link not used yet" },
  "link-old": { icon: "warn", text: "Link not used in time" },
};
const ORDER: ComputerStatus[] = ["working", "waiting", "paused", "away", "not-started", "link", "link-old", "off"];

type NewLink = { name: string; secret: string };

export default function VideoComputersClient({ first, site }: { first: State; site: string }) {
  const [state, setState] = useState(first);
  const [stale, setStale] = useState(false);
  const [busy, setBusy] = useState(false);
  const [links, setLinks] = useState<NewLink[]>([]);

  const refresh = useCallback(async () => {
    try {
      setState(await callApi<State>(ADMIN_API));
      setStale(false);
    } catch {
      setStale(true);
    }
  }, []);
  useEffect(() => {
    const timer = setInterval(() => !document.hidden && void refresh(), REFRESH_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  async function act<T>(body: object, done: string): Promise<T | null> {
    setBusy(true);
    try {
      const data = await callApi<T>(ADMIN_API, body);
      toast.success(done);
      await refresh();
      return data;
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save.");
      return null;
    } finally {
      setBusy(false);
    }
  }

  const now = Date.parse(state.now);
  const withStatus = state.computers.map((c) => ({ c, status: computerStatus(c, state.paused, now) }));
  const counts = ORDER.map((s) => ({ s, n: withStatus.filter((x) => x.status === s).length })).filter((x) => x.n > 0);
  const live = state.lessons.filter((l) => l.status === "live").length;
  const stopped = state.lessons.filter((l) => l.status === "stopped").length;
  const chapters = [...new Set(state.lessons.map((l) => l.chapterTitle))];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p>
            {live} of {plural(state.lessons.length, "lesson", "lessons")} live{stopped > 0 && `, ${stopped} stopped`}
          </p>
          <p className="text-sm text-muted-foreground">
            {counts.length === 0 ? "No computers yet" : counts.map(({ s, n }) => `${STATUS[s].text}: ${n}`).join(" · ")}
          </p>
          {stale && <p className="text-sm text-amber-800 dark:text-amber-300">This page is not updating just now. It keeps trying.</p>}
        </div>
        {state.computers.length > 0 && (
          <Button type="button" variant="outline" className="h-11" disabled={busy} onClick={() => void act({ action: "pauseAll", on: !state.paused }, state.paused ? "All computers carry on." : "All computers stop within a minute.")}>
            {state.paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            {state.paused ? "Start all" : "Pause all"}
          </Button>
        )}
      </div>

      <AddComputers taken={state.computers.map((c) => c.name)} site={site} links={links} busy={busy} create={async (names) => setLinks((await act<NewLink[]>({ action: "links", names }, names.length === 1 ? "The link is ready." : "The links are ready.")) ?? links)} />

      {state.computers.length > 0 && (
        <section aria-labelledby="computers">
          <h2 id="computers" className="text-lg font-semibold">
            Computers
          </h2>
          <ul className="mt-3 divide-y overflow-hidden rounded-2xl border bg-card">
            {withStatus.map(({ c, status }) => (
              <ComputerRow key={c.id} c={c} status={status} busy={busy} act={act} onLink={(l) => setLinks([l])} />
            ))}
          </ul>
        </section>
      )}

      {chapters.map((title) => (
        <section key={title} aria-label={title}>
          <h2 className="text-lg font-semibold">{title}</h2>
          <ul className="mt-3 divide-y overflow-hidden rounded-2xl border bg-card">
            {state.lessons
              .filter((l) => l.chapterTitle === title)
              .map((l) => (
                <LessonRow key={l.id} l={l} busy={busy} retry={() => void act({ action: "retry", lesson: l.id }, `${l.title} is back on the list.`)} />
              ))}
          </ul>
        </section>
      ))}
      {state.lessons.length === 0 && <p className="text-muted-foreground">No lessons are on the list yet.</p>}
    </div>
  );
}

function AddComputers({ taken, site, links, busy, create }: { taken: string[]; site: string; links: NewLink[]; busy: boolean; create: (names: string[]) => Promise<void> }) {
  const [count, setCount] = useState(1);
  const [name, setName] = useState("");
  const page = `${site}/video-generation`;
  const address = (l: NewLink) => `${page}#${l.secret}`;
  const copy = async (text: string, done: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(done);
    } catch {
      toast.error("Could not copy. Select the link and copy it by hand.");
    }
  };
  function submit(e: FormEvent) {
    e.preventDefault();
    void create(count === 1 && name.trim() ? [name.trim()] : pcNames(taken, count));
    setName("");
  }
  return (
    <section aria-labelledby="add" className="rounded-2xl border bg-card p-4 sm:p-6">
      <h2 id="add" className="text-lg font-semibold">
        Add a computer
      </h2>
      <p className="mt-1">
        On that computer open <span className="font-semibold">
          {site.replace(/^https?:\/\//, "")}
          <wbr />
          /video-generation
        </span>, then scan its code with your phone.
      </p>
      <details className="mt-3" open={links.length > 0 || undefined}>
        <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Make links instead, for when you are not there
        </summary>
        <form onSubmit={submit} className="mt-2 flex flex-wrap items-end gap-4">
          <div>
            <label htmlFor="count" className="block text-sm font-medium">
              How many
            </label>
            <Input id="count" type="number" min={1} max={40} value={count} onChange={(e) => setCount(Math.min(40, Math.max(1, Math.floor(Number(e.target.value)) || 1)))} className="mt-1 h-11 w-24 text-base" />
          </div>
          {count === 1 && (
            <div>
              <label htmlFor="pc-name" className="block text-sm font-medium">
                Name
              </label>
              <Input id="pc-name" value={name} maxLength={40} placeholder={pcNames(taken, 1)[0]} onChange={(e) => setName(e.target.value)} className="mt-1 h-11 w-48 text-base" />
            </div>
          )}
          <Button type="submit" variant="outline" className="h-11" disabled={busy}>
            <Link2 className="h-4 w-4" aria-hidden="true" />
            {count === 1 ? "Make the link" : `Make ${count} links`}
          </Button>
        </form>
        {links.length > 0 && (
          <div className="mt-4">
            <p className="text-sm">Copy {links.length === 1 ? "it" : "them"} now: a link is shown only here, only once. One link works on one computer, and must be opened within 30 days.</p>
            <ul className="mt-2 divide-y">
              {links.map((l) => (
                <li key={l.secret} className="flex flex-wrap items-center gap-x-4 py-2">
                  <span className="w-20 shrink-0 font-medium">{l.name}</span>
                  <span className="min-w-0 flex-1 basis-56 break-all text-sm text-muted-foreground">{address(l)}</span>
                  <Button type="button" variant="tertiary" className="h-11 px-0" onClick={() => void copy(address(l), `${l.name}'s link is copied.`)} aria-label={`Copy the link of ${l.name}`}>
                    Copy
                  </Button>
                </li>
              ))}
            </ul>
            {links.length > 1 && (
              <Button type="button" variant="outline" className="mt-2 h-11" onClick={() => void copy(links.map((l) => `${l.name}: ${address(l)}`).join("\n"), "All links are copied.")}>
                Copy all
              </Button>
            )}
          </div>
        )}
      </details>
    </section>
  );
}

type Act = <T>(body: object, done: string) => Promise<T | null>;

function ComputerRow({ c, status, busy, act, onLink }: { c: Computer; status: ComputerStatus; busy: boolean; act: Act; onLink: (l: NewLink) => void }) {
  const average = averageMinutes(c);
  const made = c.made === 0 ? "No videos yet" : `${plural(c.made, "video", "videos")} made, about ${average} min each`;
  const button = "h-11 px-0";
  return (
    <li>
      <details className="group">
        <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1 basis-56">
            <span className="block font-medium">{c.name}</span>
            <span className="block text-sm text-muted-foreground">{c.lesson ? `${c.lesson.title}, ${c.lesson.progress}% drawn` : made}</span>
            {c.problem && <span className="block text-sm text-amber-800 dark:text-amber-300">{c.problem.slice(0, 120)}</span>}
          </span>
          <Status {...STATUS[status]} />
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="space-y-2 px-4 pb-3 text-sm">
          <p className="text-muted-foreground">{[c.lesson && made, c.specs, c.seenAt && `last heard ${when(c.seenAt)}`].filter(Boolean).join(" · ")}</p>
          {c.problem && (
            <p className="whitespace-pre-wrap break-words">
              Last problem{c.problemAt && `, ${when(c.problemAt)}`}: {c.problem}
            </p>
          )}
          <div className="flex flex-wrap gap-x-6">
            {c.joined && !c.off && (
              <Button type="button" variant="tertiary" className={button} disabled={busy} onClick={() => void act({ action: "pause", id: c.id, on: !c.paused }, c.paused ? `${c.name} carries on.` : `${c.name} stops within a minute.`)}>
                {c.paused ? "Start again" : "Pause"}
              </Button>
            )}
            <Button
              type="button"
              variant="tertiary"
              className={button}
              disabled={busy}
              onClick={async () => {
                const link = await act<NewLink>({ action: "renew", id: c.id }, `A new link for ${c.name} is above. The old one no longer works.`);
                if (link) onLink(link);
              }}
            >
              New link
            </Button>
            {c.off || !c.joined ? (
              <Button type="button" variant="tertiary" className={button} disabled={busy} onClick={() => void act({ action: "remove", id: c.id }, `${c.name} is removed.`)}>
                Remove
              </Button>
            ) : (
              <Button type="button" variant="tertiary" className={button} disabled={busy} onClick={() => void act({ action: "off", id: c.id }, `${c.name}'s link is switched off.`)}>
                Switch off its link
              </Button>
            )}
          </div>
        </div>
      </details>
    </li>
  );
}

function LessonRow({ l, busy, retry }: { l: Lesson; busy: boolean; retry: () => void }) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
      <div className="min-w-0 flex-1 basis-56">
        <Link href={lessonHref(l.chapter, l.slug)} prefetch={false} target="_blank" className="font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {l.title}
        </Link>
        <p className="text-sm text-muted-foreground">
          {l.status === "live"
            ? `Live since ${l.liveAt ? when(l.liveAt) : "now"}${l.computer ? `, made on ${l.computer}` : ""}`
            : l.status === "making"
              ? `On ${l.computer ?? "a computer"}, ${l.progress}% drawn`
              : l.status === "stopped"
                ? "Not being made"
                : l.failures > 0
                  ? `Failed ${plural(l.failures, "time", "times")}, will be tried again`
                  : "In line"}
        </p>
        {l.problem && l.status !== "live" && <p className="whitespace-pre-wrap break-words text-sm text-amber-800 dark:text-amber-300">{l.problem.slice(0, 300)}</p>}
      </div>
      {l.status === "live" ? <Status icon="ok" text="Live" /> : l.status === "making" ? <Status icon="busy" text="Being made" /> : l.status === "stopped" ? <Status icon="warn" text="Stopped" /> : <Status icon="wait" text="Waiting" />}
      {l.status === "stopped" && (
        <Button type="button" variant="tertiary" className="h-11 px-0" disabled={busy} onClick={retry} aria-label={`Try ${l.title} again`}>
          Try again
        </Button>
      )}
    </li>
  );
}

const ICONS = { ok: Check, warn: AlertTriangle, busy: Loader2, wait: Clock, pause: Pause, away: PowerOff, off: CircleOff, link: Link2 } as const;

function Status({ icon, text }: { icon: keyof typeof ICONS; text: string }) {
  const Icon = ICONS[icon];
  // The green is for shapes only (3:1): the words stay in the text colour.
  const tone = icon === "ok" || icon === "busy" ? "text-foreground" : icon === "warn" ? "text-amber-800 dark:text-amber-300" : "text-muted-foreground";
  return (
    <span className={`flex items-center gap-1.5 text-sm font-medium ${tone}`}>
      <Icon className={`h-4 w-4 shrink-0 ${icon === "busy" ? "motion-safe:animate-spin" : icon === "ok" ? "text-result-right" : ""}`} aria-hidden="true" />
      {text}
    </span>
  );
}
