/**
 * Pure core of the deploy's function-size guard (scripts/deploy/check-functions.ts,
 * tests/deploy-function-size.test.ts).
 *
 * 2026-11-30: a whole-project trace made `api/chat/progress` 576 MB; the build passed and
 * Vercel refused the upload 15 minutes later (limit 250 MB). That one cause has its own
 * check (scripts/notes/check-build.ts); this one catches ANY function over the limit,
 * whatever made it big, right after the build.
 */

/** Vercel's limit on a function's uncompressed size. */
export const FUNCTION_LIMIT_BYTES = 250 * 1024 * 1024;

export type FunctionSize = { name: string; bytes: number; files: number; missing: number };

/**
 * Each function's size: its own traced files plus the server files every function
 * carries, each file counted once. A file that cannot be found is counted in
 * `missing`, never guessed.
 */
export function functionSizes(
  fns: { name: string; files: string[] }[],
  shared: string[],
  sizeOf: (file: string) => number | null,
): FunctionSize[] {
  return fns
    .map(({ name, files }) => {
      let bytes = 0;
      let found = 0;
      let missing = 0;
      for (const f of new Set([...files, ...shared])) {
        const s = sizeOf(f);
        if (s === null) missing++;
        else {
          bytes += s;
          found++;
        }
      }
      return { name, bytes, files: found, missing };
    })
    .sort((a, b) => b.bytes - a.bytes);
}

export function oversizeFunctions(list: FunctionSize[], limit = FUNCTION_LIMIT_BYTES): FunctionSize[] {
  return list.filter((f) => f.bytes > limit);
}
