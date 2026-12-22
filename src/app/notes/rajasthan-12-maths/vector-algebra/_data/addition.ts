import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_VA_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition of Vectors",
  title: "Addition of Vectors",
  oneLineDefinition:
    "Vectors add head to tail or component by component, and the same idea gives the point that divides a line in a ratio and the sides of a triangle from its corners.",
  whyItMatters:
    "5 questions: three in 2023, one in 2025 and one in 2026. Three are Section A parts: the section formula in a ratio of 2 to 1 (2023), the associative law (2025) and an MCQ adding three vectors (2026). Two are 2023 written answers: a unit vector along a + b, and showing that three points make a right-angled triangle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmva-headtotail",
      name: "Triangle law and the laws of addition",
      intuition:
        "Adding vectors is joining journeys. Go from P to Q and then from Q to R, and you end up exactly where the single trip P to R would have taken you. Because only the start and the end matter, the order and grouping of the trips do not change the result.",
      definition:
        "- **Triangle law**: \\(\\overrightarrow{PQ} + \\overrightarrow{QR} = \\overrightarrow{PR}\\). The second vector starts where the first one ends.\n" +
        "- **Parallelogram law**: two vectors drawn from one corner of a parallelogram add up to the diagonal from that corner.\n" +
        "- **Commutative law**: \\(\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}\\).\n" +
        "- **Associative law**: \\((\\vec{a} + \\vec{b}) + \\vec{c} = \\vec{a} + (\\vec{b} + \\vec{c})\\). So a sum of three vectors needs no brackets.\n" +
        "- **Additive identity and inverse**: \\(\\vec{a} + \\vec{0} = \\vec{a}\\) and \\(\\vec{a} + (-\\vec{a}) = \\vec{0}\\).\n" +
        "- **Difference**: \\(\\vec{a} - \\vec{b}\\) means \\(\\vec{a} + (-\\vec{b})\\).",
      formula: {
        label: "Laws of vector addition",
        latex: "\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}, \\quad (\\vec{a} + \\vec{b}) + \\vec{c} = \\vec{a} + (\\vec{b} + \\vec{c})",
      },
      authoredExample: {
        prompt: "In triangle PQR, write \\(\\overrightarrow{QR}\\) in terms of \\(\\overrightarrow{PQ}\\) and \\(\\overrightarrow{PR}\\).",
        steps: [
          "Triangle law along P, Q, R: \\(\\overrightarrow{PQ} + \\overrightarrow{QR} = \\overrightarrow{PR}\\).",
          "Add \\(-\\overrightarrow{PQ}\\) to both sides: \\(\\overrightarrow{QR} = \\overrightarrow{PR} - \\overrightarrow{PQ}\\).",
        ],
        answer: "\\(\\overrightarrow{QR} = \\overrightarrow{PR} - \\overrightarrow{PQ}\\)",
      },
      selfCheckExample: {
        prompt: "Write the commutative law of addition for two vectors \\(\\vec{u}\\) and \\(\\vec{v}\\).",
        steps: ["Swapping the order of two vectors does not change their sum."],
        answer: "\\(\\vec{u} + \\vec{v} = \\vec{v} + \\vec{u}\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(\\overrightarrow{XY} + \\overrightarrow{YZ} + \\overrightarrow{ZW}\\).", answer: "\\(\\overrightarrow{XW}\\)" },
        { prompt: "If \\(\\vec{p} + \\vec{q} = \\vec{0}\\), how are \\(\\vec{p}\\) and \\(\\vec{q}\\) related?", answer: "\\(\\vec{q} = -\\vec{p}\\): equal magnitudes, opposite directions" },
      ],
      pyqExampleId: "381e71e3-9162-4051-b503-0cec33364236",
      traps: [
        {
          title: "Naming the wrong law",
          body: "The associative law regroups three vectors; the commutative law swaps two. A one-line answer that writes \\(\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}\\) for the associative law gets no mark.",
        },
        {
          title: "Half a law",
          body: "A law is an equation. Writing only \\((\\vec{a} + \\vec{b}) + \\vec{c}\\) states nothing; write both groupings with the equals sign between them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-addcomp",
      name: "Adding vectors in component form",
      intuition:
        "In component form each vector is a list of three moves: along x, along y and along z. To add, just add the x moves together, then the y moves, then the z moves. A unit vector along the sum comes last: first add, then divide by the new length.",
      definition:
        "- If \\(\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}\\) and \\(\\vec{b} = b_1\\hat{i} + b_2\\hat{j} + b_3\\hat{k}\\), then \\(\\vec{a} + \\vec{b} = (a_1 + b_1)\\hat{i} + (a_2 + b_2)\\hat{j} + (a_3 + b_3)\\hat{k}\\).\n" +
        "- Subtraction and scalar multiples work the same way: \\(\\lambda\\vec{a} = \\lambda a_1\\hat{i} + \\lambda a_2\\hat{j} + \\lambda a_3\\hat{k}\\).\n" +
        "- Two vectors are equal only when all three pairs of components are equal.\n" +
        "- **Unit vector along a sum**: find \\(\\vec{a} + \\vec{b}\\), find its magnitude, then divide each component by that magnitude.",
      formula: {
        label: "Sum in components",
        latex: "\\vec{a} + \\vec{b} = (a_1 + b_1)\\hat{i} + (a_2 + b_2)\\hat{j} + (a_3 + b_3)\\hat{k}",
      },
      authoredExample: {
        prompt: "For \\(\\vec{p} = 5\\hat{i} - 2\\hat{j} + 4\\hat{k}\\) and \\(\\vec{q} = -3\\hat{i} - \\hat{j} + 2\\hat{k}\\), find the unit vector in the direction of \\(\\vec{p} + \\vec{q}\\).",
        steps: [
          "Add column by column: \\(\\vec{p} + \\vec{q} = (5 - 3)\\hat{i} + (-2 - 1)\\hat{j} + (4 + 2)\\hat{k} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}\\).",
          "Magnitude: \\(\\sqrt{4 + 9 + 36} = \\sqrt{49} = 7\\).",
          "Divide by 7: \\(\\dfrac{2}{7}\\hat{i} - \\dfrac{3}{7}\\hat{j} + \\dfrac{6}{7}\\hat{k}\\).",
          "Check: \\(\\dfrac{4 + 9 + 36}{49} = 1\\).",
        ],
        answer: "\\(\\dfrac{1}{7}(2\\hat{i} - 3\\hat{j} + 6\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(2\\vec{u} - \\vec{v}\\) for \\(\\vec{u} = \\hat{i} - \\hat{j} + 3\\hat{k}\\) and \\(\\vec{v} = 4\\hat{i} + \\hat{j} - \\hat{k}\\).",
        steps: ["\\(2\\vec{u} = 2\\hat{i} - 2\\hat{j} + 6\\hat{k}\\); now subtract \\(\\vec{v}\\) component by component."],
        answer: "\\(-2\\hat{i} - 3\\hat{j} + 7\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the sum of \\(\\hat{i} + 3\\hat{j}\\), \\(2\\hat{j} - \\hat{k}\\) and \\(-\\hat{i} + 4\\hat{k}\\).", answer: "\\(5\\hat{j} + 3\\hat{k}\\)" },
        { prompt: "Find the unit vector along \\(\\vec{a} - \\vec{b}\\), where \\(\\vec{a} = 3\\hat{i} + 2\\hat{k}\\) and \\(\\vec{b} = 3\\hat{i} - 4\\hat{j} - \\hat{k}\\).", answer: "\\(\\dfrac{4}{5}\\hat{j} + \\dfrac{3}{5}\\hat{k}\\)" },
      ],
      pyqExampleId: "e1397973-512c-4257-9a2a-938f559f9b27",
      traps: [
        {
          title: "One sign off in an MCQ",
          body: "The options to a sum of three vectors usually differ by one sign or one component. Add the i parts, then the j parts, then the k parts, one column at a time, and write each sum before you look at the options.",
        },
        {
          title: "Dividing before adding",
          body: "The unit vector along \\(\\vec{a} + \\vec{b}\\) is not \\(\\hat{a} + \\hat{b}\\). Add the two vectors first, then divide the sum by its own length.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-divide",
      name: "Section formula: a point dividing a line",
      intuition:
        "A point that cuts PQ in the ratio m to n sits closer to the end with the smaller share. The formula is a weighted average of the two position vectors, and each end is weighted by the number on the other side of the ratio, so the far end Q is multiplied by m.",
      definition:
        "- Let P and Q have position vectors \\(\\vec{a}\\) and \\(\\vec{b}\\).\n" +
        "- R divides PQ **internally** in the ratio \\(m : n\\): \\(\\vec{r} = \\dfrac{m\\vec{b} + n\\vec{a}}{m + n}\\).\n" +
        "- R divides PQ **externally** in the ratio \\(m : n\\): \\(\\vec{r} = \\dfrac{m\\vec{b} - n\\vec{a}}{m - n}\\).\n" +
        "- **Midpoint** (\\(m = n\\)): \\(\\vec{r} = \\dfrac{\\vec{a} + \\vec{b}}{2}\\).",
      formula: {
        label: "Section formula, internal division",
        latex: "\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}",
        symbols: [
          { symbol: "\\(\\vec{a}, \\vec{b}\\)", meaning: "position vectors of P and Q" },
          { symbol: "\\(m : n\\)", meaning: "the ratio PR to RQ" },
        ],
      },
      authoredExample: {
        prompt: "P and Q have position vectors \\(2\\hat{i} - \\hat{j} + 4\\hat{k}\\) and \\(5\\hat{i} + 2\\hat{j} - 2\\hat{k}\\). Find the position vector of the point R dividing PQ internally in the ratio \\(1 : 2\\).",
        steps: [
          "Here \\(m = 1\\), \\(n = 2\\), so \\(\\vec{r} = \\dfrac{1\\cdot\\vec{b} + 2\\vec{a}}{3}\\).",
          "\\(\\vec{b} + 2\\vec{a} = (5 + 4)\\hat{i} + (2 - 2)\\hat{j} + (-2 + 8)\\hat{k} = 9\\hat{i} + 6\\hat{k}\\).",
          "Divide by 3.",
        ],
        answer: "\\(\\vec{r} = 3\\hat{i} + 2\\hat{k}\\)",
      },
      selfCheckExample: {
        prompt: "Find the position vector of the midpoint of the points with position vectors \\(\\hat{i} + 5\\hat{j} - 2\\hat{k}\\) and \\(3\\hat{i} - \\hat{j} + 6\\hat{k}\\).",
        steps: ["Add and halve: \\(\\dfrac{4\\hat{i} + 4\\hat{j} + 4\\hat{k}}{2}\\)."],
        answer: "\\(2\\hat{i} + 2\\hat{j} + 2\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the point dividing the join of \\(\\vec{a} = \\hat{i} + \\hat{j}\\) and \\(\\vec{b} = 3\\hat{i} - \\hat{j} + 2\\hat{k}\\) externally in the ratio \\(3 : 1\\).", answer: "\\(\\dfrac{3\\vec{b} - \\vec{a}}{2} = 4\\hat{i} - 2\\hat{j} + 3\\hat{k}\\)" },
        { prompt: "R divides the join of A and B, with position vectors \\(\\vec{a}\\) and \\(\\vec{b}\\), in the ratio \\(1 : 1\\). Write the position vector of R.", answer: "\\(\\dfrac{\\vec{a} + \\vec{b}}{2}\\), the midpoint" },
      ],
      pyqExampleId: "e58e3c3e-28d1-4a50-869f-65ed38fc5bef",
      traps: [
        {
          title: "Putting the ratio on the wrong end",
          body: "In \\(m : n\\) the number m multiplies the far end Q. In the worked example, swapping gives \\(\\dfrac{2\\vec{b} + \\vec{a}}{3} = 4\\hat{i} + \\hat{j}\\), which is the point dividing PQ in \\(2 : 1\\), a different point.",
        },
        {
          title: "A plus sign in external division",
          body: "External division has a minus sign on top and below: \\(\\dfrac{m\\vec{b} - n\\vec{a}}{m - n}\\). Read whether the question says internally or externally before you start.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-rightcheck",
      name: "Three points and a right-angled triangle",
      intuition:
        "Three position vectors fix three corners. Subtracting them gives the three sides as vectors, and their lengths tell you the shape. If the squares of two sides add up to the square of the third, Pythagoras says the corner between those two sides is a right angle.",
      definition:
        "- The side from A to B is \\(\\overrightarrow{AB} = \\vec{b} - \\vec{a}\\), end minus start.\n" +
        "- Find \\(\\overrightarrow{AB}\\), \\(\\overrightarrow{BC}\\) and \\(\\overrightarrow{CA}\\), then the square of each length.\n" +
        "- If one square equals the sum of the other two, the triangle is right angled, with the right angle at the corner opposite the longest side.\n" +
        "- A second check: the two sides meeting at that corner have dot product 0.\n" +
        "- The three side vectors taken in order add to \\(\\vec{0}\\), a quick test of your subtraction.",
      formula: {
        label: "Side from two position vectors",
        latex: "\\overrightarrow{AB} = \\vec{b} - \\vec{a}, \\quad |\\overrightarrow{AB}|^2 = (b_1 - a_1)^2 + (b_2 - a_2)^2 + (b_3 - a_3)^2",
      },
      authoredExample: {
        prompt: "Show that the points with position vectors \\(3\\hat{i} + \\hat{j} + 2\\hat{k}\\), \\(2\\hat{i} + 2\\hat{j} - \\hat{k}\\) and \\(\\hat{i} + \\hat{j} + \\hat{k}\\) are the vertices of a right-angled triangle.",
        steps: [
          "Call the points A, B and C in that order.",
          "\\(\\overrightarrow{AB} = -\\hat{i} + \\hat{j} - 3\\hat{k}\\), so \\(|\\overrightarrow{AB}|^2 = 1 + 1 + 9 = 11\\).",
          "\\(\\overrightarrow{BC} = -\\hat{i} - \\hat{j} + 2\\hat{k}\\), so \\(|\\overrightarrow{BC}|^2 = 1 + 1 + 4 = 6\\).",
          "\\(\\overrightarrow{CA} = 2\\hat{i} + \\hat{k}\\), so \\(|\\overrightarrow{CA}|^2 = 4 + 0 + 1 = 5\\).",
          "\\(|\\overrightarrow{BC}|^2 + |\\overrightarrow{CA}|^2 = 6 + 5 = 11 = |\\overrightarrow{AB}|^2\\).",
          "Check: \\(\\overrightarrow{BC} \\cdot \\overrightarrow{CA} = -2 + 0 + 2 = 0\\).",
        ],
        answer: "The triangle is right angled at C.",
      },
      selfCheckExample: {
        prompt: "Do the points with position vectors \\(\\vec{0}\\), \\(3\\hat{i}\\) and \\(4\\hat{j}\\) form a right-angled triangle? Where is the right angle?",
        steps: ["The sides from the origin are \\(3\\hat{i}\\) and \\(4\\hat{j}\\); the third side is \\(4\\hat{j} - 3\\hat{i}\\), with square of length 25."],
        answer: "Yes: \\(9 + 16 = 25\\), so the right angle is at the origin",
      },
      practiceSet: [
        { prompt: "A and B have position vectors \\(2\\hat{i} - \\hat{j} + 5\\hat{k}\\) and \\(4\\hat{i} + 3\\hat{j} + \\hat{k}\\). Find \\(\\overrightarrow{AB}\\).", answer: "\\(2\\hat{i} + 4\\hat{j} - 4\\hat{k}\\)" },
        { prompt: "The squares of the sides of a triangle are 14, 9 and 5. Is it right angled?", answer: "Yes, since \\(9 + 5 = 14\\); the right angle is opposite the side whose square is 14" },
      ],
      pyqExampleId: "d7c71f9a-49a6-4716-aa77-7b9465daf7a4",
      traps: [
        {
          title: "Adding lengths with roots",
          body: "Pythagoras works on squares. \\(\\sqrt{6} + \\sqrt{5}\\) is not \\(\\sqrt{11}\\), so compare \\(6 + 5\\) with \\(11\\) and leave the roots out.",
        },
        {
          title: "Naming the wrong corner",
          body: "The right angle is where the two shorter sides meet, opposite the longest side. Say at which vertex it is; a full answer names it.",
        },
      ],
    },
  ],
};
