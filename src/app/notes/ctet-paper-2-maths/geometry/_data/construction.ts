import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_GE_CONSTRUCTION_NOTE: SubtopicNote = {
  subtopicName: "Construction",
  title: "Construction",
  oneLineDefinition:
    "A triangle can be constructed only when its measurements are possible and agree with each other: the sides obey the triangle inequality, the angles add to 180°, and any extra measurement fits the rest.",
  whyItMatters:
    "1 question, from December 2024 (14 Dec): of four sets of measurements, which one gives a triangle that can actually be drawn. One set fails the triangle inequality, one gives equal sides with unequal opposite angles, and one adds an angle that clashes with two sides and the angle between them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mgeco-possible",
      name: "When can a triangle be constructed?",
      intuition:
        "Three well-chosen measurements fix a triangle. A fourth measurement is a test: either it matches the triangle the first three already made, or no such triangle exists.",
      definition:
        "- A triangle is fixed by **three sides** (SSS), **two sides and the angle between them** (SAS), **two angles and the side between them** (ASA), or **a right angle, the hypotenuse and one side** (RHS). These are the congruence rules, read as rules for drawing.\n" +
        "- **Three sides:** possible only if each side is less than the sum of the other two. Sides 2 cm, 5 cm and 7 cm lie flat.\n" +
        "- **Two angles:** possible only if they add up to less than \\(180^\\circ\\).\n" +
        "- **Right triangle:** the hypotenuse must be longer than the other given side.\n" +
        "- **Extra data must agree:** equal sides need equal opposite angles; the longer side must be opposite the larger angle; all three angles must add up to \\(180^\\circ\\).\n" +
        "- In a right triangle with angles \\(30^\\circ\\), \\(60^\\circ\\) and \\(90^\\circ\\), the side opposite the \\(30^\\circ\\) angle is **half the hypotenuse**: two such triangles placed together make an equilateral triangle.",
      formula: {
        label: "The 30°, 60°, 90° triangle",
        latex: "\\text{side opposite } 30^{\\circ} = \\tfrac{1}{2} \\times \\text{hypotenuse}",
        symbols: [
          { symbol: "hypotenuse", meaning: "the side opposite the right angle" },
        ],
      },
      authoredExample: {
        prompt: "For which set of measurements can triangle PQR be constructed?",
        options: [
          "PQ = 4 cm, QR = 5 cm, PR = 10 cm",
          "\\(\\angle P = 100^\\circ\\), \\(\\angle Q = 85^\\circ\\), PQ = 5 cm",
          "PQ = 6 cm, \\(\\angle Q = 90^\\circ\\), PR = 5 cm",
          "PQ = 5 cm, QR = 7 cm, \\(\\angle Q = 60^\\circ\\)",
        ],
        steps: [
          "(A) \\(4+5=9\\) is less than 10, so the sides fail the triangle inequality.",
          "(B) \\(100+85=185\\), more than \\(180^\\circ\\), so the two angles cannot share a triangle.",
          "(C) With \\(\\angle Q = 90^\\circ\\), PR is the hypotenuse, but 5 cm is shorter than the side PQ = 6 cm.",
          "(D) Two sides and the angle between them (SAS) with nothing extra to clash: this triangle can be drawn.",
        ],
        answer: "(D) PQ = 5 cm, QR = 7 cm, ∠Q = 60°",
      },
      selfCheckExample: {
        prompt: "In triangle ABC, \\(\\angle C = 90^\\circ\\), \\(\\angle B = 30^\\circ\\) and AB = 12 cm. What must the length of AC be for the triangle to exist?",
        steps: [
          "AB is opposite the right angle, so it is the hypotenuse.",
          "AC is opposite the \\(30^\\circ\\) angle B, so AC is half of 12 cm.",
        ],
        answer: "AC = 6 cm",
      },
      practiceSet: [
        { prompt: "Can a triangle be drawn with sides 3 cm, 5 cm and 9 cm?", answer: "No, because \\(3+5=8\\) is less than 9." },
        { prompt: "Can a triangle have angles of \\(50^\\circ\\), \\(60^\\circ\\) and \\(80^\\circ\\)?", answer: "No. They add up to \\(190^\\circ\\)." },
        { prompt: "In triangle PQR, PQ = PR and \\(\\angle Q = 40^\\circ\\). What must \\(\\angle R\\) be?", answer: "\\(40^\\circ\\)", method: "Equal sides are opposite equal angles." },
        { prompt: "A right triangle has a hypotenuse of 10 cm and an angle of \\(30^\\circ\\). Find the side opposite the \\(30^\\circ\\) angle.", answer: "5 cm" },
      ],
      pyqExampleId: "536d1e69-d5e1-4b07-875b-ffb3e0f269aa",
      traps: [
        {
          title: "Four measurements can clash",
          body: "When a set gives more than three measurements, three of them already fix the triangle. Test the extra one. If a set gives AC = BC with \\(\\angle C = 100^\\circ\\) and \\(\\angle B = 30^\\circ\\), then \\(\\angle A = 50^\\circ\\), but the equal sides AC and BC need angles B and A to be equal, so the set cannot be drawn. December 2024 set a clash of this kind.",
        },
        {
          title: "The larger side faces the larger angle",
          body: "With AB = 4 cm, BC = 7 cm and \\(\\angle B = 120^\\circ\\), angles A and C share the remaining \\(60^\\circ\\). Angle A faces the longer side BC, so it is larger than angle C and must be more than half of \\(60^\\circ\\), more than \\(30^\\circ\\). A set that also says \\(\\angle A = 30^\\circ\\) cannot be drawn.",
        },
        {
          title: "Equal to the sum lies flat",
          body: "Sides of 4 cm, 6 cm and 10 cm do not make a triangle: \\(4+6=10\\) puts all three on one straight line.",
        },
      ],
    },
  ],
};
