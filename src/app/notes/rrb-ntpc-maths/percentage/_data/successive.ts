import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PP_SUCCESSIVE_NOTE: SubtopicNote = {
  subtopicName: "Successive Percentage Change",
  title: "Successive Percentage Change",
  oneLineDefinition:
    "When a value changes several times by percentages, each change works on the value the last one left, so you multiply the factors instead of adding the percentages.",
  whyItMatters:
    "Ten questions in the bank, seven EASY and three MODERATE: six village populations over two years, two fuel prices over four months, one population taken back in time and one lost output to restore. Every one of them is a product of factors, and the wrong options are built from adding the percentages.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbppsu-factors",
      name: "Successive changes multiply",
      intuition:
        "A second rise of 25% is 25% of the NEW value, not of the original, so it adds more than the first rise did. Writing each change as a multiplier and multiplying them keeps every base right with no extra thought.",
      definition:
        "- A rise of \\(r\\%\\) multiplies the value by \\(1 + \\frac{r}{100}\\); a fall of \\(r\\%\\) multiplies it by \\(1 - \\frac{r}{100}\\).\n" +
        "- After several changes, final value \\(=\\) original \\(\\times\\) the product of all the factors. The order of the changes does not matter.\n" +
        "- **Two changes at once:** net change \\(= a + b + \\frac{ab}{100}\\) per cent, with a minus sign for a fall.\n" +
        "- **Fast route:** use fractions where they are clean: a 25% rise is \\(\\times \\frac{5}{4}\\), a 20% fall is \\(\\times \\frac{4}{5}\\). For three or more changes, start at 100 and go one step at a time.\n" +
        "- A fall of 60% leaves 40%: the factor is \\(0.4\\), not \\(0.6\\).",
      formula: {
        label: "Successive change",
        latex: "\\text{Final} = P\\left(1 + \\frac{a}{100}\\right)\\left(1 + \\frac{b}{100}\\right)\\cdots \\qquad \\text{Net} = a + b + \\frac{ab}{100}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "the starting value" },
          { symbol: "\\(a\\), \\(b\\)", meaning: "the percentage changes, negative for a fall" },
        ],
      },
      authoredExample: {
        prompt: "A town has 1,60,000 people. Its population rises by 20% in the first year and by 25% in the second. Find the population after two years.",
        steps: [
          "First year: \\(160000 \\times 1.2 = 192000\\).",
          "Second year: \\(192000 \\times 1.25 = 240000\\).",
          "Fast route: net change \\(= 20 + 25 + \\frac{20 \\times 25}{100} = 50\\%\\), and 150% of 1,60,000 is 2,40,000.",
        ],
        answer: "2,40,000",
      },
      selfCheckExample: {
        prompt: "The price of a phone falls by 10%, then falls by 20%, then rises by 50%. What is the overall change in its price?",
        steps: [
          "Product of factors: \\(0.9 \\times 0.8 \\times 1.5 = 1.08\\).",
          "The price ends at 108% of where it began.",
        ],
        answer: "An 8% rise",
      },
      practiceSet: [
        { prompt: "A value rises by 10% and then by 10% again. What is the total percentage rise?", answer: "21%" },
        {
          prompt: "A price rises by 25% and then falls by 20%. What is the net change?",
          answer: "No change",
          method: "\\(1.25 \\times 0.8 = 1\\).",
        },
        { prompt: "The number 5,000 falls by 30% and then by 50%. What is it now?", answer: "1,750" },
        {
          prompt: "A village of 50,000 people grows by 4% in one year and by 5% in the next. What is its population after two years?",
          answer: "54,600",
          method: "\\(50000 \\times 1.04 \\times 1.05 = 54600\\).",
        },
      ],
      pyqExampleId: "49862a1c-f926-426b-84a9-ca6ee20d30f9",
      traps: [
        {
          title: "Adding the percentages",
          body:
            "A rise of 20% followed by a rise of 25% is a 50% rise, not 45%: the second rise works on the larger value. Multiply the factors, or add \\(\\frac{ab}{100}\\) to the sum.",
        },
        {
          title: "Expecting a rise and an equal fall to cancel",
          body:
            "A rise of 40% and then a fall of 40% gives \\(1.4 \\times 0.6 = 0.84\\), a fall of 16%. Equal percentages up and down always leave the value lower.",
        },
        {
          title: "Using the percentage of the fall as the factor",
          body:
            "A price that falls by 60% keeps 40% of itself, so its factor is \\(0.4\\). Multiplying by \\(0.6\\) treats it as a 40% fall.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbppsu-back",
      name: "Working back and undoing a change",
      intuition:
        "Going back over a rise means dividing by its factor, because the rise was taken on the smaller, earlier value. For the same reason, undoing a fall needs a bigger percentage than the fall itself.",
      definition:
        "- **Value before a change** \\(=\\) value after \\(\\div\\) factor. One year back at 25% growth is \\(\\times \\frac{4}{5}\\), not \\(\\times 0.75\\).\n" +
        "- **To undo a fall of \\(r\\%\\):** a rise of \\(\\frac{r}{100 - r} \\times 100\\%\\) is needed. **To undo a rise of \\(r\\%\\):** a fall of \\(\\frac{r}{100 + r} \\times 100\\%\\).\n" +
        "- When output is proportional to one input (production to working hours), a fall in output is undone by raising that input by the same restoring percentage.\n" +
        "- **Fast route by fractions:** a 20% rise is \\(\\frac{1}{5}\\) more, undone by a \\(\\frac{1}{6}\\) fall; a 20% fall is \\(\\frac{1}{5}\\) less, undone by a \\(\\frac{1}{4}\\) rise.",
      formula: {
        label: "Back and restore",
        latex: "P_{\\text{before}} = \\frac{P_{\\text{after}}}{1 + \\frac{r}{100}} \\qquad \\text{rise to undo an } r\\% \\text{ fall} = \\frac{r}{100 - r} \\times 100\\%",
        symbols: [{ symbol: "\\(r\\)", meaning: "the percentage of the change being undone" }],
      },
      authoredExample: {
        prompt: "A town's population grows by 20% every year and is 86,400 now. What was it 2 years ago?",
        steps: [
          "Two years of growth multiply by \\(1.2 \\times 1.2 = 1.44\\).",
          "Two years ago: \\(86400 \\div 1.44 = 60000\\).",
          "Check: \\(60000 \\times 1.2 = 72000\\) and \\(72000 \\times 1.2 = 86400\\).",
        ],
        answer: "60,000",
      },
      selfCheckExample: {
        prompt: "A machine's output is proportional to its running time. Its output falls by 36%. By what percent must the running time be increased to bring the output back to its old level?",
        steps: [
          "The output is now 64% of the old level.",
          "The rise needed is \\(\\frac{36}{64} \\times 100 = 56.25\\%\\).",
          "Check: \\(64 \\times 1.5625 = 100\\).",
        ],
        answer: "56.25%",
      },
      practiceSet: [
        { prompt: "A price rose by 25% to ₹500. What was it before the rise?", answer: "₹400" },
        { prompt: "A salary was cut by 20%. By what percent must it now rise to return to the old salary?", answer: "25%" },
        {
          prompt: "A population grows by 10% a year and is 1,21,000 now. What was it two years ago?",
          answer: "1,00,000",
          method: "\\(121000 \\div 1.21 = 100000\\).",
        },
        { prompt: "A value rose by 25%. By what percent must it now fall to return to its starting value?", answer: "20%" },
      ],
      pyqExampleId: "8069180c-e4e6-41a8-a8f3-4f723ac30e9c",
      traps: [
        {
          title: "Subtracting the percentage to go back",
          body:
            "If a price rose by 25% to ₹500, the old price is \\(500 \\div 1.25 = 400\\), not \\(500 - 125 = 375\\). The 25% was of the old price, not of ₹500.",
        },
        {
          title: "Undoing a fall with the same percentage",
          body:
            "After a 40% fall, a 40% rise brings 100 only to 84. The value is now 60, so the rise needed is \\(\\frac{40}{60} = 66\\frac{2}{3}\\%\\).",
        },
      ],
    },
  ],
};
