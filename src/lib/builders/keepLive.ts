/**
 * A builder run never takes a live row down.
 *
 * The paper builder (scripts/question-papers/build.ts) and the chapter-test
 * builder (scripts/mocks/build-sectional.ts) write a whole row on every run,
 * its published flag included. Run without --publish, they used to write
 * "unpublished" over rows students were already using: on 2026-12-11 a run
 * for new UP Board papers took the 40 live ones off /question-papers. Now a
 * row that is live stays live; --publish still publishes new ones. Taking a
 * row down is a deliberate act done elsewhere (the dashboard or SQL), never a
 * side effect of a rebuild.
 *
 * Pure: the caller reads which keys are live before it writes.
 */
export function keepLive(requested: boolean, live: ReadonlySet<string>, key: string): boolean {
  return requested || live.has(key);
}

/** The keys that stay live only because they already were, for the run's report. */
export function keptLive(requested: boolean, live: ReadonlySet<string>, keys: readonly string[]): string[] {
  return requested ? [] : keys.filter((k) => live.has(k));
}
