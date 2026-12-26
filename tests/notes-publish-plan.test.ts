/**
 * What `npm run notes:publish` writes (ARCHITECTURE_SPEC.md 1.2): only chapters whose text
 * changed, new ones, and (with --prune) rows for chapters the registry no longer has.
 */
import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import { chaptersToRefresh, planNotesPublish, publishRowsFromFiles, type RemoteChapter } from "@/lib/notes/publishPlan";

const sha = (t: string) => createHash("sha256").update(t, "utf8").digest("hex");
const text = (title: string) => JSON.stringify({ chapter: { chapterName: title }, notes: {} });

function files(entries: Record<string, string>) {
  return new Map(Object.entries(entries));
}

describe("publishRowsFromFiles", () => {
  it("turns content file names into keys with the text's hash", () => {
    const rows = publishRowsFromFiles(files({ "nda-maths/vectors.json": text("Vectors") }));
    expect(rows).toEqual([{ subjectRoute: "nda-maths", chapterSlug: "vectors", text: text("Vectors"), sha256: sha(text("Vectors")) }]);
  });

  it("refuses a name that is not <subject>/<chapter>.json", () => {
    expect(() => publishRowsFromFiles(files({ "vectors.json": text("x") }))).toThrow(/not a chapter file name/);
    expect(() => publishRowsFromFiles(files({ "a/b/c.json": text("x") }))).toThrow(/not a chapter file name/);
  });

  it("refuses text that would not reach the database unchanged", () => {
    // Pretty-printed JSON is valid, but PostgREST would store it re-serialized and the hash CHECK
    // would refuse it: catch it here, with the chapter's name, before any write.
    expect(() => publishRowsFromFiles(files({ "a/b.json": JSON.stringify({ chapter: { chapterName: "x" }, notes: {} }, null, 2) }))).toThrow(
      /a\/b\.json/,
    );
  });
});

describe("planNotesPublish", () => {
  const local = publishRowsFromFiles(
    files({
      "s/same.json": text("Same"),
      "s/changed.json": text("Changed, new"),
      "s/new.json": text("New"),
    }),
  );
  const remote: RemoteChapter[] = [
    { subjectRoute: "s", chapterSlug: "same", sha256: sha(text("Same")) },
    { subjectRoute: "s", chapterSlug: "changed", sha256: sha(text("Changed, old")) },
    { subjectRoute: "s", chapterSlug: "gone", sha256: sha(text("Gone")) },
  ];

  it("writes new and changed chapters, skips unchanged ones, lists removed ones", () => {
    const plan = planNotesPublish(local, remote);
    expect(plan.inserts.map((r) => r.chapterSlug)).toEqual(["new"]);
    expect(plan.updates.map((r) => r.chapterSlug)).toEqual(["changed"]);
    expect(plan.unchanged).toBe(1);
    expect(plan.removals).toEqual([{ subjectRoute: "s", chapterSlug: "gone" }]);
  });

  it("has nothing to do when the table already matches", () => {
    const plan = planNotesPublish(local, local.map(({ subjectRoute, chapterSlug, sha256 }) => ({ subjectRoute, chapterSlug, sha256 })));
    expect(plan.inserts).toEqual([]);
    expect(plan.updates).toEqual([]);
    expect(plan.removals).toEqual([]);
    expect(plan.unchanged).toBe(3);
  });

  it("lists every chapter as new against an empty table", () => {
    const plan = planNotesPublish(local, []);
    expect(plan.inserts).toHaveLength(3);
    expect(plan.updates).toEqual([]);
  });

  it("sorts its lists so a dry run reads the same every time", () => {
    const plan = planNotesPublish([...local].reverse(), []);
    expect(plan.inserts.map((r) => `${r.subjectRoute}/${r.chapterSlug}`)).toEqual(["s/changed", "s/new", "s/same"]);
  });
});

