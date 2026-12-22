import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RA_CHANGING_NOTE: SubtopicNote = {
  subtopicName: "Combining and Changing Ratios",
  title: "Combining and Changing Ratios",
  oneLineDefinition:
    "Two ratios that share a term join into one once that term is made equal, and a ratio after a change is found by changing each term on its own.",
  whyItMatters:
    "Nine questions in the bank, six EASY and three MODERATE. Seven join two or three ratios through a shared term, often to split a sum of money four ways; two change a ratio by a percentage. Every row is the ratio unit from the first page with one extra step before it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrach-chain",
      name: "Joining ratios through a common term",
      intuition:
        "A : B = 2 : 3 and B : C = 4 : 5 use different sized parts for B, so they cannot be laid side by side. Rescale both so B has the same number of parts in each, and the two ratios become one chain.",
      definition:
        "- **Make the shared term equal**: for A : B and B : C, take the LCM of the two B terms and scale each ratio to it. Then read A : B : C straight off.\n" +
        "- **A fourth term**: repeat with C. Scale the whole chain so its C matches the C of C : D (or scale C : D to the chain).\n" +
        "- **Only the two ends asked**: multiply the fractions, \\(\\frac{A}{D} = \\frac{A}{B} \\times \\frac{B}{C} \\times \\frac{C}{D}\\). No chain is needed.\n" +
        "- **The shared term in another place**: A : C and B : C share C, so line up C and write A : B : C. Read which two quantities each ratio names before you start.\n" +
        "- Then share a total with the ratio unit, as on the first page.",
      formula: {
        label: "Two ends of a chain",
        latex: "\\frac{A}{D} = \\frac{A}{B} \\times \\frac{B}{C} \\times \\frac{C}{D}",
      },
      authoredExample: {
        prompt: "P : Q = 3 : 4 and Q : R = 6 : 5. Find P : Q : R.",
        steps: [
          "Q is 4 in the first ratio and 6 in the second. The LCM of 4 and 6 is 12.",
          "Scale: P : Q \\(= 9 : 12\\) and Q : R \\(= 12 : 10\\).",
          "So P : Q : R \\(= 9 : 12 : 10\\). Check: \\(9 : 12 = 3 : 4\\) and \\(12 : 10 = 6 : 5\\).",
        ],
        answer: "9 : 12 : 10",
      },
      selfCheckExample: {
        prompt: "A : B = 2 : 5, B : C = 3 : 4 and C : D = 2 : 3. Find A : D.",
        steps: [
          "\\(\\frac{A}{D} = \\frac{2}{5} \\times \\frac{3}{4} \\times \\frac{2}{3} = \\frac{12}{60} = \\frac{1}{5}\\).",
          "So A : D \\(= 1 : 5\\).",
        ],
        answer: "1 : 5",
      },
      practiceSet: [
        { prompt: "x : y = 5 : 6 and y : z = 4 : 9. Find x : y : z.", answer: "10 : 12 : 27" },
        { prompt: "A : B = 3 : 7 and A : C = 3 : 4. Find A : B : C.", answer: "3 : 7 : 4" },
        {
          prompt: "₹3,400 is shared among P, Q and R so that P : Q = 1 : 2 and Q : R = 3 : 4. How much does R get?",
          answer: "₹1,600 (the ratio is 3 : 6 : 8)",
        },
        { prompt: "A : B = 4 : 5 and B : C = 10 : 7. Find A : C.", answer: "8 : 7" },
      ],
      pyqExampleId: "1897e678-3376-48c1-bf7b-b6841f8a66e1",
      traps: [
        {
          title: "Joining ratios without matching the shared term",
          body:
            "From A : B = 2 : 3 and B : C = 5 : 6, writing A : B : C = 2 : 3 : 6 is wrong: B is 3 parts in one and 5 in the other. Matched at 15, the chain is 10 : 15 : 18.",
        },
        {
          title: "Sharing by a chain you have not finished",
          body:
            "When four people share money, the chain must hold all four terms before you divide. Dividing the total by the sum of a three-term chain gives a unit that fits nobody.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrach-change",
      name: "A ratio after a change",
      intuition:
        "If two prices are 5 : 6 and the first rises by 10%, only the first term grows, by a factor of 1.1. Change each term by its own factor and compare again: the ratio unit stays the same for both.",
      definition:
        "- **Percentage changes**: multiply each term by its own factor, \\(1 + \\frac{r}{100}\\) for a rise and \\(1 - \\frac{r}{100}\\) for a fall. Then clear decimals and cancel.\n" +
        "- The **same percentage** applied to every term leaves the ratio as it was.\n" +
        "- **Items added or removed**: turn the ratio into real counts with the unit, add or remove, then form the new ratio.\n" +
        "- **A new term from a percentage of the total**: with terms adding to S parts, an extra p% of the total is \\(\\frac{p}{100} \\times S\\) parts. That is the new term.",
      formula: {
        label: "Each term by its own factor",
        latex: "a : b \\;\\to\\; a\\left(1 + \\frac{r_1}{100}\\right) : b\\left(1 + \\frac{r_2}{100}\\right)",
      },
      authoredExample: {
        prompt: "The prices of two bikes are in the ratio 5 : 6. The first price rises by 10% and the second falls by 5%. What is the new ratio?",
        steps: [
          "First: \\(5 \\times 1.1 = 5.5\\). Second: \\(6 \\times 0.95 = 5.7\\).",
          "New ratio \\(= 5.5 : 5.7 = 55 : 57\\).",
          "Check with prices 50000 and 60000: they become 55000 and 57000.",
        ],
        answer: "55 : 57",
      },
      selfCheckExample: {
        prompt: "Three items cost in the ratio 2 : 3 : 5. A fourth item adds 30% to the total cost. Write the ratio of all four costs.",
        steps: [
          "The three costs are 10 parts in all, and 30% of 10 parts is 3 parts.",
          "So the ratio is 2 : 3 : 5 : 3.",
        ],
        answer: "2 : 3 : 5 : 3",
      },
      practiceSet: [
        { prompt: "Two incomes are in the ratio 3 : 4, and both rise by 20%. What is the new ratio?", answer: "3 : 4 (unchanged)" },
        { prompt: "The ratio of two numbers is 5 : 8. The first is increased by 40% and the second is unchanged. What is the new ratio?", answer: "7 : 8" },
        {
          prompt: "A class of 36 has boys and girls in the ratio 7 : 5. Three more girls join. What is the new ratio of boys to girls?",
          answer: "7 : 6 (it is 21 : 18)",
        },
        {
          prompt: "Three costs are in the ratio 4 : 6 : 8. A fourth cost adds 50% to the total. Write the ratio of all four costs.",
          answer: "4 : 6 : 8 : 9",
        },
      ],
      pyqExampleId: "07d1df1f-94b6-4062-babe-257c84b926f8",
      traps: [
        {
          title: "Adding the percentage to the ratio term",
          body:
            "A 25% rise on the term 8 makes it \\(8 \\times 1.25 = 10\\), not \\(8 + 25\\). A percentage change multiplies a term; it never adds to it.",
        },
        {
          title: "Thinking an equal rise changes the ratio",
          body:
            "If both salaries rise by 15%, both terms are multiplied by 1.15 and the ratio is the same as before. Only different percentages, or a fixed amount added, change it.",
        },
      ],
    },
  ],
};
