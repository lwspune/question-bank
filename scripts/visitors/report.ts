/**
 * Visitors from our own counter (site_events, migration 0318), in the terminal.
 *
 *   npm run visitors                # last 14 days + this week's top lists
 *   npm run visitors -- --days=30
 *
 * Read-only, service role, the same loader /dashboard/growth calls
 * (lib/visitors/readout.ts). THROWS on an internal contradiction (India or
 * signed-in visitors above all visitors), which no type-check can see.
 * Every number is a floor: ad blockers send nothing.
 */
import { join } from "node:path";

// eslint-disable-next-line @typescript-eslint/no-var-requires
require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

function arg(name: string): string | undefined {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit?.slice(name.length + 3);
}

async function main() {
  const { createClient } = await import("@supabase/supabase-js");
  const { loadVisitorsReadout, weekTotals } = await import("@/lib/visitors/readout");

  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const days = Number(arg("days") ?? 14);
  const r = await loadVisitorsReadout(db, { days: Number.isFinite(days) && days > 0 ? days : 14 });
  if (!r) throw new Error("readout failed (see the error above)");

  for (const d of r.days) {
    if (d.indiaVisitors > d.visitors || d.signedInVisitors > d.visitors) {
      throw new Error(`INVARIANT VIOLATED on ${d.day}: a subset is larger than all visitors`);
    }
  }

  console.log(`Visitors ${r.from} to ${r.to} (IST), our own counter; floors, staff and bots left out\n`);
  console.table(
    r.days.map((d) => ({
      day: d.day,
      visitors: d.visitors,
      india: d.indiaVisitors,
      signedIn: d.signedInVisitors,
      pageViews: d.pageViews,
      signups: d.signups,
    }))
  );
  const w = weekTotals(r.days);
  console.log(
    `Last ${w.days} days, summed by day: ${w.visitorDays} visitors, ${w.indiaVisitorDays} in India, ` +
      `${w.pageViews} page views, ${w.signups} signups = ${w.signupsPer100India ?? "-"} per 100 India visitors\n`
  );
  for (const [title, rows] of [
    ["Top pages (7 days)", r.pages],
    ["Sources (7 days, arrivals)", r.sources],
    ["Countries (7 days)", r.countries],
    ["Devices (7 days)", r.devices],
    ["Funnel events (7 days)", r.events],
  ] as const) {
    console.log(title);
    if (rows.length === 0) console.log("  (none yet)\n");
    else console.table(rows);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
