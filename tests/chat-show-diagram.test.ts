/**
 * V shows a real drawing (show_diagram, 2026-12-28). Students asked V to draw
 * and got keyboard sketches or a link to a /visuals page that does not exist.
 * The tool finds a drawing we already have: the question's own figure, a notes
 * picture, or the figure of a past "draw a diagram" question. With none, it
 * asks the team for one and V describes it in words.
 */
import { describe, it, expect, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { loadVContext } from "@/lib/chat/context";
import { NAV_FACTS } from "@/lib/chat/facts";
import { historyTurns, toolCallsForStorage, type ConversationRow } from "@/lib/chat/conversation";
import {
  showDiagramTool,
  shownDiagram,
  parseShownPicture,
  subjectFamily,
  topicWords,
  rankPictures,
  rankAnswerFigures,
  type GalleryName,
  type AnswerFigure,
  type ShowDiagramDeps,
} from "@/lib/chat/showDiagram";

const ID = "11111111-2222-4333-8444-555555555555";
const ID2 = "11111111-2222-4333-8444-666666666666";

/** A client whose every read comes back empty (as in chat-prompt-budget). */
function emptyClient(): SupabaseClient {
  const result = Promise.resolve({ data: null, error: null });
  const chain: object = new Proxy(() => {}, {
    get: (_t, prop) => (prop === "then" ? result.then.bind(result) : () => chain),
    apply: () => chain,
  });
  return { from: () => chain, rpc: () => result } as unknown as SupabaseClient;
}

const pic = (over: Partial<GalleryName>): GalleryName => ({
  slug: "coulomb-force",
  name: "Coulomb's law",
  subtopicTitle: "Coulomb's Law",
  subjectRoute: "jee-mains-physics",
  examName: "JEE Mains",
  subjectName: "Physics",
  ...over,
});
/** Enough others to make the subject's gallery worth a link. */
const OTHERS = Array.from({ length: 5 }, (_, i) => pic({ slug: `other-${i}`, name: `Other ${i}`, subtopicTitle: "Other" }));
const fig = (over: Partial<AnswerFigure>): AnswerFigure => ({
  id: ID,
  examName: "CBSE Class 10",
  subjectName: "Science",
  text: "Draw a neat labelled diagram of the human heart.",
  ...over,
});

function deps(over: Partial<ShowDiagramDeps> = {}): ShowDiagramDeps {
  return {
    ownExams: ["CBSE Class 12"],
    pageSubject: null,
    tappedId: null,
    examNames: async () => [],
    loadPictures: async () => [],
    searchAnswerFigures: async () => [],
    loadQuestion: async () => null,
    request: vi.fn(async () => true),
    onPaths: vi.fn(),
    ...over,
  };
}
const run = (d: ShowDiagramDeps, input: unknown) => showDiagramTool(d).run(input);

describe("topic words and subjects", () => {
  it("drops what wraps the drawing, keeps the thing drawn", () => {
    expect(topicWords("neat labelled diagram of the human heart")).toEqual(["human", "heart"]);
    expect(topicWords("draw a picture")).toEqual([]);
  });
  it("knows which subject names are one subject", () => {
    expect(subjectFamily("Quantitative Aptitude")).toBe(subjectFamily("Mathematics & Statistics"));
    expect(subjectFamily("Geometry")).toBe("maths");
    expect(subjectFamily("Geography")).toBe("geography");
    expect(subjectFamily("Zoology")).toBe("biology");
    expect(subjectFamily("Computer Science")).toBe("computer");
    expect(subjectFamily("Political Science")).not.toBe("science");
  });
});

describe("rankPictures", () => {
  it("needs every word, one of them in the picture's own name", () => {
    const heart = pic({ slug: "cardiac-cycle", name: "Cardiac output", subtopicTitle: "Human Heart", subjectName: "Zoology" });
    expect(rankPictures(["human", "heart"], "biology", [heart], [])).toEqual([]);
    expect(rankPictures(["coulomb"], "physics", [pic({})], [])).toHaveLength(1);
    expect(rankPictures(["coulomb", "torsion"], "physics", [pic({})], [])).toEqual([]);
  });
  it("puts the student's exam first and never crosses to another subject", () => {
    const nda = pic({ examName: "NDA", subjectRoute: "nda-physics" });
    expect(rankPictures(["coulomb"], "physics", [pic({}), nda], ["NDA"])[0].examName).toBe("NDA");
    expect(rankPictures(["coulomb"], "chemistry", [pic({})], [])).toEqual([]);
  });
  it("does not take a longer word for a short one", () => {
    expect(rankPictures(["cell"], "chemistry", [pic({ name: "Cellulose", slug: "cellulose", subjectName: "Chemistry" })], [])).toEqual([]);
    expect(rankPictures(["lenses"], "physics", [pic({ name: "Convex lens", slug: "convex-lens" })], [])).toHaveLength(1);
  });
});

describe("close words", () => {
  it("transfer is not a transformer; refracted is refraction", () => {
    const p = (name: string) => [pic({ name, slug: "x" })];
    expect(rankPictures(["transformer"], "physics", p("Heat transfer"), [])).toEqual([]);
    expect(rankPictures(["refraction"], "physics", p("The refracted ray"), [])).toHaveLength(1);
  });
});

describe("rankAnswerFigures", () => {
  it("takes only a question that asks for a drawing of the topic", () => {
    expect(rankAnswerFigures(["human", "heart"], "biology", [fig({})], [])).toHaveLength(1);
    expect(rankAnswerFigures(["heart"], "biology", [fig({ text: "Why is the heart called a double pump?" })], [])).toEqual([]);
    expect(rankAnswerFigures(["kidney"], "biology", [fig({})], [])).toEqual([]);
  });
  it("in a long question the topic must be in the sentence that asks for the drawing", () => {
    const pad = "Read the passage about the river and the town and answer. ".repeat(7);
    expect(rankAnswerFigures(["heart"], "biology", [fig({ text: `${pad} The heart beats. Draw a map of the river.` })], [])).toEqual([]);
    expect(rankAnswerFigures(["heart"], "biology", [fig({ text: `${pad} Draw the heart.` })], [])).toHaveLength(1);
  });
});

describe("a question in parts", () => {
  it("takes the part that asks for the drawing, not another part", () => {
    const q = fig({ subjectName: "Physics", text: "(i) State the principle of a transformer. (ii) Draw a phasor diagram of a series LCR circuit and find its impedance when the source frequency is above resonance. Show the angle." });
    expect(rankAnswerFigures(["transformer"], "physics", [q], [])).toEqual([]);
    expect(rankAnswerFigures(["phasor"], "physics", [q], [])).toHaveLength(1);
  });
});

describe("show_diagram", () => {
  it("shows the tapped question's own printed figure", async () => {
    const out = await run(deps({ tappedId: ID, loadQuestion: async () => ({ hasFigure: true, hasSolutionFigure: false }) }), { topic: "", question_id: ID });
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: out }])).toEqual({ kind: "question", id: ID });
  });
  it("a solution's figure stays behind explain_question, which counts the answer", async () => {
    const out = await run(deps({ loadQuestion: async () => ({ hasFigure: true, hasSolutionFigure: true }) }), { topic: "x", question_id: ID });
    expect(out).toMatch(/explain_question/);
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: out }])).toBeNull();
  });
  it("shows a notes picture and allows its page", async () => {
    const d = deps({ loadPictures: async () => [pic({}), ...OTHERS] });
    const out = await run(d, { topic: "Coulomb's law diagram", subject: "Physics" });
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: out }])).toEqual({
      kind: "picture",
      picture: { subjectRoute: "jee-mains-physics", slug: "coulomb-force", name: "Coulomb's law" },
    });
    expect(d.onPaths).toHaveBeenCalledWith(["/visuals/jee-mains-physics"]);
    expect(d.request).not.toHaveBeenCalled();
  });
  it("a drawing of the student's own exam beats another exam's picture", async () => {
    const out = await run(
      deps({
        loadPictures: async () => [pic({ slug: "human-heart", name: "Human heart", examName: "NEET", subjectName: "Zoology" })],
        searchAnswerFigures: async () => [fig({ examName: "CBSE Class 12", subjectName: "Biology" })],
      }),
      { topic: "human heart", subject: "Biology" }
    );
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: out }])).toEqual({ kind: "answer", id: ID });
  });
  it("from another exam, a question that asked for the drawing beats a notes picture that mentions it", async () => {
    const out = await run(
      deps({
        loadPictures: async () => [pic({ slug: "circulation", name: "Circulation and the human heart", examName: "NEET", subjectName: "Zoology" })],
        searchAnswerFigures: async () => [fig({})],
      }),
      { topic: "human heart", subject: "Biology" }
    );
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: out }])).toEqual({ kind: "answer", id: ID });
    expect(out).toMatch(/closest/);
  });
  it("with no drawing, asks the team once and tells V to use words, not a sketch", async () => {
    const d = deps();
    // Nothing near either, so no second call is needed.
    const out = await run(d, { topic: "vestigial organs", subject: "Biology", exam: "SSC", question_id: ID2 });
    expect(d.request).toHaveBeenCalledWith(expect.stringMatching(/^Diagram wanted: vestigial organs \(.*Biology/));
    expect(vi.mocked(d.request!).mock.calls[0][0]).toContain(ID2);
    expect(out).toMatch(/keyboard/);
    // The request is sent: a Haiku playing V sent it a second time through send_feedback.
    expect(out).toMatch(/do not call send_feedback/);
    expect(out).toMatch(/passed/i);
  });
  it("signed out or a failed save: never claims the team was told", async () => {
    expect(await run(deps({ request: null }), { topic: "kidney", subject: "Biology" })).toMatch(/not (been )?told/i);
    expect(await run(deps({ request: async () => false }), { topic: "kidney", subject: "Biology" })).toMatch(/not (been )?told/i);
  });
  it("a failed search is not 'no drawing': nothing is requested", async () => {
    const d = deps({ searchAnswerFigures: async () => { throw new Error("down"); } });
    expect(await run(d, { topic: "kidney", subject: "Biology" })).toMatch(/could not/i);
    expect(d.request).not.toHaveBeenCalled();
  });
  it("asks for a topic when there is none", async () => {
    const d = deps();
    expect(await run(d, { topic: "draw a diagram" })).toMatch(/topic/i);
    expect(d.request).not.toHaveBeenCalled();
  });
});

