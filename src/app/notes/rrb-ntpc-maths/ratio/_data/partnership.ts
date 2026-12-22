import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RA_PARTNERSHIP_NOTE: SubtopicNote = {
  subtopicName: "Partnership",
  title: "Partnership",
  oneLineDefinition:
    "Partners share a profit in the ratio of capital times the months it stayed in the business; when everyone stays all year, that is just the ratio of capitals.",
  whyItMatters:
    "Fifteen questions in the bank, seven EASY and eight MODERATE. Seven share a profit in the ratio of capitals alone; eight bring in time, with a partner who joins late or takes money out part of the way through. Work in ratio units throughout: the rupee amounts in these stems are often not needed at all.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrapa-capital",
      name: "Profit in the ratio of capitals",
      intuition:
        "If two partners put money in for the same length of time, each rupee invested earns the same profit. So a partner who put in twice as much takes twice the profit, and the profit splits in the ratio of the capitals.",
      definition:
        "- Same time for everyone: **profit ratio = capital ratio**. Share of A \\(= \\frac{\\text{A's capital}}{\\text{total capital}} \\times \\text{profit}\\).\n" +
        "- **Fast route**: profit per rupee \\(= \\frac{\\text{profit}}{\\text{total capital}}\\). If that is a clean number (0.4, \\(\\frac{1}{3}\\)), multiply it into the one capital asked for.\n" +
        "- **Difference of two shares**: (difference of their parts) times one part. No need to find both shares.\n" +
        "- **One partner hands money to another**: write the shares as \\(ak, bk, ck\\), add the amount to the receiver, take it from the giver, and set up the equality the question states.",
      formula: {
        label: "Share for equal time",
        latex: "\\text{Share of A} = \\frac{C_A}{C_A + C_B + C_C} \\times \\text{Profit}",
      },
      authoredExample: {
        prompt: "P, Q and R invest ₹2,400, ₹3,000 and ₹3,600 for one year. The profit is ₹4,500. What is R's share?",
        steps: [
          "Total capital \\(= 2400 + 3000 + 3600 = 9000\\).",
          "Fast route: profit per rupee \\(= \\frac{4500}{9000} = 0.5\\), so R gets \\(3600 \\times 0.5 = 1800\\).",
          "Check: P gets 1200 and Q gets 1500, and \\(1200 + 1500 + 1800 = 4500\\).",
        ],
        answer: "₹1,800",
      },
      selfCheckExample: {
        prompt: "X and Y invest in the ratio 7 : 11, and the profit is ₹5,400. What is the difference between their shares?",
        steps: [
          "Total parts \\(= 18\\), so one part \\(= \\frac{5400}{18} = 300\\).",
          "Difference \\(= (11 - 7) \\times 300 = 1200\\) rupees.",
        ],
        answer: "₹1,200",
      },
      practiceSet: [
        { prompt: "A and B invest in the ratio 2 : 3 and earn ₹12,000. What is A's share?", answer: "₹4,800" },
        { prompt: "Two partners invest ₹6,000 and ₹9,000 for a year. The profit is ₹3,500. What is the second partner's share?", answer: "₹2,100" },
        { prompt: "A, B and C invest in the ratio 3 : 4 : 5 and earn ₹24,000. What is C's share?", answer: "₹10,000" },
        {
          prompt: "A profit is shared in the ratio 2 : 3 : 5 among A, B and C. C gives ₹1,000 of his share to B, and then B and C hold equal amounts. What is the total profit?",
          answer: "₹10,000",
        },
      ],
      pyqExampleId: "aa1cb579-8617-4cbb-85ae-1ac3d14b2fcf",
      traps: [
        {
          title: "Dividing by the other partner's term",
          body:
            "With capitals in the ratio 3 : 2, B's share is \\(\\frac{2}{5}\\) of the profit, not \\(\\frac{2}{3}\\). A share is a part of the WHOLE, so the denominator is the sum of the terms.",
        },
        {
          title: "Closing the wrong gap in a transfer",
          body:
            "When A receives money from B so that A equals C, the amount closes the gap between A and C, not between A and B. Write A's new share and C's share and set them equal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrapa-time",
      name: "Capital times months",
      intuition:
        "₹1,000 kept in a business for 12 months does as much work as ₹2,000 kept for 6. So weigh each partner's money by how long it stayed in: the product, capital times months, is what the profit is shared by.",
      definition:
        "- **Profit ratio = ratio of capital \\(\\times\\) months** for each partner.\n" +
        "- **Joins late**: a partner who joins after m months is in for \\(12 - m\\) months of a one-year business.\n" +
        "- **Money taken out or added**: split the year at each change and add the pieces. ₹15,000 for 4 months then ₹9,000 for 8 months is \\(60000 + 72000 = 132000\\).\n" +
        "- A partner who withdraws 40% keeps 60% of the capital for the rest of the year; one who withdraws half keeps half.\n" +
        "- **Fast route**: work in ratio units, not rupees. If capitals are 3 : 4 : 2, use 3, 4 and 2. A rupee amount for one partner only fixes the unit, so it can be ignored when the question asks for a share or a difference of the profit.",
      formula: {
        label: "Capital times months",
        latex: "P_A : P_B = C_A t_A : C_B t_B",
      },
      authoredExample: {
        prompt: "P and Q start a business with capitals in the ratio 3 : 4. After 4 months R joins with a capital equal to P's. The profit at the end of the year is ₹9,000. What is R's share?",
        steps: [
          "Use units: P = 3 for 12 months, Q = 4 for 12 months, R = 3 for \\(12 - 4 = 8\\) months.",
          "Capital times months: \\(36 : 48 : 24 = 3 : 4 : 2\\), a total of 9 parts.",
          "One part \\(= \\frac{9000}{9} = 1000\\), so R gets \\(2 \\times 1000 = 2000\\) rupees.",
        ],
        answer: "₹2,000",
      },
      selfCheckExample: {
        prompt: "A invests ₹8,000 for a whole year. B invests ₹12,000 but takes out half of it after 4 months. In what ratio do they share the profit?",
        steps: [
          "A: \\(8000 \\times 12 = 96000\\).",
          "B: \\(12000 \\times 4 + 6000 \\times 8 = 48000 + 48000 = 96000\\).",
          "The ratio is 1 : 1.",
        ],
        answer: "1 : 1",
      },
      practiceSet: [
        { prompt: "A invests ₹5,000 for 12 months and B invests ₹6,000 for 10 months. In what ratio is the profit shared?", answer: "1 : 1" },
        {
          prompt: "X and Y invest in the ratio 2 : 3. After 3 months Z joins with the same capital as Y. In what ratio is the year's profit shared?",
          answer: "8 : 12 : 9",
        },
        {
          prompt: "A invests ₹10,000 and takes out ₹4,000 after 6 months. What are A's capital-months for the year?",
          answer: "96,000",
        },
        { prompt: "P keeps his capital in a business for 9 months and Q keeps an equal capital in it for 12 months. In what ratio is the profit shared?", answer: "3 : 4" },
      ],
      pyqExampleId: "fa95815c-8d07-4247-826a-32ee30197c38",
      traps: [
        {
          title: "Counting the months before joining",
          body:
            "A partner who joins after 5 months is in the business for 7 months of the year, not 5. Subtract the waiting time from 12.",
        },
        {
          title: "Using the withdrawn amount instead of what is left",
          body:
            "If a partner with ₹20,000 withdraws 25%, the capital for the rest of the year is ₹15,000, not ₹5,000. Multiply the months by the money that stays in.",
        },
      ],
    },
  ],
};
