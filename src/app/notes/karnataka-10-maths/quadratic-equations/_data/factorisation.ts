import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_QE_FACTORISATION_NOTE: SubtopicNote = {
  subtopicName: "Solving a Quadratic Equation by Factorisation",
  title: "Solving by Factorisation, and the Three-Mark Word Problem",
  oneLineDefinition:
    "Write the quadratic as a product of two linear factors, then put each factor equal to 0: the two values of x are the roots.",
  whyItMatters:
    "8 questions, the biggest page of the chapter. Three ask only for the roots: a one-mark product already in factors (2025) and two-mark equations in 2025 and 2026. The other five are three-mark word problems that lead to a quadratic: a car's speed through flyovers (2023), the ages of a mother and her son (2024), two consecutive even integers and the sides of a right triangle (2025), and two squares with a given total area (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmqe-split-and-group",
      name: "Splitting the middle term and grouping",
      intuition:
        "If two numbers multiply to give 0, one of them must be 0. So once the quadratic is written as two brackets multiplied together, each bracket gives you one root.",
      definition:
        "- Put the equation in standard form \\(ax^2 + bx + c = 0\\).\n" +
        "- Find two numbers whose **product is \\(a \\times c\\)** and whose **sum is \\(b\\)**.\n" +
        "- Use them to split \\(bx\\) into two terms. Group the four terms in two pairs.\n" +
        "- Take out the common factor of each pair. Both pairs must leave the same bracket.\n" +
        "- Put each factor equal to 0 and solve each small equation.\n" +
        "- If the equation is already a product, such as \\(x(x - 9) = 0\\), skip the split: each factor equal to 0 gives a root.",
      formula: {
        label: "Zero product rule",
        latex: "(px + q)(rx + s) = 0 \\;\\Rightarrow\\; x = -\\dfrac{q}{p} \\;\\text{ or }\\; x = -\\dfrac{s}{r}",
      },
      authoredExample: {
        prompt: "Find the roots of \\(2x^2 - 7x - 15 = 0\\) by factorisation.",
        steps: [
          "\\(a \\times c = 2 \\times (-15) = -30\\) and \\(b = -7\\). The two numbers are \\(-10\\) and \\(3\\).",
          "\\(2x^2 - 10x + 3x - 15 = 0\\).",
          "\\(2x(x - 5) + 3(x - 5) = 0\\), so \\((2x + 3)(x - 5) = 0\\).",
          "\\(2x + 3 = 0\\) or \\(x - 5 = 0\\).",
        ],
        answer: "\\(x = -\\dfrac{3}{2}\\) or \\(x = 5\\)",
      },
      selfCheckExample: {
        prompt: "Find the roots of \\(x^2 - 11x + 24 = 0\\) by factorisation.",
        steps: [
          "Two numbers with product 24 and sum \\(-11\\): \\(-3\\) and \\(-8\\).",
          "\\(x^2 - 3x - 8x + 24 = x(x - 3) - 8(x - 3)\\).",
          "\\((x - 3)(x - 8) = 0\\).",
        ],
        answer: "\\(x = 3\\) or \\(x = 8\\)",
      },
      practiceSet: [
        { prompt: "Find the roots of \\(x^2 + 2x - 35 = 0\\).", answer: "\\(-7\\) and 5" },
        { prompt: "Find the roots of \\(3x^2 + 11x + 6 = 0\\).", answer: "\\(-\\dfrac{2}{3}\\) and \\(-3\\)" },
        { prompt: "Write the roots of \\(x(x - 9) = 0\\).", answer: "0 and 9" },
      ],
      pyqExampleId: "a1564dcd-9ac8-400f-9526-4a7ffcc7804e",
      traps: [
        {
          title: "Cancelling x and losing the root 0",
          body: "In \\(x(x - 9) = 0\\), dividing both sides by \\(x\\) leaves only \\(x = 9\\). But \\(x = 0\\) also makes the product 0, so both 0 and 9 are roots.",
        },
        {
          title: "Using c alone when a is not 1",
          body: "For \\(2x^2 - 7x - 15 = 0\\) the two numbers must multiply to \\(2 \\times (-15) = -30\\), not to \\(-15\\).",
        },
        {
          title: "Copying the sign from the bracket",
          body: "The factor \\((x - 5)\\) gives \\(x = 5\\), and \\((2x + 3)\\) gives \\(x = -\\dfrac{3}{2}\\). Solve each factor equal to 0; never just copy the number inside.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmqe-story-to-equation",
      name: "Word problems on numbers, ages and areas",
      intuition:
        "A word problem hides a quadratic inside a story. Name one unknown x, write every other quantity using x, and the sentence with \"is\" or \"equals\" becomes your equation.",
      definition:
        "- Let \\(x\\) be one unknown. Write it as a sentence: \"Let the base be \\(x\\) cm.\"\n" +
        "- Write every other quantity in terms of \\(x\\): the next even integer is \\(x + 2\\), the age after 8 years is \\(x + 8\\).\n" +
        "- Turn the condition into an equation, then bring it to standard form.\n" +
        "- Solve by factorisation.\n" +
        "- Reject a root that cannot happen, and say why: a length, an age or a positive integer cannot be negative.\n" +
        "- Answer every quantity the question asks for, with units, and check it against the story.",
      formula: {
        label: "Useful facts for the equation",
        latex: "\\text{Area of triangle} = \\dfrac{1}{2} \\times \\text{base} \\times \\text{height}, \\qquad \\text{consecutive integers: } x,\\ x + 1",
      },
      authoredExample: {
        prompt: "Two odd positive integers follow one after the other, and their product is 195. Find the integers.",
        steps: [
          "Let the smaller integer be \\(x\\). The next odd integer is \\(x + 2\\).",
          "\\(x(x + 2) = 195\\), so \\(x^2 + 2x - 195 = 0\\).",
          "\\((x + 15)(x - 13) = 0\\), so \\(x = -15\\) or \\(x = 13\\).",
          "The integers are positive, so \\(x = 13\\). Check: \\(13 \\times 15 = 195\\).",
        ],
        answer: "The integers are 13 and 15.",
      },
      selfCheckExample: {
        prompt: "Ravi is 6 years older than his sister. The product of their ages is 112. Find their ages.",
        steps: [
          "Let the sister's age be \\(x\\) years. Ravi's age is \\(x + 6\\) years.",
          "\\(x(x + 6) = 112\\), so \\(x^2 + 6x - 112 = 0\\).",
          "\\((x + 14)(x - 8) = 0\\), so \\(x = 8\\) (an age cannot be negative).",
        ],
        answer: "The sister is 8 years old and Ravi is 14 years old.",
      },
      practiceSet: [
        { prompt: "Find two numbers whose sum is 17 and whose product is 72.", answer: "8 and 9" },
        { prompt: "The sum of a positive number and its square is 56. Find the number.", answer: "7" },
        { prompt: "The hypotenuse of a right triangle is 13 cm. One of the other sides is 7 cm longer than the third side. Find these two sides.", answer: "5 cm and 12 cm" },
      ],
      pyqExampleId: "9ce7a1c5-fb9e-401f-a8e5-26983efe9826",
      traps: [
        {
          title: "Keeping the negative root",
          body: "A length, an age or a positive integer cannot be negative. Write one line rejecting that root, for example \"\\(x = -15\\) is not possible as the integers are positive\". That line carries a mark.",
        },
        {
          title: "Stopping at x",
          body: "\\(x\\) is only the first unknown. If the question asks for two ages, two sides or two integers, write both, with units where they apply.",
        },
        {
          title: "Not answering what was asked",
          body: "Read the last line of the question again. If it asks for a ratio of areas, finding the sides is only halfway: work out the areas and give the ratio in its simplest form.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmqe-speed-and-time",
      name: "Speed and time problems",
      intuition:
        "When the speed goes up, the time for the same distance goes down. The difference between the two times is the number the question gives you, and that is what makes the equation.",
      definition:
        "- Time = distance divided by speed.\n" +
        "- Let the speed be \\(x\\) km/h. The changed speed is \\(x + k\\) or \\(x - k\\).\n" +
        "- Write both times: \\(\\dfrac{d}{x}\\) and \\(\\dfrac{d}{x + k}\\) hours.\n" +
        "- The slower trip takes longer, so subtract the shorter time from the longer one and set it equal to the time saved.\n" +
        "- Multiply every term by \\(x(x + k)\\) to clear the fractions, then factorise.\n" +
        "- Check whether the question wants the old speed or the new one.",
      formula: {
        label: "Time saved",
        latex: "\\dfrac{d}{x} - \\dfrac{d}{x + k} = t",
        symbols: [
          { symbol: "\\(d\\)", meaning: "the distance, the same both times" },
          { symbol: "\\(x\\)", meaning: "the slower speed" },
          { symbol: "\\(k\\)", meaning: "the increase in speed" },
          { symbol: "\\(t\\)", meaning: "the time saved, in hours" },
        ],
      },
      authoredExample: {
        prompt: "A train covers 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less. Find the speed of the train.",
        steps: [
          "Let the speed be \\(x\\) km/h. The faster speed is \\(x + 5\\) km/h.",
          "\\(\\dfrac{360}{x} - \\dfrac{360}{x + 5} = 1\\).",
          "Multiply by \\(x(x + 5)\\): \\(360(x + 5) - 360x = x(x + 5)\\), so \\(1800 = x^2 + 5x\\).",
          "\\(x^2 + 5x - 1800 = 0\\), so \\((x + 45)(x - 40) = 0\\).",
          "A speed cannot be negative, so \\(x = 40\\). Check: 360 km takes 9 hours at 40 km/h and 8 hours at 45 km/h.",
        ],
        answer: "The speed of the train is 40 km/h.",
      },
      selfCheckExample: {
        prompt: "A cyclist rides 48 km. If he rode 4 km/h slower, he would take 1 hour more. Find his usual speed.",
        steps: [
          "Let the usual speed be \\(x\\) km/h. The slower speed is \\(x - 4\\) km/h.",
          "\\(\\dfrac{48}{x - 4} - \\dfrac{48}{x} = 1\\), so \\(48x - 48(x - 4) = x(x - 4)\\).",
          "\\(192 = x^2 - 4x\\), so \\(x^2 - 4x - 192 = 0\\), that is \\((x - 16)(x + 12) = 0\\).",
        ],
        answer: "The usual speed is 16 km/h.",
      },
      practiceSet: [
        { prompt: "A van covers 300 km. With a speed 10 km/h higher, the trip would be 1 hour shorter. Find the van's speed.", answer: "50 km/h" },
        { prompt: "A bus travels 180 km. Had its speed been 15 km/h more, it would have taken 1 hour less. Find its speed.", answer: "45 km/h" },
      ],
      pyqExampleId: "d9aa74cd-33e5-47d9-a0f5-645b90aa99e9",
      traps: [
        {
          title: "Subtracting the times the wrong way round",
          body: "The slower speed takes more time, so \\(\\dfrac{d}{x}\\) is the bigger time when \\(x\\) is the slower speed. Taking the smaller time minus the bigger one gives a negative time saved.",
        },
        {
          title: "Giving the old speed when the new one is asked",
          body: "Solving gives \\(x\\), the speed you named first. If the question asks for the increased speed, add the increase to \\(x\\) before you write the answer.",
        },
      ],
    },
  ],
};
