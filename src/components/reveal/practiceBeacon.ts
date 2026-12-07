"use client";

import {
  addToBatch,
  practicePage,
  PRACTICE_BATCH_MAX,
  DEFAULT_PRACTICE_SURFACE,
  type PickLabel,
  type PracticePage,
  type PracticeSurface,
} from "@/lib/questions/practiceBatch";
import { milestoneMessage } from "@/lib/celebrate/milestones";
import { crowdMessage, type CrowdTier } from "@/lib/celebrate/crowd";
import { celebrateInTurn, type VMessage } from "@/components/celebrate/celebrate";
import { invalidatePulse } from "@/lib/viewer/usePulse";
import { showMoment } from "./momentStore";
import { showTrap } from "./trapStore";
import { parseTrap } from "@/lib/questions/commonTrap";
import { parseMoment } from "@/lib/questions/teachingMoment";
import { noteStudyQuestion } from "@/lib/studyTime/clientStore";

/**
 * Client-side queue for the answer-reveal practice signal.
 *
 * MODULE-LEVEL ON PURPOSE: every QuestionCard on /browse mounts its own copy of
 * useRevealMeter, so per-hook state would give each question its own batch and
 * defeat the batching entirely. One queue per page session is the point — a
 * student revealing 40 answers sends one request, not 40.
 *
 * ONE QUEUE PER SURFACE, because the surface is a property of the batch rather
 * than of an id: /browse and a /guide worked example can both reveal the same
 * question row, and merging them into one request would force a single label
 * onto reveals that belong to two different products.
 *
 * `sent` suppresses repeats within the session, keyed by SURFACE AND id — the
 * activity spine treats a genuine repeat as real history (re-bookmarking is a
 * real act), and revealing the same answer three times while scrolling is one
 * act of practice, not three; but revealing it in a guide and then again in the
 * bank is two, on two surfaces, and collapsing those would lose the attribution
 * this whole field exists to record.
 *
 * Flushing: debounced, plus an unconditional flush when the page is hidden —
 * which is how most sessions actually end. `sendBeacon` is used on the hide path
 * because a normal fetch is cancelled during unload; it is also why the payload
 * is a Blob with an explicit JSON type rather than a bare string.
 *
 * ONE QUEUE PER PAGE TOO (2026-12-07, experiment pyqs-tab-2): the queue
 * outlives an in-app navigation, so a batch could hold answers from /browse
 * and from a PYQs page. The page is read when the answer is recorded and keys
 * the queue with the surface, so each request names one page truthfully.
 *
 * MILESTONES AND THE CROWD (2026-10-04). A debounced flush that carries a pick
 * asks the server for celebrations (`celebrate: true`) and reads the reply; a
 * 200 carries a newly awarded milestone and/or a "beat the crowd" tier. The
 * page-hide beacon never asks — nobody would see the message, and an award is
 * spent once shown. A milestone crossed on a beacon flush is awarded by the
 * next flush that asks, since the award is "the highest reached, if new".
 *
 * THE ONE LINE (2026-11-14) rides on the same reply: `moment` names the bank
 * card just answered and the single teaching moment it shows
 * (lib/questions/teachingMoment, momentStore). A moment comes with a wrong
 * answer, which adds to Fix your mistakes, so the due badge is refreshed with
 * it (the retired Fix nudge used to do that every fifth miss).
 */

const ENDPOINT = "/api/activity/practice";
const FLUSH_DEBOUNCE_MS = 5000;
/** Sooner when a tapped answer is queued, so a "beat the crowd" message lands
 *  while the student is still looking at the question. Picks are seconds
 *  apart, so this is still about one request per answer, as before. */
const PICK_FLUSH_DEBOUNCE_MS = 1500;

/** A queue's key: its surface and page, e.g. "bank|pyqs". */
type QueueKey = `${PracticeSurface}|${PracticePage}`;

const queues = new Map<QueueKey, string[]>();
/** The option tapped, for reveals that came from a tap (bank verdicts,
 *  2026-10-02). Kept beside the id queue, not in it, so `addToBatch` and the
 *  server's id list stay exactly as they were. */
const picks = new Map<QueueKey, Map<string, PickLabel>>();
const sent = new Set<string>();
let timer: ReturnType<typeof setTimeout> | null = null;
let listening = false;

/** The request body. `picks` only names ids still in the batch: the parser
 *  rejects a pick with no reveal beside it. */
function body(
  ids: readonly string[],
  key: QueueKey,
  tapped: ReadonlyMap<string, PickLabel>,
  readsReply: boolean
): string {
  const [surface, page] = key.split("|") as [PracticeSurface, PracticePage];
  const sentPicks: Record<string, PickLabel> = {};
  for (const id of ids) {
    const label = tapped.get(id);
    if (label) sentPicks[id] = label;
  }
  if (Object.keys(sentPicks).length === 0) return JSON.stringify({ questionIds: ids, surface, page });
  return JSON.stringify(
    readsReply
      ? { questionIds: ids, surface, page, picks: sentPicks, celebrate: true }
      : { questionIds: ids, surface, page, picks: sentPicks }
  );
}

