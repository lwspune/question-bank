/**
 * Test-database wiring + the prod-guard (Layer 1 of the test-isolation work,
 * 2026-08-06 — see the Decisions log on the fixture-leak incident).
 *
 * Fixture-WRITING tests must run against the dedicated test Supabase project,
 * never production. The guard is deliberately an ALLOW-LIST of test project
 * refs (not a deny-list of prod refs): a new/unknown project ref fails closed,
 * so a misconfigured env can never silently point the suite at a real project.
 *
 * Env resolution order (applied by tests/setup.ts):
 *   1. TEST_SUPABASE_URL / TEST_SUPABASE_ANON_KEY / TEST_SUPABASE_SERVICE_ROLE_KEY
 *      env vars (how CI supplies the test project — the build step still needs
 *      the PROD vars for prerendering, so the test creds ride separate names).
 *   2. .env.test.local file (how a dev machine supplies them).
 *   3. Legacy fallback: whatever .env.local holds (the prod project) — allowed
 *      only while TESTDB_TRANSITION=1; prints a loud warning. Once CI + dev
 *      machines carry test creds, the fallback is removed and the guard
 *      hard-fails instead.
 *
 * Prod-CONTRACT tests (read-only assertions against live content — the guide
 * taxonomy-resolution suite etc.) opt OUT of the guard by running with
 * PROD_CONTRACT=1 via their own npm script; they never write fixtures.
 */

/** Supabase project refs that tests are ALLOWED to write fixtures against. */
export const ALLOWED_TEST_REFS: ReadonlySet<string> = new Set([
  "rjwuwmrzkyergflmmfxq", // question-bank-test (dedicated test account)
]);

/** The production project ref — named so error messages can say "that's PROD". */
export const PROD_REF = "wunvtnqlzjrkvolslbnm";

/**
 * Extract the project ref from a Supabase project URL.
 * Returns null for anything that doesn't look like `https://<ref>.supabase.co`.
 * (Self-hosted/localhost URLs return null — handle those explicitly if ever used.)
 */
export function extractProjectRef(url: string | undefined | null): string | null {
  if (!url) return null;
  const m = /^https?:\/\/([a-z0-9]{20})\.supabase\.(co|net)\b/i.exec(url.trim());
  return m ? m[1].toLowerCase() : null;
}

/**
 * Extract the project ref from a Postgres connection URL (TEST_SUPABASE_DB_URL).
 * Two shapes reach the same database: the direct host `db.<ref>.supabase.co`,
 * and the session pooler, whose host names no project (`*.pooler.supabase.com`)
 * so the ref rides in the user (`postgres.<ref>`). Parsed as a URL, so text in
 * the password cannot pose as the host. One parser for every testdb script:
 * reset.ts and sql.ts each carried a host-only copy and refused the pooler URL
 * the README tells you to use (2026-10-17).
 */
export function extractDbUrlRef(dbUrl: string | undefined | null): string | null {
  if (!dbUrl) return null;
  let u: URL;
  try {
    u = new URL(dbUrl.trim());
  } catch {
    return null;
  }
  const host = u.hostname.toLowerCase();
  const direct = /^(?:db\.)?([a-z0-9]{20})\.supabase\.co$/.exec(host);
  if (direct) return direct[1];
  if (host.endsWith(".pooler.supabase.com")) {
    const pooler = /^postgres\.([a-z0-9]{20})$/i.exec(decodeURIComponent(u.username));
    if (pooler) return pooler[1].toLowerCase();
  }
  return null;
}

/**
 * Tables testdb:reset must NOT empty. The migration ledger, plus the settings
 * rows a migration INSERTS (0120 paywall_settings, 0121 plans, 0158
 * chat_settings): migrate.ts sees those migrations as applied and never
 * re-runs them, so a truncated settings table stays empty and every test that
 * reads it fails (2026-10-17, nine files). Settings are not test crumbs. The
 * ebook catalogue (0172-0189) is the same kind of seed and was missed until a
 * reset emptied it (2026-11-03); tests/testdb-reset-keeps.test.ts now fails on
 * any migration-seeded table left off this list.
 */
/** Every seed question's content_hash starts with this (scripts/testdb/seed.ts),
 *  and no test fixture's does: the end-of-run sweep uses it to tell the seed
 *  org's real seed rows from a killed run's leftovers. */
export const SEED_CONTENT_HASH_PREFIX = "testdb-seed-";

export const RESET_KEEPS = new Set(["testdb_migrations", "paywall_settings", "plans", "chat_settings", "ebooks", "exam_sittings", "creator_settings", "video_work"]);

/** The public tables testdb:reset empties, in the order given. */
export function tablesToTruncate(tables: string[]): string[] {
  return tables.filter((t) => !RESET_KEEPS.has(t));
}

export type TestDbVerdict =
  | { kind: "test" } // allow-listed test project — run normally
  | { kind: "prod-contract" } // explicit read-only prod run — allowed
  | { kind: "legacy-prod" } // prod creds during the transition window — warn
  | { kind: "forbidden"; reason: string }; // anything else — refuse to run

/**
 * May a test run read the PRODUCTION settings file (.env.local) when the test
 * project's settings are missing? Only when it asks to: the read-only
 * prod-contract run (PROD_CONTRACT=1) or the old transition flag. Anything else
 * gets no database, so its DB suites skip. 2026-11-18: the silent fallback
 * pointed a whole run at production from a worktree without .env.test.local.
 */
export function mayUseProductionEnvFile(opts: { prodContract: boolean; transition: boolean }): boolean {
  return opts.prodContract || opts.transition;
}

/**
 * May the global teardown DELETE rows in the project at `url`? Only in an
 * allow-listed test project. No flag opens it: PROD_CONTRACT and
 * TESTDB_TRANSITION allow reading production, and a sweep is never a read.
 * 2026-11-18: without this check the teardown swept production from a worktree
 * that had .env.local but no .env.test.local, deleting 28,779 live questions.
 */
export function mayTeardownSweep(url: string | undefined): boolean {
  const ref = extractProjectRef(url);
  return ref !== null && ALLOWED_TEST_REFS.has(ref);
}

/**
 * Decide whether the suite may run against the given URL. Pure — env flags are
 * passed in so this is unit-testable.
 */
export function classifyTestTarget(opts: {
  url: string | undefined;
  prodContract: boolean; // PROD_CONTRACT=1 (read-only prod-contract script)
  transition: boolean; // TESTDB_TRANSITION=1 (temporary legacy fallback)
}): TestDbVerdict {
  const ref = extractProjectRef(opts.url);
  if (ref && ALLOWED_TEST_REFS.has(ref)) return { kind: "test" };
  if (opts.prodContract) return { kind: "prod-contract" };
  if (ref === PROD_REF) {
    if (opts.transition) return { kind: "legacy-prod" };
    return {
      kind: "forbidden",
      reason:
        `Supabase URL points at the PRODUCTION project (${PROD_REF}). ` +
        `Fixture-writing tests must use the test project. Put the test ` +
        `project's creds in .env.test.local (see .env.test.local.example), ` +
        `or run the read-only prod-contract suite via npm run test:prod-contract.`,
    };
  }
  return {
    kind: "forbidden",
    reason:
      `Supabase URL ${opts.url ?? "(unset)"} resolves to project ref ` +
      `${ref ?? "(none)"}, which is not on the test allow-list. Add the ref to ` +
      `ALLOWED_TEST_REFS in tests/helpers/testdb.ts if this is a new test project.`,
  };
}
