import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_AR_SECTOR_NOTE: SubtopicNote = {
  subtopicName: "Area of a Sector",
  title: "Arc Length and Area of a Sector",
  oneLineDefinition:
    "A sector of angle θ is the fraction θ/360 of the whole circle, so its arc is θ/360 of the circumference and its area is θ/360 of πr².",
  whyItMatters:
    "24 questions, the busiest page of the chapter. Most are one-mark MCQs: the arc length or sector area for a given radius and angle, a quadrant, or which formula is right. The written ones ask the same with working, and one finds the area between two arcs of concentric circles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmar-arc-length",
      name: "Length of an arc",
      intuition:
        "Go round the whole circle and you cover 360° and 2πr. An arc of θ° is that same journey cut down in the ratio θ to 360.",
      definition:
        "- Arc length \\(l = \\dfrac{\\theta}{360^\\circ} \\times 2\\pi r\\).\n" +
        "- Simplify the fraction first: \\(30^\\circ\\) is \\(\\tfrac{1}{12}\\), \\(60^\\circ\\) is \\(\\tfrac{1}{6}\\), \\(90^\\circ\\) is \\(\\tfrac{1}{4}\\), \\(120^\\circ\\) is \\(\\tfrac{1}{3}\\).\n" +
        "- With \\(\\pi = \\tfrac{22}{7}\\), radii that are multiples of 7 cancel neatly; otherwise leave the answer in \\(\\pi\\).\n" +
        "- The **perimeter** of a sector is \\(l + 2r\\), not just the arc.",
      formula: {
        label: "Arc length",
        latex: "l = \\frac{\\theta}{360^\\circ} \\times 2\\pi r",
      },
      authoredExample: {
        prompt: "Find the length of the arc of a circle of radius 35 cm that subtends \\(72^\\circ\\) at the centre.",
        steps: [
          "\\(\\dfrac{72}{360} = \\dfrac{1}{5}\\).",
          "\\(l = \\dfrac{1}{5} \\times 2 \\times \\dfrac{22}{7} \\times 35 = \\dfrac{1}{5} \\times 220\\).",
        ],
        answer: "44 cm",
      },
      selfCheckExample: {
        prompt: "An arc of a circle of radius 9 cm subtends \\(40^\\circ\\) at the centre. Find its length in terms of \\(\\pi\\).",
        steps: [
          "\\(\\dfrac{40}{360} = \\dfrac{1}{9}\\).",
          "\\(l = \\dfrac{1}{9} \\times 18\\pi\\).",
        ],
        answer: "\\(2\\pi\\) cm",
      },
      practiceSet: [
        { prompt: "Radius 12 cm, angle \\(150^\\circ\\). Arc length?", answer: "\\(10\\pi\\) cm" },
        { prompt: "Radius 6 cm, angle \\(120^\\circ\\). Arc length?", answer: "\\(4\\pi\\) cm" },
        { prompt: "Perimeter of a semicircular plate of radius 7 cm?", answer: "22 + 14 = 36 cm" },
      ],
      pyqExampleId: "82c99e9c-84b2-419b-aae7-b04703d0eb6b",
      traps: [
        {
          title: "Using πr² for an arc",
          body: "An arc is a length, so it comes from 2πr. An answer in cm² for an arc means the area formula was used.",
        },
        {
          title: "Forgetting the 2 in 2πr",
          body: "One option is nearly always half the right arc. That is the πr version; the circumference is 2πr.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmar-sector-area",
      name: "Area of a sector",
      intuition:
        "A sector is a slice of the circle, like a slice of a round cake. Its share of the area is its share of the 360°.",
      definition:
        "- Area of a sector \\(= \\dfrac{\\theta}{360^\\circ} \\times \\pi r^2\\). The same thing written as \\(\\dfrac{\\theta}{720^\\circ} \\times 2\\pi r^2\\) is also correct.\n" +
        "- A **quadrant** is \\(\\theta = 90^\\circ\\): area \\(\\tfrac{1}{4}\\pi r^2\\).\n" +
        "- If the arc length l is known: area \\(= \\tfrac{1}{2} l r\\).\n" +
        "- **Between two concentric arcs** with the same angle: \\(\\dfrac{\\theta}{360^\\circ} \\times \\pi (R^2 - r^2)\\).",
      formula: {
        label: "Sector area",
        latex: "A = \\frac{\\theta}{360^\\circ} \\times \\pi r^2",
      },
      authoredExample: {
        prompt: "Find the area of a sector of angle \\(75^\\circ\\) in a circle of radius 12 cm.",
        steps: [
          "\\(\\dfrac{75}{360} = \\dfrac{5}{24}\\).",
          "\\(A = \\dfrac{5}{24} \\times 144\\pi = 30\\pi\\).",
        ],
        answer: "\\(30\\pi\\) cm², about 94.2 cm²",
      },
      selfCheckExample: {
        prompt: "Find the area of a sector of angle \\(45^\\circ\\) in a circle of radius 14 cm.",
        steps: [
          "\\(\\dfrac{45}{360} = \\dfrac{1}{8}\\).",
          "\\(A = \\dfrac{1}{8} \\times \\dfrac{22}{7} \\times 196 = \\dfrac{616}{8}\\).",
        ],
        answer: "77 cm²",
      },
      practiceSet: [
        { prompt: "Area of a quadrant of radius 14 cm?", answer: "154 cm²" },
        { prompt: "Radius 10 cm, angle \\(72^\\circ\\). Sector area?", answer: "\\(20\\pi\\) cm²" },
        { prompt: "A sector has arc 22 cm and radius 10 cm. Its area?", answer: "\\(\\tfrac{1}{2} \\times 22 \\times 10 = 110\\) cm²" },
        { prompt: "Concentric circles of radii 10 cm and 4 cm; the region between them inside a \\(90^\\circ\\) angle at the centre. Area?", answer: "\\(\\tfrac{1}{4}\\pi(100 - 16) = 21\\pi\\) cm²" },
      ],
      pyqExampleId: "bcd4d814-6a1f-42b1-aff8-7a5b78992d81",
      traps: [
        {
          title: "Squaring the diameter",
          body: "Check whether the question gives the radius or the diameter. πr² uses the radius; squaring a diameter makes the area four times too big.",
        },
      ],
    },
  ],
};
