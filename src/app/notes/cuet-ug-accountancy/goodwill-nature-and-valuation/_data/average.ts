import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_GW_AVERAGE_NOTE: SubtopicNote = {
  subtopicName: "Goodwill and the Average Profit Method",
  title: "Goodwill and the Average Profit Method",
  oneLineDefinition:
    "What goodwill is, what affects its value, when it is valued and recorded, and valuing it at a number of years' purchase of average profits.",
  whyItMatters:
    "This page has 7 questions, 5 of them EASY, from every year 2023 to 2026. Four are on what goodwill is, when it is valued and when it is recorded; three on the average profit method and adjusting past profits.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetagw-nature",
      name: "What goodwill is",
      intuition:
        "A firm that has run well for years earns more than a new firm with the same assets would. That extra earning power, from its name, location, customers and skill, is goodwill: an asset you cannot see or touch.",
      definition:
        "- **Goodwill** is the value of a firm's reputation: the advantage that lets it earn more than normal profits.\n" +
        "- It is an **intangible** asset: identifiable, non-monetary and without physical substance, held for use in the business. The Accounting Standard on intangible assets gives this definition.\n" +
        "- **Factors** that affect its value are the firm's own: nature of business, location, efficiency of management, market situation, and special advantages such as licences or long contracts.\n" +
        "- It is **valued** whenever partners' rights to future profits change: a change in the profit-sharing ratio, and the admission, retirement or death of a partner; also on the sale or amalgamation of a business.\n" +
        "- **Purchased goodwill**, paid for when a business is bought, is recorded as an asset. **Self-generated goodwill** is not recorded, because its cost cannot be measured reliably.",
      table: {
        columns: ["Kind", "In the books?"],
        rows: [
          { cells: ["Purchased goodwill", "Recorded as an asset"] },
          { cells: ["Self-generated goodwill", "Not recorded"] },
        ],
      },
      selfCheckExample: {
        prompt: "A partner retires from a firm. Must its goodwill be valued?",
        steps: ["Ask whether any partner's share of future profits changes."],
        answer: "Yes: the continuing partners gain his share of future profits",
      },
      practiceSet: [
        { prompt: "Is goodwill a tangible or an intangible asset?", answer: "Intangible" },
        { prompt: "Name two factors that raise the value of a firm's goodwill.", answer: "Any two of: good location, efficient management, a favourable market, special advantages" },
        { prompt: "Why is self-generated goodwill not recorded?", answer: "Its cost cannot be measured reliably" },
      ],
      pyqExampleId: "5792bddb-528f-40d0-b813-f18ca37c6356",
      traps: [
        {
          title: "Intangible is not fictitious",
          body: "Goodwill has no physical form, but it has real value and can be sold with the business. It is not a fictitious asset.",
        },
        {
          title: "Only purchased goodwill is recorded",
          body: "A firm may have valuable goodwill that it built itself, yet it shows none in its books unless it paid for it.",
        },
        {
          title: "The firm's own factors count",
          body: "Goodwill depends on the firm's own business, location, management and market. Facts about unrelated firms do not change it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetagw-average",
      name: "Average profit method",
      intuition:
        "A buyer of a business pays for the profits it is expected to keep earning. The simplest estimate takes the average of past profits and multiplies it by the number of years' profit the buyer is willing to pay for.",
      definition:
        "- **Goodwill = average profit × number of years' purchase.**\n" +
        "- **Average profit** = total of the past profits ÷ number of years. A loss year is **subtracted** from the total.\n" +
        "- Before averaging, each year's profit is **adjusted**: take out non-recurring gains, add back abnormal losses, and correct errors.\n" +
        "- **Overvalued closing stock** overstates that year's profit, so the excess is deducted from it; it is next year's opening stock, so the same amount is added to next year's profit. Undervalued stock works the other way.",
      formula: {
        label: "Average profit method",
        latex: "\\text{Goodwill} = \\text{Average profit} \\times \\text{Number of years' purchase}",
      },
      authoredExample: {
        prompt: "Profits for the last three years were ₹27,000, ₹33,000 and a loss of ₹3,000. Value goodwill at 2 years' purchase of average profits.",
        steps: [
          "Total = 27,000 + 33,000 − 3,000 = 57,000.",
          "Average = 57,000 ÷ 3 = 19,000.",
          "Goodwill = 19,000 × 2.",
        ],
        answer: "₹38,000",
      },
      selfCheckExample: {
        prompt: "A firm's profit for a year was ₹48,000, but its closing stock was overvalued by ₹3,000. Find that year's adjusted profit.",
        steps: ["Overvalued closing stock overstates the year's profit."],
        answer: "₹45,000",
      },
      practiceSet: [
        { prompt: "Profits ₹21,000, ₹24,000 and ₹33,000. Goodwill at 2 years' purchase of average profit?", answer: "₹52,000" },
        { prompt: "Closing stock of one year was overvalued by ₹3,000. The next year earned ₹52,000. Its adjusted profit?", answer: "₹55,000" },
        { prompt: "A year's profit of ₹40,000 includes a one-time gain of ₹7,000. Profit to use?", answer: "₹33,000" },
      ],
      pyqExampleId: "57b62183-94f6-4ee2-aca7-bfb891887c08",
      traps: [
        {
          title: "A loss year is subtracted",
          body: "Add the profits and subtract any loss, then divide by all the years. Do not drop the loss year from the count.",
        },
        {
          title: "A stock error moves two years",
          body: "An error in closing stock changes that year's profit one way and the next year's profit the other way.",
        },
        {
          title: "Abnormal items come out first",
          body: "Remove one-time gains and losses before averaging; goodwill is paid for profits the firm can keep earning.",
        },
      ],
    },
  ],
};