describe("wired into V", () => {
  const ctx = (site?: "intl") => loadVContext(emptyClient(), { loadChapters: async () => [], loadExamCatalog: (async () => null) as never, loadPyqYearRows: async () => [], ...(site ? { site } : {}) });
  it("is offered on www, not on intl (its exams have no gallery)", async () => {
    expect((await ctx()).tools.map((t) => t.name)).toContain("show_diagram");
    expect((await ctx("intl")).tools.map((t) => t.name)).not.toContain("show_diagram");
  });
  it("V is told only of the picture pages that exist", () => {
    const line = NAV_FACTS.find((f) => f.startsWith("/visuals"))!;
    expect(line).toContain("JEE Mains (");
    expect(line).not.toContain("CBSE");
    // One or two pictures are no gallery to send a student to.
    expect(line).not.toContain("HSC");
  });
});

describe("the history", () => {
  const row = (result: string): ConversationRow => ({
    id: "r1", eventType: "typed_question", questionId: null, createdAt: "2026-12-28T04:34:00Z", message: "draw it", reply: "Here it is.", replySource: "ai",
    replyLinks: null, feedback: null, conversationId: "6f1c2a52-8a3e-4c5b-9d7e-1f2a3b4c5d6e", pagePath: "/browse", signedIn: true,
    toolCalls: [{ name: "show_diagram", input: {}, result }],
  });
  it("puts the drawing back on the reply", () => {
    expect(historyTurns([row(`Shown: answer ${ID}\n`)], new Map([[ID, "s/heart.png"]]))[1]).toMatchObject({ figure: "s/heart.png" });
    expect(historyTurns([row(`Shown: question ${ID}\n`)], new Map([[ID, "s/sol.png"]]), undefined, new Map([[ID, "q/fig.png"]]))[1]).toMatchObject({ figure: "q/fig.png" });
    expect(historyTurns([row("Shown: picture nda-maths/unit-circle Unit circle\n")])[1]).toMatchObject({ picture: { slug: "unit-circle" } });
  });
});

