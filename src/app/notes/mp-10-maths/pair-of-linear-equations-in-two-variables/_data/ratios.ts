import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PL_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Consistency from the Ratios of Coefficients",
  title: "The Ratio Test: Consistent or Inconsistent Without Solving",
  oneLineDefinition:
    "Work out a₁/a₂, b₁/b₂ and c₁/c₂; comparing them tells you whether the pair has one solution, none or infinitely many.",
  whyItMatters:
    "8 questions, the busiest page of the chapter. Five are one-mark items: an MCQ on the conditions in every paper from 2023 to 2026 and a 2026 fill in the blank (inconsistent). Three are written: find the three ratios and say whether the pair is consistent (2023, 2024, 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpl-ratio-test",
      name: "Finding the three ratios and reading them",
      intuition:
        "You do not have to solve the pair to know what kind it is. The ratio of the x terms and the ratio of the y terms compare the slopes of the two lines; the constants decide only between parallel and the same line.",
      definition:
        "- Write **both** equations in the same form, \\(a_1x + b_1y + c_1 = 0\\) and \\(a_2x + b_2y + c_2 = 0\\). Keep every sign with its number.\n" +
        "- Work out \\(\\dfrac{a_1}{a_2}\\), \\(\\dfrac{b_1}{b_2}\\) and \\(\\dfrac{c_1}{c_2}\\) and reduce each to lowest terms.\n" +
        "- \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\): the lines intersect, one solution, **consistent**.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\): coincident lines, infinitely many solutions, **consistent and dependent**.\n" +
        "- \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\): parallel lines, no solution, **inconsistent**.\n" +
        "- To find an unknown such as \\(k\\) for no solution, set \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2}\\), solve for \\(k\\), then check that \\(\\dfrac{c_1}{c_2}\\) is different.\n" +
        "- End the answer with a sentence: the lines meet, are parallel or coincide, and the pair is consistent or inconsistent.",
      formula: {
        label: "The three ratios",
        latex: "\\frac{a_1}{a_2}, \\quad \\frac{b_1}{b_2}, \\quad \\frac{c_1}{c_2}",
      },
      authoredExample: {
        prompt: "Find the ratios \\(\\dfrac{a_1}{a_2}\\), \\(\\dfrac{b_1}{b_2}\\), \\(\\dfrac{c_1}{c_2}\\) for \\(4x + 5y = 9\\) and \\(3x - 2y = 1\\), and say whether the pair is consistent.",
        steps: [
          "Write them as \\(4x + 5y - 9 = 0\\) and \\(3x - 2y - 1 = 0\\).",
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{4}{3}\\), \\(\\dfrac{b_1}{b_2} = \\dfrac{5}{-2} = -\\dfrac{5}{2}\\), \\(\\dfrac{c_1}{c_2} = \\dfrac{-9}{-1} = 9\\).",
          "\\(\\dfrac{4}{3} \\neq -\\dfrac{5}{2}\\), so the lines intersect at one point.",
        ],
        answer: "One solution: the pair is consistent",
      },
      selfCheckExample: {
        prompt: "Compare the ratios for \\(7x + 14y = 21\\) and \\(x + 2y = 3\\). What kind of pair is it?",
        steps: [
          "\\(\\dfrac{a_1}{a_2} = \\dfrac{7}{1} = 7\\), \\(\\dfrac{b_1}{b_2} = \\dfrac{14}{2} = 7\\), \\(\\dfrac{c_1}{c_2} = \\dfrac{-21}{-3} = 7\\).",
          "All three ratios are equal, so the lines coincide.",
        ],
        answer: "Infinitely many solutions: consistent and dependent",
      },
      practiceSet: [
        { prompt: "Is the pair \\(x - 4y = 3\\), \\(3x - 12y = 7\\) consistent or inconsistent?", answer: "Inconsistent: \\(\\dfrac{1}{3} = \\dfrac{-4}{-12} \\neq \\dfrac{3}{7}\\), parallel lines" },
        { prompt: "Is the pair \\(5x + y = 2\\), \\(10x + 3y = 4\\) consistent or inconsistent?", answer: "Consistent: \\(\\dfrac{5}{10} = \\dfrac{1}{2} \\neq \\dfrac{1}{3}\\), one solution" },
        { prompt: "For what value of \\(k\\) has the pair \\(kx + 4y = 6\\), \\(3x + 2y = 5\\) no solution?", answer: "\\(\\dfrac{k}{3} = \\dfrac{4}{2}\\) gives \\(k = 6\\); then \\(\\dfrac{6}{5} \\neq 2\\), so the lines are parallel" },
      ],
      pyqExampleId: "13da9e91-99aa-460e-9f8c-66d1ab1b2b5b",
      traps: [
        {
          title: "A minus sign dropped from a ratio",
          body: "For 5x − 2y = 3 and 10x + 4y = 7, the y ratio is −2/4 = −1/2, not 1/2. It differs from the x ratio 1/2, so the lines meet once. Carry each sign into its ratio.",
        },
        {
          title: "The two equations in different forms",
          body: "If one equation is written ax + by = c and the other ax + by + c = 0, the constants have opposite signs and c₁/c₂ comes out wrong. Put both in the same form first.",
        },
        {
          title: "Using the constants for a unique solution",
          body: "One solution needs only a₁/a₂ ≠ b₁/b₂. Look at c₁/c₂ only when the first two ratios are equal.",
        },
        {
          title: "Ratios found but no conclusion written",
          body: "The question asks whether the pair is consistent. After the ratios, write the sentence: the lines are parallel, so the pair is inconsistent (or the matching words).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtmpl-ratio-names",
      name: "Each condition with its lines and its name",
      intuition:
        "The one-mark items give a condition and ask what follows, or give the name and leave a blank. Learn the three rows as one table and every such item is a lookup.",
      definition:
        "- Read across a row: the condition on the ratios, the picture of the lines, the number of solutions, and the name.\n" +
        "- **Consistent** covers both one solution and infinitely many. **Inconsistent** means no solution only.\n" +
        "- **Dependent** is the extra name for the equal ratios case, where the two equations are the same line.\n" +
        "- \"Two solutions\" is never right: two straight lines cannot meet at exactly two points.",
      table: {
        columns: ["Condition", "Lines", "Solutions", "The pair is"],
        rows: [
          {
            cells: ["\\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\)", "Intersecting", "Exactly one", "Consistent"],
            noteAmber: "Board 2023 MCQ asked for this condition for a unique solution.",
          },
          {
            cells: ["\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\)", "Coincident", "Infinitely many", "Consistent and dependent"],
            noteAmber: "Board 2024 and 2025 MCQs asked about this row.",
          },
          {
            cells: ["\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\)", "Parallel", "None", "Inconsistent"],
            noteAmber: "Board 2026 asked this row twice: an MCQ, and a blank filled by the word inconsistent.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Fill in the blank: a pair of linear equations that has at least one solution is called a ________ pair.", answer: "consistent" },
        { prompt: "Which condition makes a pair dependent?", answer: "\\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\)" },
        { prompt: "A pair has \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\). How do its lines look?", answer: "They intersect at one point." },
      ],
      pyqExampleId: "78b9fd88-138e-4d3d-9bfc-8eaa9a84323e",
      traps: [
        {
          title: "Picking the option \"two solutions\"",
          body: "Some MCQs print \"Two solutions\" or \"Both solutions\" as a choice. Straight lines meet once, never or everywhere, so that option is always wrong.",
        },
        {
          title: "Writing consistent in the inconsistent blank",
          body: "No solution means the pair is inconsistent. Read whether the sentence says \"has a solution\" or \"has no solution\" before you fill the word.",
        },
      ],
    },
  ],
};
