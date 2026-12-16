import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_TR_PYTHAGORAS_NOTE: SubtopicNote = {
  subtopicName: "Pythagoras Theorem",
  title: "Pythagoras Theorem",
  oneLineDefinition:
    "In a right-angled triangle, the square of the longest side (the hypotenuse) equals the sum of the squares of the other two sides.",
  whyItMatters:
    "Six of the chapter's 14 questions are on this page. Three find a missing side (two sides of 9 cm and 40 cm, a walk north then west, a ladder against a wall), one asks which set of sides cannot make a right triangle, and two find a height (the altitude of an equilateral triangle, and the perpendicular to the longest side of a 45, 60, 75 triangle).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9trpy-hypotenuse",
      name: "Finding a side with Pythagoras",
      intuition:
        "Draw squares on the three sides of a right triangle. The two smaller squares together fill exactly the big square on the longest side. So whenever a right angle hides in a problem (a ladder on a wall, a walk north then west, the diagonal of a rectangle), you can find the third side from the other two.",
      definition:
        "- The **hypotenuse** is the side opposite the right angle. It is always the **longest** side.\n" +
        "- **Hypotenuse² = base² + height²**.\n" +
        "- For a **shorter side**, subtract: **side² = hypotenuse² − other side²**.\n" +
        "- A **ladder** against a wall, the wall and the ground make a right triangle, with the ladder as the hypotenuse.\n" +
        "- A walk **north then west** (or any two directions at right angles) ends at the hypotenuse's distance from the start.\n" +
        "- Common sets (triplets): **3, 4, 5 · 5, 12, 13 · 8, 15, 17 · 7, 24, 25 · 9, 40, 41**, and their multiples such as 6, 8, 10.",
      formula: {
        label: "Pythagoras theorem",
        latex: "c^2 = a^2 + b^2",
        symbols: [
          { symbol: "c", meaning: "the hypotenuse, opposite the right angle" },
          { symbol: "a, b", meaning: "the two sides that make the right angle" },
        ],
      },
      authoredExample: {
        prompt: "A boy walks 8 km east and then 15 km north. How far is he from his starting point?",
        steps: [
          "East and north are at right angles, so the straight path back is the hypotenuse.",
          "Distance \\(= \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17\\) km.",
        ],
        answer: "17 km",
      },
      selfCheckExample: {
        prompt: "The two sides that make the right angle of a triangle are 7 cm and 24 cm. Find the hypotenuse.",
        steps: ["\\(\\sqrt{49 + 576} = \\sqrt{625}\\)."],
        answer: "25 cm",
      },
      practiceSet: [
        { prompt: "A 13 m ladder leans against a wall with its foot 5 m from the wall. How high up the wall does it reach?", answer: "√(169 − 25) = √144 = 12 m" },
        { prompt: "Find the diagonal of a rectangle 6 cm long and 8 cm wide.", answer: "√(36 + 64) = 10 cm" },
        { prompt: "The hypotenuse of a right triangle is 26 cm and one side is 10 cm. Find the third side.", answer: "√(676 − 100) = √576 = 24 cm" },
        { prompt: "Find the diagonal of a square of side 5 cm.", answer: "√(25 + 25) = 5√2 cm" },
      ],
      pyqExampleId: "b210b6fc-8b22-4268-af68-23b94d545a08",
      traps: [
        {
          title: "Adding when a shorter side is asked",
          body: "If the hypotenuse is 17 and one side is 8, the other side is √(289 − 64) = 15. Adding the squares would give a side longer than the hypotenuse.",
        },
        {
          title: "Adding the two walks",
          body: "A walk of 8 km east and 15 km north covers 23 km, but the straight distance back is only 17 km. The question about returning in a straight line wants the hypotenuse.",
        },
        {
          title: "Taking the ladder as the height",
          body: "The ladder leans, so it is the hypotenuse. The height up the wall is the shorter side found by subtracting.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9trpy-converse",
      name: "Testing for a right triangle",
      intuition:
        "Pythagoras works backwards too. Square the two shorter sides and add them. If you get exactly the square of the longest side, the triangle has a right angle, and the right angle sits opposite that longest side.",
      definition:
        "- Put the sides in order and call the longest one c.\n" +
        "- If **a² + b² = c²**, the triangle is right-angled, with the right angle **opposite c**.\n" +
        "- If a² + b² is **more** than c², the largest angle is **acute**; if it is **less**, the largest angle is **obtuse**.\n" +
        "- Any multiple of a triplet is also a triplet: 3, 4, 5 gives 9, 12, 15 and 15, 20, 25.",
      formula: {
        label: "Right-angle test",
        latex: "a^2 + b^2 = c^2 \\Rightarrow \\text{right angle opposite } c",
        symbols: [
          { symbol: "c", meaning: "the longest side" },
          { symbol: "a, b", meaning: "the two shorter sides" },
        ],
      },
      authoredExample: {
        prompt: "Which of the sets 8, 15, 17 and 7, 9, 12 can be the sides of a right triangle?",
        steps: [
          "8, 15, 17: \\(8^2 + 15^2 = 64 + 225 = 289 = 17^2\\). Right-angled.",
          "7, 9, 12: \\(7^2 + 9^2 = 49 + 81 = 130\\), but \\(12^2 = 144\\). Not right-angled (130 is less, so the largest angle is obtuse).",
        ],
        answer: "Only 8, 15, 17",
      },
      selfCheckExample: {
        prompt: "Can 20 cm, 21 cm and 29 cm be the sides of a right triangle?",
        steps: ["\\(400 + 441 = 841\\), and \\(29^2 = 841\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Can 10 cm, 24 cm and 26 cm be the sides of a right triangle?", answer: "Yes: 100 + 576 = 676 = 26²" },
        { prompt: "Can 4 cm, 5 cm and 6 cm be the sides of a right triangle?", answer: "No: 16 + 25 = 41, but 6² = 36" },
        { prompt: "The sides of a triangle are 12 cm, 35 cm and 37 cm. Where is its right angle?", answer: "144 + 1225 = 1369 = 37², so opposite the 37 cm side" },
        { prompt: "Find k if 11, k and 61 are the sides of a right triangle with 61 the longest.", answer: "k² = 3721 − 121 = 3600, so k = 60" },
      ],
      pyqExampleId: "faf44a30-d4a5-4377-8de1-917c06513143",
      traps: [
        {
          title: "Squaring the wrong pair",
          body: "Always add the squares of the two SHORTER sides and compare with the square of the longest. Adding the longest side's square into the sum proves nothing.",
        },
        {
          title: "Adding the sides instead of their squares",
          body: "For 8, 15, 17 the test is 64 + 225 = 289 = 17², not 8 + 15. Two sides of a triangle always add up to more than the third side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9trpy-height",
      name: "Heights in a triangle",
      intuition:
        "A height (altitude) drops straight down from a corner to the opposite side, making two right angles. In an equilateral or isosceles triangle it cuts the base exactly in half, so Pythagoras gives the height. In any triangle, the area is half of base times height, so if you know the area you can find the height to any side.",
      definition:
        "- In an **equilateral triangle of side a**, the altitude cuts the base into halves of a ÷ 2, so the altitude is **(√3 ÷ 2) × a**.\n" +
        "- Its area is **(√3 ÷ 4) × a²**.\n" +
        "- In an **isosceles triangle**, the altitude to the base also cuts the base in half.\n" +
        "- **Area = ½ × base × height**, so the height to a side = **2 × area ÷ that side**.\n" +
        "- In a **right triangle**, the area is ½ × the two shorter sides, so the height to the hypotenuse = **(a × b) ÷ c**.",
      formula: {
        label: "Altitude and area",
        latex: "h = \\frac{\\sqrt{3}}{2}a \\qquad A = \\frac{\\sqrt{3}}{4}a^2 \\qquad h = \\frac{2 \\times \\text{area}}{\\text{base}} \\qquad h_{\\text{hyp}} = \\frac{ab}{c}",
        symbols: [
          { symbol: "a", meaning: "side of the equilateral triangle" },
          { symbol: "h", meaning: "the height (altitude)" },
          { symbol: "a, b, c", meaning: "in the last formula, the sides of a right triangle, c the hypotenuse" },
        ],
      },
      authoredExample: {
        prompt: "The sides of a triangle are 9 cm, 12 cm and 15 cm. Find the length of the perpendicular from the opposite corner to the 15 cm side.",
        steps: [
          "\\(9^2 + 12^2 = 81 + 144 = 225 = 15^2\\), so the triangle is right-angled, with the right angle opposite the 15 cm side.",
          "Area \\(= \\frac{1}{2} \\times 9 \\times 12 = 54\\) cm².",
          "Height to the 15 cm side \\(= \\frac{2 \\times 54}{15} = 7.2\\) cm.",
        ],
        answer: "7.2 cm",
      },
      selfCheckExample: {
        prompt: "Find the height of an equilateral triangle of side 6 cm.",
        steps: ["Half the base is 3 cm, so the height is \\(\\sqrt{36 - 9} = \\sqrt{27}\\)."],
        answer: "3√3 cm",
      },
      practiceSet: [
        { prompt: "An isosceles triangle has two equal sides of 10 cm and a base of 12 cm. Find its height to the base.", answer: "√(100 − 36) = 8 cm" },
        { prompt: "The height of an equilateral triangle is 5√3 cm. Find its side.", answer: "(√3 ÷ 2) × a = 5√3, so a = 10 cm" },
        { prompt: "A right triangle has sides 7 cm, 24 cm and 25 cm. Find the perpendicular from the right angle to the 25 cm side.", answer: "(7 × 24) ÷ 25 = 6.72 cm" },
        { prompt: "Find the area of an equilateral triangle of side 4 cm.", answer: "(√3 ÷ 4) × 16 = 4√3 cm²" },
      ],
      pyqExampleId: "f55b550b-e87f-4fca-a799-650ccc2cc827",
      traps: [
        {
          title: "Mixing up the altitude and the area",
          body: "The altitude of an equilateral triangle is (√3 ÷ 2) × a, a length. The area is (√3 ÷ 4) × a², with a square. Check whether the question wants a length or an area.",
        },
        {
          title: "Using the whole base in Pythagoras",
          body: "The altitude of an equilateral or isosceles triangle cuts the base in half. Use half the base, not the whole base, as the short side.",
        },
        {
          title: "Dividing the area by the base",
          body: "Area = ½ × base × height, so the height is 2 × area ÷ base. Area ÷ base gives only half the height.",
        },
      ],
    },
  ],
};
