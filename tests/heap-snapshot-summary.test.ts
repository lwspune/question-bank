/**
 * summariseHeapSnapshot / diffSummaries: what a copy of the Cloudflare Worker keeps in memory
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 5 follow-up, lab experiment 4).
 *
 * WHY: lab run 46449042795 measured one copy at 87 MiB after its first page and 146 MiB after
 * five kinds of page, past Cloudflare's 128 MB a copy, and the growth survived a forced cleanup.
 * A V8 heap snapshot says what that memory is made of (compiled code, strings, objects by
 * constructor). Snapshots run to hundreds of MB, past V8's longest string, so the summary reads
 * the file as bytes and never JSON.parses it whole.
 */
import { describe, expect, it } from "vitest";
import { diffSummaries, summariseHeapSnapshot } from "../scripts/deploy/heap-snapshot-summary.mjs";

const meta = {
  node_fields: ["type", "name", "id", "self_size", "edge_count", "trace_node_id", "detachedness"],
  node_types: [["hidden", "array", "string", "object", "code", "closure", "regexp", "number", "native", "synthetic", "concatenated string", "sliced string", "symbol", "bigint", "object shape"], "string", "number", "number", "number", "number", "number"],
  edge_fields: ["type", "name_or_index", "to_node"],
  edge_types: [["context", "element", "property", "internal", "hidden", "shortcut", "weak"], "string_or_number", "node"],
};

function snapshot(nodes: number[][], strings: string[]) {
  return Buffer.from(
    JSON.stringify({ snapshot: { meta, node_count: nodes.length, edge_count: 0 }, nodes: nodes.flat(), edges: [], strings }),
  );
}

// node: [type index, name index, id, self_size, edge_count, trace_node_id, detachedness]
const strings = ["", "Object", "Map", "(bytecode)", "a long cached page <html>", "short"];

describe("summariseHeapSnapshot", () => {
  it("totals self size by node type and by type + name", () => {
    const s = summariseHeapSnapshot(
      snapshot(
        [
          [3, 1, 1, 100, 0, 0, 0], // object Object
          [3, 1, 3, 50, 0, 0, 0], // object Object
          [3, 2, 5, 30, 0, 0, 0], // object Map
          [4, 3, 7, 1000, 0, 0, 0], // code (bytecode)
          [2, 4, 9, 400, 0, 0, 0], // string
          [2, 5, 11, 20, 0, 0, 0], // string
        ],
        strings,
      ),
    );
    expect(s.nodes).toBe(6);
    expect(s.total).toBe(1600);
    expect(s.byType).toEqual({ object: 180, code: 1000, string: 420 });
    expect(s.byName["object:Object"]).toEqual({ size: 150, count: 2 });
    expect(s.byName["code:(bytecode)"]).toEqual({ size: 1000, count: 1 });
  });

  it("lists the biggest single strings with the start of their text", () => {
    const s = summariseHeapSnapshot(snapshot([[2, 4, 1, 400, 0, 0, 0], [2, 5, 3, 20, 0, 0, 0]], strings), { bigString: 100 });
    expect(s.bigStrings).toEqual([{ size: 400, text: "a long cached page <html>" }]);
  });

  it("reads numbers with any spacing and a snapshot whose node fields are in another order", () => {
    const m2 = { ...meta, node_fields: ["type", "name", "id", "self_size", "edge_count", "detachedness"], node_types: [meta.node_types[0], "string", "number", "number", "number", "number"] };
    const text = `{"snapshot":{"meta":${JSON.stringify(m2)},"node_count":1,"edge_count":0},\n"nodes":[3,1,1,77,0,0\n],\n"edges":[],\n"strings":["","Object"]}`;
    expect(summariseHeapSnapshot(Buffer.from(text)).byType).toEqual({ object: 77 });
  });
});

describe("diffSummaries", () => {
  it("returns what grew most between two snapshots, by type + name", () => {
    const a = { total: 100, nodes: 1, byType: { object: 100 }, byName: { "object:Object": { size: 100, count: 1 } }, bigStrings: [] };
    const b = {
      total: 600,
      nodes: 3,
      byType: { object: 150, code: 450 },
      byName: { "object:Object": { size: 150, count: 2 }, "code:(bytecode)": { size: 450, count: 1 } },
      bigStrings: [],
    };
    expect(diffSummaries(a, b)).toEqual([
      { key: "code:(bytecode)", size: 450, count: 1 },
      { key: "object:Object", size: 50, count: 1 },
    ]);
  });
});
