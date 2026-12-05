/**
 * The teacher chat's tools (TEACHER_SITE_SPEC.md Phase 3) over fake loaders:
 * chapters are found and given short C numbers, questions are PICKED by the
 * server from what the loader returns, and the paper's changes are tracked
 * for the reply. The model never passes an id.
 */
import { describe, it, expect } from "vitest";
import { buildTeacherChat, type ChatLoaders, type LoadedRow } from "@/lib/teacher/chat/tools";
import type { ChapterSearchRow } from "@/lib/chat/chapterSearch";
import type { Candidate } from "@/lib/teacher/chat/core";

const U = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

const CHAPTERS: ChapterSearchRow[] = [
  {
    examSlug: "nda",
    examName: "NDA",
    subjectSlug: "maths",
    subjectName: "Mathematics",
    chapterSlug: "trigonometry",
    chapterName: "Trigonometry",
    questionCount: 40,
    practiceOnly: false,
    chapterId: "ch-trig",
    subtopicNames: ["Heights and Distances", "Identities"],
  },
  {
    examSlug: "nda",
    examName: "NDA",
    subjectSlug: "maths",
    subjectName: "Mathematics",
    chapterSlug: "matrices",
    chapterName: "Matrices",
    questionCount: 30,
    practiceOnly: false,
    chapterId: "ch-mat",
    subtopicNames: ["Determinants"],
  },
];

const POOL: Candidate[] = [
  ...Array.from({ length: 10 }, (_, i) => ({ id: U(100 + i), chapterId: "ch-trig", year: 2015 + i, difficulty: "HARD" as const })),
  ...Array.from({ length: 10 }, (_, i) => ({ id: U(200 + i), chapterId: "ch-mat", year: 2015 + i, difficulty: "EASY" as const })),
];

function fakeLoaders(calls: unknown[] = []): ChatLoaders {
  return {
    loadChapters: async () => CHAPTERS,
    resolveTopics: async (chapterIds, names) => {
      calls.push({ resolveTopics: { chapterIds, names } });
      return names.some((n) => /height/i.test(n)) ? [{ id: "st-hd", name: "Heights and Distances" }] : [];
    },
    loadCandidates: async (f) => {
      calls.push({ loadCandidates: f });
      return POOL.filter(
        (c) => f.chapterIds.includes(c.chapterId) && (f.difficulties.length === 0 || f.difficulties.includes(c.difficulty))
      );
    },
    loadRows: async (ids) =>
      ids.map(
        (id): LoadedRow => {
          const c = POOL.find((p) => p.id === id);
          return {
            id,
            chapter: c?.chapterId === "ch-mat" ? "Matrices" : "Trigonometry",
            year: c?.year ?? 2010,
            difficulty: c?.difficulty ?? "MODERATE",
            snippet: `Question ${id.slice(-3)}`,
          };
        }
      ),
  };
}

function tool(chat: Awaited<ReturnType<typeof buildTeacherChat>>, name: string) {
  const t = chat.tools.find((x) => x.name === name);
  if (!t) throw new Error(`no tool ${name}`);
  return t;
}

describe("buildTeacherChat", () => {
  it("describes the paper it starts from, numbered, for the model", async () => {
    const chat = await buildTeacherChat({ paper: [U(100), U(101)], loaders: fakeLoaders(), seed: "s" });
    expect(chat.paperText).toMatch(/^The paper now has 2 questions:\n1\. Trigonometry, 2015, hard/);
  });

  it("finds chapters and gives them C numbers with their topics", async () => {
    const chat = await buildTeacherChat({ paper: [], loaders: fakeLoaders(), seed: "s" });
    const out = await tool(chat, "find_chapters").run({ query: "trigonometry", exam: "nda" });
    expect(out).toMatch(/C1: NDA, Mathematics, Trigonometry \(40 questions; topics: Heights and Distances, Identities\)/);
  });

  it("adds questions the server picks, spread across the chapters asked for", async () => {
    const chat = await buildTeacherChat({ paper: [], loaders: fakeLoaders(), seed: "s" });
    await tool(chat, "find_chapters").run({ query: "trigonometry" });
    await tool(chat, "find_chapters").run({ query: "matrices" });
    const out = await tool(chat, "add_questions").run({ chapters: ["C1", "C2"], count: 6 });
    expect(out).toMatch(/^Added 6: (Trigonometry 3, Matrices 3|Matrices 3, Trigonometry 3)\./);
    const result = chat.result();
    expect(result.paper).toHaveLength(6);
    expect(result.added.map((a) => a.id)).toEqual(result.paper);
    expect(result.paper.every((id) => POOL.some((p) => p.id === id))).toBe(true);
  });

  it("passes the filters through and never re-adds a question already in the paper", async () => {
    const calls: unknown[] = [];
    const chat = await buildTeacherChat({ paper: [U(100)], loaders: fakeLoaders(calls), seed: "s" });
    await tool(chat, "find_chapters").run({ query: "trigonometry" });
    await tool(chat, "add_questions").run({ chapters: ["C1"], count: 20, difficulty: ["hard"], year_from: 2016 });
    expect(calls).toContainEqual({
      loadCandidates: expect.objectContaining({ chapterIds: ["ch-trig"], difficulties: ["HARD"], yearFrom: 2016, kind: "pyq" }),
    });
    const { paper } = chat.result();
    expect(paper[0]).toBe(U(100));
    expect(new Set(paper).size).toBe(paper.length);
    expect(paper).toHaveLength(10);
  });

  it("narrows to named topics, and says which topics exist when none match", async () => {
    const calls: unknown[] = [];
    const chat = await buildTeacherChat({ paper: [], loaders: fakeLoaders(calls), seed: "s" });
    await tool(chat, "find_chapters").run({ query: "trigonometry" });
    await tool(chat, "add_questions").run({ chapters: ["C1"], count: 2, topics: ["heights"] });
    expect(calls).toContainEqual({ loadCandidates: expect.objectContaining({ subtopicIds: ["st-hd"] }) });
    const miss = await tool(chat, "add_questions").run({ chapters: ["C1"], count: 2, topics: ["probability"] });
    expect(miss).toMatch(/No topic called probability.*Heights and Distances, Identities/);
  });

  it("refuses a chapter number find_chapters did not give", async () => {
    const chat = await buildTeacherChat({ paper: [], loaders: fakeLoaders(), seed: "s" });
    const out = await tool(chat, "add_questions").run({ chapters: ["C1"], count: 5 });
    expect(out).toMatch(/find_chapters/);
    expect(chat.result().paper).toEqual([]);
  });

  it("removes by position and counts what went", async () => {
    const chat = await buildTeacherChat({ paper: [U(100), U(101), U(102)], loaders: fakeLoaders(), seed: "s" });
    const out = await tool(chat, "remove_questions").run({ positions: [2] });
    expect(out).toMatch(/Removed 1\. The paper now has 2 questions:\n1\. Trigonometry, 2015, hard\n2\. Trigonometry, 2017, hard/);
    expect(chat.result()).toMatchObject({ paper: [U(100), U(102)], removed: 1 });
  });

  it("keeps only the paper questions the reader can load, in order", async () => {
    const loaders = fakeLoaders();
    const base = loaders.loadRows;
    loaders.loadRows = async (ids) => (await base(ids)).filter((r) => r.id !== U(101));
    const chat = await buildTeacherChat({ paper: [U(100), U(101), U(102)], loaders, seed: "s" });
    expect(chat.result().paper).toEqual([U(100), U(102)]);
  });
});
