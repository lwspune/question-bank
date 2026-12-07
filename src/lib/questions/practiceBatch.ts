/**
 * Pure helpers for the answer-reveal practice signal.
 *
 * WHY: revealing an answer is the one discrete act of retrieval practice the
 * question bank produces — the student tried, then checked. Until now it was
 * computed client-side by revealMeter.ts and thrown away, which left the bank
 * (70k questions, 317 landing pages) recording NOTHING when it was used. A
 * "viewed" event was deliberately not chosen: scrolling past a question is not
 * practice, and it would be high-volume and low-meaning.
 *
 * Signed-in students only. Anonymous visitors are not tracked: a retention claim
 * needs a stable identity across visits, which for an anonymous visitor means
 * minting a persistent device id — and that is behavioural monitoring of an
 * audience that is largely under 18. Aggregate anon counts are already
 * approximated by Vercel Analytics.
 *
 * Batching matters: a student revealing 40 answers must be one request, not 40.
 * The client accumulates ids and flushes on an interval and on page hide.
 *
 * Spec: tests/practice-batch.test.ts.
 */

/** Most ids in one flush. Bounds both the request body and the client queue. */
export const PRACTICE_BATCH_MAX = 50;

/**
 * WHERE the reveal happened. A worked-example reveal in a /guide playbook and a
 * reveal on /browse are the same ACT on the same question row, but they are
 * different PRODUCTS — and until this field existed they were indistinguishable
 * in user_activity, which is precisely why the PMF readout could not say whether
 * the guides contribute anything to retention.
 *
 * Closed list, because the value is written into metadata and later queried BY
 * NAME in get_pmf_snapshot; a free-text surface would fragment the feature rows
 * silently. Adding one means adding it here and teaching the RPC about it.
 *
 * NOT a surface: /blog and the guide prose itself. Those emit nothing because
 * they contain no discrete act — only "viewed", which is not practice. Nor are
 * the /notes Level-1 practice reps: those DO have a reveal, but the reps are
 * authored editorial prose rather than bank rows, so there is no question id to
 * record. The act exists and the referent does not — a different problem from
 * this one, and not one a surface value can fix.
 *
 * `board` was added 2026-09-18, a day after `guide` and for the mirror-image
 * reason. The board reader shares useRevealMeter with /browse, so it had been
 * emitting since 0105 — with no surface, therefore under the bank default.
 * Recorded-but-indistinguishable is the harder failure to spot: the events are
 * all present, so nothing looks missing; they are simply filed under another
 * product, and the textbook reader cannot be measured for retention at all.
 *
 * `daily` (2026-10-04) is the question of the day on /me. It is a bank row
 * answered on a bank card, but it is a different product with a different
 * reason to exist, so it is measured apart (get_pmf_snapshot learnt it in 0132).
 */
export const PRACTICE_SURFACES = ["bank", "guide", "board", "daily"] as const;

export type PracticeSurface = (typeof PRACTICE_SURFACES)[number];

/**
 * What a body with no `surface` means. Back-compat is the reason this exists and
 * it is about DEPLOY, not tidiness: a tab opened before the surface field
 * shipped still sendBeacon()s the old `{questionIds}` body when the page hides,
 * and every one of those reveals genuinely was a bank reveal.
 */
export const DEFAULT_PRACTICE_SURFACE: PracticeSurface = "bank";

function isPracticeSurface(v: unknown): v is PracticeSurface {
  return typeof v === "string" && (PRACTICE_SURFACES as readonly string[]).includes(v);
}

/**
 * WHICH PAGE the answer was given on (experiment pyqs-tab-2, 2026-12-07). The
 * bank surface covers both the filtered bank (/browse) and the PYQs pages
 * (/questions/...), and the PYQs tab trial asks which of the two a student's
 * answers come from. A separate field rather than more surfaces, because every
 * reader of `surface` (get_pmf_snapshot, the drill, Fix Points) treats the bank
 * as one product and should go on doing so.
 *
 * Closed list for the surface's reason: a free-text page would fragment.
 * Worked out from the path when the answer is RECORDED, not when the batch is
 * sent: the queue outlives an in-app navigation, so the page at send time can
 * be the wrong one.
 */
export const PRACTICE_PAGES = ["browse", "pyqs", "other"] as const;

export type PracticePage = (typeof PRACTICE_PAGES)[number];

function underPath(pathname: string, root: string): boolean {
  return pathname === root || pathname.startsWith(`${root}/`);
}

/** The page a path belongs to. Pure. */
export function practicePage(pathname: string): PracticePage {
  if (underPath(pathname, "/browse")) return "browse";
  if (underPath(pathname, "/questions")) return "pyqs";
  return "other";
}

