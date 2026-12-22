import Link from "next/link";
import { weekTotals, type TopRow, type VisitorsReadout } from "@/lib/visitors/readout";

/**
 * Visitors on /dashboard/growth, from our own counter (site_events, migration
 * 0318). Server-rendered and plain: the numbers come from lib/visitors/readout.
 */

const fmt = (v: number) => v.toLocaleString("en-IN");

function fmtDay(day: string) {
  const d = new Date(`${day}T00:00:00Z`);
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}

function TopTable({ title, rows, keyLabel, viewsLabel }: { title: string; rows: TopRow[]; keyLabel: string; viewsLabel: string }) {
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold">{title}</h3>
      {rows.length === 0 ? (
        <p className="text-xs text-muted-foreground">Nothing yet.</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-muted-foreground">
              <th scope="col" className="py-1 pr-3 font-medium">{keyLabel}</th>
              <th scope="col" className="py-1 pr-3 text-right font-medium">Visitors</th>
              <th scope="col" className="py-1 text-right font-medium">{viewsLabel}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-b last:border-0">
                <th scope="row" className="max-w-[14rem] truncate py-1 pr-3 text-left font-normal" title={r.key}>
                  {r.key}
                </th>
                <td className="py-1 pr-3 text-right tabular-nums">{fmt(r.visitors)}</td>
                <td className="py-1 text-right tabular-nums">{fmt(r.views)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default function VisitorsSection({ readout }: { readout: VisitorsReadout | null }) {
  if (!readout) {
    return (
      <section className="space-y-2 rounded-lg border p-5">
        <h2 className="text-sm font-semibold">Visitors</h2>
        <p className="text-sm text-muted-foreground">The visitor numbers could not be read just now.</p>
      </section>
    );
  }

  const week = weekTotals(readout.days);
  const days = [...readout.days].reverse();

  return (
    <section className="space-y-4 rounded-lg border p-5">
      <div>
        <h2 className="text-sm font-semibold">Visitors</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          From our own counter, which replaced Vercel Analytics when the site moved to AWS on 4 Dec 2026 (Vercel&apos;s
          numbers before that were counted differently, so compare trends, not exact figures). Signed-in and
          signed-out visitors on www and intl; staff and known bots left out. Every number is a floor: ad blockers
          send nothing. Visitors that get past the bot filter (one page, no referrer, outside India) are counted on{" "}
          <Link
            href="/dashboard/bots"
            className="text-brand-accent underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Bot traffic
          </Link>
          .
        </p>
      </div>

      <dl className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-lg border bg-card p-4">
          <dt className="text-xs text-muted-foreground">Visitors, last {week.days} days (summed by day)</dt>
          <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">{fmt(week.visitorDays)}</dd>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <dt className="text-xs text-muted-foreground">India visitors, same days</dt>
          <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">{fmt(week.indiaVisitorDays)}</dd>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <dt className="text-xs text-muted-foreground">Page views, same days</dt>
          <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">{fmt(week.pageViews)}</dd>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <dt className="text-xs text-muted-foreground">Signups per 100 India visitors</dt>
          <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">
            {week.signupsPer100India === null ? "—" : week.signupsPer100India.toFixed(1)}
          </dd>
        </div>
      </dl>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-sm">
          <caption className="sr-only">Visitors by day, newest first</caption>
          <thead>
            <tr className="border-b text-left text-xs text-muted-foreground">
              <th scope="col" className="py-1.5 pr-3 font-medium">Day (IST)</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Visitors</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">India</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Signed in</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Page views</th>
              <th scope="col" className="py-1.5 text-right font-medium">Signups</th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.day} className="border-b last:border-0">
                <th scope="row" className="py-1.5 pr-3 text-left font-normal">
                  {fmtDay(d.day)}
                </th>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(d.visitors)}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(d.indiaVisitors)}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(d.signedInVisitors)}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(d.pageViews)}</td>
                <td className="py-1.5 text-right tabular-nums">{fmt(d.signups)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <TopTable title="Top pages, last 7 days" rows={readout.pages} keyLabel="Page" viewsLabel="Views" />
        <TopTable title="Where visitors came from, last 7 days" rows={readout.sources} keyLabel="Source" viewsLabel="Arrivals" />
        <TopTable title="Countries, last 7 days" rows={readout.countries} keyLabel="Country" viewsLabel="Views" />
        <TopTable title="Devices, last 7 days" rows={readout.devices} keyLabel="Device" viewsLabel="Views" />
        <TopTable title="Funnel events, last 7 days" rows={readout.events} keyLabel="Event" viewsLabel="Times" />
      </div>
    </section>
  );
}
