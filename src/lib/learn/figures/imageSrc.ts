/**
 * Where a Learn lesson's textbook picture is served (2026-12-25). Concept Ladder writes an
 * `image` element's src as "/figures/<chapter>/<name>.webp"; `npm run learn:import` uploads the
 * file to the public `learn-figures` bucket (migration 0377) at "<chapter>/<name>.webp", and the
 * figure renders it from there. Anything not of that shape is refused (null), so stored lesson
 * content can never point a picture at another site. Pure. Spec: tests/learn-figure-src.test.ts.
 */
export const LEARN_FIGURES_BUCKET = "learn-figures";

const SRC = /^\/figures\/([a-z0-9-]+\/[a-z0-9-]+\.(?:webp|png))$/;

/** "/figures/a/b.webp" -> "a/b.webp" (the object's path in the bucket), else null. */
export function learnFigureObjectPath(src: string): string | null {
  return SRC.exec(src)?.[1] ?? null;
}

/** The picture's public URL on the given Supabase project, else null. */
export function learnFigureUrl(src: string, supabaseUrl: string): string | null {
  const path = learnFigureObjectPath(src);
  return path === null ? null : `${supabaseUrl.replace(/\/+$/, "")}/storage/v1/object/public/${LEARN_FIGURES_BUCKET}/${path}`;
}