function isPracticePage(v: unknown): v is PracticePage {
  return typeof v === "string" && (PRACTICE_PAGES as readonly string[]).includes(v);
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/**
 * Add a revealed question to the pending queue. Deduped (a re-reveal is not a
 * second practice event) and capped — when full the OLDEST is dropped, so a long
 * session keeps the most recent work rather than refusing all new work.
 */
export function addToBatch(batch: readonly string[], questionId: string): string[] {
  if (batch.includes(questionId)) return [...batch];
  const next = [...batch, questionId];
  return next.length > PRACTICE_BATCH_MAX ? next.slice(next.length - PRACTICE_BATCH_MAX) : next;
}

/** Every option label the bank stores: A–D, plus E since migration 0140
 *  (IMAT prints five options). */
export const PICK_LABELS = ["A", "B", "C", "D", "E"] as const;

export type PickLabel = (typeof PICK_LABELS)[number];

/** A stored option label as a pick the server will accept, or null. Checked
 *  before sending because a label outside A-E rejects the WHOLE batch. */
export function toPickLabel(label: string): PickLabel | null {
  const upper = label.toUpperCase();
  return (PICK_LABELS as readonly string[]).includes(upper) ? (upper as PickLabel) : null;
}

/**
 * Which option the student tapped, by question id. Only the TAP travels: the
 * verdict is decided on the server against the key (lib/questions/bankVerdict),
 * for the drill's reason — a browser-asserted verdict could retire its own
 * questions from the spaced-repetition ladder.
 */
export type BatchPicks = Record<string, PickLabel>;

export type ParsedBatch =
  | {
      ok: true;
      ids: string[];
      surface: PracticeSurface;
      /** Null when the body did not say: a tab opened before the field shipped.
       *  Never guessed, so a readout can tell "unknown" from a real page. */
      page: PracticePage | null;
      picks: BatchPicks;
      /** The client will read the reply and can show a milestone (2026-10-04).
       *  A page-hide beacon never asks: nobody would see the message, and the
       *  award would be spent. */
      celebrate: boolean;
    }
  | { ok: false; error: string };

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/**
 * Validate an untrusted batch body. The client is not trusted to have deduped,
 * lowercased or bounded anything.
 *
 * An oversized batch is REJECTED rather than truncated: silently dropping the
 * tail would leave the client believing it had recorded work we never stored,
 * and neither side would ever find out. An unrecognised `surface` is rejected
 * for the same reason turned inside out: defaulting it to the bank would file a
 * guide reveal under the wrong product, which is the one mistake this field
 * exists to prevent and the one neither end could ever detect.
 */
export function parsePracticeBatch(raw: unknown): ParsedBatch {
  if (typeof raw !== "object" || raw === null) return { ok: false, error: "Invalid body." };

  const rawSurface = (raw as { surface?: unknown }).surface;
  let surface: PracticeSurface = DEFAULT_PRACTICE_SURFACE;
  if (rawSurface !== undefined) {
    if (!isPracticeSurface(rawSurface)) return { ok: false, error: "Unknown surface." };
    surface = rawSurface;
  }

  const rawPage = (raw as { page?: unknown }).page;
  let page: PracticePage | null = null;
  if (rawPage !== undefined) {
    if (!isPracticePage(rawPage)) return { ok: false, error: "Unknown page." };
    page = rawPage;
  }

  const ids = (raw as { questionIds?: unknown }).questionIds;
  if (!Array.isArray(ids)) return { ok: false, error: "questionIds must be an array." };
  if (ids.length === 0) return { ok: false, error: "questionIds is empty." };
  if (ids.length > PRACTICE_BATCH_MAX) {
    return { ok: false, error: `Too many ids in one batch (max ${PRACTICE_BATCH_MAX}).` };
  }

  const out: string[] = [];
  for (const id of ids) {
    if (typeof id !== "string") return { ok: false, error: "questionIds must be strings." };
    const norm = id.trim().toLowerCase();
    if (!UUID_RE.test(norm)) return { ok: false, error: "questionIds must be uuids." };
    if (!out.includes(norm)) out.push(norm);
  }

  // Optional, so a tab still running the pre-verdict bundle keeps recording its
  // reveals through a deploy. Malformed picks reject the whole batch, for the
  // same reason an oversized batch does: a quietly dropped pick would leave the
  // client believing an answer was recorded that never was.
  const rawPicks = (raw as { picks?: unknown }).picks;
  const picks: BatchPicks = {};
  if (rawPicks !== undefined) {
    if (!isPlainObject(rawPicks)) return { ok: false, error: "picks must be an object." };
    for (const [id, label] of Object.entries(rawPicks)) {
      const norm = id.trim().toLowerCase();
      // A pick with no reveal in this batch would be a verdict about nothing.
      if (!out.includes(norm)) return { ok: false, error: "A pick must name a question in the batch." };
      const upper = typeof label === "string" ? label.toUpperCase() : null;
      if (upper === null || !(PICK_LABELS as readonly string[]).includes(upper)) {
        return { ok: false, error: "A pick must be an option label A-E." };
      }
      picks[norm] = upper as PickLabel;
    }
  }
  // Only a literal true asks: the check costs a totals read per flush.
  const celebrate = (raw as { celebrate?: unknown }).celebrate === true;
  return { ok: true, ids: out, surface, page, picks, celebrate };
}