/** Send whatever is queued, one request per surface. `useBeacon` for page-hide. */
function flush(useBeacon: boolean): void {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (queues.size === 0) return;
  // Drain BEFORE sending: a send that throws must not leave the same ids queued
  // to be sent again on the next flush.
  const pending = [...queues.entries()];
  const pendingPicks = new Map(picks);
  queues.clear();
  picks.clear();
  for (const [key, ids] of pending) {
    if (ids.length > 0) send(body(ids, key, pendingPicks.get(key) ?? new Map(), !useBeacon), useBeacon);
  }
}

function send(json: string, useBeacon: boolean): void {
  try {
    if (useBeacon && typeof navigator !== "undefined" && navigator.sendBeacon) {
      // A Blob with an explicit JSON type: a bare string would go as text/plain.
      navigator.sendBeacon(ENDPOINT, new Blob([json], { type: "application/json" }));
      return;
    }
    void fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: json,
      keepalive: true,
    })
      .then(async (res) => {
        // 204 is the normal reply; only a 200 carries a milestone.
        if (res.status !== 200) return;
        const reply = (await res.json()) as { milestone?: unknown; crowd?: unknown; moment?: unknown; trap?: unknown };
        // The common trap (lib/questions/commonTrap): a fact line beside the moment.
        const trap = parseTrap(reply.trap);
        if (trap) showTrap(trap);
        // The one line under the answer (lib/questions/teachingMoment).
        const moment = parseMoment(reply.moment);
        if (moment) showMoment(moment);
        const messages: VMessage[] = [];
        if (reply.crowd === 70 || reply.crowd === 80 || reply.crowd === 90) {
          messages.push({ text: crowdMessage(reply.crowd as CrowdTier), face: "laugh" });
        }
        if (typeof reply.milestone === "number") messages.push({ text: milestoneMessage(reply.milestone), face: "talk" });
        celebrateInTurn(messages);
        if (typeof reply.milestone === "number" || moment) invalidatePulse();
      })
      .catch(() => {
        /* a lost practice signal is not worth surfacing to a student */
      });
  } catch {
    /* storage/network hostile environment — drop silently */
  }
}

function ensureListeners(): void {
  if (listening || typeof document === "undefined") return;
  listening = true;
  // visibilitychange fires on tab switch AND on mobile app-switch, where
  // pagehide/beforeunload are unreliable. Both are registered deliberately.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush(true);
  });
  window.addEventListener("pagehide", () => flush(true));
}

/**
 * Record that an answer was revealed, on the surface that revealed it. No-op for
 * anonymous viewers — they are deliberately not tracked (see the 0105 header).
 *
 * `surface` defaults to the bank so the two original callers (/browse, /board)
 * read exactly as before.
 *
 * `chose` is the option tapped, when the reveal came from a tap; the server
 * grades it. FIRST ACT ONLY, by construction: `sent` admits one reveal per
 * question per surface per page session, so a pick after "Show solution", or a
 * second pick after collapsing and re-opening the card, records no verdict —
 * neither is an attempt.
 */
export function recordPractice(
  questionId: string,
  signedIn: boolean,
  surface: PracticeSurface = DEFAULT_PRACTICE_SURFACE,
  chose?: PickLabel
): void {
  if (!signedIn || !questionId) return;
  // The study clock puts the time around this answer on its chapter.
  noteStudyQuestion(questionId);
  const key = `${surface}:${questionId}`;
  if (sent.has(key)) return;
  sent.add(key);

  ensureListeners();
  const page = practicePage(typeof window === "undefined" ? "" : window.location.pathname);
  const queueKey: QueueKey = `${surface}|${page}`;
  const next = addToBatch(queues.get(queueKey) ?? [], questionId);
  queues.set(queueKey, next);
  if (chose) {
    const tapped = picks.get(queueKey) ?? new Map<string, PickLabel>();
    tapped.set(questionId, chose);
    picks.set(queueKey, tapped);
  }

  // A full queue goes now rather than waiting out the debounce — otherwise the
  // oldest ids would start falling off the end of the batch unsent. This flushes
  // every surface, not just the full one: sending a small sibling batch a few
  // seconds early costs nothing, and one timer is easier to reason about.
  if (next.length >= PRACTICE_BATCH_MAX) {
    flush(false);
    return;
  }
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => flush(false), chose ? PICK_FLUSH_DEBOUNCE_MS : FLUSH_DEBOUNCE_MS);
}

/** Test/diagnostic hook — not used by the app. Totals every surface's queue. */
export function __practiceQueueSize(): number {
  let n = 0;
  for (const ids of queues.values()) n += ids.length;
  return n;
}
