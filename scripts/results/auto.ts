/**
 * npm run results:auto [-- --apply] [-- --today=YYYY-MM-DD] [-- --target=test]
 *
 * The daily results job (migration 0375): opens the "Did you clear it?" card on
 * /me for each exam-calendar sitting whose result is out (its recorded result
 * date, else the exam's usual wait in src/lib/results/auto.ts), and moves an
 * auto card when a later official result date is recorded. Prints every
 * sitting's verdict: opened, moved, waiting (with its date), or why skipped.
 *
 * DRY RUN by default. `--apply` lives in .github/workflows/results-auto.yml
 * (daily, 07:15 IST); by hand it stays a dry run. `--today` (dry run only)
 * shows what a later day would do.
 */
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { istDayKey } from "../../src/lib/email/dueNudge";
import { planResultOpenings } from "../../src/lib/results/auto";
import { applyResultPlans, loadResultInputs } from "../../src/lib/results/autoRun";

function flag(name: string): string | undefined {
  const hit = process.argv.slice(2).find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (!hit) return undefined;
  return hit.includes("=") ? hit.slice(hit.indexOf("=") + 1) : "true";
}

const apply = flag("apply") === "true";
const target = flag("target") ?? "prod";
const todayFlag = flag("today");

if (!["prod", "test"].includes(target) || (todayFlag && (apply || !/^\d{4}-\d{2}-\d{2}$/.test(todayFlag)))) {
  console.error("usage: npm run results:auto [-- --apply] [-- --today=YYYY-MM-DD (dry run only)] [-- --target=test]");
  process.exit(1);
}

config({ path: target === "test" ? ".env.test.local" : ".env.local", override: true });

async function main() {
  const url = target === "test" ? process.env.TEST_SUPABASE_URL : process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = target === "test" ? process.env.TEST_SUPABASE_SERVICE_ROLE_KEY : process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error(`Supabase settings missing for ${target}.`);
  const db = createClient(url, key, { auth: { persistSession: false } });
  const today = todayFlag ?? istDayKey(new Date());
  const inputs = await loadResultInputs(db);
  const plans = planResultOpenings({ ...inputs, today });

  console.log(`results job on ${target}, ${today}: ${inputs.sittings.length} sittings`);
  const order = { open: 0, move: 1, skip: 2 } as const;
  for (const p of [...plans].sort((a, b) => order[a.action] - order[b.action])) {
    const students = inputs.studentCounts.get(p.exam) ?? 0;
    const who = `${p.sitting} (${p.exam}, ${students} students)`;
    if (p.action === "open") {
      const line = p.scoreLine ? ` "${p.scoreLine}"` : "";
      console.log(`  OPEN   ${who}: ${p.stage}${line}, asked ${p.announcedOn} to ${p.askUntil} (due ${p.dueOn})`);
    } else if (p.action === "move") {
      console.log(`  MOVE   ${who}: to the recorded result date, asked ${p.announcedOn} to ${p.askUntil}`);
    } else {
      console.log(`  skip   ${who}: ${p.reason}${p.dueOn ? ` (due ${p.dueOn})` : ""}`);
    }
  }
  if (!apply) {
    console.log("dry run: nothing written. --apply runs only in .github/workflows/results-auto.yml.");
    return;
  }
  const done = await applyResultPlans(db, plans, inputs.examIds);
  console.log(`opened ${done.opened}, moved ${done.moved}, already there ${done.alreadyThere}`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
