import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_DI_CHARTS_NOTE: SubtopicNote = {
  subtopicName: "Charts and Tables",
  title: "Charts and Tables",
  oneLineDefinition:
    "Turn pie-chart percentages or angles into amounts, and read tables, bar figures and survey diagrams with one clean calculation each.",
  whyItMatters:
    "Nine questions in the bank: four read a pie chart, and five work from a table, a bar figure or a survey diagram.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgdich-pie",
      name: "Pie charts: percentages and angles",
      intuition:
        "A pie chart splits one total. Every slice is a share of that total, given either as a percentage or as an angle out of 360°.",
      definition:
        "1. **Percentage slice:** amount = percentage × total ÷ 100.\n" +
        "2. **Angle slice:** amount = angle ÷ 360 × total. 90° is a quarter, 72° a fifth, 36° a tenth.\n" +
        "3. **Difference between two slices:** subtract the percentages (or angles) first, then convert once.\n" +
        "- **A share of a slice:** '50% of village B' is 0.5 × B's slice × total.\n" +
        "- Check that the slices add to 100% or 360° before trusting a missing one you have worked out.",
      authoredExample: {
        prompt: "A family earns ₹ 36,000 a month. In its pie chart, rent is 90°, food 120° and savings 54°. How much more goes on food than on savings?",
        steps: [
          "Difference in angle: 120° − 54° = 66°.",
          "66 ÷ 360 × 36,000.",
          "= 66 × 100 = ₹ 6,600.",
        ],
        answer: "₹ 6,600",
      },
      selfCheckExample: {
        prompt: "In a pie chart of 2,400 students, Science is 35% and Arts 20%. How many students are in Science and Arts together?",
        steps: ["35% + 20% = 55%.", "55% of 2,400 = 1,320."],
        answer: "1,320",
      },
      practiceSet: [
        { prompt: "A slice of 72° in a pie chart of ₹ 5,00,000. What amount is it?", answer: "₹ 1,00,000", method: "72° is a fifth." },
        { prompt: "Of 4,000 people, a slice of 30% live in town P, and 40% of those cycle to work. How many in P cycle?", answer: "480", method: "0.4 × 0.3 × 4,000." },
      ],
      pyqExampleId: "50cb5e8b-13a0-45d5-9fc6-75fca29ddf88",
      traps: [
        {
          title: "Angles taken as percentages",
          body: "A slice of 90° is 25%, not 90%. Read the chart's label: degrees divide by 360, percentages by 100.",
        },
        {
          title: "Converting twice",
          body: "For a difference, subtract the slices first and convert once. Converting each and subtracting invites a rounding slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgdich-table",
      name: "Tables, bar figures and survey diagrams",
      intuition:
        "A table answers one question at a time. Find the one or two cells the question needs, do one calculation, and ignore the rest.",
      definition:
        "- **Percentage change** between two cells = (new − old) ÷ old × 100.\n" +
        "- **Density or rate** (people per km², marks per student): divide the matching cells, then compare.\n" +
        "- **Missing cells:** fill them from the row and column totals before answering.\n" +
        "- **Survey diagrams** (three overlapping circles): those who lack a skill = total − everyone inside that circle, overlaps included.\n" +
        "- **Ratios from a table:** read both numbers, then cancel common factors.",
      authoredExample: {
        prompt: "Sales were 4,000 units in 2018 and 3,000 in 2021. What is the percentage decrease?",
        steps: [
          "Fall = 4,000 − 3,000 = 1,000.",
          "1,000 ÷ 4,000 × 100 = 25%.",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt: "Town X has 3 lakh people on 600 km², town Y 2 lakh on 250 km². Which is more crowded?",
        steps: ["X: 3,00,000 ÷ 600 = 500 a km².", "Y: 2,00,000 ÷ 250 = 800 a km²."],
        answer: "Town Y",
      },
      practiceSet: [
        { prompt: "In a table, Section P had 40 students with 32 passing; Section Q had 50 with 38 passing. Which section did better?", answer: "Section P", method: "80% against 76%." },
      ],
      pyqExampleId: "6f780fb4-62b3-47f8-bf7c-cfce043bd5d9",
      traps: [
        {
          title: "Dividing by the new value",
          body: "Percentage change divides by the starting value. Dividing a fall of 1,000 by the new 3,000 gives 33%, not 25%.",
        },
        {
          title: "Comparing raw counts",
          body: "A bigger section can have more passes and still the lower pass rate. Compare percentages, not counts.",
        },
      ],
    },
  ],
};
