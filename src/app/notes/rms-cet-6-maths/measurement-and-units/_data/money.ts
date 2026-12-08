import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_MU_MONEY_NOTE: SubtopicNote = {
  subtopicName: "Money",
  title: "Money",
  oneLineDefinition:
    "Money sums are plain adding, subtracting and multiplying of rupees, with 100 paise in a rupee; read the question for what is spent, what is left and over how many months.",
  whyItMatters:
    "Six of the twenty-two questions are on this page, five EASY and one MODERATE: paise to rupees, the change from Rs 550, money left after buying a TV or three machines, a month's salary for 92 workers, and a year's savings.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6mumo-paise",
      name: "Rupees and paise",
      intuition:
        "One rupee is 100 paise, just as one metre is 100 centimetres. So 725 paise is 7 rupees and 25 paise, written Rs 7.25.",
      definition:
        "- **1 rupee = 100 paise.**\n" +
        "- Paise to rupees: **divide by 100** (725 p = Rs 7.25).\n" +
        "- Rupees to paise: **multiply by 100** (Rs 3.40 = 340 p).\n" +
        "- In rupees and paise the point has **two** digits after it: Rs 5.05 is 5 rupees 5 paise.",
      table: {
        columns: ["Paise", "Rupees"],
        rows: [
          { cells: ["50 paise", "Rs 0.50"] },
          { cells: ["100 paise", "Rs 1"] },
          { cells: ["125 paise", "Rs 1.25"] },
          { cells: ["505 paise", "Rs 5.05"] },
          { cells: ["1000 paise", "Rs 10"] },
        ],
        caption: "Divide paise by 100 to get rupees.",
      },
      selfCheckExample: {
        prompt: "Convert 950 paise to rupees.",
        steps: ["950 ÷ 100."],
        answer: "Rs 9.50",
      },
      practiceSet: [
        { prompt: "Convert Rs 6.75 to paise.", answer: "675 paise" },
        { prompt: "Write 8 rupees 5 paise in rupees.", answer: "Rs 8.05" },
        { prompt: "Convert 60 paise to rupees.", answer: "Rs 0.60" },
        { prompt: "How many 50 paise coins make Rs 20?", answer: "40" },
      ],
      pyqExampleId: "5d496f66-9608-4465-92a6-28a16fede5cc",
      traps: [
        {
          title: "Putting one digit after the point",
          body: "5 paise is Rs 0.05, not Rs 0.5. 725 paise is Rs 7.25.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6mumo-bills",
      name: "Bills, change and savings",
      intuition:
        "Most money questions are a short story. Spending takes money away, a price for many items is a multiplication, and saving a fixed amount every month for a year is twelve of those amounts.",
      definition:
        "- **Change returned = money given − cost.**\n" +
        "- **Money left = money at the start − total spent** (add up all the purchases first).\n" +
        "- **Cost of many = cost of one × number**; the same for a salary paid to many workers.\n" +
        "- **Saving each month = income − spending**; **for a year, × 12**.",
      formula: {
        label: "Savings in a year",
        latex: "\\text{yearly saving} = (\\text{income} - \\text{spending}) \\times 12",
        symbols: [
          { symbol: "income, spending", meaning: "per month" },
        ],
      },
      authoredExample: {
        prompt: "Meena earns Rs 12000 a month and spends Rs 9500. How much does she save in a year?",
        steps: [
          "Each month: \\(12000 - 9500 = 2500\\).",
          "A year: \\(2500 \\times 12 = 30000\\).",
        ],
        answer: "Rs 30000",
      },
      selfCheckExample: {
        prompt: "You buy 3 notebooks at Rs 45 each and pay with a Rs 200 note. How much change do you get?",
        steps: ["Cost 135; 200 − 135."],
        answer: "Rs 65",
      },
      practiceSet: [
        { prompt: "Rahul had Rs 10000. He bought a phone for Rs 6450. How much is left?", answer: "Rs 3550" },
        { prompt: "A school pays each of 25 teachers Rs 3200 a month. Find the total monthly salary.", answer: "Rs 80000" },
        { prompt: "Asha had Rs 5000. She spent Rs 1250, Rs 975 and Rs 2100. How much is left?", answer: "Rs 675" },
        { prompt: "A man saves Rs 1500 a month. How much does he save in a year?", answer: "Rs 18000" },
      ],
      pyqExampleId: "aee18cf4-fb40-404d-9ba1-93ec2e68985d",
      traps: [
        {
          title: "Giving one month's saving for a year",
          body: "Saving Rs 6500 a month is Rs 78000 in a year: multiply by 12.",
        },
        {
          title: "Subtracting one purchase only",
          body: "With three purchases, add all three first (Rs 117138), then take the total from the money at the start.",
        },
      ],
    },
  ],
};
