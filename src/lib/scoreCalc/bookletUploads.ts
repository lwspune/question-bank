/**
 * Booklet-code uploads for the score calculators (migration 0324; RIMC December
 * 2026, Phase 2). Pure: the request check. The server half is
 * bookletUploadsServer.ts.
 *
 * A student whose GK booklet code we do not hold yet sends photos of its
 * question pages (never the cover: it carries their name and roll number). The
 * owner's session reads them, writes the code's order (score_booklet_orders),
 * deletes the photos and emails everyone who sent that code.
 */
import { z } from "zod";
import { RIMC_SITTING } from "./rimc";

export const BOOKLET_BUCKET = "booklet-uploads";
export const BOOKLET_MAX_FILES = 20;
export const BOOKLET_MAX_BYTES = 10 * 1024 * 1024;
export const BOOKLET_MIME = ["image/jpeg", "image/png", "image/webp", "image/heic"] as const;

/** The calculators that take booklet uploads, with their sitting and printed codes. */
export const BOOKLET_CALCULATORS = {
  rimc: { sitting: RIMC_SITTING.sitting, codes: RIMC_SITTING.allCodes },
} as const;
export type BookletCalculator = keyof typeof BOOKLET_CALCULATORS;

const Start = z.object({
  calculator: z.string(),
  code: z.string().regex(/^[A-Z]$/),
  files: z
    .array(z.object({ type: z.string(), size: z.number().int().positive() }))
    .min(1)
    .max(BOOKLET_MAX_FILES),
});

export type BookletStart = { calculator: BookletCalculator; code: string; files: { type: string; size: number }[] };

/**
 * Check a start request before anything is read or signed. `markedCodes` = the
 * codes the calculator can already mark (code D plus any stored order): a
 * photo of one of those is not needed.
 */
export function validateBookletStart(
  raw: unknown,
  markedCodes: readonly string[],
): { ok: true; value: BookletStart } | { ok: false; error: string } {
  const p = Start.safeParse(raw);
  if (!p.success) return { ok: false, error: `Send between 1 and ${BOOKLET_MAX_FILES} photos.` };
  const calc = BOOKLET_CALCULATORS[p.data.calculator as BookletCalculator];
  if (!calc) return { ok: false, error: "This calculator does not take booklet photos." };
  if (!calc.codes.includes(p.data.code)) return { ok: false, error: `This paper has no booklet code ${p.data.code}.` };
  if (markedCodes.includes(p.data.code)) return { ok: false, error: `We can already mark code ${p.data.code}.` };
  for (const f of p.data.files) {
    if (!(BOOKLET_MIME as readonly string[]).includes(f.type)) return { ok: false, error: "Send photos (JPEG, PNG, WebP or HEIC)." };
    if (f.size > BOOKLET_MAX_BYTES) return { ok: false, error: "Each photo can be up to 10 MB." };
  }
  return { ok: true, value: { calculator: p.data.calculator as BookletCalculator, code: p.data.code, files: p.data.files } };
}

export function bookletFileExt(type: string): string {
  return type === "image/png" ? "png" : type === "image/webp" ? "webp" : type === "image/heic" ? "heic" : "jpg";
}
