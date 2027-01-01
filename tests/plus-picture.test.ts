/** V+ puts a picture under its words (lib/plus/picture.ts): who decides, and what our code refuses. */
import { describe, expect, it } from "vitest";
import { IDEA_MARKS, judgePicture, pictureMark } from "@/lib/plus/picture";
import { getTeaching } from "@/lib/plus/teach";
import { parseTutor, tutorSystem, tutorText, type TutorFacts, type TutorReply } from "@/lib/plus/tutor";

const walk = {
  title: "3 east, then 4 north",
  points: { A: [0, 0], B: [3, 0], C: [3, 4] },
  names: { A: "start", B: "", C: "end" },
  items: [
    { kind: "arrow", from: "A", to: "B", label: "3" },
    { kind: "arrow", from: "B", to: "C", label: "4" },
    { kind: "segment", from: "A", to: "C", dash: true },
  ],
};
const facts: TutorFacts = {
  moment: "teach", open: true, exam: "MHT-CET", subject: "Maths", chapter: "Vectors",
  question: "How long is \\(6\\hat{i} + 8\\hat{j}\\)?", options: [{ label: "", text: "14" }, { label: "", text: "10" }], key: { label: "", text: "10" },
  picked: [], solution: null, idea: null, pattern: null, pictures: "helps", onScreen: [],
};
const reply = (figure: unknown, shows = "the straight way is shorter than the two walks"): TutorReply => ({ read: "", wrongLine: "", sure: true, kind: "formula", say: "Walk 3 east, then 4 north.", done: true, picture: { shows, figure } });
const judged = (figure: unknown, f: Partial<TutorFacts> = {}, shows?: string) => judgePicture(reply(figure, shows), { ...facts, ...f }).picture;
const why = (...a: Parameters<typeof judged>) => (judged(...a) as { dropped?: string }).dropped;

describe("what V+ is told about a shaded side", () => {
  it("has no edge where the side does not end", () => expect(tutorSystem("teach", true, "helps")).toContain('"edge":false'));
});

describe("the picture our code lets through", () => {
  it("keeps one that is right, with the tutor's own numbers", () => expect(judged(walk)).toEqual({ shows: reply(walk).picture!.shows, figure: walk }));
  it("leaves the words alone whatever happens to the picture", () => {
    const r = judgePicture(reply({ title: "x" }), facts);
    expect(r.say).toBe("Walk 3 east, then 4 north.");
    expect(r.picture).not.toHaveProperty("figure");
  });
  it("does nothing when none was sent", () => {
    const { picture: _, ...none } = reply(walk);
    expect(judgePicture(none, facts)).toEqual(none);
  });
  it("refuses one on an idea the reviewers marked never, or never looked at", () => {
    expect(why(walk, { pictures: "never" })).toContain("never");
    expect(why(walk, { pictures: undefined })).toContain("never");
  });
  it("refuses one with no reason given", () => expect(why(walk, {}, "  ")).toContain("no reason"));
  it("refuses one that cannot be drawn, is not true, or is not JSON", () => {
    expect(why("not json")).toBeTruthy();
    expect(why({ ...walk, items: [{ kind: "segment", from: "A", to: "B", label: "3" }, { kind: "segment", from: "B", to: "C", label: "9" }] })).toBeTruthy();
    expect(why({ ...walk, items: [] , points: {} })).toBeTruthy();
  });
  it("refuses a crowded one", () => {
    const points = Object.fromEntries("ABCDEFGHJKLM".split("").map((k, i) => [k, [i, (i * i) % 7]]));
    expect(why({ title: "many", points, items: [{ kind: "segment", from: "A", to: "B" }] })).toContain("crowded");
  });
  it("refuses the picture they are already looking at, whatever its title", () => expect(why({ ...walk, title: "again" }, { onScreen: [walk] })).toContain("already"));
  it("refuses one that carries the answer, in a label, a name or the title", () => {
    const own = { title: "An arrow", points: { A: [0, 0], B: [10, 0] }, items: [{ kind: "arrow", from: "A", to: "B", label: "10" }] };
    expect(why(own)).toContain("answer");
    expect(why({ ...own, items: [{ kind: "arrow", from: "A", to: "B" }], names: { B: "length = 10" } })).toContain("answer");
    expect(why({ ...own, title: "The length is 10", items: [{ kind: "arrow", from: "A", to: "B" }] })).toContain("answer");
  });
  it("refuses the question's own numbers while the answer is hidden, even with no labels: it is drawn to scale", () => {
    const theirs = { title: "Two walks", points: { A: [0, 0], B: [6, 0], C: [6, 8] }, items: [{ kind: "arrow", from: "A", to: "C" }] };
    expect(why(theirs)).toContain("question's numbers");
    expect(why(theirs, { open: false })).toBeUndefined();
  });
  it("sends none with words that were held back", () => expect((judgePicture(reply(walk), facts, true).picture as { dropped: string }).dropped).toContain("held back"));
});

describe("what the tutor is told", () => {
  it("how to draw, only where a picture is allowed", () => {
    expect(tutorSystem("teach", true, "helps")).toContain("You send numbers");
    expect(tutorSystem("teach", true, "some")).toContain("You send numbers");
    expect(tutorSystem("teach", true, "never")).not.toContain("You send numbers");
    expect(tutorSystem("teach", true)).toBe(tutorSystem("teach", true, "never"));
  });
  it("its own numbers while the answer is hidden", () => {
    expect(tutorSystem("try", true, "helps")).toContain("numbers of your own");
    expect(tutorSystem("after", false, "helps")).not.toContain("numbers of your own");
  });
  it("the reviewers' mark, and what is on the screen already", () => {
    const t = tutorText({ ...facts, onScreen: [walk] }, [], "why", false);
    expect(t).toContain("PICTURES ON THIS IDEA: helps");
    expect(t).toContain("3 east, then 4 north");
    expect(tutorText({ ...facts, pictures: "never" }, [], "why", false)).not.toContain("PICTURES");
  });
  it("reads the picture out of the reply, and takes empty ones as none", () => {
    const raw = { read: "", wrong_line: "", sure: true, kind: "formula", say: "Hi.", done: true };
    expect(parseTutor(JSON.stringify({ ...raw, picture_shows: "it is short", picture: JSON.stringify(walk) }))!.picture).toEqual({ shows: "it is short", figure: walk });
    expect(parseTutor(JSON.stringify({ ...raw, picture_shows: "", picture: "" }))).not.toHaveProperty("picture");
    expect(parseTutor(JSON.stringify(raw))).not.toHaveProperty("picture");
    expect(parseTutor(JSON.stringify({ ...raw, picture_shows: "x", picture: "{broken" }))!.say).toBe("Hi.");
  });
});

describe("the reviewers' marks", () => {
  it("name only ideas we teach", async () => {
    const ideas = Object.keys(IDEA_MARKS);
    expect(ideas.length).toBeGreaterThan(100);
    const found = await Promise.all(ideas.map(getTeaching));
    expect(ideas.filter((_, i) => !found[i])).toEqual([]);
  });
  it("an idea nobody marked gets none", () => {
    expect(pictureMark("nobody/looked")).toBe("never");
    expect(pictureMark(null)).toBe("never");
  });
});
