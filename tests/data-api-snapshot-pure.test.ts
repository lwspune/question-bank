/**
 * Data API, phase 3: the rules of the nightly snapshot file that need no
 * database. Where a file lives, which old files go, what a line holds, and
 * the reply /v1/exams/{exam}/snapshot sends (partner guide, "GET
 * /v1/exams/{exam}/snapshot": https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX).
 */
import { describe, it, expect } from "vitest";
import {
  SNAPSHOT_KEEP,
  SNAPSHOT_LINK_SECONDS,
  snapshotLines,
  snapshotPath,
  snapshotReply,
  snapshotsToPrune,
  type SnapshotRecord,
} from "@/lib/dataApi/snapshot";
import { decodeCursor } from "@/lib/dataApi/cursor";
import type { DataQuestion } from "@/lib/dataApi/payload";

const EXAM = "3f1c2a9e-0000-4000-8000-000000000001";

function record(id: number, builtAt: string, extra: Partial<SnapshotRecord> = {}): SnapshotRecord {
  return {
    id,
    exam_id: EXAM,
    built_at: builtAt,
    path: `${EXAM}/${id}.jsonl.gz`,
    question_count: 10,
    bytes: 1234,
    sha256: "a".repeat(64),
    cursor_xid: "5181",
    cursor_id: 42,
    ...extra,
  };
}

describe("snapshotPath", () => {
  it("files each build under its exam id, named by its UTC build time", () => {
    expect(snapshotPath(EXAM, new Date("2026-12-11T19:00:05.123Z"))).toBe(`${EXAM}/20261211T190005Z.jsonl.gz`);
  });
});

describe("snapshotsToPrune", () => {
  it(`keeps the newest ${SNAPSHOT_KEEP} builds and returns the rest, oldest last`, () => {
    const rows = [
      record(1, "2026-12-08T19:00:00Z"),
      record(4, "2026-12-11T19:00:00Z"),
      record(2, "2026-12-09T19:00:00Z"),
      record(3, "2026-12-10T19:00:00Z"),
      record(5, "2026-12-11T09:00:00Z"),
    ];
    expect(snapshotsToPrune(rows).map((r) => r.id)).toEqual([2, 1]);
  });

  it("breaks a tie on build time by id, so two builds in one second still prune one way", () => {
    const rows = [record(7, "2026-12-11T19:00:00Z"), record(8, "2026-12-11T19:00:00Z")];
    expect(snapshotsToPrune(rows, 1).map((r) => r.id)).toEqual([7]);
  });

  it("prunes nothing while there are no more than it keeps", () => {
    expect(snapshotsToPrune([record(1, "2026-12-11T19:00:00Z")])).toEqual([]);
    expect(snapshotsToPrune([])).toEqual([]);
  });
});

describe("snapshotLines", () => {
  const q = (id: string) => ({ id, text: `q ${id}` }) as unknown as DataQuestion;

  it("writes one JSON question per line, in id order, each line ended", () => {
    const text = snapshotLines([q("b"), q("a"), q("c")]);
    expect(text.endsWith("\n")).toBe(true);
    const lines = text.trimEnd().split("\n");
    expect(lines.map((l) => (JSON.parse(l) as { id: string }).id)).toEqual(["a", "b", "c"]);
  });

  it("keeps a line break inside a field escaped, so every line is one question", () => {
    const text = snapshotLines([{ id: "a", text: "line one\nline two" } as unknown as DataQuestion]);
    expect(text.split("\n").filter(Boolean)).toHaveLength(1);
  });

  it("writes an empty file for an exam with nothing shared", () => {
    expect(snapshotLines([])).toBe("");
  });
});

describe("snapshotReply", () => {
  it("answers in the guide's shape, the cursor naming the build's feed position", () => {
    const expires = new Date("2026-12-12T09:00:00.456Z");
    const reply = snapshotReply(record(9, "2026-12-11T19:00:05.987Z", { question_count: 10667, sha256: "9f".repeat(32) }), "jee-mains", "https://files/x", expires);
    expect(reply).toEqual({
      exam: "jee-mains",
      built_at: "2026-12-11T19:00:05Z",
      question_count: 10667,
      file_url: "https://files/x",
      file_expires_at: "2026-12-12T09:00:00Z",
      file_format: "jsonl.gz",
      file_sha256: "9f".repeat(32),
      cursor: expect.stringMatching(/^c_[0-9a-f]{32}$/),
    });
    expect(decodeCursor(reply.cursor)).toEqual({ xid: "5181", id: "42" });
  });

  it("makes links that last the guide's 24 hours", () => {
    expect(SNAPSHOT_LINK_SECONDS).toBe(24 * 60 * 60);
  });
});
