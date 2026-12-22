import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { getSessionSuperadmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import {
  botWeek,
  countryRows,
  loadBotSignals,
  pageKind,
  traceCommand,
  type BotDay,
  type BotHour,
} from "@/lib/visitors/botSignals";
import { loadBlocks, loadFingerprints } from "@/lib/visitors/edgeBlocks";
import BlockSection from "./BlockSection";

export const dynamic = "force-dynamic";

/**
 * /dashboard/bots (owner 2026-12-22): visitors our counter records that look automated.
 * A bot that runs the page's script under an ordinary browser name gets past the counter's
 * filter: one page view, no referrer, never signed in, mostly desktop, from outside India
 * (in the week to 2026-12-21, 90% of US visitors against 3.9% of India's). Read from
 * site_events through site_bot_signals (migration 0365); cross-org, so superadmin only.
 * Data: lib/visitors/botSignals. The CloudFront request log, which can confirm a pattern,
 * stays out of the database (it holds IP addresses): the trace job reads it on GitHub.
 */

const fmt = (v: number) => v.toLocaleString("en-IN");
const fmtPct = (v: number | null) => (v === null ? "none" : `${v.toFixed(1)}%`);
const RUNS_URL = "https://github.com/lwspune/question-bank/actions/workflows/aws-prod.yml?query=event%3Aworkflow_dispatch";

function fmtDay(day: string, withWeekday = true) {
  const d = new Date(`${day}T00:00:00Z`);
  return d.toLocaleDateString("en-IN", { ...(withWeekday ? { weekday: "short" } : {}), day: "numeric", month: "short", timeZone: "UTC" });
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">{value}</dd>
      {note ? <dd className="mt-1 text-xs text-muted-foreground">{note}</dd> : null}
    </div>
  );
}

/** One series of vertical bars: thin, 2px apart, rounded at the top, a hover label on each. */
function Bars({ label, items, height = "h-28" }: { label: string; items: { key: string; value: number; tip: string; tick?: string }[]; height?: string }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <figure className="space-y-1">
      <figcaption className="text-xs text-muted-foreground">
        {label} <span className="tabular-nums">(highest {fmt(max)})</span>
      </figcaption>
      <div className={`flex ${height} items-end gap-[2px] border-b border-border`} role="img" aria-label={`${label}, highest ${fmt(max)}`}>
        {items.map((i) => (
          <div key={i.key} className="flex h-full flex-1 items-end" title={i.tip}>
            <div className="w-full rounded-t-[4px] bg-brand" style={{ height: `${(100 * i.value) / max}%`, minHeight: i.value > 0 ? 2 : 0 }} />
          </div>
        ))}
      </div>
      <div className="flex gap-[2px] text-[10px] text-muted-foreground">
        {items.map((i) => (
          <span key={i.key} className="flex-1 text-center tabular-nums">
            {i.tick ?? ""}
          </span>
        ))}
      </div>
    </figure>
  );
}

