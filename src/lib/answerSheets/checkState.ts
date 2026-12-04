/**
 * What a student has to pay with when they open the upload box (migration
 * 0317). Pure: decided from their check rows, each with the status of the
 * sheet it is on (null = on no sheet).
 *
 * freeAvailable: they never had their free check. The database makes it the
 *   moment they start their first upload (answer_check_claim).
 * ready: active checks not paying for a queued sheet. A check held by an
 *   UNFINISHED upload counts, because starting again releases it for the new
 *   upload; so does one given back by a sheet we could not read.
 */
export type CheckRow = {
  kind: "free" | "paid";
  status: "active" | "revoked";
  submissionStatus: "uploading" | "submitted" | "graded" | "rejected" | null;
};

export type CheckState = { freeAvailable: boolean; ready: number };

export function checkStateFromRows(rows: readonly CheckRow[]): CheckState {
  return {
    freeAvailable: !rows.some((r) => r.kind === "free"),
    ready: rows.filter((r) => r.status === "active" && (r.submissionStatus === null || r.submissionStatus === "uploading"))
      .length,
  };
}

/** Can this student send a sheet without paying first? */
export function canSendWithoutPaying(state: CheckState): boolean {
  return state.freeAvailable || state.ready > 0;
}
