import { describe, expect, it } from "vitest";
import {
  buildKey,
  derivedQuestions,
  hindiOf,
  nestPaper,
  planNestPaper,
  sectionOf,
  storedQuestion,
  type NestQuestion,
} from "../scripts/nest/lib";

/** A finished Biology question of the 2024 Session 1 paper (bold key: printed order kept). */
const q = (over: Partial<NestQuestion> = {}): NestQuestion => ({
  n: 1,
  subject: "Biology",
  printed: 1,
  type: "MCQ",
  text: "Which organelle makes ATP?",
  options: [
    { label: "A", text: "Ribosome" },
    { label: "B", text: "Mitochondrion" },
    { label: "C", text: "Golgi body" },
    { label: "D", text: "Lysosome" },
  ],
  key: "B",
  solved: "B",
  chapter: "Cell: The Unit of Life",
  subtopic: "Mitochondria, Plastids and Ribosomes",
  difficulty: "Easy",
  solution: "Oxidative phosphorylation runs on the inner mitochondrial membrane.",
  hi: { text: "कौन सा कोशिकांग ATP बनाता है?", options: ["राइबोसोम", "माइटोकॉन्ड्रिया", "गॉल्जी काय", "लाइसोसोम"] },
  ...over,
});

/** Every question of a four-by-20 paper, each a copy of `q` with its own number and subject. */
function fullPaper(make: (n: number, subject: NestQuestion["subject"], printed: number) => NestQuestion) {
  const subjects = ["Biology", "Chemistry", "Mathematics", "Physics"] as const;
  return subjects.flatMap((s, si) => Array.from({ length: 20 }, (_, i) => make(si * 20 + i + 1, s, i + 1)));
}

describe("nestPaper", () => {
  it("names a session paper and a single-paper year", () => {
    expect(nestPaper("2024-s1")).toMatchObject({
      year: 2024,
      label: "NEST 2024 Session 1",
      sourceFile: "NEST 2024 Session 1",
      mockSlug: "nest-2024-session-1",
      total: 80,
    });
    expect(nestPaper("2026")).toMatchObject({ label: "NEST 2026", mockSlug: "nest-2026", total: 80 });
  });

  it("refuses a paper the config does not list", () => {
    expect(() => nestPaper("2017")).toThrow(/unknown NEST paper/);
  });
});

describe("sectionOf", () => {
  it("numbers the paper straight through its sections", () => {
    expect(sectionOf("2026", 1)).toMatchObject({ subject: "Biology", printed: 1 });
    expect(sectionOf("2026", 20)).toMatchObject({ subject: "Biology", printed: 20 });
    expect(sectionOf("2026", 21)).toMatchObject({ subject: "Chemistry", printed: 1 });
    expect(sectionOf("2026", 80)).toMatchObject({ subject: "Physics", printed: 20 });
    expect(() => sectionOf("2026", 81)).toThrow(/outside/);
  });
});

