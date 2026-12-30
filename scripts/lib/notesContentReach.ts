/**
 * Which route files reach the notes CONTENT through their value imports?
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 0.)
 *
 * WHY: the notes are 784 chapters, about 37 MB of text written as code, and every route that
 * imports them carries them in its server bundle. On Vercel each route is its own function, so
 * that was tolerable; on Cloudflare the whole site is ONE Worker, and the notes alone were 47 MB
 * of its 117.6 MB (trial run 8, 2026-11-29). Phase 2 moves the content into data files read at
 * request time. This measures the routes that still import it, so the count can only go down:
 * tests/notes-content-reach.test.ts holds it to scripts/notes/content-reach-baseline.json.
 *
 * A dynamic import() counts: a lazily loaded chunk is still in the bundle. Type-only imports
 * do not. Pure: the filesystem is injected (scripts/notes/content-reach.ts plugs in fs).
 */
import { entriesReaching, type ReadFile } from "./importGraph";

/** The kinds of content Phase 2 moves out of the code, each named by where its files live. */
export const CONTENT_KINDS = {
  /** src/lib/notes/chapters.ts statically imports every chapter: reaching it is the whole corpus. */
  registry: (f: string) => f === "src/lib/notes/chapters.ts",
  "notes text": (f: string) => f.startsWith("src/app/notes/") && f.includes("/_data/"),
  "imat notes": (f: string) => f.startsWith("src/lib/sites/imat/notes/"),
  "gallery data": (f: string) => f.startsWith("src/lib/gallery/subjects/"),
} as const;

/**
 * Files a production build never reaches, though a static scan sees an import of them: their one
 * importer reaches them only inside `if (process.env.NODE_ENV !== "production")`, a branch both
 * of Next's bundlers drop from a production build. Read as leaves here (they exist, their own
 * imports are not followed). Pinned by tests/notes-chapter-source.test.ts (the guard's shape, the
 * single importer); proved on a build by scripts/notes/check-build.ts.
 */
export const DEV_ONLY_FILES: ReadonlySet<string> = new Set([
  "src/lib/notes/chapterLoaders.generated.ts",
  "src/lib/notes/translationSource.ts", // the chapters in a second language, behind the same guard
  "src/lib/gallery/galleryLoaders.generated.ts", // the same shape: src/lib/gallery/gallerySource.ts (step 4)
]);

export type ContentKind = keyof typeof CONTENT_KINDS;
export const KIND_NAMES = Object.keys(CONTENT_KINDS) as ContentKind[];

export function contentKind(f: string): ContentKind | null {
  return KIND_NAMES.find((k) => CONTENT_KINDS[k](f)) ?? null;
}

/** The files Next treats as a route or a route's shell (App Router file conventions). */
const ENTRY_NAME =
  /^(page|route|layout|template|default|not-found|error|global-error|loading|sitemap|robots|manifest|opengraph-image|twitter-image|icon|apple-icon)\.(tsx?|jsx?)$/;

export function isRouteEntryName(fileName: string): boolean {
  return ENTRY_NAME.test(fileName);
}

/** For each entry that reaches any content: which kinds, in KIND_NAMES order. Entries sorted. */
export function contentReachByEntry(entries: readonly string[], read: ReadFile): Record<string, ContentKind[]> {
  const out: Record<string, ContentKind[]> = {};
  for (const kind of KIND_NAMES) {
    // Content of the OTHER kinds is a leaf here: it exists, but its own imports are not followed,
    // so one pass never walks into another kind's 37 MB. Reaching THIS kind is the question.
    const leafRead: ReadFile = (f) => {
      const k = contentKind(f);
      if ((k && k !== kind) || DEV_ONLY_FILES.has(f)) return read(f) === null ? null : "";
      return read(f);
    };
    for (const e of entriesReaching(entries, leafRead, CONTENT_KINDS[kind], { valueOnly: true })) {
      (out[e] ??= []).push(kind);
    }
  }
  return Object.fromEntries(Object.keys(out).sort().map((e) => [e, out[e]]));
}

/** What changed against a baseline: entries that newly reach, reach new kinds, or no longer reach. */
export function compareReach(
  current: Record<string, ContentKind[]>,
  baseline: Record<string, string[]>,
): { worse: string[]; better: string[] } {
  const worse: string[] = [];
  const better: string[] = [];
  for (const [e, kinds] of Object.entries(current)) {
    const before = new Set(baseline[e] ?? []);
    const added = kinds.filter((k) => !before.has(k));
    if (added.length) worse.push(`${e}: now reaches ${added.join(", ")}`);
  }
  for (const [e, kinds] of Object.entries(baseline)) {
    const now = new Set(current[e] ?? []);
    const gone = kinds.filter((k) => !now.has(k as ContentKind));
    if (gone.length) better.push(`${e}: no longer reaches ${gone.join(", ")}`);
  }
  return { worse: worse.sort(), better: better.sort() };
}
