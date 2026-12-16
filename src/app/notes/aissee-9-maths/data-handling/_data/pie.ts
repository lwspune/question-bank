import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_DH_PIE_NOTE: SubtopicNote = {
  subtopicName: "Pie Charts",
  title: "Pie Charts",
  oneLineDefinition:
    "A pie chart shows a whole as a circle of 360°, and each part as a sector whose angle is the same fraction of 360° as the part is of the whole.",
  whyItMatters:
    "Eight of the chapter's 23 questions are on pie charts, the most of any idea in the chapter. Two find a central angle from a percentage, one asks the pie chart's other name, and five turn a sector into an amount, from its angle or its percentage.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9dhpi-angle",
      name: "Central angle of a sector",
      intuition:
        "The whole circle is 360°, so it stands for the whole data. A part that is one quarter of the data gets one quarter of the circle, 90°. Every sector is just the part's share of 360°.",
      definition:
        "- A pie chart is also called a **circle graph** or **circle chart**.\n" +
        "- **Central angle = (value ÷ total) × 360°**, or **(percentage ÷ 100) × 360°**.\n" +
        "- So **1% of the data is 3.6°**.\n" +
        "- All the central angles add up to **360°**, and all the percentages to 100%.",
      formula: {
        label: "Central angle",
        latex: "\\text{central angle} = \\frac{\\text{value}}{\\text{total}} \\times 360^\\circ = \\frac{\\text{percentage}}{100} \\times 360^\\circ",
        symbols: [
          { symbol: "value", meaning: "the part the sector stands for" },
          { symbol: "total", meaning: "the whole data" },
        ],
      },
      authoredExample: {
        prompt: "In a class of 40, 15 children like cricket, 10 football, 9 hockey and 6 tennis. Find the central angle of each sector.",
        steps: [
          "Cricket: \\(\\frac{15}{40} \\times 360^\\circ = 135^\\circ\\). Football: \\(\\frac{10}{40} \\times 360^\\circ = 90^\\circ\\).",
          "Hockey: \\(\\frac{9}{40} \\times 360^\\circ = 81^\\circ\\). Tennis: \\(\\frac{6}{40} \\times 360^\\circ = 54^\\circ\\).",
          "Check: \\(135 + 90 + 81 + 54 = 360\\).",
        ],
        answer: "135°, 90°, 81° and 54°",
      },
      selfCheckExample: {
        prompt: "A sector stands for 25% of the data. Find its central angle.",
        steps: ["\\(\\frac{25}{100} \\times 360^\\circ\\)."],
        answer: "90°",
      },
      practiceSet: [
        { prompt: "What central angle stands for 30% of the data?", answer: "0.3 × 360° = 108°" },
        { prompt: "15 out of 60 students walk to school. Find the central angle of their sector.", answer: "¼ × 360° = 90°" },
        { prompt: "Three sectors of a pie chart have angles 100°, 120° and 80°. Find the angle of the fourth and last sector.", answer: "360° − 300° = 60°" },
        { prompt: "What is another name for a pie chart?", answer: "A circle graph (circle chart)" },
      ],
      pyqExampleId: "6e0a256b-a003-48c2-8bd2-c3a7c1c8b135",
      traps: [
        {
          title: "Using 100 instead of 360",
          body: "A sector's angle is a share of 360°, not of 100. 20% of the data is 72°, not 20°.",
        },
        {
          title: "Angles that do not add to 360°",
          body: "If your sectors add to more or less than 360°, one of them is wrong. Check the total before choosing an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9dhpi-amount",
      name: "Amount from a sector",
      intuition:
        "Run the angle rule backwards. A sector of 90° is a quarter of the circle, so it stands for a quarter of the total. If you know the amount of one sector instead, that tells you the total.",
      definition:
        "- **Amount = (central angle ÷ 360°) × total**, or **(percentage ÷ 100) × total**.\n" +
        "- If one sector's **amount** is known, find the total first: for example, if 30% is 60 people, then 1% is 2 people and 100% is 200.\n" +
        "- To add two sectors, add their angles or percentages first, then turn the sum into an amount.",
      formula: {
        label: "Amount from a sector",
        latex: "\\text{amount} = \\frac{\\text{central angle}}{360^\\circ} \\times \\text{total} = \\frac{\\text{percentage}}{100} \\times \\text{total}",
        symbols: [
          { symbol: "central angle", meaning: "the sector's angle at the centre" },
          { symbol: "total", meaning: "what the whole circle stands for" },
        ],
      },
      authoredExample: {
        prompt: "A family spends ₹ 36,000 a month. In its pie chart the sector for rent is 90° and the sector for food is 120°. How much goes on rent and on food?",
        steps: [
          "Rent: \\(\\frac{90}{360} \\times 36000 = 9000\\), so ₹ 9,000.",
          "Food: \\(\\frac{120}{360} \\times 36000 = 12000\\), so ₹ 12,000.",
        ],
        answer: "Rent ₹ 9,000 and food ₹ 12,000",
      },
      selfCheckExample: {
        prompt: "In a pie chart, 30% of a group is 60 people. How many people are in the group?",
        steps: ["1% is \\(60 \\div 30 = 2\\) people, so 100% is \\(200\\)."],
        answer: "200",
      },
      practiceSet: [
        { prompt: "In a pie chart of 1,000 people, how many people does a sector of 72° stand for?", answer: "72 ÷ 360 × 1000 = 200" },
        { prompt: "A pie chart shows ₹ 24,000 of spending. Find the amount for a sector of 45°.", answer: "⅛ × 24000 = ₹ 3,000" },
        { prompt: "In a pie chart, 25% of the students is 75 students. How many students are there in all?", answer: "300" },
        { prompt: "A pie chart shows 1,200 books, and fiction is 35% of them. How many fiction books are there?", answer: "420" },
      ],
      pyqExampleId: "8775d746-2a4b-47f4-8151-de50369dc299",
      traps: [
        {
          title: "Dividing an angle by 100",
          body: "When the sector is given in degrees, divide by 360. A 45° sector of ₹ 8,000 is ₹ 1,000, not ₹ 3,600.",
        },
        {
          title: "Taking the part for the whole",
          body: "If two sectors making 40% stand for 120 people, the whole group is 300. The 120 is the part, not the total.",
        },
      ],
    },
  ],
};