describe("the page link", () => {
  it("offers more pictures only where the gallery has some", async () => {
    expect(await run(deps({ loadPictures: async () => [pic({})] }), { topic: "coulomb", subject: "Physics" })).not.toContain("More pictures");
    expect(await run(deps({ loadPictures: async () => [pic({}), ...OTHERS] }), { topic: "coulomb", subject: "Physics" })).toContain("More pictures: /visuals/jee-mains-physics");
  });
});

describe("near matches: V picks, or says none fits", () => {
  // 2026-12-28, a Haiku playing V: "black body radiation" missed Ferry's black body, and a wrong request went out.
  const ferry = pic({ slug: "ferry-blackbody", name: "The blackbody", subtopicTitle: "Blackbody radiation", examName: "Maharashtra HSC Class 12", subjectRoute: "mh-hsc-12-physics" });
  const near = () => deps({ ownExams: ["Maharashtra HSC Class 12"], loadPictures: async () => [ferry, pic({})] });

  it("reads two words written as one", async () => {
    const out = await run(near(), { topic: "black body radiation", subject: "Physics" });
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: out }])).toMatchObject({ kind: "picture", picture: { slug: "ferry-blackbody" } });
  });
  it("lists them and asks the team for nothing yet", async () => {
    const d = near();
    const out = await run(d, { topic: "blackbody cavity", subject: "Physics" });
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: out }])).toBeNull();
    expect(out).toContain("pick: mh-hsc-12-physics/ferry-blackbody");
    expect(out).not.toContain("coulomb");
    expect(d.request).not.toHaveBeenCalled();
  });
  it("shows the one V picks, only from the list it was given", async () => {
    const d = near();
    const tool = showDiagramTool(d);
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: await tool.run({ topic: "pick: mh-hsc-12-physics/ferry-blackbody", subject: "Physics" }) }])).toBeNull();
    await tool.run({ topic: "blackbody cavity", subject: "Physics" });
    const out = await tool.run({ topic: "pick: mh-hsc-12-physics/ferry-blackbody", subject: "Physics" });
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: out }])).toMatchObject({ kind: "picture", picture: { slug: "ferry-blackbody" } });
    expect(d.request).toHaveBeenCalledTimes(0);
  });
  it("none fits: the request goes with the topic first asked for", async () => {
    const d = near();
    const tool = showDiagramTool(d);
    await tool.run({ topic: "blackbody cavity", subject: "Physics" });
    const out = await tool.run({ topic: "pick: none", subject: "Physics" });
    expect(d.request).toHaveBeenCalledWith(expect.stringMatching(/^Diagram wanted: blackbody cavity/));
    expect(out).toMatch(/passed/i);
  });
  it("offers a past question's figure by its id", async () => {
    const d = deps({ ownExams: ["CBSE Class 10"], searchAnswerFigures: async () => [fig({ examName: "CBSE Class 11", subjectName: "Biology", text: "Draw a neat diagram of digestive system of frog." })] });
    const tool = showDiagramTool(d);
    const out = await tool.run({ topic: "human digestive system", subject: "Biology" });
    expect(out).toContain(`pick: ${ID}`);
    expect(out).toContain("frog");
    expect(shownDiagram([{ name: "show_diagram", input: {}, result: await tool.run({ topic: `pick: ${ID}`, subject: "Biology" }) }])).toEqual({ kind: "answer", id: ID });
  });
});

