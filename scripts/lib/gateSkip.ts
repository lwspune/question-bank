/**
 * Can a push skip the whole pre-push gate? (owner, 2026-11-29)
 *
 * Yes only when EVERY changed file is one no gate step reads. The gate is
 * typecheck, lint, docs:budget (CLAUDE.md), notes:latex (the notes) and the
 * tests; none of them reads a GitHub workflow file or a deploy shell script,
 * except the tests named in GATE_READ_FILES. Anything else, or an empty or
 * unreadable changeset, runs the gate.
 *
 * Pinned by tests/gate-skip.test.ts: it fails if any test names a file this rule
 * would skip, so a test that starts reading one forces it into GATE_READ_FILES.
 * Called by scripts/gate-skippable.ts from .githooks/pre-push. CI always runs.
 */

/** Files the rule would skip by pattern but a test reads, so a change to them runs the gate. */
export const GATE_READ_FILES: ReadonlySet<string> = new Set([
  ".github/workflows/prod-contract.yml", // tests/homework-plan-coverage.test.ts
  ".github/workflows/aws-prod.yml", // tests/aws-pdf-function-config.test.ts, aws-prune-cache, prerender-budget, build-env, notes-only-push
  ".github/workflows/notes-publish.yml", // tests/notes-only-push.test.ts
  ".github/workflows/due-nudge.yml", // tests/due-nudge-workflow.test.ts
]);

const GATE_BLIND: readonly RegExp[] = [
  /^\.github\/workflows\/[^/]+\.ya?ml$/, // what GitHub runs; no gate step reads it
  /^scripts\/deploy\/[^/]+\.sh$/, // shell, outside typecheck + lint
];

export function canSkipGate(files: readonly string[]): boolean {
  const changed = files.map((f) => f.trim().replace(/\\/g, "/")).filter(Boolean);
  return (
    changed.length > 0 &&
    changed.every((f) => !GATE_READ_FILES.has(f) && GATE_BLIND.some((re) => re.test(f)))
  );
}
