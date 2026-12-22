// The edge-blocks sync's core (migration 0366, owner 2026-12-22): copy the blocks made on
// /dashboard/bots into CloudFront's key-value store, which the viewer-request function reads.
//
// One run: GET /api/cron/edge-blocks (what must change) -> if nothing, stop with NO AWS call (the
// store's API is billed per call, and the function runs every 2 minutes) -> list the store's keys
// (only when something is to be deleted: deleting a missing key is not left to chance) -> write
// puts and deletes in batches of 50, each with the store's current ETag -> POST the ids back.
// If the POST fails the next run sends the same changes again; a put is idempotent and a delete
// of a key already gone is dropped by the listing, so a repeat is harmless.
//
// No AWS SDK here, so tests drive it with fakes (tests/aws-edge-blocks-sync.test.ts); the
// Lambda's entry (edgeBlocksLambda.mjs) hands in the real store.

export const BATCH = 50;

/**
 * What the store must do, from the route's answer. Keys and expiries are checked again here:
 * a malformed one is skipped (and never acknowledged), so it shows up as still waiting.
 */
export function planUpdate(pending) {
  const puts = [];
  const putIds = [];
  for (const p of Array.isArray(pending?.puts) ? pending.puts : []) {
    if (!/^[aj]:[a-z0-9_]{1,40}$/.test(String(p?.key)) || !Number.isSafeInteger(p?.expires) || !Number.isSafeInteger(p?.id)) continue;
    puts.push({ Key: p.key, Value: String(p.expires) });
    putIds.push(p.id);
  }
  const deletes = [];
  const deleteIds = [];
  const putKeys = new Set(puts.map((p) => p.Key));
  for (const d of Array.isArray(pending?.deletes) ? pending.deletes : []) {
    if (!/^[aj]:[a-z0-9_]{1,40}$/.test(String(d?.key)) || !Array.isArray(d?.ids)) continue;
    if (!putKeys.has(d.key)) deletes.push({ Key: d.key });
    deleteIds.push(...d.ids.filter(Number.isSafeInteger));
  }
  return { puts, deletes, putIds, deleteIds };
}

/**
 * @param {{ fetchPending: () => Promise<unknown>, ack: (ids: {puts: number[], deletes: number[]}) => Promise<void>,
 *   store: { listKeys: () => Promise<string[]>, etag: () => Promise<string>, update: (u: {etag: string, puts: {Key: string, Value: string}[], deletes: {Key: string}[]}) => Promise<string> },
 *   log?: (line: string) => void }} io
 */
export async function syncEdgeBlocks({ fetchPending, ack, store, log = () => {} }) {
  const plan = planUpdate(await fetchPending());
  if (plan.putIds.length === 0 && plan.deleteIds.length === 0) {
    log("edge blocks: nothing to change");
    return { puts: 0, deletes: 0, calls: 0 };
  }
  let calls = 0;
  let deletes = plan.deletes;
  if (deletes.length > 0) {
    const present = new Set(await store.listKeys());
    calls++;
    deletes = deletes.filter((d) => present.has(d.Key));
  }
  const ops = [...plan.puts.map((p) => ({ put: p })), ...deletes.map((d) => ({ del: d }))];
  if (ops.length > 0) {
    let etag = await store.etag();
    calls++;
    for (let i = 0; i < ops.length; i += BATCH) {
      const batch = ops.slice(i, i + BATCH);
      etag = await store.update({ etag, puts: batch.filter((o) => o.put).map((o) => o.put), deletes: batch.filter((o) => o.del).map((o) => o.del) });
      calls++;
    }
  }
  await ack({ puts: plan.putIds, deletes: plan.deleteIds });
  log(`edge blocks: ${plan.puts.length} put, ${deletes.length} deleted, ${calls} store calls`);
  return { puts: plan.puts.length, deletes: deletes.length, calls };
}

/** The route calls, with the cron bearer. A non-2xx answer throws (the alarm counts it). */
export function routeClient({ url, secret, fetchImpl = fetch }) {
  const call = async (init) => {
    const res = await fetchImpl(url, { ...init, headers: { authorization: `Bearer ${secret}`, "content-type": "application/json" }, signal: AbortSignal.timeout(25000) });
    const text = await res.text();
    if (!res.ok) throw new Error(`edge blocks route: HTTP ${res.status} ${text.slice(0, 200)}`);
    return JSON.parse(text);
  };
  return {
    fetchPending: () => call({ method: "GET" }),
    ack: async (ids) => {
      await call({ method: "POST", body: JSON.stringify(ids) });
    },
  };
}
