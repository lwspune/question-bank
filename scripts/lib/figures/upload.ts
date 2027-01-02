/**
 * The storage helpers for scripts, with the watermark check in front of every
 * upload. Same names as src/lib/storage/images, so a script is covered by
 * importing from here. tests/figure-upload-gate.test.ts fails a script that
 * uploads question pictures without it (or its own figureWatermarkIssue gate).
 *
 * A refused picture is a question, not a verdict: LOOK at it. If it carries a
 * mark, clean or redraw it. If every refused picture is clean, run the same
 * command again with --watermark-checked.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { uploadImage as store, type AllowedMime } from "../../../src/lib/storage/images";
import { checkFigureFile, figureWatermarkIssue } from "./watermark";

export * from "../../../src/lib/storage/images";

export const LOOKED_FLAG = "--watermark-checked";

/** Throws when a picture may carry a watermark and nobody has said they looked. */
export async function assertNoWatermark(image: Uint8Array | string, ref: string, argv: readonly string[] = process.argv): Promise<void> {
  const issue = figureWatermarkIssue(ref, await checkFigureFile(image), argv.includes(LOOKED_FLAG) ? "none" : undefined);
  if (issue) throw new Error(`${issue} Looked and it is clean? Run again with ${LOOKED_FLAG}.`);
}

export async function uploadImage(client: SupabaseClient, orgId: string, buffer: Buffer | Uint8Array, mime: AllowedMime): Promise<string> {
  await assertNoWatermark(buffer, `picture (${Math.round(buffer.length / 1024)} KB)`);
  return store(client, orgId, buffer, mime);
}
