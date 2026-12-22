import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RA_VARIATION_NOTE: SubtopicNote = {
  subtopicName: "Direct and Inverse Variation",
  title: "Direct and Inverse Variation",
  oneLineDefinition:
    "Two quantities vary directly when their ratio stays fixed, and inversely when their product stays fixed.",
  whyItMatters:
    "Nine questions in the bank, all nine EASY. Six are typist questions, five of them at the same speed with only the page count changed, and the options differ by as little as 5 minutes, so one slip costs the mark. Find the value for one unit, multiply, and check the last digit against the options.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrava-direct",
      name: "Direct proportion and the unitary method",
      intuition:
        "If one packet costs ₹30, three cost ₹90 and ten cost ₹300: double one quantity and the other doubles too. So find the amount for ONE unit, then scale it to the number you want.",
      definition:
        "- **Direct proportion**: \\(y = kx\\), so \\(\\frac{y}{x}\\) is the same for every pair. More of one means more of the other in the same ratio.\n" +
        "- **Unitary method**: divide to get the value for one unit (minutes per page, words per line, grams per item), then multiply by the new count.\n" +
        "- **Ratio form**: \\(y_2 = y_1 \\times \\frac{x_2}{x_1}\\). Use it when the per-unit value is an awkward decimal.\n" +
        "- **Option check**: if each page takes 20 minutes, every possible answer is a multiple of 20, so any option ending in 5 is out at once.\n" +
        "- **Where it breaks**: a fixed part (a booking fee, a set-up time) does not grow with the count. Take the fixed part out first, then scale only the rest.",
      formula: {
        label: "Direct proportion",
        latex: "y = kx \\qquad \\frac{y_1}{x_1} = \\frac{y_2}{x_2}",
      },
      authoredExample: {
        prompt: "6 metres of cloth cost ₹420. How much do 23 metres cost?",
        steps: [
          "One metre costs \\(\\frac{420}{6} = 70\\) rupees.",
          "23 metres cost \\(23 \\times 70 = 1610\\) rupees.",
          "Option check: the answer must be a multiple of 70, and \\(1610 = 70 \\times 23\\).",
        ],
        answer: "₹1,610",
      },
      selfCheckExample: {
        prompt: "A machine fills 150 bottles in 25 minutes. How many bottles does it fill in 42 minutes?",
        steps: ["It fills \\(\\frac{150}{25} = 6\\) bottles a minute.", "In 42 minutes: \\(6 \\times 42 = 252\\) bottles."],
        answer: "252",
      },
      practiceSet: [
        { prompt: "5 kg of rice costs ₹240. What do 13 kg cost?", answer: "₹624" },
        { prompt: "A car uses 8 litres of petrol for 96 km. How many litres does it need for 300 km?", answer: "25 litres" },
        { prompt: "A printer prints 3 pages in 12 seconds. How long does it take to print 50 pages?", answer: "200 seconds" },
        { prompt: "y varies directly as x, and y = 18 when x = 4. Find y when x = 10.", answer: "45" },
      ],
      pyqExampleId: "dd8ca4bd-c73a-469c-a47f-3c4c58c779b9",
      traps: [
        {
          title: "Turning the rate upside down",
          body:
            "60 minutes for 4 pages is 15 minutes a page, which is also \\(\\frac{1}{15}\\) of a page a minute. Pick the rate whose unit matches the question: for a time, multiply minutes per page by the pages.",
        },
        {
          title: "Scaling a fixed charge",
          body:
            "A taxi charging ₹50 to start plus ₹12 a km costs ₹110 for 5 km, but ₹170 for 10 km, not ₹220. The fare is not directly proportional to the distance: take the fixed ₹50 out before you scale.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrava-inverse",
      name: "Inverse proportion",
      intuition:
        "Six workers who finish a job in 20 days have done 120 worker-days of work. Twice as many workers need half the days, because the work itself does not change. So in inverse proportion the product stays fixed.",
      definition:
        "- **Inverse proportion**: \\(xy = k\\). When one quantity is multiplied by a number, the other is divided by the same number.\n" +
        "- **Method**: find the fixed product from the known pair, then divide it by the new value.\n" +
        "- Common pairs: workers and days for one job, speed and time for one distance, people and days for one stock of food.\n" +
        "- **Direction check**: ask whether more of one gives more or less of the other before you write anything. More workers, fewer days: inverse.",
      formula: {
        label: "Inverse proportion",
        latex: "xy = k \\qquad x_1 y_1 = x_2 y_2",
      },
      authoredExample: {
        prompt: "12 workers can build a wall in 10 days. How many days will 15 workers take?",
        steps: [
          "The work is \\(12 \\times 10 = 120\\) worker-days.",
          "15 workers need \\(\\frac{120}{15} = 8\\) days.",
          "Direction check: more workers, fewer days, so the answer must be under 10.",
        ],
        answer: "8 days",
      },
      selfCheckExample: {
        prompt: "x varies inversely as y, and x = 9 when y = 16. Find y when x = 12.",
        steps: ["\\(xy = 9 \\times 16 = 144\\).", "When \\(x = 12\\), \\(y = \\frac{144}{12} = 12\\)."],
        answer: "12",
      },
      practiceSet: [
        { prompt: "A car takes 6 hours for a trip at 50 km/h. How long does the same trip take at 75 km/h?", answer: "4 hours" },
        { prompt: "x varies inversely as y, and x = 4 when y = 15. Find x when y = 6.", answer: "10" },
        { prompt: "A stock of food lasts 30 people for 20 days. How long does it last 40 people?", answer: "15 days" },
        { prompt: "x varies inversely as y. If y is doubled, what happens to x?", answer: "x is halved" },
      ],
      pyqExampleId: "50e6610a-6192-40af-b1db-1bbc39e7e883",
      traps: [
        {
          title: "Using the direct rule on an inverse pair",
          body:
            "With 8 pumps emptying a tank in 6 hours, 12 pumps do not take 9 hours. More pumps means less time: \\(\\frac{8 \\times 6}{12} = 4\\) hours.",
        },
        {
          title: "Thinking the difference stays fixed",
          body:
            "In inverse proportion the product is fixed, not the gap. With x = 3 and y = 20, x = 5 goes with y = 12, not with y = 22 (which keeps the gap of 17).",
        },
      ],
    },
  ],
};
