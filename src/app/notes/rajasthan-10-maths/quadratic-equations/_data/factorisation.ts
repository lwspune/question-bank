import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_QE_FACTORISATION_NOTE: SubtopicNote = {
  subtopicName: "Solving a Quadratic Equation by Factorisation",
  title: "Factorisation and Word Problems",
  oneLineDefinition:
    "Split the middle term so the quadratic becomes a product of two linear factors, then set each factor equal to zero to get the two roots.",
  whyItMatters:
    "6 questions, all written word problems with an OR, one every year from 2024 to 2026. In 2024 (4 marks) a right triangle's sides from its hypotenuse, or two consecutive integers from the sum of their squares. In 2025 (4 marks) two numbers from the difference of their squares, with the same sum of squares problem as the OR. In 2026 (3 marks) two consecutive integers from their product, or a park's length and breadth from its area.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmqe-split",
      name: "Splitting the middle term",
      intuition:
        "If a product of two numbers is zero, one of them must be zero. So once the quadratic is written as (one bracket) × (another bracket) = 0, each bracket gives one root.",
      definition:
        "- Write the equation as \\(ax^2 + bx + c = 0\\), everything on one side.\n" +
        "- Find two numbers whose **product is \\(ac\\)** and whose **sum is \\(b\\)**.\n" +
        "- Split \\(bx\\) into those two terms, group in pairs and take out the common factor.\n" +
        "- Set **each factor equal to zero** and solve.\n" +
        "- Product negative: the two numbers have opposite signs. Product positive: same sign, the sign of \\(b\\).",
      formula: {
        label: "Splitting the middle term",
        latex: "ax^2 + bx + c = 0, \\quad p + q = b, \\quad pq = ac",
      },
      authoredExample: {
        prompt: "Solve by factorisation: \\(2x^2 - 5x - 12 = 0\\).",
        steps: [
          "\\(ac = 2 \\times (-12) = -24\\). Two numbers with product \\(-24\\) and sum \\(-5\\): \\(-8\\) and \\(3\\).",
          "\\(2x^2 - 8x + 3x - 12 = 0\\), so \\(2x(x - 4) + 3(x - 4) = 0\\).",
          "\\((2x + 3)(x - 4) = 0\\), so \\(x = 4\\) or \\(x = -\\dfrac{3}{2}\\).",
        ],
        answer: "\\(x = 4, -\\dfrac{3}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Solve: \\(x^2 - 13x + 42 = 0\\).",
        steps: [
          "Product 42, sum \\(-13\\): \\(-6\\) and \\(-7\\).",
          "\\((x - 6)(x - 7) = 0\\), so \\(x = 6\\) or \\(x = 7\\).",
        ],
        answer: "\\(x = 6, 7\\)",
      },
      practiceSet: [
        { prompt: "Solve by factorisation: \\(3x^2 + 10x + 8 = 0\\).", answer: "\\((3x + 4)(x + 2) = 0\\): \\(x = -2, -\\dfrac{4}{3}\\)" },
        { prompt: "Solve by factorisation: \\(4x^2 - 4x - 3 = 0\\).", answer: "\\((2x + 1)(2x - 3) = 0\\): \\(x = \\dfrac{3}{2}, -\\dfrac{1}{2}\\)" },
      ],
      traps: [
        {
          title: "The product taken as c instead of ac",
          body: "For \\(2x^2 - 5x - 12\\) the two numbers multiply to \\(ac = -24\\), not to \\(-12\\). Using \\(c\\) alone works only when \\(a = 1\\).",
        },
        {
          title: "Only one root written",
          body: "A quadratic equation has two roots. Set both factors equal to zero and write both, then decide which one the question can use.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmqe-numbers",
      name: "Word problems on numbers and integers",
      intuition:
        "Call one number x and write the other in terms of x: the next integer is x + 1, a number that adds up with it to 27 is 27 − x. The condition then becomes one quadratic in x.",
      definition:
        "- **Let** the smaller number be \\(x\\). Consecutive integers: \\(x\\) and \\(x + 1\\). Consecutive odd or even integers: \\(x\\) and \\(x + 2\\).\n" +
        "- Turn the condition into an equation: a product is \\(x(x + 1)\\); a sum of squares is \\(x^2 + (x + 1)^2\\).\n" +
        "- Bring it to \\(ax^2 + bx + c = 0\\), divide by a common factor if there is one, and factorise.\n" +
        "- **Reject** a root that breaks the question (a negative value when the numbers are positive). If nothing rules a root out, keep both.\n" +
        "- Write **both numbers** in the answer and check them in the condition.",
      formula: {
        label: "Two consecutive integers",
        latex: "x \\text{ and } x + 1",
      },
      authoredExample: {
        prompt: "Two numbers add up to 27 and their product is 182. Find the numbers.",
        steps: [
          "Let one number be \\(x\\); the other is \\(27 - x\\). Then \\(x(27 - x) = 182\\).",
          "\\(27x - x^2 = 182\\), so \\(x^2 - 27x + 182 = 0\\).",
          "Product 182, sum \\(-27\\): \\(-13\\) and \\(-14\\). So \\((x - 13)(x - 14) = 0\\).",
          "\\(x = 13\\) gives the other as 14, and \\(x = 14\\) gives 13. Check: \\(13 \\times 14 = 182\\).",
        ],
        answer: "13 and 14",
      },
      selfCheckExample: {
        prompt: "The sum of a number and its reciprocal is \\(\\dfrac{10}{3}\\). Find the number.",
        steps: [
          "\\(x + \\dfrac{1}{x} = \\dfrac{10}{3}\\). Multiply by \\(3x\\): \\(3x^2 + 3 = 10x\\), so \\(3x^2 - 10x + 3 = 0\\).",
          "Product 9, sum \\(-10\\): \\(-9\\) and \\(-1\\). \\(3x^2 - 9x - x + 3 = 0\\), so \\((3x - 1)(x - 3) = 0\\).",
          "\\(x = 3\\) or \\(x = \\dfrac{1}{3}\\). Check: \\(3 + \\dfrac{1}{3} = \\dfrac{10}{3}\\).",
        ],
        answer: "3 or \\(\\dfrac{1}{3}\\)",
      },
      practiceSet: [
        { prompt: "The squares of two consecutive positive even integers add up to 340. Find them.", answer: "\\(x^2 + (x + 2)^2 = 340\\) gives \\(x^2 + 2x - 168 = 0\\), so \\(x = 12\\): 12 and 14" },
        { prompt: "A number added to its square gives 210. Find the number.", answer: "\\(x^2 + x - 210 = 0\\), \\((x + 15)(x - 14) = 0\\): 14 or \\(-15\\)" },
      ],
      pyqExampleId: "e3c2a23c-bd62-4946-a8d8-2e9f2d208f6b",
      traps: [
        {
          title: "A negative root kept when the numbers are positive",
          body: "When the question says positive integers, a root such as \\(-15\\) is rejected, and you should say why in one line.",
        },
        {
          title: "A root thrown away without a reason",
          body: "If the question does not say positive, both roots may be answers. A difference of squares problem can give a smaller number of 12 or \\(-12\\).",
        },
        {
          title: "Only x written as the answer",
          body: "Finding \\(x\\) gives the smaller number. The question asks for both, so add 1 (or 2) and write the pair.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmqe-shapes",
      name: "Word problems on rectangles and right triangles",
      intuition:
        "A length and a breadth tied together by \"5 m more than\" leave only one unknown. The area formula, or Pythagoras for a right triangle, then gives a quadratic in that one unknown.",
      definition:
        "- **Let** the shorter side be \\(x\\) and write the other from the words: \\(x + 15\\), \\(x - 7\\) and so on.\n" +
        "- Rectangle: area \\(=\\) length \\(\\times\\) breadth; perimeter \\(= 2(l + b)\\).\n" +
        "- Triangle: area \\(= \\dfrac{1}{2} \\times\\) base \\(\\times\\) height.\n" +
        "- Right triangle: \\(\\text{base}^2 + \\text{altitude}^2 = \\text{hypotenuse}^2\\).\n" +
        "- A length cannot be negative: reject that root, then give **every side asked for**, with units.",
      formula: {
        label: "Right triangle",
        latex: "x^2 + (x + d)^2 = h^2",
      },
      authoredExample: {
        prompt: "The hypotenuse of a right triangle is 10 cm, and one of the other sides is 2 cm longer than the third. Find those two sides.",
        steps: [
          "Let the shorter side be \\(x\\) cm; the other is \\(x + 2\\) cm. Then \\(x^2 + (x + 2)^2 = 100\\).",
          "\\(2x^2 + 4x - 96 = 0\\), so \\(x^2 + 2x - 48 = 0\\).",
          "\\((x + 8)(x - 6) = 0\\). A side cannot be \\(-8\\), so \\(x = 6\\).",
          "The sides are 6 cm and 8 cm. Check: \\(36 + 64 = 100\\).",
        ],
        answer: "6 cm and 8 cm",
      },
      selfCheckExample: {
        prompt: "A rectangular field has a perimeter of 54 m and an area of 180 m². Find its length and breadth.",
        steps: [
          "\\(l + b = 27\\), so let the breadth be \\(x\\) and the length \\(27 - x\\). Then \\(x(27 - x) = 180\\).",
          "\\(x^2 - 27x + 180 = 0\\), so \\((x - 12)(x - 15) = 0\\).",
          "The breadth is the smaller value, 12 m, and the length is 15 m. Check: \\(12 \\times 15 = 180\\).",
        ],
        answer: "Length 15 m, breadth 12 m",
      },
      practiceSet: [
        { prompt: "The base of a triangle is 4 cm more than its height, and its area is 48 cm². Find the base and the height.", answer: "\\(\\dfrac{1}{2}x(x + 4) = 48\\) gives \\(x^2 + 4x - 96 = 0\\), so the height is 8 cm and the base 12 cm" },
        { prompt: "One side of a right triangle is 3 cm shorter than the other, and the hypotenuse is 15 cm. Find the two sides.", answer: "\\(x^2 + (x - 3)^2 = 225\\) gives \\(x^2 - 3x - 108 = 0\\), so the sides are 12 cm and 9 cm" },
      ],
      pyqExampleId: "9e4fdd40-7181-4d86-b342-b535905e0c1b",
      traps: [
        {
          title: "The bracket squared wrongly",
          body: "\\((x + 2)^2 = x^2 + 4x + 4\\), not \\(x^2 + 4\\). The middle term \\(2 \\times x \\times 2\\) is the one most often lost.",
        },
        {
          title: "The half left out of a triangle's area",
          body: "A triangle's area is half of base times height. Without the half the equation doubles the area and every root comes out wrong.",
        },
        {
          title: "One dimension given",
          body: "\"Find the dimensions\" asks for both the length and the breadth. Put the root back to get the second side and write both with units.",
        },
      ],
    },
  ],
};
