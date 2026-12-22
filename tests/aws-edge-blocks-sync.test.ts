import { describe, it, expect, vi } from "vitest";
import { BATCH, planUpdate, routeClient, syncEdgeBlocks } from "../scripts/aws/edgeBlocksSync.mjs";

/**
 * The edge-blocks sync (migration 0366): copies /dashboard/bots' blocks into CloudFront's
 * key-value store. The store's API is billed per call and the function runs every 2 minutes,
 * so a run with nothing to change must make no store call at all.
 */
const JA4 = "t13d1516h2_8daaf6152771_02713d6af862";

function fakeStore(keys: string[] = []) {
  const calls: string[] = [];
  const updates: { etag: string; puts: { Key: string; Value: string }[]; deletes: { Key: string }[] }[] = [];
  let n = 0;
  return {
    calls,
    updates,
    store: {
      listKeys: async () => {
        calls.push("list");
        return keys;
      },
      etag: async () => {
        calls.push("describe");
        return "e0";
      },
      update: async (u: { etag: string; puts: { Key: string; Value: string }[]; deletes: { Key: string }[] }) => {
        calls.push("update");
        updates.push(u);
        return `e${++n}`;
      },
    },
  };
}

describe("planUpdate", () => {
  it("turns the route's answer into store puts and deletes", () => {
    const p = planUpdate({
      puts: [{ id: 1, key: "a:14061", expires: 1800000000 }],
      deletes: [{ key: `j:${JA4}`, ids: [2, 3] }],
    });
    expect(p).toEqual({ puts: [{ Key: "a:14061", Value: "1800000000" }], deletes: [{ Key: `j:${JA4}` }], putIds: [1], deleteIds: [2, 3] });
  });

  it("skips anything malformed, so it is never acknowledged", () => {
    const p = planUpdate({ puts: [{ id: 1, key: "x:1", expires: 1 }, { id: 2, key: "a:1", expires: "soon" }], deletes: [{ key: "a:<script>", ids: [3] }] });
    expect(p).toEqual({ puts: [], deletes: [], putIds: [], deleteIds: [] });
    expect(planUpdate(null)).toEqual({ puts: [], deletes: [], putIds: [], deleteIds: [] });
  });

  it("never deletes a key it is also putting", () => {
    const p = planUpdate({ puts: [{ id: 5, key: "a:14061", expires: 1800000000 }], deletes: [{ key: "a:14061", ids: [4] }] });
    expect(p.deletes).toEqual([]);
    expect(p.deleteIds).toEqual([4]);
  });
});

describe("syncEdgeBlocks", () => {
  it("makes no store call and no acknowledgement when nothing is pending", async () => {
    const f = fakeStore();
    const ack = vi.fn();
    const r = await syncEdgeBlocks({ fetchPending: async () => ({ ok: true, puts: [], deletes: [] }), ack, store: f.store });
    expect(r).toEqual({ puts: 0, deletes: 0, calls: 0 });
    expect(f.calls).toEqual([]);
    expect(ack).not.toHaveBeenCalled();
  });

  it("puts new blocks with the store's ETag, then acknowledges them", async () => {
    const f = fakeStore();
    const ack = vi.fn(async () => {});
    await syncEdgeBlocks({ fetchPending: async () => ({ puts: [{ id: 7, key: "a:14061", expires: 1800000000 }], deletes: [] }), ack, store: f.store });
    expect(f.calls).toEqual(["describe", "update"]);
    expect(f.updates[0]).toEqual({ etag: "e0", puts: [{ Key: "a:14061", Value: "1800000000" }], deletes: [] });
    expect(ack).toHaveBeenCalledWith({ puts: [7], deletes: [] });
  });

  it("deletes only keys the store holds, and acknowledges all of them", async () => {
    const f = fakeStore(["a:1"]);
    const ack = vi.fn(async () => {});
    const r = await syncEdgeBlocks({
      fetchPending: async () => ({ puts: [], deletes: [{ key: "a:1", ids: [1] }, { key: "a:2", ids: [2] }] }),
      ack,
      store: f.store,
    });
    expect(f.calls).toEqual(["list", "describe", "update"]);
    expect(f.updates[0].deletes).toEqual([{ Key: "a:1" }]);
    expect(ack).toHaveBeenCalledWith({ puts: [], deletes: [1, 2] });
    expect(r.deletes).toBe(1);
  });

  it("acknowledges a delete of a key already gone without writing", async () => {
    const f = fakeStore([]);
    const ack = vi.fn(async () => {});
    await syncEdgeBlocks({ fetchPending: async () => ({ puts: [], deletes: [{ key: "a:2", ids: [2] }] }), ack, store: f.store });
    expect(f.calls).toEqual(["list"]);
    expect(ack).toHaveBeenCalledWith({ puts: [], deletes: [2] });
  });

  it("writes in batches, each with the ETag the last one returned", async () => {
    const f = fakeStore();
    const puts = Array.from({ length: BATCH + 3 }, (_, i) => ({ id: i + 1, key: `a:${1000 + i}`, expires: 1800000000 }));
    await syncEdgeBlocks({ fetchPending: async () => ({ puts, deletes: [] }), ack: async () => {}, store: f.store });
    expect(f.updates.map((u) => [u.etag, u.puts.length])).toEqual([["e0", BATCH], ["e1", 3]]);
  });

  it("does not acknowledge when the store write fails", async () => {
    const f = fakeStore();
    f.store.update = async () => {
      throw new Error("PreconditionFailed");
    };
    const ack = vi.fn(async () => {});
    await expect(
      syncEdgeBlocks({ fetchPending: async () => ({ puts: [{ id: 1, key: "a:1", expires: 1800000000 }], deletes: [] }), ack, store: f.store })
    ).rejects.toThrow(/PreconditionFailed/);
    expect(ack).not.toHaveBeenCalled();
  });
});

describe("routeClient", () => {
  it("sends the bearer and throws on a non-2xx answer", async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ ok: true, puts: [], deletes: [] }), { status: 200 }));
    const c = routeClient({ url: "https://x/api/cron/edge-blocks", secret: "s3", fetchImpl });
    await c.fetchPending();
    const [, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect((init.headers as Record<string, string>).authorization).toBe("Bearer s3");
    expect(init.method).toBe("GET");

    const bad = routeClient({ url: "https://x", secret: "s", fetchImpl: async () => new Response("no", { status: 401 }) });
    await expect(bad.ack({ puts: [1], deletes: [] })).rejects.toThrow(/HTTP 401/);
  });
});
