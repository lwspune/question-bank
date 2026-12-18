import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_QE_FACTORISATION_NOTE: SubtopicNote = {
  subtopicName: "Solving a Quadratic Equation by Factorisation",
  title: "Solving by Factorisation, and Word Problems",
  oneLineDefinition:
    "Split the middle term to write the quadratic as a product of two linear factors, then set each factor to zero.",
  whyItMatters:
    "24 questions, two thirds of the chapter. Fifteen are written word problems: consecutive integers whose squares add to a number, a right triangle from its hypotenuse, a field or squares from their area, a train's speed, articles and their cost. The rest are equations to solve, some with surds like √2 and √7.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmqe-factorise",
      name: "Splitting the middle term",
      intuition:
        "If a product of two brackets is zero, one of the brackets must be zero. Splitting the middle term is just a way of finding those two brackets.",
      definition:
        "- Bring the equation to \\(ax^2 + bx + c = 0\\).\n" +
        "- Find two numbers with **product \\(ac\\)** and **sum \\(b\\)**; write \\(bx\\) as their sum.\n" +
        "- Group in pairs, take out common factors, and get \\((px + q)(rx + s) = 0\\).\n" +
        "- Set each factor to 0: \\(x = -\\dfrac{q}{p}\\) or \\(x = -\\dfrac{s}{r}\\).\n" +
        "- **With surds:** the two numbers may contain the surd, as in \\(2\\sqrt{7}\\) and \\(-\\sqrt{7}\\), whose product is \\(-14\\).\n" +
        "- **No x term:** \\(x^2 = k\\) gives \\(x = \\pm\\sqrt{k}\\). Equations like \\(\\dfrac{1}{x^2 + 6} = \\dfrac{1}{10}\\) or \\(\\dfrac{8}{x} = \\dfrac{x}{8}\\) become \\(x^2 = k\\) after cross-multiplying.",
      formula: {
        label: "Two numbers: product ac, sum b",
        latex: "x^2 + 7x + 10 = x^2 + 5x + 2x + 10 = (x + 5)(x + 2)",
      },
      authoredExample: {
        prompt: "Solve \\(6x^2 - x - 2 = 0\\).",
        steps: [
          "\\(ac = -12\\), \\(b = -1\\): the numbers are \\(-4\\) and \\(3\\).",
          "\\(6x^2 - 4x + 3x - 2 = 2x(3x - 2) + 1(3x - 2) = (3x - 2)(2x + 1)\\).",
          "\\(3x - 2 = 0\\) or \\(2x + 1 = 0\\).",
        ],
        answer: "\\(x = \\dfrac{2}{3}\\) or \\(x = -\\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\sqrt{3}x^2 + 10x + 7\\sqrt{3} = 0\\).",
        steps: [
          "\\(ac = \\sqrt{3} \\times 7\\sqrt{3} = 21\\), \\(b = 10\\): the numbers are 7 and 3.",
          "\\(\\sqrt{3}x^2 + 7x + 3x + 7\\sqrt{3} = x(\\sqrt{3}x + 7) + \\sqrt{3}(\\sqrt{3}x + 7)\\), since \\(3x = \\sqrt{3} \\cdot \\sqrt{3}x\\).",
          "\\((\\sqrt{3}x + 7)(x + \\sqrt{3}) = 0\\).",
        ],
        answer: "\\(x = -\\dfrac{7}{\\sqrt{3}}\\) or \\(x = -\\sqrt{3}\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(x^2 - 7x + 12 = 0\\).", answer: "3 and 4" },
        { prompt: "Solve \\(2x^2 + x - 6 = 0\\).", answer: "\\(\\dfrac{3}{2}\\) and \\(-2\\)" },
        { prompt: "Solve \\(\\dfrac{1}{x^2 + 2} = \\dfrac{1}{18}\\).", answer: "\\(\\pm 4\\)" },
      ],
      pyqExampleId: "c83e214c-e5ca-465a-bef0-28a353f402ce",
      traps: [
        {
          title: "Forgetting the negative square root",
          body: "x² = 64 gives x = 8 and x = −8. Write ± unless the question allows only positive values.",
        },
        {
          title: "Wrong signs for the two numbers",
          body: "When ac is negative, the two numbers have opposite signs; when it is positive and b is negative, both are negative. Check product and sum before splitting.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmqe-word",
      name: "Word problems that lead to a quadratic",
      intuition:
        "Most of these questions have a single unknown hidden in two quantities, such as a base and an altitude 7 cm shorter. Write one in terms of the other, put both into the fact you are given, and the quadratic appears.",
      definition:
        "- **Consecutive integers:** \\(x, x + 1\\); **consecutive odd or even integers:** \\(x, x + 2\\).\n" +
        "- **Right triangle:** base \\(x\\), altitude \\(x - k\\); use \\(x^2 + (x - k)^2 = \\text{hypotenuse}^2\\).\n" +
        "- **Rectangle:** length in terms of breadth; area = length × breadth.\n" +
        "- **Speed:** time = distance ÷ speed; \"3 hours more at 8 km/h less\" gives \\(\\dfrac{d}{x - 8} - \\dfrac{d}{x} = 3\\).\n" +
        "- **Cost:** total cost = number of articles × cost of each.\n" +
        "- Solve, then **reject** a negative length, speed or count, and answer every quantity asked for.",
      formula: {
        label: "Right triangle from its hypotenuse",
        latex: "x^2 + (x - k)^2 = h^2",
      },
      authoredExample: {
        prompt: "The altitude of a right triangle is 14 cm less than its base, and the hypotenuse is 26 cm. Find the base and altitude.",
        steps: [
          "\\(x^2 + (x - 14)^2 = 26^2\\), so \\(2x^2 - 28x + 196 = 676\\).",
          "\\(x^2 - 14x - 240 = 0\\), that is \\((x - 24)(x + 10) = 0\\).",
          "\\(x = 24\\) (a length cannot be \\(-10\\)); altitude \\(= 24 - 14 = 10\\).",
          "Check: \\(24^2 + 10^2 = 576 + 100 = 676\\).",
        ],
        answer: "Base 24 cm, altitude 10 cm",
      },
      practiceSet: [
        { prompt: "Find two consecutive positive integers whose squares add up to 313.", answer: "12 and 13" },
        { prompt: "The length of a rectangle is 3 m more than its breadth and its area is 108 m². Find its sides.", answer: "Breadth 9 m, length 12 m" },
        { prompt: "A car covers 360 km. At 10 km/h less it would take 3 hours more. Find its speed.", answer: "40 km/h" },
      ],
      pyqExampleId: "5c9e3be0-a001-459b-9b1f-b2efd65b7e78",
      traps: [
        {
          title: "Keeping the negative root",
          body: "A side, a speed or a number of articles cannot be negative. Say why you reject that root, then use the positive one.",
        },
        {
          title: "Answering only x",
          body: "If the question asks for both sides, both numbers, or the number of articles and the cost of each, give every one of them.",
        },
      ],
    },
  ],
};
