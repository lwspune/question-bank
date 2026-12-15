import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_GW_SUPER_NOTE: SubtopicNote = {
  subtopicName: "Super Profit and Capitalisation",
  title: "Super Profit and Capitalisation",
  oneLineDefinition:
    "Valuing goodwill from super profit, the profit above a normal return on capital, and by capitalising average profits or super profits.",
  whyItMatters:
    "This page has 6 questions, one of them HARD, from 2023, 2025 and 2026. Three are on the super profit method and three on capitalisation and the list of methods.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetagw-super",
      name: "Super profit method",
      intuition:
        "Any firm should earn a normal return on the capital it uses; that much a new firm could earn too. Only the profit above it, the super profit, comes from goodwill, so goodwill is a number of years of super profit.",
      definition:
        "- **Normal profit** = capital employed × normal rate of return ÷ 100.\n" +
        "- **Super profit** = average profit − normal profit.\n" +
        "- **Goodwill** = super profit × number of years' purchase.\n" +
        "- The steps run in order: find the **average profit**; find the **normal profit** on capital employed; take their difference, the **super profit**; multiply by the years' purchase.\n" +
        "- If partners are entitled to **salaries** not yet charged, deduct them from each year's profit first.",
      formula: {
        label: "Super profit method",
        latex: "\\text{Goodwill} = \\left(\\text{Average profit} - \\text{Capital employed} \\times \\frac{\\text{Normal rate}}{100}\\right) \\times \\text{Years' purchase}",
      },
      authoredExample: {
        prompt: "Capital employed is ₹1,80,000, the normal rate of return is 12% and the average profit is ₹27,600. Value goodwill at 2 years' purchase of super profit.",
        steps: [
          "Normal profit = 1,80,000 × 12% = 21,600.",
          "Super profit = 27,600 − 21,600 = 6,000.",
          "Goodwill = 6,000 × 2.",
        ],
        answer: "₹12,000",
      },
      selfCheckExample: {
        prompt: "Capital employed ₹2,00,000; normal rate 8%; average profit ₹22,000. Find the super profit.",
        steps: ["Normal profit = 2,00,000 × 8% = 16,000."],
        answer: "₹6,000",
      },
      practiceSet: [
        { prompt: "Super profit ₹7,000; goodwill at 4 years' purchase?", answer: "₹28,000" },
        { prompt: "Which is worked out first in the super profit method?", answer: "The average profit" },
        { prompt: "Average profit is ₹38,000 before partners' salaries of ₹9,000 a year. Profit to use?", answer: "₹29,000" },
      ],
      pyqExampleId: "84d798a2-da3c-4cf9-9d39-0711ceb42b7b",
      traps: [
        {
          title: "Deduct partners' salaries",
          body: "If partners are to get salaries that the profits have not been charged with, take them out before averaging.",
        },
        {
          title: "No super profit, no goodwill",
          body: "If the average profit does not exceed the normal profit, there is no super profit and goodwill by this method is nil.",
        },
        {
          title: "Normal rate on capital employed",
          body: "The normal rate of return is applied to the capital employed, not to the average profit.",
        },
        {
          title: "Two bases, two workings",
          body: "When goodwill is to be valued on two bases, work out both in full and take the one the question asks for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetagw-capitalisation",
      name: "Capitalisation methods",
      intuition:
        "Capitalising asks how much capital would be needed to earn a firm's profit at the normal rate. If that is more than the capital the firm actually uses, the difference is goodwill.",
      definition:
        "- Goodwill is valued by four methods: **average profit**, **super profit**, **capitalisation of average profits** and **capitalisation of super profits**.\n" +
        "- **Capitalised value of average profits** = average profit × 100 ÷ normal rate of return.\n" +
        "- Goodwill = capitalised value − **capital employed** (net assets).\n" +
        "- **Capital employed** = total assets, leaving out goodwill and fictitious assets − outside liabilities.\n" +
        "- **Capitalisation of super profits:** goodwill = super profit × 100 ÷ normal rate of return.",
      formula: {
        label: "Capitalisation of average profits",
        latex: "\\text{Goodwill} = \\text{Average profit} \\times \\frac{100}{\\text{Normal rate}} - \\text{Capital employed}",
      },
      authoredExample: {
        prompt: "Average profit is ₹42,000, the normal rate of return is 12% and net assets are ₹3,05,000. Value goodwill by capitalising average profits.",
        steps: [
          "Capitalised value = 42,000 × 100 ÷ 12 = 3,50,000.",
          "Goodwill = 3,50,000 − 3,05,000.",
        ],
        answer: "₹45,000",
      },
      selfCheckExample: {
        prompt: "Super profit is ₹4,800 and the normal rate of return is 12%. Value goodwill by capitalising super profit.",
        steps: ["4,800 × 100 ÷ 12."],
        answer: "₹40,000",
      },
      practiceSet: [
        { prompt: "Total assets ₹3,60,000 (no goodwill); outside liabilities ₹70,000. Capital employed?", answer: "₹2,90,000" },
        { prompt: "Average profit ₹18,000; normal rate 8%. Capitalised value?", answer: "₹2,25,000" },
        { prompt: "Name the four methods of valuing goodwill.", answer: "Average profit, super profit, capitalisation of average profits, capitalisation of super profits" },
      ],
      pyqExampleId: "1c56dcdc-bd56-4993-a714-5bb0fe636c83",
      traps: [
        {
          title: "Capital employed leaves out goodwill",
          body: "Existing goodwill and fictitious assets are left out of the assets when capital employed is worked out.",
        },
        {
          title: "Normal profit is not capitalised",
          body: "Only average profits or super profits are capitalised. Normal profit is the benchmark, not a basis of valuation.",
        },
        {
          title: "Both routes agree",
          body: "Capitalising super profit gives the same goodwill as capitalising average profit and subtracting capital employed.",
        },
      ],
    },
  ],
};
