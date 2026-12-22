import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_TG_ANGLE_NOTE: SubtopicNote = {
  subtopicName: "Angle Between Two Lines",
  title: "Angle Between Two Lines",
  oneLineDefinition:
    "The acute angle between two lines comes from the dot product of their direction ratios divided by both lengths; a zero dot product means the lines are perpendicular.",
  whyItMatters:
    "4 questions, one 2-mark answer in every paper: question 29 in 2024 and question 28 in 2025 and both 2026 exams. The 2024 pair of lines, with direction ratios 2, 2, 1 and 4, 1, 8, came again in 2026 Exam 1 with the two lines swapped. 2026 Exam 2 gave the two lines in vector form, and 2025 asked for the value of k that makes two lines perpendicular.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamtg-anglecos",
      name: "The cosine formula for the angle",
      intuition:
        "Each line's direction ratios form a vector along it. The angle between the lines is the angle between those two vectors, and the dot product gives its cosine once you divide by both lengths. Lines have no arrow, so the modulus is taken and the answer is the acute angle.",
      definition:
        "- Lines \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b_1}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b_2}\\): \\(\\cos\\theta = \\dfrac{|\\vec{b_1} \\cdot \\vec{b_2}|}{|\\vec{b_1}|\\,|\\vec{b_2}|}\\). Only the direction vectors \\(\\vec{b_1}, \\vec{b_2}\\) are used; the points \\(\\vec{a_1}, \\vec{a_2}\\) play no part.\n" +
        "- Lines in Cartesian form: the denominators are the direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\), and \\(\\cos\\theta = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}\\).\n" +
        "- With direction cosines the lengths are 1: \\(\\cos\\theta = |l_1l_2 + m_1m_2 + n_1n_2|\\).\n" +
        "- A 2-mark answer shows: the two sets of direction ratios, the dot product, the two lengths, then \\(\\theta = \\cos^{-1}(\\text{value})\\).",
      formula: {
        label: "Angle between two lines",
        latex: "\\cos\\theta = \\frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}",
        symbols: [
          { symbol: "\\(a_1, b_1, c_1\\)", meaning: "direction ratios of the first line" },
          { symbol: "\\(a_2, b_2, c_2\\)", meaning: "direction ratios of the second line" },
          { symbol: "\\(\\theta\\)", meaning: "the acute angle between the lines" },
        ],
      },
      authoredExample: {
        prompt: "Find the angle between the lines \\(\\vec{r} = (2\\hat{i} + \\hat{k}) + \\lambda(\\hat{i} - 4\\hat{j} + 8\\hat{k})\\) and \\(\\vec{r} = (-\\hat{i} + 5\\hat{j}) + \\mu(4\\hat{i} + 4\\hat{j} - 7\\hat{k})\\).",
        steps: [
          "\\(\\vec{b_1} = \\hat{i} - 4\\hat{j} + 8\\hat{k}\\) and \\(\\vec{b_2} = 4\\hat{i} + 4\\hat{j} - 7\\hat{k}\\).",
          "\\(\\vec{b_1} \\cdot \\vec{b_2} = 4 - 16 - 56 = -68\\).",
          "\\(|\\vec{b_1}| = \\sqrt{1 + 16 + 64} = 9\\) and \\(|\\vec{b_2}| = \\sqrt{16 + 16 + 49} = 9\\).",
          "\\(\\cos\\theta = \\dfrac{|-68|}{9 \\times 9} = \\dfrac{68}{81}\\).",
        ],
        answer: "\\(\\theta = \\cos^{-1}\\left(\\dfrac{68}{81}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between the lines with direction ratios \\(1, 1, 0\\) and \\(0, 1, 1\\).",
        steps: ["Dot product 1; lengths \\(\\sqrt{2}\\) and \\(\\sqrt{2}\\), so \\(\\cos\\theta = \\dfrac{1}{2}\\)."],
        answer: "\\(\\theta = 60^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Find the angle between the lines \\(\\dfrac{x + 1}{4} = \\dfrac{y - 2}{3} = \\dfrac{z}{12}\\) and \\(\\dfrac{x - 3}{2} = \\dfrac{y + 1}{-6} = \\dfrac{z - 4}{3}\\).", answer: "\\(\\cos\\theta = \\dfrac{|8 - 18 + 36|}{13 \\times 7} = \\dfrac{26}{91} = \\dfrac{2}{7}\\), so \\(\\theta = \\cos^{-1}\\left(\\dfrac{2}{7}\\right)\\)" },
        { prompt: "Find the angle between the lines with direction cosines \\(\\dfrac{1}{2}, \\dfrac{1}{2}, \\dfrac{1}{\\sqrt{2}}\\) and \\(\\dfrac{1}{2}, \\dfrac{1}{2}, -\\dfrac{1}{\\sqrt{2}}\\).", answer: "\\(\\dfrac{1}{4} + \\dfrac{1}{4} - \\dfrac{1}{2} = 0\\), so \\(\\theta = 90^\\circ\\)" },
      ],
      pyqExampleId: "407cbe8d-2c94-41ed-801b-d8d57cd7e08c",
      traps: [
        {
          title: "Reading the direction from the point",
          body: "In \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\) only the bracket multiplied by \\(\\lambda\\) (or \\(\\mu\\)) is a direction. Using the position vector \\(\\vec{a}\\) in the dot product gives an angle with no meaning.",
        },
        {
          title: "Losing the modulus",
          body: "A negative dot product, such as \\(-5\\), gives an obtuse angle between the two vectors. The angle between the lines is the acute one, so use \\(|-5| = 5\\).",
        },
        {
          title: "Adding the ratios for the length",
          body: "The length of \\(4, 3, 12\\) is \\(\\sqrt{16 + 9 + 144} = 13\\), not \\(4 + 3 + 12 = 19\\). Square, add, then take the root.",
        },
        {
          title: "Stopping at cos θ",
          body: "The question asks for the angle. Finish with \\(\\theta = \\cos^{-1}(\\text{value})\\), or the degree value when the cosine is a standard one such as \\(\\dfrac{1}{2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamtg-perpk",
      name: "Perpendicular lines: finding the unknown",
      intuition:
        "Two lines are at right angles when the cosine is 0, and that happens exactly when the top of the formula, the sum of products of the direction ratios, is 0. When a ratio carries an unknown, that one equation fixes it.",
      definition:
        "- Lines with direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\) are perpendicular when \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\).\n" +
        "- They are parallel when \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\).\n" +
        "- The denominators are the direction ratios only when each numerator reads \\(x - x_1\\), \\(y - y_1\\) or \\(z - z_1\\). A numerator \\(4 - x\\) is \\(-(x - 4)\\), so the minus moves into the denominator.\n" +
        "- Steps for the 2-mark answer: write both sets of ratios, set the sum of products to 0, solve, and state the value.",
      formula: {
        label: "Condition for perpendicular lines",
        latex: "a_1a_2 + b_1b_2 + c_1c_2 = 0",
      },
      authoredExample: {
        prompt: "Find \\(p\\) so that the lines \\(\\dfrac{x - 9}{p} = \\dfrac{y + 4}{4} = \\dfrac{z - 11}{-2}\\) and \\(\\dfrac{x + 8}{8} = \\dfrac{y - 12}{p} = \\dfrac{z}{4}\\) are perpendicular.",
        steps: [
          "Direction ratios: \\(p, 4, -2\\) and \\(8, p, 4\\).",
          "Perpendicular: \\(p(8) + 4(p) + (-2)(4) = 0\\).",
          "\\(12p - 8 = 0\\), so \\(12p = 8\\).",
        ],
        answer: "\\(p = \\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Lines with direction ratios \\(q, -4, 9\\) and \\(8, q, -4\\) are perpendicular. Find \\(q\\).",
        steps: ["\\(8q - 4q - 36 = 0\\), so \\(4q = 36\\)."],
        answer: "\\(q = 9\\)",
      },
      practiceSet: [
        { prompt: "Show that the lines \\(\\dfrac{x - 4}{5} = \\dfrac{y + 1}{-3} = \\dfrac{z}{1}\\) and \\(\\dfrac{x}{2} = \\dfrac{y}{3} = \\dfrac{z}{-1}\\) are perpendicular.", answer: "\\(5(2) + (-3)(3) + 1(-1) = 10 - 9 - 1 = 0\\), so they are perpendicular" },
        { prompt: "Find \\(\\lambda\\) so that lines with direction ratios \\(1, \\lambda, 3\\) and \\(2, 4, 6\\) are parallel.", answer: "Each ratio of the second is twice the first, so \\(\\lambda = 2\\)" },
      ],
      pyqExampleId: "89bb84e3-3d88-4580-8075-901b1344f445",
      traps: [
        {
          title: "A numerator like 4 − x",
          body: "\\(\\dfrac{4 - x}{2}\\) is \\(\\dfrac{x - 4}{-2}\\): its x-ratio is \\(-2\\), not 2. Rewrite before you read the ratios.",
        },
        {
          title: "A lost minus sign in the products",
          body: "A negative ratio times an unknown gives a negative term. Write each product in brackets, such as \\((-2)(4)\\), before adding, so no sign slips.",
        },
        {
          title: "Leaving the answer as an equation",
          body: "The last line must give the value, for example \\(p = \\dfrac{2}{3}\\). Stopping at \\(12p = 8\\) leaves the question unanswered.",
        },
      ],
    },
  ],
};
