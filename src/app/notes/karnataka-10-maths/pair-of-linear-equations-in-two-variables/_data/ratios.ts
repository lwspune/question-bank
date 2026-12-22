import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_PL_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Consistency from the Ratios of Coefficients",
  title: "The Ratio Test: Intersecting, Parallel or Coincident",
  oneLineDefinition:
    "Comparing a₁/a₂, b₁/b₂ and c₁/c₂ tells you, without drawing or solving, whether two lines cross, run side by side or lie on top of each other.",
  whyItMatters:
    "7 questions, all worth one mark: MCQs in 2023, 2025 and 2026 and a one-line answer in every paper from 2023 to 2026. They ask whether a pair is intersecting, parallel or coincident, how many solutions it has, which ratio condition means coincident lines, or for a missing coefficient that makes the lines coincident (2023) or parallel (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktmpl-ratio-test",
      name: "The three cases of the ratio test",
      intuition:
        "If the x and y coefficients are in the same proportion, the two lines point the same way: they are either parallel or the very same line, and the constants decide which. If those two ratios differ, the lines point different ways and must cross exactly once.",
      definition:
        "- Write both equations in the form \\(ax + by + c = 0\\), or both as \\(ax + by = c\\). Use the same form for both.\n" +
        "- \\(\\dfrac{a_1}{a_2} \\ne \\dfrac{b_1}{b_2}\\): the lines **intersect**, one solution, a **consistent** pair.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\ne \\dfrac{c_1}{c_2}\\): the lines are **parallel**, no solution, an **inconsistent** pair.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\): the lines are **coincident**, infinitely many solutions, a **dependent** (and so consistent) pair.\n" +
        "- Keep the signs: \\(\\dfrac{-6}{9} = -\\dfrac{2}{3}\\), which is not equal to \\(\\dfrac{2}{3}\\).",
      table: {
        columns: ["Ratios", "Lines", "Solutions", "The pair is"],
        rows: [
          {
            cells: ["a₁/a₂ ≠ b₁/b₂", "intersecting", "exactly one", "consistent"],
            noteAmber: "Board 2024 asked for the number of solutions of a pair whose a and b ratios differ.",
            pyqExampleId: "4076fa3d-a5a9-41be-bd49-7d3e7dd02e98",
          },
          {
            cells: ["a₁/a₂ = b₁/b₂ ≠ c₁/c₂", "parallel", "none", "inconsistent"],
            noteAmber: "Board 2023 set an MCQ where the a and b ratios were equal but the c ratio had the opposite sign: parallel lines.",
            pyqExampleId: "3931446f-3b8f-401f-a8e3-8d9d4e79ed78",
          },
          { cells: ["a₁/a₂ = b₁/b₂ = c₁/c₂", "coincident", "infinitely many", "dependent (consistent)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Without solving, how many solutions has the pair \\(5x - 3y = 2\\) and \\(10x - 6y = 4\\)?",
        steps: [
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{5}{10} = \\dfrac{1}{2}\\), \\(\\dfrac{b_1}{b_2} = \\dfrac{-3}{-6} = \\dfrac{1}{2}\\), \\(\\dfrac{c_1}{c_2} = \\dfrac{2}{4} = \\dfrac{1}{2}\\).",
          "All three ratios are equal, so the lines are coincident.",
        ],
        answer: "Infinitely many solutions",
      },
      practiceSet: [
        { prompt: "Are the lines \\(x + 4y = 3\\) and \\(3x + 12y = 7\\) intersecting, parallel or coincident?", answer: "\\(\\dfrac{1}{3} = \\dfrac{4}{12} \\ne \\dfrac{3}{7}\\), so parallel" },
        { prompt: "How many solutions has the pair \\(6x - y = 1\\) and \\(2x + 5y = 9\\)?", answer: "\\(\\dfrac{6}{2} = 3 \\ne -\\dfrac{1}{5}\\), so exactly one" },
      ],
      pyqExampleId: "69ad8e1e-b55f-4974-8870-e4287790fb40",
      traps: [
        {
          title: "Mixing the two forms",
          body: "If one equation is written as ax + by = c and the other as ax + by + c = 0, the c ratio changes sign and a coincident pair can look parallel. Bring both to the same form first.",
        },
        {
          title: "Dropping a minus sign",
          body: "In 3x − 7y = 1 and 6x + 14y = 5, b₁/b₂ is −7/14 = −1/2, while a₁/a₂ is 1/2. They are not equal, so the lines intersect.",
        },
        {
          title: "Calling a parallel pair consistent",
          body: "Consistent means the pair has at least one solution. Parallel lines have none, so that pair is inconsistent; only intersecting and coincident pairs are consistent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmpl-find-constant",
      name: "Finding a missing coefficient",
      intuition:
        "When a question says the lines are parallel or coincident, it is handing you equal ratios. Write the equal ratios with the unknown in one of them, and cross-multiply.",
      definition:
        "- **Parallel:** set \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}\\) and solve. Then check that \\(\\dfrac{c_1}{c_2}\\) is different.\n" +
        "- **Coincident:** all three ratios are equal. Work out the ratio that has no unknown first, then set each other ratio equal to it.\n" +
        "- **Unique solution:** set \\(\\dfrac{a_1}{a_2} \\ne \\dfrac{b_1}{b_2}\\); the answer is every value except one.",
      formula: {
        label: "Equal ratios for parallel or coincident lines",
        latex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\quad (\\text{and } = \\frac{c_1}{c_2} \\text{ for coincident lines})",
      },
      authoredExample: {
        prompt: "Find m if the lines \\(2x + my + 3 = 0\\) and \\(6x + 9y - 4 = 0\\) are parallel.",
        steps: [
          "For parallel lines, \\(\\dfrac{2}{6} = \\dfrac{m}{9}\\).",
          "\\(6m = 18\\), so \\(m = 3\\).",
          "Check: \\(\\dfrac{c_1}{c_2} = \\dfrac{3}{-4}\\), which is not \\(\\dfrac{1}{3}\\), so the lines do not coincide.",
        ],
        answer: "\\(m = 3\\)",
      },
      selfCheckExample: {
        prompt: "Find k if the lines \\(3x + ky - 5 = 0\\) and \\(9x + 6y - 15 = 0\\) are coincident.",
        steps: [
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{3}{9} = \\dfrac{1}{3}\\) and \\(\\dfrac{c_1}{c_2} = \\dfrac{-5}{-15} = \\dfrac{1}{3}\\).",
          "\\(\\dfrac{k}{6} = \\dfrac{1}{3}\\), so \\(k = 2\\).",
        ],
        answer: "\\(k = 2\\)",
      },
      practiceSet: [
        { prompt: "Find a and b if the lines \\(x - 3y + 2 = 0\\) and \\(ax + by + 8 = 0\\) are coincident.", answer: "\\(\\dfrac{1}{a} = \\dfrac{-3}{b} = \\dfrac{2}{8} = \\dfrac{1}{4}\\), so \\(a = 4\\), \\(b = -12\\)" },
        { prompt: "For which values of p does the pair \\(px + 2y = 5\\) and \\(3x + y = 1\\) have a unique solution?", answer: "\\(\\dfrac{p}{3} \\ne 2\\), so every value except \\(p = 6\\)" },
      ],
      pyqExampleId: "ec7d5e07-c92b-47ed-862e-0957d5bd7fce",
      traps: [
        {
          title: "Turning one ratio upside down",
          body: "Keep the first equation on top in every ratio: a₁ over a₂ and b₁ over b₂. Writing a₁/a₂ = b₂/b₁ gives a wrong value of the unknown.",
        },
        {
          title: "Skipping the c check for parallel lines",
          body: "Equal a and b ratios fit both parallel and coincident lines. Show that the c ratio is different before you call the lines parallel.",
        },
      ],
    },
  ],
};
