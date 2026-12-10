import { unstable_cache } from "next/cache";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { parsePyqsTabMode, type PyqsTabMode } from "./tabSplit";

/** Cleared by /api/admin/plans when the switch is saved, so a flip shows on the next page load. */
export const PYQS_TAB_MODE_TAG = "pyqs-tab-mode";

/**
 * The PYQs tab switch (migration 0341), remembered for 60 seconds instead of
 * read on every header call: /api/me/header runs on every signed-in page load.
 * Read through free_limits() SIGNED OUT, so one copy fits every viewer. A
 * failed read throws inside the cache so it is never remembered.
 */
const readRemembered = unstable_cache(
  async (): Promise<PyqsTabMode> => {
    const { data, error } = await createSupabaseAnonClient().rpc("free_limits");
    if (error || !data || typeof data !== "object") throw new Error(error?.message ?? "free_limits unreadable");
    return parsePyqsTabMode((data as Record<string, unknown>).pyqsTabMode);
  },
  ["pyqs-tab-mode-v1"],
  { revalidate: 60, tags: [PYQS_TAB_MODE_TAG] }
);

/** The switch's position; the split (today's behaviour) when it cannot be read. */
export async function readPyqsTabMode(): Promise<PyqsTabMode> {
  try {
    return await readRemembered();
  } catch (err) {
    console.error("pyqs tab mode unreadable, using the split", err);
    return "split";
  }
}
