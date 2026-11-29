import { describe, expect, it } from "vitest";
import {
  CTET_PAPER_1,
  CTET_PAPER_2_MATHS_SCIENCE,
  CTET_PAPER_2_SOCIAL_STUDIES,
  getBlueprint,
  totalMarks,
  totalQuestions,
} from "@/lib/mocks/blueprints";
import type { PaperQuestionRow } from "@/lib/mocks/reconstruct";
import { deriveCtetSittings } from "../scripts/mocks/ctetSittings";
import { BOOKLETS } from "../scripts/ctet/config";

/**
 * CTET mocks, as CBSE sets the paper: 150 questions, 150 minutes, one mark
 * each, no negative marking. A candidate sits Language I and Language II in two
 * different languages; the booklet prints both in English and Hindi, so a mock
 * takes Language I in English and Language II in Hindi. Paper II offers
 * Mathematics and Science OR Social Studies, so each Paper II booklet is two mocks.
 */
const sections = (bp: typeof CTET_PAPER_1) => bp.sections.map((s) => [s.label, s.subjects.join(" + "), s.count]);

describe("CTET blueprints", () => {
  it("Paper I: five sections of 30, 150 marks, 150 minutes, +1 / 0", () => {
    expect(totalQuestions(CTET_PAPER_1)).toBe(150);
    expect(totalMarks(CTET_PAPER_1)).toBe(150);
    expect(CTET_PAPER_1.durationSecs).toBe(150 * 60);
    expect(CTET_PAPER_1.marking).toEqual({ correct: 1, wrong: 0 });
    expect(sections(CTET_PAPER_1)).toEqual([
      ["Child Development and Pedagogy", "Child Development and Pedagogy", 30],
      ["Mathematics", "Mathematics", 30],
      ["Environmental Studies", "Environmental Studies", 30],
      ["Language I: English", "English Language", 30],
      ["Language II: Hindi", "Hindi Language", 30],
    ]);
  });

  it("Paper II: Mathematics and Science or Social Studies as one 60-question section", () => {
    for (const bp of [CTET_PAPER_2_MATHS_SCIENCE, CTET_PAPER_2_SOCIAL_STUDIES]) {
      expect(totalQuestions(bp)).toBe(150);
      expect(bp.durationSecs).toBe(150 * 60);
      expect(bp.marking).toEqual({ correct: 1, wrong: 0 });
    }
    expect(sections(CTET_PAPER_2_MATHS_SCIENCE)[1]).toEqual(["Mathematics and Science", "Mathematics + Science", 60]);
    expect(sections(CTET_PAPER_2_SOCIAL_STUDIES)[1]).toEqual(["Social Studies", "Social Studies", 60]);
  });

  it("resolves through getBlueprint", () => {
    expect(getBlueprint("ctet-paper-1", "paper-1")).toBe(CTET_PAPER_1);
    expect(getBlueprint("ctet-paper-2", "maths-science")).toBe(CTET_PAPER_2_MATHS_SCIENCE);
    expect(getBlueprint("ctet-paper-2", "social-studies")).toBe(CTET_PAPER_2_SOCIAL_STUDIES);
  });
});

const booklet = (id: string) => BOOKLETS.find((b) => b.id === id)!;
const row = (n: number, subjectName: string): PaperQuestionRow => ({
  id: `${subjectName}-${n}`,
  sourceRow: n,
  questionNumber: String(n),
  subjectName,
  answer: { kind: "mcq", label: "A" },
});

describe("CTET sittings", () => {
  it("one Paper I mock per booklet, named by sitting and day", () => {
    const [s] = deriveCtetSittings([booklet("2026-02-p1-01mar")], "paper-1");
    expect(s).toMatchObject({
      key: "2026-02-p1-01mar",
      year: 2026,
      sourceFile: "CTET_2026-02-p1-01mar.pdf",
      slug: "ctet-paper-1-2026-03-01",
      title: "CTET Paper I, February 2026 (held 1 Mar 2026)",
    });
  });

  it("a Paper II booklet gives a Maths and Science mock and a Social Studies mock", () => {
    const b = [booklet("2024-12-p2-14dec")];
    expect(deriveCtetSittings(b, "maths-science")[0]).toMatchObject({
      slug: "ctet-paper-2-2024-12-14-maths-science",
      title: "CTET Paper II, Mathematics and Science, December 2024 (held 14 Dec 2024)",
    });
    expect(deriveCtetSittings(b, "social-studies")[0]).toMatchObject({
      slug: "ctet-paper-2-2024-12-14-social-studies",
      title: "CTET Paper II, Social Studies, December 2024 (held 14 Dec 2024)",
    });
  });

  it("only Paper I booklets make Paper I mocks, and only Paper II booklets Paper II mocks", () => {
    const both = [booklet("2024-07-p1"), booklet("2024-07-p2")];
    expect(deriveCtetSittings(both, "paper-1").map((s) => s.key)).toEqual(["2024-07-p1"]);
    expect(deriveCtetSittings(both, "social-studies").map((s) => s.key)).toEqual(["2024-07-p2"]);
  });

  it("keeps Language I in English, Language II in Hindi, and the chosen Paper II section", () => {
    const rows = [
      row(1, "Child Development and Pedagogy"),
      row(31, "Mathematics"),
      row(61, "Science"),
      row(91, "Social Studies"),
      row(121, "English Language"), // printed Q91: Language I in English
      row(151, "Hindi Language"), // printed Q91: Language I in Hindi
      row(181, "English Language"), // printed Q121
      row(211, "Hindi Language"), // printed Q121
    ];
    rows[4].questionNumber = "91";
    rows[5].questionNumber = "91";
    rows[6].questionNumber = "121";
    rows[7].questionNumber = "121";
    const [s] = deriveCtetSittings([booklet("2024-07-p2")], "maths-science");
    expect(s.prepare!(rows).map((r) => r.sourceRow)).toEqual([1, 31, 61, 121, 211]);
    const [t] = deriveCtetSittings([booklet("2024-07-p2")], "social-studies");
    expect(t.prepare!(rows).map((r) => r.sourceRow)).toEqual([1, 91, 121, 211]);
  });
});