describe("storedQuestion: the order a question is stored in", () => {
  it("keeps the printed order where the key is real (bold, tick)", () => {
    const s = storedQuestion("2024-s1", q());
    expect(s.options.map((o) => o.text)).toEqual(["Ribosome", "Mitochondrion", "Golgi body", "Lysosome"]);
    expect(s.key).toBe("B");
  });

  it("shuffles a first-option paper so the answers do not all sit on A, and moves the key and Hindi with it", () => {
    const answers = new Set<string>();
    for (let n = 1; n <= 20; n++) {
      const s = storedQuestion("2026", q({ n, printed: n, key: "A", solved: "A" }));
      answers.add(s.key as string);
      const keyed = s.options.find((o) => o.label === s.key)!;
      expect(keyed.text).toBe("Ribosome");
      const slot = ["A", "B", "C", "D"].indexOf(s.key as string);
      expect(s.hi!.options[slot]).toBe("राइबोसोम");
    }
    expect(answers.size).toBeGreaterThan(1);
  });

  it("is the same order on every run", () => {
    const a = storedQuestion("2025", q({ n: 7, key: "A", solved: "A" }));
    const b = storedQuestion("2025", q({ n: 7, key: "A", solved: "A" }));
    expect(a.options).toEqual(b.options);
  });

  it("keeps the printed order when an option names another option", () => {
    const s = storedQuestion("2026", q({
      key: "A",
      solved: "A",
      options: [
        { label: "A", text: "Both B and C" },
        { label: "B", text: "x" },
        { label: "C", text: "y" },
        { label: "D", text: "z" },
      ],
    }));
    expect(s.key).toBe("A");
    expect(s.options[0].text).toBe("Both B and C");
  });

  it("shuffles only the subjects a tick paper lists (2018 printed the key first in General and Biology)", () => {
    const keys = new Set<string>();
    for (let n = 1; n <= 10; n++) {
      const s = storedQuestion("2018", q({ n, subject: "General", printed: n, key: "A", solved: "A", hi: undefined }));
      keys.add(s.key as string);
      expect(s.options.find((o) => o.label === s.key)!.text).toBe("Ribosome");
    }
    expect(keys.size).toBeGreaterThan(1);
    const chem = storedQuestion("2018", q({ n: 26, subject: "Chemistry", printed: 1, key: "A", solved: "A", hi: undefined }));
    expect(chem.key).toBe("A");
    expect(chem.options[0].text).toBe("Ribosome");
  });

  it("maps a multiple-select key letter by letter", () => {
    const s = storedQuestion("2024-s1", q({ type: "MSQ", key: ["A", "C"], solved: ["A", "C"] }));
    expect(s.key).toEqual(["A", "C"]);
  });
});

describe("buildKey", () => {
  it("gives a dropped question a cancelled entry with NEST's notice", () => {
    const k = buildKey("2024-s1", [q(), q({ n: 2, printed: 2, key: "DROPPED", solved: "B" })]);
    expect(k.answers[0]).toEqual({ n: 1, type: "MCQ", value: "B" });
    expect(k.answers[1]).toMatchObject({ n: 2, type: "MCQ" });
    expect("cancelled" in k.answers[1]).toBe(true);
  });

  it("takes our own solve where NEST printed no key", () => {
    const k = buildKey("2024-s1", [q({ key: null, solved: "C" })]);
    expect(k.answers[0]).toEqual({ n: 1, type: "MCQ", value: "C" });
  });
});

describe("derivedQuestions", () => {
  it("names the questions answered by our solve alone", () => {
    const qs = [q(), q({ n: 2, printed: 2, key: null, solved: "A" }), q({ n: 3, printed: 3, key: "DROPPED" })];
    expect(derivedQuestions(qs)).toEqual([2]);
  });
});

