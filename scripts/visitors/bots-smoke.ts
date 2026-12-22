/**
 * Drive /dashboard/bots' own loader (lib/visitors/botSignals -> site_bot_signals, migration
 * 0365) against live data and print what the page would show. The page is behind a
 * superadmin sign-in (`ƒ`), so the build never renders it: this proves the DATA, not the
 * layout. THROWS on a subset larger than its whole (checkBotSignals) and on an empty readout.
 *
 *   npm run bots:smoke
 *
 * Read-only, service role.
 */
import { join } from "node:path";

// eslint-disable-next-line @typescript-eslint/no-var-requires
require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

async function main() {
  const { createClient } = await import("@supabase/supabase-js");
  const { loadBotSignals, botWeek, countryRows, checkBotSignals, pageKind } = await import("@/lib/visitors/botSignals");

  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const t0 = Date.now();
  const read = await loadBotSignals(db);
  const ms = Date.now() - t0;
  if (!read) throw new Error("site_bot_signals read failed (see the error above)");
  const { range, signals } = read;
  if (signals.daily.length === 0) throw new Error("no daily rows: the readout is empty");

  const problems = checkBotSignals(signals);
  if (problems.length) throw new Error(`INVARIANT VIOLATED:\n  ${problems.join("\n  ")}`);

  const w = botWeek(signals.daily, range.breakdownFrom);
  console.log(`Range ${range.from} to ${range.to}, breakdown from ${range.breakdownFrom} (IST); read in ${ms} ms\n`);
  console.log(
    `Last ${w.days} days: ${w.automated} of ${w.visitors} visitor-days look automated (${w.sharePct?.toFixed(1)}%); ` +
      `without them ${w.visitorsWithout}; direct ${w.direct} -> ${w.directWithout}; India one-view ${w.indiaOneView}\n`
  );
  console.table(signals.daily);
  console.table(countryRows(signals.countries).map((c) => ({ ...c, oneViewPct: c.oneViewPct?.toFixed(1) })));
  console.table(signals.pages.map((p) => ({ ...p, kind: pageKind(p.path) })));
  console.table(signals.devices);
  console.log("Automated by IST hour:", signals.hours.map((h) => h.automated).join(" "));
  console.log("India by IST hour:    ", signals.hours.map((h) => h.india).join(" "));
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
