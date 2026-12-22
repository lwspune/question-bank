import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RA_PROPORTION_NOTE: SubtopicNote = {
  subtopicName: "Ratio and Proportion",
  title: "Ratio and Proportion",
  oneLineDefinition:
    "Two ratios are in proportion when they are equal, so a missing term is found by cross-multiplying, and an amount that grows in step with another is found from the value of one unit.",
  whyItMatters:
    "Ten questions in the bank, all EASY. Five scale a ratio or solve a : b = c : d for one term, and five find a cost, an output or the fuel needed from a rate. Each is one multiplication once you know the value of one unit, so these should take well under the 54 seconds a question allows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurapr-scale",
      name: "Proportion and scaling a ratio",
      intuition:
        "If cement and sand go in the ratio 3 : 8, every bag of the mix keeps that ratio. Using 15 times the cement means using 15 times the sand: both terms are scaled by the same factor.",
      definition:
        "- **a, b, c, d are in proportion**, written a : b = c : d, when \\(\\frac{a}{b} = \\frac{c}{d}\\). The outer terms a and d are the **extremes**, the inner terms b and c the **means**.\n" +
        "- **Product of extremes = product of means:** \\(ad = bc\\). Any one missing term follows from the other three.\n" +
        "- **Scaling:** find the factor from the pair you know (45 kg of cement is 15 times 3), then multiply the other term by the same factor.\n" +
        "- **Terms with a shift**, such as \\((m + 2) : 6 = 10 : 12\\): work out the known side in lowest terms first (\\(\\frac{10}{12} = \\frac{5}{6}\\)), then match the terms, so \\(m + 2 = 5\\).",
      formula: {
        label: "Proportion",
        latex: "a : b = c : d \\Rightarrow ad = bc",
      },
      authoredExample: {
        prompt: "Cement and sand are mixed in the ratio 3 : 8. How much sand goes with 45 kg of cement?",
        steps: [
          "45 kg of cement is \\(45 \\div 3 = 15\\) times the cement term.",
          "Sand \\(= 8 \\times 15 = 120\\) kg.",
          "Check: \\(45 : 120 = 3 : 8\\) (divide both by 15).",
        ],
        answer: "120 kg",
      },
      selfCheckExample: {
        prompt: "If \\((p - 1) : 4 = 9 : 12\\), find p.",
        steps: ["\\(9 : 12 = 3 : 4\\).", "So \\(p - 1 = 3\\) and \\(p = 4\\)."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Tea leaves and milk are used in the ratio 2 : 7. How many cups of milk go with 6 spoons of tea leaves, in the same ratio?", answer: "21 cups" },
        { prompt: "If 5 : x = 15 : 27, find x.", answer: "9 (15x = 135)" },
        { prompt: "On a map, 2 cm stands for 25 km. How many km does 14 cm stand for?", answer: "175 km" },
        { prompt: "If \\((y + 3) : 10 = 6 : 4\\), find y.", answer: "12 (\\(\\frac{6}{4} = 1.5\\), so y + 3 = 15)" },
      ],
      pyqExampleId: "33b2f6ae-0486-4bf4-9e75-ae7c0099ff91",
      traps: [
        {
          title: "Adding instead of multiplying",
          body:
            "With tea to milk at 2 : 7 and 8 spoons of tea, the tea has gone up 4 times, so the milk is \\(7 \\times 4 = 28\\). Adding the same 6 to the milk to get 13 keeps the gap, not the ratio.",
        },
        {
          title: "Cross-multiplying the wrong pairs",
          body:
            "In a : b = c : d, multiply the outer terms together (a and d) and the inner terms together (b and c). Multiplying a by c compares the wrong pair.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurapr-unitary",
      name: "Direct and inverse variation and the unitary method",
      intuition:
        "Cost goes up with the number of items, distance with the fuel burned. Find the value for one unit, then multiply. When one amount goes down as the other goes up, as days do when more workers join, the product stays the same instead.",
      definition:
        "- **Direct variation:** y varies directly as x when y = kx, so \\(\\frac{y_1}{x_1} = \\frac{y_2}{x_2}\\).\n" +
        "- **Unitary method:** value for one unit = total ÷ number of units; then multiply by the new number of units.\n" +
        "- **Fast route:** multiply by the scale of the change, \\(y_2 = y_1 \\times \\frac{x_2}{x_1}\\). For 17 hours against 5, multiply by 3.4.\n" +
        "- **Inverse variation:** y varies inversely as x when xy = k, so \\(x_1 y_1 = x_2 y_2\\). Six workers for 10 days is 60 worker-days, so 15 workers need 4 days.\n" +
        "- **Decide first:** if more of one means more of the other, it is direct; if more of one means less of the other, it is inverse.",
      formula: {
        label: "Direct and inverse variation",
        latex: "y \\propto x: \\ \\frac{y_1}{x_1} = \\frac{y_2}{x_2} \\qquad y \\propto \\frac{1}{x}: \\ x_1 y_1 = x_2 y_2",
      },
      authoredExample: {
        prompt: "A machine fills 840 bottles in 6 hours. How many bottles does it fill in 11 hours at the same rate?",
        steps: [
          "Bottles for one hour \\(= 840 \\div 6 = 140\\).",
          "In 11 hours: \\(140 \\times 11 = 1540\\).",
        ],
        answer: "1,540 bottles",
      },
      selfCheckExample: {
        prompt: "12 taps fill a tank in 5 hours. How long do 20 such taps take?",
        steps: [
          "More taps means less time, so this is inverse variation.",
          "\\(12 \\times 5 = 60\\) tap-hours, and \\(60 \\div 20 = 3\\).",
        ],
        answer: "3 hours",
      },
      practiceSet: [
        { prompt: "7 kg of rice cost ₹385. Find the cost of 12 kg of the same rice.", answer: "₹660 (₹55 a kg)" },
        { prompt: "A bike goes 210 km on 6 litres of petrol. How many litres does it need for 315 km?", answer: "9 litres (35 km a litre)" },
        { prompt: "8 workers finish a job in 15 days. How many days do 10 workers take, working at the same rate?", answer: "12 days" },
        { prompt: "y varies directly as x, and y = 18 when x = 4. Find y when x = 10.", answer: "45" },
      ],
      pyqExampleId: "6612c429-1221-4d8f-af70-8039465aabdf",
      traps: [
        {
          title: "Using direct variation for workers and days",
          body:
            "More workers finish sooner, so the days go down. 8 workers taking 15 days means 10 workers take 12 days, not \\(15 \\times \\frac{10}{8} = 18.75\\).",
        },
        {
          title: "Dividing the rate the wrong way",
          body:
            "A rate is the total divided by the units: km per litre is km ÷ litres. To find the fuel for a trip, divide the distance by that rate. Multiplying by it gives a huge number that is never the answer.",
        },
      ],
    },
  ],
};
