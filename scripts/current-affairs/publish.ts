/**
 * Publish the months in content/current-affairs/ to `current_affairs_months` (migration 0399).
 *
 * DRY RUN by default: checks every month (schema + monthIssues) and says what is new or changed.
 * `--apply` writes. `--only=2026-10` limits it. `--target=test` uses the test project; the default is
 * production, from .env.local or from the environment (`--env-file=../Question_Bank/.env.local` in a
 * worktree). A month with an issue stops the whole run. Pages show an update within a day.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { monthIssues, parseMonth, summarise } from "@/lib/currentAffairs/month";

const args = process.argv.slice(2);
const flag = (n: string) => args.find((a) => a.startsWith(`--${n}=`))?.split("=")[1];
const apply = args.includes("--apply");
const only = flag("only");
const test = flag("target") === "test";

const envFile = join(process.cwd(), test ? ".env.test.local" : ".env.local");
if (existsSync(envFile)) config({ path: envFile, override: test, quiet: true });
const url = test ? process.env.TEST_SUPABASE_URL : process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = test ? process.env.TEST_SUPABASE_SERVICE_ROLE_KEY : process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error(`Supabase settings for ${test ? "test" : "production"} are missing`);
if (test && url.includes("wunvtnqlzjrkvolslbnm")) throw new Error("--target=test points at production; refusing");

async function main() {
  const dir = join(process.cwd(), "content", "current-affairs");
  const months = readdirSync(dir).filter((f) => /^\d{4}-\d{2}\.json$/.test(f) && (!only || f === `${only}.json`))
    .map((f) => parseMonth(JSON.parse(readFileSync(join(dir, f), "utf8"))));
  if (!months.length) throw new Error("no month file to publish");
  const issues = months.flatMap((m) => monthIssues(m).map((i) => `${m.month}: ${i}`));
  if (issues.length) throw new Error(`not published:\n  ${issues.join("\n  ")}`);
  const db = createClient(url!, key!, { auth: { persistSession: false } });
  const { data, error } = await db.from("current_affairs_months").select("month, content").in("month", months.map((m) => m.month));
  if (error) throw new Error(error.message);
  const live = new Map((data ?? []).map((r) => [r.month as string, r.content as unknown]));
  const changed = months.filter((m) => !isDeepStrictEqual(live.get(m.month), JSON.parse(JSON.stringify(m))));
  for (const m of months) {
    const state = !live.has(m.month) ? "new" : changed.includes(m) ? "changed" : "same";
    console.log(`${m.month} ${m.status}: ${m.facts.length} facts, ${m.questions.length} questions (${state})`);
  }
  if (!apply) return console.log(`dry run on ${test ? "test" : "production"}: ${changed.length} to write`);
  if (!changed.length) return console.log("nothing to write");
  const now = new Date().toISOString();
  const { error: e } = await db.from("current_affairs_months").upsert(
    changed.map((m) => ({ month: m.month, status: m.status, updated_on: m.updatedOn, summary: summarise(m), content: m, published_at: now })));
  if (e) throw new Error(e.message);
  console.log(`wrote ${changed.length} on ${test ? "test" : "production"}`);
}
main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