describe("chaptersToRefresh", () => {
  const local = publishRowsFromFiles(files({ "s/changed.json": text("Changed, new"), "s/new.json": text("New"), "s/same.json": text("Same") }));
  const remote: RemoteChapter[] = [
    { subjectRoute: "s", chapterSlug: "same", sha256: sha(text("Same")) },
    { subjectRoute: "s", chapterSlug: "changed", sha256: sha(text("Changed, old")) },
    { subjectRoute: "s", chapterSlug: "gone", sha256: sha(text("Gone")) },
  ];
  const plan = planNotesPublish(local, remote);

  it("names the chapters whose pages changed: written ones, and deleted ones when pruned", () => {
    expect(chaptersToRefresh(plan, { pruned: true })).toEqual([
      { subjectRoute: "s", chapterSlug: "changed" },
      { subjectRoute: "s", chapterSlug: "gone" },
      { subjectRoute: "s", chapterSlug: "new" },
    ]);
  });

  it("leaves out rows that stayed because nothing was pruned", () => {
    expect(chaptersToRefresh(plan, { pruned: false }).map((k) => k.chapterSlug)).toEqual(["changed", "new"]);
  });
});

describe("the chapter summary (meta, migration 0378, ARCHITECTURE_SPEC.md 1.6)", () => {
  const meta = (name: string) => JSON.stringify({ chapterName: name, slugs: [], subtopics: [] });
  const local = publishRowsFromFiles(
    files({ "s/a.json": text("A"), "s/b.json": text("B"), "s/c.json": text("C") }),
    files({ "s/a.json": meta("A"), "s/b.json": meta("B, new"), "s/c.json": meta("C") }),
  );

  it("puts each chapter's summary and its hash on the row", () => {
    expect(local[0]).toMatchObject({ chapterSlug: "a", metaText: meta("A"), metaSha256: sha(meta("A")) });
  });

  it("refuses a chapter with no summary when summaries are given", () => {
    expect(() => publishRowsFromFiles(files({ "s/a.json": text("A") }), files({}))).toThrow(/s\/a\.json.*summary/);
  });

  it("refuses a summary that would not reach the database unchanged", () => {
    expect(() => publishRowsFromFiles(files({ "s/a.json": text("A") }), files({ "s/a.json": JSON.stringify({ x: 1 }, null, 2) }))).toThrow(/s\/a\.json/);
  });

  it("writes a row whose summary alone changed, or has none yet, as a summary update", () => {
    const remote: RemoteChapter[] = [
      { subjectRoute: "s", chapterSlug: "a", sha256: sha(text("A")), metaSha256: sha(meta("A")) },
      { subjectRoute: "s", chapterSlug: "b", sha256: sha(text("B")), metaSha256: sha(meta("B, old")) },
      { subjectRoute: "s", chapterSlug: "c", sha256: sha(text("C")), metaSha256: null },
    ];
    const plan = planNotesPublish(local, remote);
    expect(plan.updates).toEqual([]);
    expect(plan.metaUpdates.map((r) => r.chapterSlug)).toEqual(["b", "c"]);
    expect(plan.unchanged).toBe(1);
  });

  it("counts a content change once, as an update, even when the summary changed too", () => {
    const remote: RemoteChapter[] = [{ subjectRoute: "s", chapterSlug: "b", sha256: sha(text("B, old")), metaSha256: sha(meta("B, old")) }];
    const plan = planNotesPublish(local, remote);
    expect(plan.updates.map((r) => r.chapterSlug)).toEqual(["b"]);
    expect(plan.metaUpdates).toEqual([]);
  });

  it("does not refresh pages for a summary-only change: no page reads the summary for its text", () => {
    const remote: RemoteChapter[] = local.map((r) => ({ subjectRoute: r.subjectRoute, chapterSlug: r.chapterSlug, sha256: r.sha256, metaSha256: null }));
    expect(chaptersToRefresh(planNotesPublish(local, remote), { pruned: false })).toEqual([]);
  });

  it("ignores the summary when the rows carry none (the old callers)", () => {
    const plain = publishRowsFromFiles(files({ "s/a.json": text("A") }));
    const plan = planNotesPublish(plain, [{ subjectRoute: "s", chapterSlug: "a", sha256: sha(text("A")), metaSha256: null }]);
    expect(plan.metaUpdates).toEqual([]);
    expect(plan.unchanged).toBe(1);
  });
});