function DailySection({ daily }: { daily: BotDay[] }) {
  const rows = [...daily].reverse();
  return (
    <section className="space-y-4 rounded-lg border p-5">
      <div>
        <h2 className="text-sm font-semibold">Day by day</h2>
        <p className="mt-1 text-xs text-muted-foreground">Visitor-days that look automated, each full IST day. A rising line means the bot is growing.</p>
      </div>
      <Bars
        label="Looks automated, per day"
        items={daily.map((d, i) => ({
          key: d.day,
          value: d.automated,
          tip: `${fmtDay(d.day)}: ${fmt(d.automated)} of ${fmt(d.visitors)} visitors`,
          tick: i === 0 || i === daily.length - 1 ? fmtDay(d.day, false) : undefined,
        }))}
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] text-sm">
          <caption className="sr-only">Visitors and those that look automated, by day, newest first</caption>
          <thead>
            <tr className="border-b text-left text-xs text-muted-foreground">
              <th scope="col" className="py-1.5 pr-3 font-medium">Day (IST)</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Visitors</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Look automated</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Share</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">India, one view</th>
              <th scope="col" className="py-1.5 text-right font-medium">Direct, without them</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.day} className="border-b last:border-0">
                <th scope="row" className="py-1.5 pr-3 text-left font-normal">{fmtDay(d.day)}</th>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(d.visitors)}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(d.automated)}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmtPct(d.visitors ? (100 * d.automated) / d.visitors : null)}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(d.indiaOneView)}</td>
                <td className="py-1.5 text-right tabular-nums">
                  {fmt(d.direct - d.directAutomated)} <span className="text-muted-foreground">of {fmt(d.direct)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function HoursSection({ hours }: { hours: BotHour[] }) {
  const tick = (h: number) => (h % 6 === 0 ? String(h) : undefined);
  return (
    <section className="space-y-4 rounded-lg border p-5">
      <div>
        <h2 className="text-sm font-semibold">By IST hour, last 7 days</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Students study at set hours and sleep at night; a bot runs round the clock. Each chart has its own scale, so
          compare the shapes, not the heights.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Bars
          label="Look automated, by hour of arrival"
          height="h-20"
          items={hours.map((h) => ({ key: `a${h.hour}`, value: h.automated, tip: `${h.hour}:00 IST: ${fmt(h.automated)}`, tick: tick(h.hour) }))}
        />
        <Bars
          label="India visitors, by hour of arrival"
          height="h-20"
          items={hours.map((h) => ({ key: `i${h.hour}`, value: h.india, tip: `${h.hour}:00 IST: ${fmt(h.india)}`, tick: tick(h.hour) }))}
        />
      </div>
      <details className="text-sm">
        <summary className="cursor-pointer text-xs text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          Show as a table
        </summary>
        <table className="mt-2 w-full max-w-sm text-sm">
          <caption className="sr-only">Visitor-days by IST hour of arrival</caption>
          <thead>
            <tr className="border-b text-left text-xs text-muted-foreground">
              <th scope="col" className="py-1 pr-3 font-medium">Hour (IST)</th>
              <th scope="col" className="py-1 pr-3 text-right font-medium">Look automated</th>
              <th scope="col" className="py-1 text-right font-medium">India</th>
            </tr>
          </thead>
          <tbody>
            {hours.map((h) => (
              <tr key={h.hour} className="border-b last:border-0">
                <th scope="row" className="py-1 pr-3 text-left font-normal tabular-nums">{String(h.hour).padStart(2, "0")}:00</th>
                <td className="py-1 pr-3 text-right tabular-nums">{fmt(h.automated)}</td>
                <td className="py-1 text-right tabular-nums">{fmt(h.india)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}

export default async function BotsPage() {
  if (!(await getSessionSuperadmin())) redirect("/browse");
  const admin = createSupabaseAdminClient();
  const now = new Date();
  const read = await loadBotSignals(admin, { now });
  const [fingerprints, blocks] = read
    ? await Promise.all([loadFingerprints(admin, { from: read.range.breakdownFrom, to: read.range.to }), loadBlocks(admin, now)])
    : [null, null];

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">Bot traffic</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Visitors our counter records that look like a program, not a person. The counter already leaves out bots
            that say they are bots; these do not. A visitor-day <strong className="font-semibold text-foreground">looks automated</strong> when
            that browser sent one page view and nothing else that day, with no referrer, not signed in, from outside
            India. India&apos;s one-view visitors are counted apart and never called bots: a student opening a bookmark
            looks the same. This is a suspicion, not a verdict; the CloudFront trace at the bottom is how to confirm one, and a block below is how to stop one.
          </p>
        </header>

        {!read ? (
          <section className="rounded-lg border p-5">
            <p className="text-sm text-muted-foreground">The bot numbers could not be read just now.</p>
          </section>
        ) : (
          <BotsBody read={read} blockSection={<BlockSection fingerprints={fingerprints} blocks={blocks} now={now} />} />
        )}
      </main>
    </>
  );
}

function BotsBody({ read, blockSection }: { read: NonNullable<Awaited<ReturnType<typeof loadBotSignals>>>; blockSection: ReactNode }) {
  const { range, signals } = read;
  const week = botWeek(signals.daily, range.breakdownFrom);
  const countries = countryRows(signals.countries);
  const automatedPages = signals.pages.reduce((a, p) => a + p.visitors, 0);

  return (
    <>
      <section className="space-y-3">
        <p className="text-xs text-muted-foreground">
          Last 7 full days, {fmtDay(range.breakdownFrom, false)} to {fmtDay(range.to, false)} (IST). Visitors are summed by day,
          as on the growth page, so these line up with its numbers.
        </p>
        <dl className="grid gap-3 sm:grid-cols-4">
          <Stat label="Look automated" value={fmt(week.automated)} note={`${fmtPct(week.sharePct)} of ${fmt(week.visitors)} visitors`} />
          <Stat label="Visitors without them" value={fmt(week.visitorsWithout)} note={`we report ${fmt(week.visitors)}`} />
          <Stat label="Direct arrivals without them" value={fmt(week.directWithout)} note={`we report ${fmt(week.direct)}`} />
          <Stat label="India, one view and gone" value={fmt(week.indiaOneView)} note="counted apart, not called bots" />
        </dl>
      </section>

      {blockSection}

      <section className="space-y-3 rounded-lg border p-5">
        <div>
          <h2 className="text-sm font-semibold">By country, last 7 days</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            India is the baseline: there, a one-view visitor is usually a real student. A country where nearly every
            visitor views one page and leaves, on desktop, is where the bot traffic comes from.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] text-sm">
            <caption className="sr-only">Visitor-days by country with the share that viewed one page and left</caption>
            <thead>
              <tr className="border-b text-left text-xs text-muted-foreground">
                <th scope="col" className="py-1.5 pr-3 font-medium">Country</th>
                <th scope="col" className="py-1.5 pr-3 text-right font-medium">Visitors</th>
                <th scope="col" className="py-1.5 pr-3 text-right font-medium">One view and gone</th>
                <th scope="col" className="py-1.5 pr-3 text-right font-medium">Share</th>
                <th scope="col" className="py-1.5 text-right font-medium">Of those, desktop</th>
              </tr>
            </thead>
            <tbody>
              {countries.map((c) => (
                <tr key={c.code} className={`border-b last:border-0 ${c.baseline ? "bg-muted/50" : ""}`}>
                  <th scope="row" className="py-1.5 pr-3 text-left font-normal">
                    {c.name}
                    {c.baseline ? <span className="ml-2 text-xs text-muted-foreground">baseline</span> : null}
                  </th>
                  <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(c.visitors)}</td>
                  <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(c.oneView)}</td>
                  <td className="py-1.5 pr-3 text-right tabular-nums">{fmtPct(c.oneViewPct)}</td>
                  <td className="py-1.5 text-right tabular-nums">{fmt(c.oneViewDesktop)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <DailySection daily={signals.daily} />

      <section className="space-y-3 rounded-lg border p-5">
        <div>
          <h2 className="text-sm font-semibold">Pages they land on, last 7 days</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            The top {signals.pages.length} pages hold {fmt(automatedPages)} of the {fmt(week.automated)} automated-looking
            visitor-days. To see who loads one of them in CloudFront&apos;s request log, run its trace command (below).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] text-sm">
            <caption className="sr-only">Pages where automated-looking visitors land</caption>
            <thead>
              <tr className="border-b text-left text-xs text-muted-foreground">
                <th scope="col" className="py-1.5 pr-3 font-medium">Page</th>
                <th scope="col" className="py-1.5 pr-3 font-medium">Kind</th>
                <th scope="col" className="py-1.5 text-right font-medium">Look automated</th>
              </tr>
            </thead>
            <tbody>
              {signals.pages.map((p) => (
                <tr key={p.path} className="border-b last:border-0">
                  <th scope="row" className="max-w-[24rem] truncate py-1.5 pr-3 text-left font-normal" title={p.path}>
                    {p.path}
                  </th>
                  <td className="py-1.5 pr-3 text-muted-foreground">{pageKind(p.path)}</td>
                  <td className="py-1.5 text-right tabular-nums">{fmt(p.visitors)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <HoursSection hours={signals.hours} />

      <section className="space-y-3 rounded-lg border p-5">
        <h2 className="text-sm font-semibold">Devices, last 7 days</h2>
        <table className="w-full max-w-md text-sm">
          <caption className="sr-only">Visitor-days by device, and those that look automated</caption>
          <thead>
            <tr className="border-b text-left text-xs text-muted-foreground">
              <th scope="col" className="py-1.5 pr-3 font-medium">Device</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Visitors</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Look automated</th>
              <th scope="col" className="py-1.5 text-right font-medium">Share</th>
            </tr>
          </thead>
          <tbody>
            {signals.devices.map((d) => (
              <tr key={d.device} className="border-b last:border-0">
                <th scope="row" className="py-1.5 pr-3 text-left font-normal capitalize">{d.device}</th>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(d.visitors)}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(d.automated)}</td>
                <td className="py-1.5 text-right tabular-nums">{fmtPct(d.visitors ? (100 * d.automated) / d.visitors : null)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="space-y-3 rounded-lg border p-5">
        <div>
          <h2 className="text-sm font-semibold">Confirm it in CloudFront&apos;s request log</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            The request log keeps 14 days and holds IP addresses, so it never comes into the database. A trace runs on
            GitHub, deploys nothing and prints one page&apos;s browser names, networks, edge cities, connection and hours,
            with no IP address. It needs this repo&apos;s code on GitHub (main), so it works only after a push. Run one
            from a terminal with the GitHub CLI:
          </p>
        </div>
        <ul className="space-y-1.5">
          {signals.pages.slice(0, 5).map((p) => {
            const cmd = traceCommand(p.path);
            return cmd ? (
              <li key={p.path}>
                <code className="block overflow-x-auto whitespace-nowrap rounded bg-muted px-2 py-1 font-mono text-xs">{cmd}</code>
              </li>
            ) : null;
          })}
        </ul>
        <p className="text-xs">
          <a
            href={RUNS_URL}
            target="_blank"
            rel="noreferrer"
            className="text-brand-accent underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Past trace runs on GitHub
          </a>{" "}
          (open a run whose trace job ran; the report is on its summary page).
        </p>
      </section>
    </>
  );
}
