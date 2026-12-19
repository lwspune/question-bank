import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_TG_LINEPLANE_NOTE: SubtopicNote = {
  subtopicName: "Angle Between a Line and a Plane",
  title: "Angle Between a Line and a Plane",
  oneLineDefinition:
    "The angle between a line and a plane uses the sine, not the cosine, because the normal stands at a right angle to the plane.",
  whyItMatters:
    "4 questions, one a year from 2023 to 2026. Three MCQs ask when a line is parallel to a plane, and the 2024 and 2026 ones ask the same question, with answer a₁a₂ + b₁b₂ + c₁c₂ = 0. The fourth is the chapter's only 5-mark answer (2025): the acute angle between x/1 = y/3 = z/0 and 2x + y = 5, which is 45°.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmtg-lineplane",
      name: "Angle between a line and a plane",
      intuition:
        "The line makes some angle with the normal. The angle with the plane itself is what is left of a right angle, so its sine equals the cosine of the angle with the normal.",
      definition:
        "- For a line with direction \\(\\vec{b}\\) and a plane with normal \\(\\vec{n}\\): \\(\\sin\\phi = \\dfrac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}|\\,|\\vec{n}|}\\).\n" +
        "- In components: \\(\\sin\\phi = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}\\), with \\(a_1, b_1, c_1\\) from the line and \\(a_2, b_2, c_2\\) from the plane.\n" +
        "- A zero in a denominator of the line, such as \\(\\dfrac{z}{0}\\), only means that direction ratio is 0.\n" +
        "- A plane with a missing variable has 0 for that coefficient: \\(2x + y = 5\\) has normal \\(2, 1, 0\\).",
      formula: {
        label: "Line and plane",
        latex: "\\sin\\phi = \\frac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}|\\,|\\vec{n}|}",
      },
      authoredExample: {
        prompt: "Find the angle between the line \\(\\dfrac{x + 1}{2} = \\dfrac{y}{3} = \\dfrac{z - 3}{6}\\) and the plane \\(10x + 2y - 11z = 3\\).",
        steps: [
          "\\(\\vec{b} = 2, 3, 6\\) with length 7; \\(\\vec{n} = 10, 2, -11\\) with length \\(\\sqrt{225} = 15\\).",
          "\\(\\vec{b} \\cdot \\vec{n} = 20 + 6 - 66 = -40\\).",
          "\\(\\sin\\phi = \\dfrac{40}{105} = \\dfrac{8}{21}\\).",
        ],
        answer: "\\(\\phi = \\sin^{-1}\\dfrac{8}{21}\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between the z-axis and the xy-plane.",
        steps: ["Direction \\(0, 0, 1\\); the plane \\(z = 0\\) has normal \\(0, 0, 1\\)."],
        answer: "\\(90^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Find the angle between a line with direction ratios \\(1, 1, 1\\) and the plane \\(x + y + z = 5\\).", answer: "\\(90^\\circ\\)" },
        { prompt: "Find the angle between a line with direction ratios \\(1, 0, 1\\) and the plane \\(z = 2\\).", answer: "\\(45^\\circ\\)" },
      ],
      pyqExampleId: "f5a35c2a-54b9-4d0c-a74f-65252f144c73",
      traps: [
        {
          title: "Cosine instead of sine",
          body: "The formula gives \\(\\sin\\phi\\) for a line and a plane. Writing \\(\\cos\\phi\\) gives the angle with the normal, which is \\(90^\\circ\\) minus the answer.",
        },
        {
          title: "Panicking at a zero denominator",
          body: "\\(\\dfrac{z}{0}\\) is allowed in the symmetric form: the line does not move in z, so its third direction ratio is 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmtg-lineparallel",
      name: "A line parallel or perpendicular to a plane",
      intuition:
        "A line lying along a plane is at right angles to the plane's normal, so their dot product is zero. A line straight through the plane points along the normal.",
      definition:
        "- **Line parallel to plane**: \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\) (the line's direction is perpendicular to the normal).\n" +
        "- **Line perpendicular to plane**: \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\) (the line runs along the normal).\n" +
        "- These are the reverse of the tests for two lines, which is why the options mix them up.",
      formula: {
        label: "Line parallel to a plane",
        latex: "a_1a_2 + b_1b_2 + c_1c_2 = 0",
      },
      authoredExample: {
        prompt: "Show that the line \\(\\vec{r} = (\\hat{i} + \\hat{j}) + \\lambda(2\\hat{i} - \\hat{j} + \\hat{k})\\) is parallel to the plane \\(x + 3y + z = 5\\).",
        steps: [
          "Direction \\(2, -1, 1\\); normal \\(1, 3, 1\\).",
          "\\(2 - 3 + 1 = 0\\), so the line is perpendicular to the normal.",
        ],
        answer: "Parallel, since \\(\\vec{b} \\cdot \\vec{n} = 0\\)",
      },
      selfCheckExample: {
        prompt: "Write a plane perpendicular to the line with direction ratios \\(1, 2, 3\\).",
        steps: ["The direction ratios become the normal."],
        answer: "\\(x + 2y + 3z = k\\), for any k",
      },
      practiceSet: [
        { prompt: "Find \\(m\\) so that \\(\\dfrac{x}{2} = \\dfrac{y}{m} = \\dfrac{z}{1}\\) is parallel to \\(x - y + z = 4\\).", answer: "3" },
        { prompt: "Is a line with direction ratios \\(2, -1, 4\\) parallel or perpendicular to \\(4x - 2y + 8z = 1\\)?", answer: "Perpendicular" },
      ],
      pyqExampleId: "9e45d5ca-d92e-4969-a006-4997303e8178",
      traps: [
        {
          title: "Proportional means perpendicular here",
          body: "For a line and a plane, equal ratios put the line along the normal, through the plane. The parallel test is the zero sum, \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\).",
        },
        {
          title: "Dropping a sign from the line",
          body: "\\(\\dfrac{x}{-1} = \\dfrac{y}{2} = \\dfrac{z}{3}\\) has direction \\(-1, 2, 3\\), so the test is \\(-a + 2b + 3c = 0\\). The option \\(a + 2b + 3c = 0\\) lost the minus.",
        },
      ],
    },
  ],
};
