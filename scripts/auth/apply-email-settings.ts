/**
 * Apply the Supabase Auth email settings (scripts/auth/emailSettings.ts) to
 * the production project. DRY RUN by default: prints what would change.
 *
 *   npx tsx scripts/auth/apply-email-settings.ts                 # dry run
 *   npx tsx scripts/auth/apply-email-settings.ts --apply         # codes in both emails, 6 digits
 *   npx tsx scripts/auth/apply-email-settings.ts --apply --confirm-email
 *                                                                # also turn on "Confirm email"
 *
 * Order (2026-11-29): templates first (harmless: the sign-up email is not sent
 * while confirmation is off, and nothing asked for a reset before /forgot-password),
 * then deploy the code pages, THEN --confirm-email.
 * Token: SUPABASE_ACCESS_TOKEN, else the one in the gitignored .mcp.json.
 */
import fs from "node:fs";
import path from "node:path";
import { config } from "dotenv";
import { emailSettingsPatch, readTemplates } from "./emailSettings";

config({ path: path.join(process.cwd(), ".env.local") });

const PROD_REF = "wunvtnqlzjrkvolslbnm";

function accessToken(): string {
  if (process.env.SUPABASE_ACCESS_TOKEN) return process.env.SUPABASE_ACCESS_TOKEN;
  for (const dir of [process.cwd(), path.join(process.cwd(), "..", "Question_Bank")]) {
    try {
      const m = fs.readFileSync(path.join(dir, ".mcp.json"), "utf8").match(/sbp_[A-Za-z0-9]+/);
      if (m) return m[0];
    } catch {
      // try the next place
    }
  }
  throw new Error("No Supabase access token: set SUPABASE_ACCESS_TOKEN");
}

const short = (v: unknown) => {
  const s = typeof v === "string" ? v : JSON.stringify(v);
  return s.length > 70 ? `${s.slice(0, 67).replace(/\s+/g, " ")}...` : s;
};

async function main() {
  const apply = process.argv.includes("--apply");
  const confirmEmail = process.argv.includes("--confirm-email");
  const url = `https://api.supabase.com/v1/projects/${PROD_REF}/config/auth`;
  const headers = { Authorization: `Bearer ${accessToken()}`, "Content-Type": "application/json" };

  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`read auth config: ${res.status} ${await res.text()}`);
  const current = (await res.json()) as Record<string, unknown>;

  const patch = emailSettingsPatch(readTemplates(), { confirmEmail });
  const changes = Object.entries(patch).filter(([k, v]) => current[k] !== v);
  if (changes.length === 0) {
    console.log("Nothing to change.");
    return;
  }
  for (const [k, v] of changes) console.log(`${k}\n  now:  ${short(current[k])}\n  new:  ${short(v)}`);
  if (!apply) {
    console.log(`\nDRY RUN: ${changes.length} setting(s) would change. Add --apply to write.`);
    return;
  }
  const put = await fetch(url, { method: "PATCH", headers, body: JSON.stringify(Object.fromEntries(changes)) });
  if (!put.ok) throw new Error(`write auth config: ${put.status} ${await put.text()}`);
  console.log(`\nApplied ${changes.length} setting(s).`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
