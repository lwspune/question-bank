import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BN_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Ratios, Averages, Ages and Mixtures",
  title: "Ratios, Averages, Ages and Mixtures",
  oneLineDefinition:
    "Write the unknowns as parts of a ratio or as a sum built from an average, and one equation finds the part that the question asks for.",
  whyItMatters:
    "Seventeen questions in the bank: eight on ratios, shares and fractions of a sum, five on ages, and four on averages and mixtures.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsbnra-ratio",
      name: "Ratios, shares and fractions of a sum",
      intuition:
        "A ratio (गुणोत्तर) tells you how many equal parts each person gets. Find what one part is worth and every share follows.",
      definition:
        "1. **Sharing a total** in a : b : c: one part = total ÷ (a + b + c); each share = its number × one part.\n" +
        "2. **A known difference** between two shares: one part = that difference ÷ the difference of their ratio numbers.\n" +
        "3. **Equal multiples:** if pA = qB = rC, then A : B : C = 1/p : 1/q : 1/r. Multiply through by the LCM of p, q, r to clear fractions.\n" +
        "4. **Fractions of a whole:** the fraction left is 1 minus the fractions given; the known remainder ÷ that fraction gives the whole.\n" +
        "- If p/q is given, put p and q equal to its numerator and denominator in any expression where every term has one of them.",
      authoredExample: {
        prompt: "₹ 2,600 is divided among A, B and C so that 2A = 3B = 4C. Find C's share.",
        steps: [
          "A : B : C = 1/2 : 1/3 : 1/4. Multiply by 12: 6 : 4 : 3.",
          "Parts add to 13, so one part = 2600 ÷ 13 = 200.",
          "C gets 3 parts.",
        ],
        answer: "₹ 600",
      },
      selfCheckExample: {
        prompt: "Boys and girls in a school are in the ratio 7 : 5, and there are 60 more boys than girls. How many students are there?",
        steps: ["The difference is 2 parts = 60, so one part = 30.", "Total = 12 parts."],
        answer: "360",
      },
      practiceSet: [
        { prompt: "₹ 4,200 is split in the ratio 1 : 2 : 4. Find the largest share.", answer: "₹ 2,400", method: "One part = 4200 ÷ 7 = 600." },
        { prompt: "A gets 1/3 of a sum, B gets 1/2 and C gets the remaining ₹ 50. Find the sum.", answer: "₹ 300", method: "C's fraction is 1 − 5/6 = 1/6." },
      ],
      pyqExampleId: "d4deed3b-9b94-41d3-90db-e5e346aae499",
      traps: [
        {
          title: "Using the multipliers as the ratio",
          body: "If 2A = 3B, A is the bigger share: A : B = 3 : 2, not 2 : 3. Take the reciprocals.",
        },
        {
          title: "Dividing by one ratio number",
          body: "One part is the total divided by the SUM of the ratio numbers, or a difference divided by the difference of two of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnra-ages",
      name: "Problems on ages",
      intuition:
        "Everyone grows older by the same number of years, so the gap between two ages never changes. Write the present ages with one unknown and move all of them forward or back together.",
      definition:
        "1. Write the present ages as ak and bk from the given ratio, or as x and x + gap.\n" +
        "2. **n years later** add n to every age; **n years ago** subtract n from every age.\n" +
        "3. Set the new ratio or condition equal and solve for the unknown.\n" +
        "4. The **difference** of two ages is the same at every point in time.\n" +
        "- 'Three times older than' in these papers means three times as old.\n" +
        "- Births and marriages: a person's age at an event = present age − years since the event.",
      authoredExample: {
        prompt: "The present ages of A and B are in the ratio 5 : 7. Four years ago the ratio was 2 : 3. Find their present ages.",
        steps: [
          "Present ages 5k and 7k; four years ago 5k − 4 and 7k − 4.",
          "3(5k − 4) = 2(7k − 4), so 15k − 12 = 14k − 8 and k = 4.",
        ],
        answer: "A is 20, B is 28",
      },
      selfCheckExample: {
        prompt: "A father is 30 years older than his son. In 5 years he will be three times as old as the son. How old is the son now?",
        steps: ["Son x, father x + 30.", "x + 35 = 3(x + 5), so 2x = 20."],
        answer: "10 years",
      },
      practiceSet: [
        { prompt: "Two ages are in the ratio 2 : 5 and add to 42. Find the elder's age.", answer: "30", method: "One part = 42 ÷ 7 = 6." },
        { prompt: "A mother was 28 when her daughter was born. The daughter is now 9. How old is the mother?", answer: "37", method: "The gap of 28 years stays the same." },
      ],
      pyqExampleId: "11aaab9f-36d9-4b15-a89d-bc80e2a3ef92",
      traps: [
        {
          title: "Moving only one age",
          body: "Years later or earlier apply to every person. Add or subtract the same number from each age before you set up the ratio.",
        },
        {
          title: "Reading a past ratio as the present one",
          body: "Take k from the ratio of the time named. If the ratio belongs to years ago, the present ages are those values plus the years.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnra-average",
      name: "Averages and mixtures",
      intuition:
        "An average (सरासरी) is a total shared equally. Work with totals: the change in the total tells you the new member's value.",
      definition:
        "1. **Sum = average × count.**\n" +
        "2. A new value = new sum − old sum.\n" +
        "3. Multiplying every number by k multiplies the average by k; adding k to every number adds k to the average.\n" +
        "4. **Drawing off a mixture:** what is taken out has the same ratio as the whole. Track the liquid that is not topped up.\n" +
        "- A bowling average is runs given ÷ wickets taken; a batting average is runs ÷ innings out.",
      authoredExample: {
        prompt: "A batsman's average after 9 innings is 30. What must he score in the 10th innings to raise it to 33?",
        steps: [
          "Old total = 9 × 30 = 270.",
          "New total = 10 × 33 = 330.",
          "The 10th innings is the difference.",
        ],
        answer: "60",
      },
      selfCheckExample: {
        prompt: "The average of 8 numbers is 12. If 3 is added to each number, what is the new average?",
        steps: ["Adding 3 to every number adds 3 to the average."],
        answer: "15",
      },
      practiceSet: [
        { prompt: "The average of 5 numbers is 20. One is removed and the rest average 18. What was removed?", answer: "28", method: "100 − 4 × 18." },
        { prompt: "40 litres of milk and water are in the ratio 3 : 1. 8 litres are drawn off and replaced by water. Find the new ratio.", answer: "3 : 2", method: "Milk 30 − 6 = 24; water 10 − 2 + 8 = 16." },
      ],
      pyqExampleId: "1146ed7a-2947-4252-ab7c-dabae8534e68",
      traps: [
        {
          title: "Averaging the averages",
          body: "Two groups of different sizes cannot be combined by averaging their averages. Add the totals, then divide by the total count.",
        },
        {
          title: "Only one liquid leaving",
          body: "A drawn-off quantity of mixture takes both liquids in the mixture's ratio. Only the topped-up liquid comes back.",
        },
      ],
    },
  ],
};
