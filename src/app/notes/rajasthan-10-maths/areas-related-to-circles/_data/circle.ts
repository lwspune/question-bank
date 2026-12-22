import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_AR_CIRCLE_NOTE: SubtopicNote = {
  subtopicName: "Perimeter and Area of a Circle",
  title: "Perimeter and Area of a Circle: Circumference and πr²",
  oneLineDefinition:
    "The distance round a circle is its circumference, 2πr, and the space it covers is its area, πr²; every sector result in this chapter is a fraction of these two.",
  whyItMatters:
    "1 question, a 2023 MCQ that gave the radius and asked for the circumference. The same two formulas sit inside every arc and sector sum on the next page, so a slip here costs marks there too.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmar-circle-formulas",
      name: "Circumference and area of a circle",
      intuition:
        "Wrap a thread once round a round lid and straighten it. Its length is always a little over three times the width of the lid. That fixed ratio is π, so the distance round is π times the diameter, which is 2πr. The area grows with the square of the radius: double the radius and the circle covers four times the space.",
      definition:
        "- **Circumference** (perimeter of a circle): \\(C = 2\\pi r = \\pi d\\), where d is the diameter.\n" +
        "- **Area** of a circle: \\(A = \\pi r^2\\).\n" +
        "- \\(\\pi\\) is the same for every circle. Use \\(\\pi = \\dfrac{22}{7}\\) when the radius is a multiple of 7 or of 3.5, and \\(\\pi = 3.14\\) when the question says so.\n" +
        "- Circumference is a **length** (cm, m). Area is in **square units** (cm², m²).\n" +
        "- If the question gives the diameter, halve it first: both formulas use the radius.",
      formula: {
        label: "Circle of radius r",
        latex: "C = 2\\pi r, \\qquad A = \\pi r^2",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
          { symbol: "\\(C\\)", meaning: "circumference, the distance round the circle" },
          { symbol: "\\(A\\)", meaning: "area enclosed by the circle" },
        ],
      },
      authoredExample: {
        prompt: "A circular table top has radius 10.5 cm. Find its circumference and its area. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Circumference \\(C = 2\\pi r = 2 \\times \\dfrac{22}{7} \\times 10.5 = 44 \\times 1.5 = 66\\) cm.",
          "Area \\(A = \\pi r^2 = \\dfrac{22}{7} \\times 10.5 \\times 10.5 = 33 \\times 10.5 = 346.5\\) cm².",
        ],
        answer: "Circumference 66 cm, area 346.5 cm²",
      },
      selfCheckExample: {
        prompt: "A bangle has a diameter of 35 mm. Find the length of its edge. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "\\(C = \\pi d = \\dfrac{22}{7} \\times 35\\).",
        ],
        answer: "110 mm",
      },
      practiceSet: [
        {
          prompt: "Find the area of a circle of radius 4.2 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
          answer: "\\(\\dfrac{22}{7} \\times 4.2 \\times 4.2 = 13.2 \\times 4.2 = 55.44\\) cm²",
        },
        {
          prompt: "A circular track has radius 50 m. Find its circumference. (Use \\(\\pi = 3.14\\).)",
          answer: "\\(2 \\times 3.14 \\times 50 = 314\\) m",
        },
      ],
      pyqExampleId: "96341416-66e3-4081-89c1-91122c04b32c",
      traps: [
        {
          title: "Putting the diameter into the formula",
          body: "Both formulas use the radius. A question that gives the diameter wants you to halve it first, or to use \\(C = \\pi d\\) for the circumference only.",
        },
        {
          title: "Mixing up 2πr and πr²",
          body: "2πr is a length, the distance round. πr² is an area, the space inside. A circumference answer has a plain unit (cm); an area answer has a square unit (cm²).",
        },
      ],
    },
  ],
};
