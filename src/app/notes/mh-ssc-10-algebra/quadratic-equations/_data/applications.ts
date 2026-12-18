import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_QE_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Word Problems and Applications",
  title: "Word Problems on Quadratic Equations",
  oneLineDefinition:
    "A word problem becomes a quadratic equation in one unknown; solve it, keep only the root the situation allows, and say why the other root is rejected.",
  whyItMatters:
    "27 questions, ten of them from board papers, nine of those as long problems in Q4 or Q5 of the paper. The board asked division and number problems (2016, 2022, 2023), an age (2025), a gain equal to the cost price as a percent (2020), sharing and buying (2017, 2024), two taps filling a tank (2019, 2024) and the areas of two squares (2020).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaqe-numbers",
      name: "Numbers, ages, marks and money",
      intuition:
        "Name the unknown, turn each sentence into algebra, and reach one quadratic equation. The story then decides which root to keep.",
      definition:
        "- **Division:** dividend \\(=\\) divisor \\(\\times\\) quotient \\(+\\) remainder.\n" +
        "- **Ages:** '\\(n\\) years ago' is \\(x - n\\); '\\(n\\) years hence' is \\(x + n\\).\n" +
        "- **Consecutive even (or odd) natural numbers:** \\(x\\) and \\(x + 2\\).\n" +
        "- **A gain of \\(x\\) percent on a cost price of Rs \\(x\\):** the gain is \\(\\dfrac{x}{100} \\times x = \\dfrac{x^2}{100}\\), and selling price \\(=\\) cost price \\(+\\) gain.\n" +
        "- Reject a root the story cannot take, **with the reason**: 'age is never negative', 'the divisor is a natural number'.\n" +
        "- End with a sentence that answers the question asked.",
      formula: {
        label: "Division of numbers",
        latex: "\\text{dividend} = \\text{divisor} \\times \\text{quotient} + \\text{remainder}",
      },
      authoredExample: {
        prompt: "The product of two consecutive natural numbers is 132. Find the numbers.",
        steps: [
          "Let the numbers be \\(x\\) and \\(x + 1\\): \\(x(x + 1) = 132\\).",
          "\\(x^2 + x - 132 = 0\\), so \\((x + 12)(x - 11) = 0\\).",
          "\\(x = -12\\) or \\(x = 11\\). A natural number is never negative, so \\(x = 11\\).",
        ],
        answer: "11 and 12",
      },
      selfCheckExample: {
        prompt: "Ravi's age 4 years ago multiplied by his age 4 years hence is 105. Find his present age.",
        steps: [
          "\\((x - 4)(x + 4) = 105\\), so \\(x^2 - 16 = 105\\) and \\(x^2 = 121\\).",
          "\\(x = 11\\) or \\(x = -11\\); age is never negative.",
        ],
        answer: "11 years",
      },
      practiceSet: [
        { prompt: "The sum of the squares of two consecutive odd natural numbers is 202. Find them.", answer: "\\(x^2 + (x + 2)^2 = 202\\) gives \\(x^2 + 2x - 99 = 0\\): 9 and 11" },
        { prompt: "Neha has Rs 30 more than Amit. The product of their amounts is 1000. Find each amount.", answer: "\\(x^2 + 30x - 1000 = 0\\): Amit Rs 20, Neha Rs 50" },
        { prompt: "Asha scored 6 marks more in her second test than in her first. The product of the two scores is 280. Find her first score.", answer: "\\(x^2 + 6x - 280 = 0\\), \\((x + 20)(x - 14) = 0\\): 14 marks" },
      ],
      pyqExampleId: "f8d5c614-e9fd-456c-be41-6a368c4430b2",
      traps: [
        {
          title: "Rejecting a root without a reason",
          body: "Write why a root is dropped, for example 'age is never negative, so \\(x \\neq -10\\)'. A root crossed out with no reason can cost the mark.",
        },
        {
          title: "Leaving out the remainder",
          body: "In a division problem the remainder is added after the product: divisor \\(\\times\\) quotient \\(+\\) remainder \\(=\\) dividend. Without it the equation is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-sharing",
      name: "Sharing and buying: less for each when there are more",
      intuition:
        "A fixed total shared among more people, or spent at a higher price, gives each person, or the buyer, less. The two shares differ by the number the question gives.",
      definition:
        "- Share for \\(x\\) people \\(= \\dfrac{\\text{total}}{x}\\); for \\(x + n\\) people it is \\(\\dfrac{\\text{total}}{x + n}\\).\n" +
        "- The bigger share minus the smaller share is the given difference: \\(\\dfrac{T}{x} - \\dfrac{T}{x + n} = d\\).\n" +
        "- Buying works the same way: number of items \\(= \\dfrac{\\text{money}}{\\text{price of one}}\\).\n" +
        "- Multiply every term by \\(x(x + n)\\) to clear the fractions, then simplify to a quadratic.",
      formula: {
        label: "Two shares of the same total",
        latex: "\\frac{T}{x} - \\frac{T}{x + n} = d",
      },
      authoredExample: {
        prompt: "Rs 600 is shared equally among some children. If there were 5 more children, each would get Rs 20 less. How many children are there?",
        steps: [
          "\\(\\dfrac{600}{x} - \\dfrac{600}{x + 5} = 20\\).",
          "\\(600(x + 5) - 600x = 20x(x + 5)\\), so \\(3000 = 20x^2 + 100x\\).",
          "\\(x^2 + 5x - 150 = 0\\), so \\((x + 15)(x - 10) = 0\\).",
          "The number of children is never negative, so \\(x = 10\\). Check: Rs 60 each against Rs 40 each.",
        ],
        answer: "10 children",
      },
      selfCheckExample: {
        prompt: "Pens worth Rs 240 are bought. If each pen cost Rs 4 more, 2 fewer pens would be bought. Find the price of one pen.",
        steps: [
          "\\(\\dfrac{240}{x} - \\dfrac{240}{x + 4} = 2\\), so \\(960 = 2x(x + 4)\\).",
          "\\(x^2 + 4x - 480 = 0\\), so \\((x + 24)(x - 20) = 0\\) and \\(x = 20\\).",
        ],
        answer: "Rs 20",
      },
      practiceSet: [
        { prompt: "Rs 1200 buys some books. If each book cost Rs 20 more, 5 fewer books would be bought. Find the price of one book.", answer: "\\(x^2 + 20x - 4800 = 0\\): Rs 60" },
        { prompt: "A shopkeeper buys chairs for Rs 450. If each chair cost Rs 15 less, he could buy one more chair. Find the price of a chair.", answer: "\\(x^2 - 15x - 6750 = 0\\): Rs 90" },
      ],
      pyqExampleId: "e2c3a463-e95c-4546-876a-addbbb47ecae",
      traps: [
        {
          title: "Subtracting the wrong way round",
          body: "Fewer people means a bigger share. Write the share with \\(x\\) minus the share with \\(x + n\\); the reverse order makes the difference negative.",
        },
        {
          title: "Clearing fractions on one side only",
          body: "Multiply every term by \\(x(x + n)\\), the number on the right side too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-time-work",
      name: "Speed, time and work",
      intuition:
        "Time is distance divided by speed, and the work done in one hour is 1 divided by the hours taken. The story gives a difference or a sum of such fractions.",
      definition:
        "- **Time** \\(= \\dfrac{\\text{distance}}{\\text{speed}}\\). Change minutes to hours: 48 minutes \\(= \\dfrac{48}{60}\\) hour.\n" +
        "- **Boat:** downstream speed \\(= u + v\\) and upstream speed \\(= u - v\\), for speed \\(u\\) in still water and \\(v\\) of the current.\n" +
        "- **Taps or workers:** one that takes \\(x\\) hours does \\(\\dfrac{1}{x}\\) of the work in one hour. Working together, the parts done in one hour **add**: \\(\\dfrac{1}{x} + \\dfrac{1}{y} = \\dfrac{1}{T}\\).\n" +
        "- Times never add; the work done in one hour does.\n" +
        "- Reject a negative time or speed, and say why.",
      formula: {
        label: "Two taps or two workers together",
        latex: "\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{T}",
      },
      authoredExample: {
        prompt: "A car covers 240 km at a uniform speed. If its speed were 20 km/h more, it would take 1 hour less. Find its speed.",
        steps: [
          "\\(\\dfrac{240}{x} - \\dfrac{240}{x + 20} = 1\\).",
          "\\(240(x + 20) - 240x = x(x + 20)\\), so \\(x^2 + 20x - 4800 = 0\\).",
          "\\((x + 80)(x - 60) = 0\\). Speed is never negative, so \\(x = 60\\).",
          "Check: 4 hours at 60 km/h, 3 hours at 80 km/h.",
        ],
        answer: "60 km/h",
      },
      selfCheckExample: {
        prompt: "A boat goes 30 km downstream and comes back in 8 hours. Its speed in still water is 8 km/h. Find the speed of the current.",
        steps: [
          "\\(\\dfrac{30}{8 + v} + \\dfrac{30}{8 - v} = 8\\), so \\(30 \\times 16 = 8(64 - v^2)\\).",
          "\\(480 = 512 - 8v^2\\), so \\(v^2 = 4\\) and \\(v = 2\\) (speed is never negative).",
        ],
        answer: "2 km/h",
      },
      practiceSet: [
        { prompt: "A train travels 180 km at a uniform speed. With a speed 9 km/h more, it would take 1 hour less. Find its speed.", answer: "\\(x^2 + 9x - 1620 = 0\\): 36 km/h" },
        { prompt: "A cyclist rides 36 km. Riding 3 km/h faster would save 1 hour. Find the usual speed.", answer: "\\(x^2 + 3x - 108 = 0\\): 9 km/h" },
        { prompt: "A tap fills a tank in 8 hours. What part of the tank does it fill in one hour?", answer: "\\(\\dfrac{1}{8}\\) of the tank" },
      ],
      pyqExampleId: "01bd0e13-e103-4a72-8805-058646296829",
      traps: [
        {
          title: "Adding the times",
          body: "Two taps that take \\(x\\) and \\(y\\) hours do not take \\(x + y\\) hours together. Add the parts done in one hour: \\(\\dfrac{1}{x} + \\dfrac{1}{y}\\).",
        },
        {
          title: "Minutes left as minutes",
          body: "With speeds in km/h, '48 minutes less' is \\(\\dfrac{48}{60} = \\dfrac{4}{5}\\) hour.",
        },
        {
          title: "Misreading a mixed number",
          body: "\\(3\\dfrac{1}{13}\\) minutes is \\(\\dfrac{40}{13}\\) minutes, so together the taps fill \\(\\dfrac{13}{40}\\) of the tank in one minute (board 2019).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-geometry",
      name: "Areas, rectangles and right triangles",
      intuition:
        "A figure hands you the equation: its area, or Pythagoras' theorem, written with one unknown length.",
      definition:
        "- **Rectangle:** area \\(=\\) length \\(\\times\\) breadth, and by Pythagoras' theorem, diagonal\\(^2 =\\) length\\(^2 +\\) breadth\\(^2\\).\n" +
        "- **Square:** area \\(= \\text{side}^2\\) and perimeter \\(= 4 \\times \\text{side}\\). Perimeters that differ by \\(p\\) mean sides that differ by \\(\\dfrac{p}{4}\\).\n" +
        "- **Trapezium:** area \\(= \\dfrac{1}{2} \\times\\) (sum of the parallel sides) \\(\\times\\) height.\n" +
        "- **Rows and columns:** total \\(=\\) number in a row \\(\\times\\) number in a column.\n" +
        "- A length is never negative: reject such a root with that reason.",
      formula: {
        label: "Pythagoras' theorem for a rectangle",
        latex: "\\text{diagonal}^2 = \\text{length}^2 + \\text{breadth}^2",
      },
      authoredExample: {
        prompt: "The length of a rectangular plot is 4 m more than its breadth, and its area is 96 m². Find its length and breadth.",
        steps: [
          "\\(x(x + 4) = 96\\), so \\(x^2 + 4x - 96 = 0\\).",
          "\\((x + 12)(x - 8) = 0\\). A length is never negative, so \\(x = 8\\).",
        ],
        answer: "Breadth 8 m, length 12 m",
      },
      selfCheckExample: {
        prompt: "The diagonal of a rectangle is 13 cm and its length is 7 cm more than its breadth. Find its length and breadth.",
        steps: [
          "\\(x^2 + (x + 7)^2 = 13^2\\), so \\(2x^2 + 14x + 49 = 169\\).",
          "\\(x^2 + 7x - 60 = 0\\), so \\((x + 12)(x - 5) = 0\\) and \\(x = 5\\).",
        ],
        answer: "Breadth 5 cm, length 12 cm",
      },
      practiceSet: [
        { prompt: "A hall has 180 chairs in rows. Each row has 3 more chairs than the number of rows. How many rows are there?", answer: "\\(x(x + 3) = 180\\): 12 rows of 15 chairs" },
        { prompt: "The sides of a right triangle are \\(x\\) cm, \\((x + 1)\\) cm and hypotenuse \\((x + 2)\\) cm. Find them.", answer: "\\(x^2 - 2x - 3 = 0\\): 3 cm, 4 cm, 5 cm" },
        { prompt: "A trapezium has parallel sides \\(x\\) cm and \\((x + 4)\\) cm and height \\(x\\) cm. Its area is 48 cm². Find \\(x\\).", answer: "\\(x^2 + 2x - 48 = 0\\): \\(x = 6\\)" },
      ],
      pyqExampleId: "f3102fa9-537e-4949-b866-35ce5beebb57",
      traps: [
        {
          title: "The perimeter difference taken as the side difference",
          body: "If the perimeters of two squares differ by 24 m, their sides differ by 6 m, a quarter of 24.",
        },
        {
          title: "The half forgotten in a trapezium",
          body: "The area of a trapezium is \\(\\dfrac{1}{2}\\) \\(\\times\\) sum of the parallel sides \\(\\times\\) height. Without the half, the equation and its roots come out wrong.",
        },
      ],
    },
  ],
};
