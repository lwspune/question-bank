import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CK_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors Influencing Rate of a Reaction",
  title: "Rate Law, Overall Order and Order versus Molecularity",
  oneLineDefinition:
    "The rate depends on the concentration of reactants (pressure for gases), temperature and a catalyst; the rate law Rate = k[A]^x[B]^y gives the overall order x + y, which is not the same idea as molecularity.",
  whyItMatters:
    "2 questions, one from 2023 and one from 2025. The 2023 paper asked two differences between molecularity and order, and a 2025 MCQ asked the overall order of a rate law with powers of one half and three halves (the same rate law as a 2023 MCQ).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcck-rate-law",
      name: "Using the rate law",
      intuition:
        "The rate law is a recipe for how the rate responds when you change a concentration. A reactant with power 1 doubles the rate when it is doubled; one with power 2 makes it four times faster. The overall order is just the total of the powers.",
      definition:
        "- **Factors:** the rate depends on the concentration of the reactants (pressure in the case of gases), the temperature and a catalyst.\n" +
        "- **Rate law:** Rate \\(= k[\\text{A}]^x[\\text{B}]^y\\), found by experiment.\n" +
        "- **Overall order** \\(= x + y\\).\n" +
        "- If [A] is multiplied by a factor n, the rate is multiplied by \\(n^x\\).\n" +
        "- A power of zero means changing that concentration has no effect on the rate.",
      formula: {
        label: "Effect of changing a concentration",
        latex: "\\frac{\\text{Rate}_2}{\\text{Rate}_1} = \\left(\\frac{[\\text{A}]_2}{[\\text{A}]_1}\\right)^x \\left(\\frac{[\\text{B}]_2}{[\\text{B}]_1}\\right)^y",
      },
      authoredExample: {
        prompt: "For Rate \\(= k[\\text{A}][\\text{B}]^2\\), find the overall order, and the change in rate when [A] is doubled and [B] is trebled together.",
        steps: [
          "Overall order \\(= 1 + 2 = 3\\).",
          "New rate \\(= k(2[\\text{A}])(3[\\text{B}])^2 = k \\times 2 \\times 9 \\times [\\text{A}][\\text{B}]^2\\).",
          "New rate \\(= 18 \\times\\) old rate.",
        ],
        answer: "Third order; the rate becomes 18 times",
      },
      selfCheckExample: {
        prompt: "The rate law for \\(2\\text{NO} + \\text{O}_2 \\rightarrow 2\\text{NO}_2\\) is Rate \\(= k[\\text{NO}]^2[\\text{O}_2]\\). What is the overall order?",
        steps: ["Add the powers: \\(2 + 1\\)."],
        answer: "Third order",
      },
      practiceSet: [
        { prompt: "A reaction is second order in A. What happens to the rate when [A] is halved?", answer: "It becomes one quarter: \\((\\tfrac{1}{2})^2 = \\tfrac{1}{4}\\)" },
        { prompt: "Name three factors that affect the rate of a reaction.", answer: "Concentration (pressure for gases), temperature and a catalyst" },
        { prompt: "For Rate \\(= k[\\text{A}]^3\\), by what factor does the rate rise when [A] is doubled?", answer: "\\(2^3 = 8\\) times" },
      ],
      pyqExampleId: "d26bc71a-ae5c-4fbc-8eb9-9a36f0888f6e",
      traps: [
        {
          title: "Multiplying by the power",
          body: "Trebling a concentration that carries power 2 multiplies the rate by \\(3^2 = 9\\), not by \\(3 \\times 2 = 6\\).",
        },
        {
          title: "Adding the denominators of fractional powers",
          body: "Add fractions as fractions: \\(\\tfrac{1}{4} + \\tfrac{3}{4} = 1\\). A hurried student adds tops and bottoms and picks a wrong option such as 4/8.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcck-order-molecularity",
      name: "Order and molecularity told apart",
      intuition:
        "Order is what an experiment tells you about the rate. Molecularity is what a picture of one collision tells you. For a one-step reaction they agree; for a many-step reaction only order makes sense.",
      definition:
        "- **Order:** the sum of the powers of the concentrations in the experimental rate law.\n" +
        "- **Molecularity:** the number of reacting species colliding at the same time in an elementary step.\n" +
        "- For a complex reaction, the order is given by the slowest step, and the molecularity of that slowest step equals the order of the overall reaction.",
      table: {
        columns: ["Point", "Order", "Molecularity"],
        rows: [
          { cells: ["Meaning", "Sum of the powers in the rate law", "Number of species colliding in one elementary step"] },
          { cells: ["How it is found", "By experiment", "From the mechanism, a theoretical idea"] },
          { cells: ["Possible values", "0, 1, 2, 3 or a fraction", "1, 2 or 3 only"], noteAmber: "Board 2023 asked any two differences, 2 marks." },
          { cells: ["Applies to", "Elementary and complex reactions", "Elementary reactions only"] },
          { cells: ["Effect of conditions", "Can change (NH₃ on hot platinum is zero order at high pressure)", "Does not change"] },
        ],
      },
      practiceSet: [
        { prompt: "Can a reaction have a molecularity of zero?", answer: "No: molecularity is always 1, 2 or 3" },
        { prompt: "For a complex reaction, how is the overall order related to the slowest step?", answer: "The molecularity of the slowest step equals the order of the overall reaction" },
      ],
      pyqExampleId: "48bef162-236e-4de5-a52a-2cfe84e5dbc5",
      traps: [
        {
          title: "A difference that covers one side",
          body: "Each difference must state BOTH sides: 'order can be fractional, molecularity is always a whole number'. Half a pair earns half the mark.",
        },
      ],
    },
  ],
};
