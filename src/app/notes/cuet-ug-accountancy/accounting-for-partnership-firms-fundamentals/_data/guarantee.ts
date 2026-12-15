import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_PF_GUARANTEE_NOTE: SubtopicNote = {
  subtopicName: "Guaranteeing a Partner's Profit",
  title: "Guaranteeing a Partner's Profit",
  oneLineDefinition:
    "A minimum profit promised to a partner, who makes good the shortfall and in what ratio, and a partner's guarantee of a minimum fee to the firm.",
  whyItMatters:
    "This page has 7 questions, five of them from a single 2025 case and three of those HARD. Three find a guaranteed partner's deficiency or who bears it; four work through a full appropriation with a fee guarantee and a profit guarantee together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetapf-guarantee",
      name: "Guarantee of a minimum profit",
      intuition:
        "Partners sometimes promise a new or junior partner that his share will not fall below a fixed amount. If his share of profit is less, the shortfall is taken from the partners who gave the promise, in the ratio they agreed.",
      definition:
        "- The guaranteed partner gets the **higher** of his share of profit and the guaranteed amount.\n" +
        "- **Deficiency** = guaranteed amount − his actual share. It is borne by the partners who gave the guarantee: in the ratio agreed, or, if nothing is said, in their old profit-sharing ratio.\n" +
        "- If the guarantee is given by **one** partner, he alone bears the whole deficiency.\n" +
        "- If the partner joins part-way through the year, both his share and the guarantee are taken **for the months he was a partner**.",
      formula: {
        label: "Deficiency on a guarantee",
        latex: "\\text{Deficiency} = \\text{Guaranteed amount} - \\text{Share} \\times \\text{Profit}, \\quad \\text{borne in the guarantors' ratio}",
      },
      authoredExample: {
        prompt: "A and B share profits 3 : 2 and admit C for 1/5 share with a guaranteed minimum of ₹42,000. The firm's profit is ₹1,50,000, and A and B bear any deficiency in their old ratio. Find what A bears.",
        steps: [
          "C's share = 1,50,000 × 1/5 = 30,000.",
          "Deficiency = 42,000 − 30,000 = 12,000.",
          "A bears 12,000 × 3/5.",
        ],
        answer: "₹7,200",
      },
      selfCheckExample: {
        prompt: "In the same firm the profit is ₹2,50,000. Is there any deficiency?",
        steps: ["C's share = 50,000, above the guaranteed 42,000."],
        answer: "No: C takes ₹50,000",
      },
      practiceSet: [
        { prompt: "A guarantee of ₹60,000 a year to a partner who joined for the last 3 months. Guarantee for that year?", answer: "₹15,000" },
        { prompt: "Who bears the deficiency when only P gave the guarantee?", answer: "P alone" },
        { prompt: "Deficiency of ₹9,000 borne by X and Y in 1 : 2. X's part?", answer: "₹3,000" },
      ],
      pyqExampleId: "deea83a0-5318-455d-a6e2-bf8a997d08f7",
      traps: [
        {
          title: "Old ratio, not the new one",
          body: "Unless agreed otherwise, the guarantors bear the deficiency in their old profit-sharing ratio between themselves, not in the new ratio that includes the guaranteed partner.",
        },
        {
          title: "Part-year guarantees",
          body: "For a partner admitted mid-year, cut both the profit and the guarantee down to his months before comparing them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetapf-guarantee-chain",
      name: "Fee guarantees inside a full appropriation",
      intuition:
        "A partner may also promise the firm that he will earn it at least a certain fee. If he falls short, he pays the shortfall into the firm, which raises the profit to be divided. Then interest on capital comes out, then the shares, and finally any profit guarantee to another partner is made good.",
      definition:
        "Work in this order:\n" +
        "- (1) **Fee shortfall:** guaranteed fee − fee earned. It is debited to the partner who gave the guarantee and **added to the profit**.\n" +
        "- (2) **Interest on capital** and other appropriations come out of the adjusted profit.\n" +
        "- (3) The balance is shared in the **profit-sharing ratio**.\n" +
        "- (4) A **profit guarantee** to a partner: compare his share with the guarantee (read whether it includes or excludes interest on capital); the deficiency is borne by the named partners in the named ratio.\n" +
        "- (5) Each guarantor's profit credited = his share − his part of the deficiency.",
      formula: {
        label: "Profit credited to a guarantor",
        latex: "\\text{Profit credited} = \\text{His share of divisible profit} - \\text{His part of the deficiency}",
      },
      authoredExample: {
        prompt: "X, Y and Z share 2 : 2 : 1. X guaranteed the firm fees of ₹2,40,000 but earned ₹1,80,000. Net profit is ₹2,90,000; interest on capital totals ₹24,000. Z is guaranteed ₹80,000 (excluding interest), any deficiency borne by X and Y equally. Find the profit credited to X.",
        steps: [
          "Fee shortfall 60,000: profit = 2,90,000 + 60,000 = 3,50,000.",
          "Less interest on capital: 3,26,000 divisible.",
          "Z's 1/5 = 65,200, a deficiency of 14,800; X bears 7,400.",
          "X's 2/5 = 1,30,400; less 7,400.",
        ],
        answer: "₹1,23,000",
      },
      selfCheckExample: {
        prompt: "A partner guaranteed fees of ₹1,50,000 and earned ₹1,15,000. How is the shortfall treated?",
        steps: ["Shortfall = 35,000."],
        answer: "₹35,000 debited to him and added to the profit to be divided",
      },
      practiceSet: [
        { prompt: "Is a fee shortfall added to or taken from the profit?", answer: "Added: the guarantor pays it in" },
        { prompt: "Which comes first, interest on capital or the profit-sharing split?", answer: "Interest on capital" },
        { prompt: "A guaranteed partner's share is ₹70,000 against a guarantee of ₹75,000. Deficiency?", answer: "₹5,000" },
      ],
      pyqExampleId: "a0701a9d-0e99-4d08-a1c1-073f4dca5e21",
      traps: [
        {
          title: "Adjust the profit first",
          body: "The fee shortfall raises the divisible profit. Working out the guaranteed partner's share before adding it gives too small a share and too large a deficiency.",
        },
        {
          title: "Excluding interest on capital",
          body: "When a guarantee excludes interest on capital, compare it with the share of profit alone, after interest has been taken out.",
        },
        {
          title: "The named ratio, not the main ratio",
          body: "A deficiency is borne in the ratio the deed names for it, which can differ from the profit-sharing ratio.",
        },
      ],
    },
  ],
};