describe("what the window shows", () => {
  it("the last drawing shown wins; other tools and refusals show nothing", () => {
    const c = (result: string, name = "show_diagram") => ({ name, input: {}, result });
    expect(shownDiagram([c(`Shown: answer ${ID}\n`), c(`Shown: question ${ID2}\n`)])).toEqual({ kind: "question", id: ID2 });
    expect(shownDiagram([c(`Shown: answer ${ID}\n`, "find_paper")])).toBeNull();
    expect(shownDiagram(null)).toBeNull();
  });
  it("checks a picture kept on the device before fetching it", () => {
    expect(parseShownPicture({ subjectRoute: "nda-maths", slug: "unit-circle", name: "Unit circle" })).not.toBeNull();
    expect(parseShownPicture({ subjectRoute: "../api", slug: "x", name: "y" })).toBeNull();
    expect(parseShownPicture({ subjectRoute: "nda-maths", slug: "a/b", name: "y" })).toBeNull();
    expect(parseShownPicture("x")).toBeNull();
  });
});

describe("V draws a simple figure itself, only when we hold none (2026-12-28)", () => {
  const LINE = { title: "The line x + 2y = 4", axes: true, points: { A: [-2, 3], B: [2, 1] }, items: [{ kind: "line", through: ["A", "B"], label: "x + 2y = 4" }] };
  const BAD = { ...LINE, items: [{ kind: "line", through: ["A", "B"], label: "x + 2y = 9" }] };
  const call = (input: unknown, result: string) => [{ name: "show_diagram", input, result }];

  it("gives the format when nothing is found, and asks the team for nothing yet", async () => {
    const d = deps({});
    const out = await run(d, { topic: "x + 2y = 4 graph", subject: "Mathematics" });
    expect(out).toContain('"items"');
    expect(out).toContain("pick: none");
    expect(d.request).not.toHaveBeenCalled();
  });
  it("draws from the numbers, and the window reads the figure back from the call", async () => {
    const tool = showDiagramTool(deps({}));
    await tool.run({ topic: "line graph", subject: "Mathematics" });
    const input = { topic: "line graph", subject: "Mathematics", draw: LINE };
    const out = await tool.run(input);
    expect(shownDiagram(call(input, out))).toEqual({ kind: "drawn", figure: LINE });
    const asText = { ...input, draw: JSON.stringify(LINE) };
    expect(shownDiagram(call(asText, await showDiagramTool(deps({})).run(asText)))).toEqual({ kind: "drawn", figure: LINE });
  });
  it("a wrong figure gets one more try, then words and a request", async () => {
    const d = deps({});
    const tool = showDiagramTool(d);
    const input = { topic: "line graph", subject: "Mathematics", draw: BAD };
    const first = await tool.run(input);
    expect(first).toMatch(/x \+ 2y = 9/);
    expect(shownDiagram(call(input, first))).toBeNull();
    expect(d.request).not.toHaveBeenCalled();
    const second = await tool.run(input);
    expect(second).toMatch(/passed/i);
    expect(shownDiagram(call(input, second))).toBeNull();
    expect(d.request).toHaveBeenCalledTimes(1);
  });
  it("a real drawing wins over a drawn one", async () => {
    const lens = pic({ slug: "convex-lens", name: "Convex lens" });
    const input = { topic: "convex lens", subject: "Physics", draw: LINE };
    expect(shownDiagram(call(input, await run(deps({ loadPictures: async () => [lens] }), input)))).toMatchObject({ kind: "picture" });
    const forQ = { ...input, question_id: ID };
    expect(shownDiagram(call(forQ, await run(deps({ loadQuestion: async () => ({ hasFigure: true, hasSolutionFigure: false }) }), forQ)))).toEqual({ kind: "question", id: ID });
  });
  it("a question's own figure is not a general picture of the topic: V picks or draws", async () => {
    const tri = pic({ slug: "triangle", name: "Triangle", examName: "CBSE Class 12", subjectName: "Mathematics", subjectRoute: "nda-maths" });
    const d = deps({ loadPictures: async () => [tri], loadQuestion: async () => ({ hasFigure: false, hasSolutionFigure: false }) });
    const out = await run(d, { topic: "triangle", subject: "Mathematics", question_id: ID });
    expect(shownDiagram(call({}, out))).toBeNull();
    expect(out).toContain("pick: nda-maths/triangle");
    expect(out).toContain('"items"');
    // The question comes with it, so V needs no other call to read its numbers.
    const withText = deps({ loadQuestion: async () => ({ hasFigure: false, hasSolutionFigure: false, text: "Two poles of heights 20 m and 28 m" }) });
    expect(await run(withText, { topic: "poles", subject: "Mathematics", question_id: ID })).toContain("Two poles of heights 20 m and 28 m");
  });
  it("the student's own numbers are not a general picture either (a ball thrown up at 20 m/s got the notes' graph)", async () => {
    const vt = pic({ slug: "vt-graph", name: "Reading a velocity-time graph" });
    const d = deps({ loadPictures: async () => [vt] });
    expect(shownDiagram(call({}, await run(d, { topic: "velocity time graph", subject: "Physics" })))).toMatchObject({ kind: "picture" });
    const out = await run(d, { topic: "velocity time graph", subject: "Physics", own_numbers: true });
    expect(shownDiagram(call({}, out))).toBeNull();
    expect(out).toContain('"items"');
  });
  it("never offers to draw biology: that goes to the team", async () => {
    const d = deps({});
    const out = await run(d, { topic: "nephron", subject: "Biology" });
    expect(out).not.toContain('"items"');
    expect(d.request).toHaveBeenCalledTimes(1);
    const input = { topic: "nephron", subject: "Biology", draw: LINE };
    expect(shownDiagram(call(input, await run(deps({}), input)))).toBeNull();
  });
  it("the history draws it again, and a call that was refused shows nothing", async () => {
    const row = (input: unknown, result: string): ConversationRow => ({
      id: "r1", eventType: "typed_question", questionId: null, createdAt: "2026-12-28T04:34:00Z", message: "draw it", reply: "Here it is.", replySource: "ai",
      replyLinks: null, feedback: null, conversationId: "6f1c2a52-8a3e-4c5b-9d7e-1f2a3b4c5d6e", pagePath: "/browse", signedIn: true,
      toolCalls: call(input, result),
    });
    expect(historyTurns([row({ draw: LINE }, "Drawn by V: The line\n")])[1]).toMatchObject({ drawing: LINE });
    expect(historyTurns([row({ draw: LINE }, "Not drawn: x")])[1]).not.toHaveProperty("drawing");
  });
  it("keeps the figure when the stored calls are too long: a refused try goes first", () => {
    const big = { ...LINE, note: "x".repeat(2600) };
    const stored = toolCallsForStorage([
      ...call({ topic: "a", draw: big }, "Not drawn: x"),
      ...call({ topic: "a", draw: big }, "Not drawn: y"),
      ...call({ topic: "a", draw: LINE }, "Drawn by V: The line\n"),
    ]);
    expect(shownDiagram(stored)).toEqual({ kind: "drawn", figure: LINE });
  });
});