describe("planNestPaper", () => {
  it("plans a full paper and closes each solution with the stored answer", () => {
    const paper = { paper: "2024-s1", questions: fullPaper((n, subject, printed) => q({ n, subject, printed, ...chapterFor(subject) })) };
    const plan = planNestPaper("2024-s1", paper);
    expect(plan.issues).toEqual([]);
    expect(plan.rows).toHaveLength(80);
    expect(plan.rows[0].solution).toMatch(/\*\*Answer: \(B\)\*\*$/);
  });

  it("refuses our solve disagreeing with the key unless a defect or override settles it", () => {
    const paper = { paper: "2024-s1", questions: [q({ solved: "C" })] };
    expect(planNestPaper("2024-s1", paper).issues.join()).toMatch(/Q1: our solve C, NEST's key B/);
    const settled = { paper: "2024-s1", questions: [q({ solved: "C", defect: "C is also defensible as printed." })] };
    expect(planNestPaper("2024-s1", settled).issues.join()).not.toMatch(/our solve/);
  });

  it("plans a no-key question on our solve, but refuses an override with no key to override", () => {
    const none = planNestPaper("2024-s1", { paper: "2024-s1", questions: [q({ key: null, solved: "C" })] });
    expect(none.issues.join()).not.toMatch(/our solve|key/);
    expect(none.rows[0].solution).toMatch(/\*\*Answer: \(C\)\*\*$/);
    const odd = planNestPaper("2024-s1", { paper: "2024-s1", questions: [q({ key: null, solved: "C", keyOverride: "D", defect: "x" })] });
    expect(odd.issues.join()).toMatch(/Q1: keyOverride, but NEST printed no key/);
  });

  it("refuses a solution that writes its own answer line, or names a letter on a shuffled paper", () => {
    const own = planNestPaper("2024-s1", { paper: "2024-s1", questions: [q({ solution: "x\n\n**Answer: (B)**" })] });
    expect(own.issues.join()).toMatch(/answer line/);
    const named = planNestPaper("2026", { paper: "2026", questions: [q({ key: "A", solved: "A", solution: "So option (A) is right." })] });
    expect(named.issues.join()).toMatch(/names an option letter/);
  });

  it("wants Hindi on a Hindi paper, a catalog chapter, the section's subject, and no dash in the Hindi", () => {
    const issues = (over: Partial<NestQuestion>) => planNestPaper("2024-s1", { paper: "2024-s1", questions: [q(over)] }).issues.join(" | ");
    expect(issues({ hi: undefined })).toMatch(/no Hindi/);
    expect(issues({ hi: undefined, hiMissing: "page torn" })).not.toMatch(/no Hindi/);
    expect(issues({ chapter: "Made Up" })).toMatch(/not a NEST Biology chapter/);
    expect(issues({ subject: "Physics" })).toMatch(/section is Biology/);
    expect(issues({ hi: { text: "क – ख", options: ["a", "b", "c", "d"] } })).toMatch(/Hindi holds a dash/);
  });

  it("checks a comprehension passage (context) for a dash, like the stem", () => {
    const issues = (over: Partial<NestQuestion>) => planNestPaper("2024-s1", { paper: "2024-s1", questions: [q(over)] }).issues.join(" | ");
    expect(issues({ context: "Read the passage – then answer." })).toMatch(/Q1: the passage holds a dash/);
    expect(issues({ context: "Read the passage, then answer." })).not.toMatch(/passage/);
  });

  it("wants the passage on every Reading Comprehension question, not only the first of its set", () => {
    const rc = (over: Partial<NestQuestion>) =>
      planNestPaper("2019-s1", {
        paper: "2019-s1",
        questions: [q({ n: 7, subject: "General", printed: 7, chapter: "Reading Comprehension", subtopic: "General Passages", ...over })],
      }).issues.join(" | ");
    expect(rc({})).toMatch(/Q7: a Reading Comprehension question without its passage/);
    expect(rc({ context: "The passage." })).not.toMatch(/without its passage/);
  });
});

describe("hindiOf", () => {
  it("gives the stored-order Hindi options with their stored labels, skipping options printed once", () => {
    const s = storedQuestion("2024-s1", q({ hi: { text: "प्रश्न", options: ["क", null, "ग", "घ"] } }));
    expect(hindiOf(s)).toEqual({ text: "प्रश्न", options: [{ label: "A", text: "क" }, { label: "C", text: "ग" }, { label: "D", text: "घ" }] });
  });
});

function chapterFor(subject: NestQuestion["subject"]) {
  return {
    Biology: { chapter: "Cell: The Unit of Life", subtopic: "Mitochondria, Plastids and Ribosomes" },
    Chemistry: { chapter: "Structure of Atom", subtopic: "Quantum Mechanical Model of Atom" },
    Mathematics: { chapter: "Sets", subtopic: "Sets and their Representations" },
    Physics: { chapter: "Gravitation", subtopic: "Kepler's Laws" },
    General: { chapter: "General Science", subtopic: "Physics" },
  }[subject];
}
