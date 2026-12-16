import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CI_CYCLIC_NOTE: SubtopicNote = {
  subtopicName: "Cyclic Quadrilateral",
  title: "Cyclic Quadrilateral",
  oneLineDefinition:
    "A quadrilateral with all four vertices on one circle is cyclic; its opposite angles are supplementary, and a quadrilateral with a supplementary pair of opposite angles is cyclic.",
  whyItMatters:
    "14 questions on this page, six of them from board papers. The proof that opposite angles of a cyclic quadrilateral are supplementary was set in 2017, 2022, 2024 and 2026, and a one-mark item gave one angle and asked for its opposite angle in 2020 and 2025. The textbook adds proofs that use the converse.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgci-opposite-angles",
      name: "Opposite angles are supplementary",
      intuition:
        "Two opposite angles of a cyclic quadrilateral stand on the two arcs that make the whole circle. Each is half its arc, so together they are half of 360°.",
      definition:
        "- A quadrilateral whose four vertices lie on the same circle is a **cyclic quadrilateral**.\n" +
        "- **Theorem:** opposite angles of a cyclic quadrilateral are supplementary.\n" +
        "- **Corollary:** an exterior angle of a cyclic quadrilateral is congruent to the angle opposite to its adjacent interior angle.\n" +
        "- If the angles are given as expressions in \\(x\\), add the opposite pair, set it equal to \\(180\\), solve, then find each angle.",
      formula: {
        label: "Cyclic quadrilateral ABCD",
        latex: "\\angle A + \\angle C = 180^\\circ, \\qquad \\angle B + \\angle D = 180^\\circ",
      },
      authoredExample: {
        prompt:
          "\\(\\square\\)PQRS is cyclic, \\(\\angle P = (3x + 5)^\\circ\\) and \\(\\angle R = (2x + 25)^\\circ\\). Find \\(\\angle P\\) and \\(\\angle R\\).",
        steps: [
          "\\(\\angle P + \\angle R = 180^\\circ\\) ..... opposite angles of a cyclic quadrilateral are supplementary.",
          "\\((3x + 5) + (2x + 25) = 180\\), so \\(5x = 150\\) and \\(x = 30\\).",
          "\\(\\angle P = 95^\\circ\\) and \\(\\angle R = 85^\\circ\\).",
        ],
        answer: "∠P = 95°, ∠R = 85°",
      },
      selfCheckExample: {
        prompt:
          "In cyclic \\(\\square\\)ABCD, \\(\\angle B = 3\\angle D\\). Find \\(\\angle B\\) and \\(\\angle D\\).",
        steps: [
          "\\(\\angle B + \\angle D = 180^\\circ\\), so \\(4\\angle D = 180^\\circ\\).",
          "\\(\\angle D = 45^\\circ\\) and \\(\\angle B = 135^\\circ\\).",
        ],
        answer: "∠B = 135°, ∠D = 45°",
      },
      practiceSet: [
        { prompt: "\\(\\square\\)KLMN is cyclic and \\(\\angle K = 64^\\circ\\). Find \\(\\angle M\\).", answer: "116°" },
        { prompt: "Side DC of cyclic \\(\\square\\)ABCD is produced to E and \\(\\angle BCE = 105^\\circ\\). Find \\(\\angle A\\).", answer: "105°" },
        { prompt: "In cyclic \\(\\square\\)WXYZ, \\(\\angle W = (2y)^\\circ\\) and \\(\\angle Y = (y + 15)^\\circ\\). Find \\(\\angle W\\).", answer: "y = 55, so ∠W = 110° and ∠Y = 70°" },
      ],
      pyqExampleId: "efa9a3ea-c3fc-4bec-ac92-ff6a7fc50b4d",
      traps: [
        {
          title: "Adjacent angles taken as supplementary",
          body: "Only opposite angles of a cyclic quadrilateral add to 180°. Two angles next to each other, such as ∠A and ∠B, have no fixed sum.",
        },
        {
          title: "A ratio set up the wrong way round",
          body: "'Twice ∠A is thrice ∠C' means \\(2\\angle A = 3\\angle C\\), so \\(\\angle A = \\tfrac{3}{2}\\angle C\\), not \\(\\tfrac{2}{3}\\angle C\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-cyclic-proof",
      name: "Proof of the cyclic quadrilateral theorem",
      intuition:
        "Each of two opposite angles is an inscribed angle. Their two intercepted arcs together make the whole circle, so half the sum of the arcs is 180°.",
      definition:
        "- **Given:** \\(\\square\\)ABCD is cyclic. **To prove:** \\(\\angle B + \\angle D = 180^\\circ\\) and \\(\\angle A + \\angle C = 180^\\circ\\).\n" +
        "- Arc ABC is intercepted by the inscribed \\(\\angle ADC\\): \\(m\\angle ADC = \\tfrac{1}{2} m(\\text{arc } ABC)\\) ..... (I), inscribed angle theorem.\n" +
        "- Arc ADC is intercepted by the inscribed \\(\\angle ABC\\): \\(m\\angle ABC = \\tfrac{1}{2} m(\\text{arc } ADC)\\) ..... (II), inscribed angle theorem.\n" +
        "- Adding (I) and (II): \\(m\\angle ADC + m\\angle ABC = \\tfrac{1}{2}[m(\\text{arc } ABC) + m(\\text{arc } ADC)]\\).\n" +
        "- Arc ABC and arc ADC make a complete circle, so the sum is \\(\\tfrac{1}{2} \\times 360^\\circ = 180^\\circ\\).\n" +
        "- Similarly \\(\\angle A + \\angle C = 180^\\circ\\), or use the angle sum \\(360^\\circ\\) of the quadrilateral.",
      formula: {
        label: "The key line",
        latex: "m\\angle ADC + m\\angle ABC = \\tfrac{1}{2} \\times 360^\\circ = 180^\\circ",
      },
      authoredExample: {
        prompt:
          "Side DC of cyclic \\(\\square\\)ABCD is produced to E. Prove that \\(\\angle BCE \\cong \\angle BAD\\).",
        steps: [
          "\\(\\angle BCE + \\angle BCD = 180^\\circ\\) ..... angles in a linear pair (D-C-E).",
          "\\(\\angle BAD + \\angle BCD = 180^\\circ\\) ..... opposite angles of a cyclic quadrilateral.",
          "So \\(\\angle BCE = \\angle BAD\\), that is \\(\\angle BCE \\cong \\angle BAD\\).",
        ],
        answer: "The exterior angle at C equals the interior angle at A",
      },
      selfCheckExample: {
        prompt:
          "Side AB of cyclic \\(\\square\\)ABCD is produced to E, and \\(\\angle CBE = 78^\\circ\\). Find \\(\\angle ADC\\).",
        steps: [
          "\\(\\angle CBE\\) is an exterior angle at B; its adjacent interior angle is \\(\\angle ABC\\), and the angle opposite to that is \\(\\angle ADC\\).",
          "So \\(\\angle ADC = \\angle CBE = 78^\\circ\\).",
        ],
        answer: "∠ADC = 78°",
      },
      practiceSet: [
        { prompt: "In the proof of \\(\\angle B + \\angle D = 180^\\circ\\) for cyclic \\(\\square\\)ABCD, which two arcs make up the complete circle?", answer: "Arc ABC and arc ADC" },
        { prompt: "Give the reason for the step \\(m\\angle ADC = \\tfrac{1}{2} m(\\text{arc } ABC)\\).", answer: "Inscribed angle theorem" },
      ],
      pyqExampleId: "c5f07f87-5a0e-48a6-b7f4-628661987d85",
      traps: [
        {
          title: "Naming the wrong intercepted arc",
          body: "\\(\\angle ADC\\) intercepts arc ABC, the arc that does not contain D. Writing arc ADC at that step breaks the proof.",
        },
        {
          title: "Proving only one pair",
          body: "The theorem is about both pairs of opposite angles. After \\(\\angle B + \\angle D = 180^\\circ\\), write \\(\\angle A + \\angle C = 180^\\circ\\) with its reason.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-converse",
      name: "When is a quadrilateral cyclic?",
      intuition:
        "Every triangle has a circle through its vertices, but a quadrilateral may not. One supplementary pair of opposite angles is enough to be sure that it does.",
      definition:
        "- **Converse of the cyclic quadrilateral theorem:** if a pair of opposite angles of a quadrilateral is supplementary, the quadrilateral is cyclic.\n" +
        "- For every triangle there is a circumcircle; for a quadrilateral there may not be. The converse tells you when there is.\n" +
        "- **Theorem:** if two points on a given line subtend equal angles at two distinct points on the same side of the line, the four points are concyclic.\n" +
        "- Two right angles opposite each other (feet of altitudes, perpendiculars to sides) give a cyclic quadrilateral at once, since \\(90^\\circ + 90^\\circ = 180^\\circ\\).",
      formula: {
        label: "Converse",
        latex: "\\angle A + \\angle C = 180^\\circ \\;\\Rightarrow\\; \\square ABCD \\text{ is cyclic}",
      },
      authoredExample: {
        prompt:
          "In \\(\\square\\)PQRS, \\(\\angle P = 75^\\circ\\), \\(\\angle Q = 85^\\circ\\) and \\(\\angle R = 105^\\circ\\). Is \\(\\square\\)PQRS cyclic?",
        steps: [
          "\\(\\angle S = 360^\\circ - 75^\\circ - 85^\\circ - 105^\\circ = 95^\\circ\\).",
          "\\(\\angle P + \\angle R = 75^\\circ + 105^\\circ = 180^\\circ\\): a pair of opposite angles is supplementary.",
          "So \\(\\square\\)PQRS is cyclic ..... converse of cyclic quadrilateral theorem.",
        ],
        answer: "Yes, it is cyclic",
      },
      selfCheckExample: {
        prompt:
          "In \\(\\triangle ABC\\), altitudes BE and CF meet at H. Show that \\(\\square\\)AFHE is cyclic.",
        steps: [
          "\\(\\angle AFH = 90^\\circ\\) (CF \\(\\perp\\) AB) and \\(\\angle AEH = 90^\\circ\\) (BE \\(\\perp\\) AC).",
          "These are opposite angles of \\(\\square\\)AFHE and their sum is \\(180^\\circ\\).",
          "So \\(\\square\\)AFHE is cyclic ..... converse of cyclic quadrilateral theorem.",
        ],
        answer: "□AFHE is cyclic",
      },
      practiceSet: [
        { prompt: "\\(\\square\\)KLMN has \\(\\angle K = 70^\\circ\\) and \\(\\angle M = 100^\\circ\\). Can it be cyclic?", answer: "No: 70° + 100° = 170°, not 180°" },
        { prompt: "Is every parallelogram cyclic?", answer: "No; only one whose opposite angles are supplementary, that is a rectangle" },
        { prompt: "An isosceles trapezium has base angles of \\(65^\\circ\\). Find its other two angles and say whether it is cyclic.", answer: "115° each; it is cyclic, since 65° + 115° = 180°" },
      ],
      pyqExampleId: "5c9ee5f4-9703-4ec3-85ca-bb92617e55ca",
      traps: [
        {
          title: "Checking a pair of adjacent angles",
          body: "The converse needs a pair of opposite angles adding to 180°. Two adjacent angles adding to 180° only make two sides parallel.",
        },
        {
          title: "Assuming every quadrilateral has a circumcircle",
          body: "Every triangle has one, but a quadrilateral has one only when its opposite angles are supplementary. Prove it before using any circle theorem on the four points.",
        },
      ],
    },
  ],
};
