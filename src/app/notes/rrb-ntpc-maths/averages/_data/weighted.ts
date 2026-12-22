import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_AV_WEIGHTED_NOTE: SubtopicNote = {
  subtopicName: "Weighted and Combined Averages",
  title: "Weighted and Combined Averages",
  oneLineDefinition:
    "When groups of different sizes are put together, each group's average counts as many times as it has members.",
  whyItMatters:
    "Twenty-five questions in the bank, nearly half the chapter, and all ten of its MODERATE rows. Twenty-two of them are one question with new numbers each shift: three groups at a restaurant, their sizes and their average spend, and the overall average to find. The multiplications are large, so the real skill is testing the four options quickly by deviations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbavwe-combined",
      name: "The average of several groups put together",
      intuition:
        "A big group pulls the combined average towards its own value more than a small group does, because it has more members sharing the total. So you cannot average the averages; you have to rebuild each group's total, add the totals and share them over every member.",
      definition:
        "- Combined average \\(=\\) (sum of group size \\(\\times\\) group average) \\(\\div\\) (sum of group sizes).\n" +
        "- Averaging the group averages is right ONLY when every group has the same size.\n" +
        "- **Bound check:** the answer always lies between the smallest and the largest group average, and with two groups it sits nearer the average of the bigger one. An option outside that range is out at once.\n" +
        "- **Speed move:** when the group sizes share a factor (42, 14 and 21 are \\(7 \\times 6, 7 \\times 2, 7 \\times 3\\)), use the small ratio 6 : 2 : 3 as the sizes. The answer does not change.",
      formula: {
        label: "Combined average of groups",
        latex: "\\bar{x} = \\frac{n_1 a_1 + n_2 a_2 + n_3 a_3}{n_1 + n_2 + n_3}",
        symbols: [
          { symbol: "\\(n_1, n_2, n_3\\)", meaning: "the number of members in each group" },
          { symbol: "\\(a_1, a_2, a_3\\)", meaning: "the average of each group" },
        ],
      },
      authoredExample: {
        prompt:
          "A shop sells 40 shirts at an average price of ₹350, 25 shirts at an average of ₹410 and 35 shirts at an average of ₹290. What is the average price of a shirt sold?",
        steps: [
          "Group totals: \\(40 \\times 350 = 14000\\), \\(25 \\times 410 = 10250\\), \\(35 \\times 290 = 10150\\).",
          "All shirts: \\(14000 + 10250 + 10150 = 34400\\) for \\(40 + 25 + 35 = 100\\) shirts.",
          "Average \\(= 34400 \\div 100 = 344\\). Bound check: 344 lies between 290 and 410.",
        ],
        answer: "₹344",
      },
      selfCheckExample: {
        prompt:
          "Class A has 20 students with an average of 60 marks and class B has 30 students with an average of 70 marks. What is the average of all 50 students?",
        steps: [
          "Totals: \\(20 \\times 60 = 1200\\) and \\(30 \\times 70 = 2100\\).",
          "\\(3300 \\div 50 = 66\\), nearer 70 because class B is bigger.",
        ],
        answer: "66",
      },
      practiceSet: [
        {
          prompt: "A factory pays 12 workers ₹500 a day and 8 workers ₹600 a day. What is the average daily wage?",
          answer: "\\(10800 \\div 20 = 540\\), so ₹540",
        },
        {
          prompt:
            "Two groups of 15 people each have average heights of 160 cm and 170 cm. What is the average height of all 30?",
          answer: "165 cm (equal sizes, so the plain average is right)",
        },
        {
          prompt:
            "Groups of 10, 20 and 30 people have average ages of 30, 24 and 20 years. What is the average age of all 60?",
          answer: "\\(1380 \\div 60 = 23\\) years",
        },
        {
          prompt: "Three groups have averages of 40, 55 and 70. Can the average of all their members together be 75?",
          answer: "No: it must lie between 40 and 70",
        },
      ],
      pyqExampleId: "0f2d6c74-9369-49e0-a5e1-247d6730cec5",
      traps: [
        {
          title: "Averaging the group averages",
          body:
            "Adding the group averages and dividing by the number of groups treats every group as the same size. Groups of 10 and 30 members averaging 20 and 60 give 40 that way, but the true combined average is 2000 over 40, which is 50.",
        },
        {
          title: "Dividing by the number of groups",
          body:
            "The grand total is shared over every member, so divide by the sum of the group sizes, never by the 3 groups.",
        },
        {
          title: "Skipping the bound check",
          body:
            "The combined average cannot be below the smallest group average or above the largest. Ruling out options this way costs a second.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbavwe-deviation",
      name: "Testing the options by deviations",
      intuition:
        "If a value is the true combined average, the amounts by which members spend above it exactly cancel the amounts by which others spend below it. So try an option: work out how far each group sits from it, weight by group size, and see whether the total is zero. The gaps are small numbers, so the multiplying is easy.",
      definition:
        "- **Step 1:** pick a printed option \\(m\\), usually a middle one.\n" +
        "- **Step 2:** for each group find group average \\(- m\\), then multiply by the group size.\n" +
        "- **Step 3:** add the products. If the total is 0, \\(m\\) is the answer.\n" +
        "- **Step 4:** if it is not 0, do not guess again: the true average is \\(m +\\) (total \\(\\div\\) all members). A positive total means the answer is above \\(m\\).\n" +
        "- This is the same algebra as the full method, so it is always safe. The one way to break it is to forget to multiply each gap by its group size.",
      formula: {
        label: "Deviation test",
        latex:
          "\\sum n_i (a_i - m) = 0 \\qquad \\text{True average} = m + \\frac{\\sum n_i (a_i - m)}{\\sum n_i}",
      },
      authoredExample: {
        prompt:
          "Groups of 30, 50 and 20 people spend on average ₹210, ₹180 and ₹235 each. The options are ₹196, ₹200, ₹202 and ₹205. Which is the overall average spend?",
        steps: [
          "Try 202. Gaps: \\(+8, -22, +33\\). Weighted: \\(30 \\times 8 - 50 \\times 22 + 20 \\times 33 = 240 - 1100 + 660 = -200\\).",
          "Not zero, and negative, so the answer is below 202 by \\(200 \\div 100 = 2\\): it is 200.",
          "Confirm with 200: \\(30 \\times 10 - 50 \\times 20 + 20 \\times 35 = 300 - 1000 + 700 = 0\\).",
        ],
        answer: "₹200",
      },
      selfCheckExample: {
        prompt:
          "Groups of 10 and 40 people have average scores of 62 and 47. Use deviations from 50 to find the overall average.",
        steps: [
          "\\(10 \\times (+12) + 40 \\times (-3) = 120 - 120 = 0\\).",
          "The total is zero, so 50 is the overall average.",
        ],
        answer: "50",
      },
      practiceSet: [
        {
          prompt:
            "Groups of 20 and 30 people have averages of 80 and 70. Test 76 by deviations: is it the overall average, and if not, what is?",
          answer: "Total \\(= 80 - 180 = -100\\), so no: \\(76 - 2 = 74\\)",
        },
        {
          prompt: "Groups of 12 and 18 people have averages of 45 and 60. Find the overall average using deviations from 50.",
          answer: "\\(-60 + 180 = 120\\), \\(120 \\div 30 = 4\\), so 54",
        },
        {
          prompt: "Three groups of 5, 10 and 5 people have averages of 90, 100 and 110. What is the overall average?",
          answer: "100 (deviations from 100 add to 0)",
        },
        {
          prompt:
            "Groups of 25 and 75 people have averages of 120 and 80. Find the overall average using deviations from 80.",
          answer: "\\(25 \\times 40 = 1000\\), \\(1000 \\div 100 = 10\\), so 90",
        },
      ],
      pyqExampleId: "e801d79b-f577-4e82-9779-11459008c524",
      traps: [
        {
          title: "Adding the gaps without the group sizes",
          body:
            "A gap of 12 above for 10 people and a gap of 3 below for 40 people cancel exactly. Adding 12 and minus 3 without the sizes gives 9 and a wrong verdict.",
        },
        {
          title: "Correcting in the wrong direction",
          body:
            "A positive deviation total means members spend more than the trial value on balance, so the true average is ABOVE the trial value. A negative total means it is below.",
        },
        {
          title: "Trying all four options one by one",
          body:
            "One trial is enough. If the total is not zero, divide it by the number of members and move the trial value by that amount.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbavwe-weights",
      name: "Weights given as percentages, ratios or the values themselves",
      intuition:
        "A weight says how much a value counts. A test worth 60% of a grade counts more than an assignment worth 40%, so the final score leans towards the test. Group sizes are just one kind of weight; percentages and ratios work the same way.",
      definition:
        "- **Weighted mean** \\(=\\) (sum of weight \\(\\times\\) value) \\(\\div\\) (sum of weights).\n" +
        "- Percentage weights add to 100, so divide by 100. Ratio weights 3 : 2 : 1 add to 6.\n" +
        "- **Speed move for two values:** the mean sits between them, and its distance from the lower value is the gap times the higher value's share of the weight. With 30% on 70 and 70% on 90: \\(70 + 20 \\times 0.7 = 84\\).\n" +
        "- **Weights equal to the values** \\(1, 2, \\dots, n\\): the weighted mean is the sum of squares over the sum, which comes to \\(\\frac{2n+1}{3}\\).",
      formula: {
        label: "Weighted mean",
        latex:
          "\\bar{x}_w = \\frac{\\sum w x}{\\sum w} \\qquad \\frac{1^2 + 2^2 + \\dots + n^2}{1 + 2 + \\dots + n} = \\frac{2n+1}{3}",
      },
      authoredExample: {
        prompt:
          "A course grade is 30% project and 70% final test. A student scores 70 in the project and 90 in the test. What is the course grade?",
        steps: [
          "Full method: \\(\\frac{30 \\times 70 + 70 \\times 90}{100} = \\frac{2100 + 6300}{100} = 84\\).",
          "Speed move: the gap is 20, and the test carries 0.7 of the weight, so \\(70 + 20 \\times 0.7 = 84\\).",
        ],
        answer: "84",
      },
      selfCheckExample: {
        prompt: "Find the weighted mean of 2, 4 and 6 when their weights are 3, 2 and 1.",
        steps: ["\\(\\frac{3 \\times 2 + 2 \\times 4 + 1 \\times 6}{3 + 2 + 1} = \\frac{20}{6} = \\frac{10}{3}\\)."],
        answer: "\\(\\frac{10}{3}\\)",
      },
      practiceSet: [
        { prompt: "Marks of 50 and 80 carry weights 1 and 2. Find the weighted mean.", answer: "\\(210 \\div 3 = 70\\)" },
        {
          prompt: "Find the weighted mean of the first 4 natural numbers when each number's weight is the number itself.",
          answer: "\\(30 \\div 10 = 3\\)",
        },
        {
          prompt:
            "Theory counts 75% and practical 25%. A student scores 64 in theory and 88 in practical. Find the final score.",
          answer: "\\(48 + 22 = 70\\)",
        },
        { prompt: "Find the weighted mean of 10 and 20 when their weights are 3 and 1.", answer: "\\(50 \\div 4 = 12.5\\)" },
      ],
      pyqExampleId: "aa0ac94c-cd28-4564-b762-9f09d9625b1b",
      traps: [
        {
          title: "Taking the plain average of the scores",
          body:
            "When the weights differ, the plain average of the two scores is wrong and is usually printed as an option. The answer leans towards the score with the bigger weight.",
        },
        {
          title: "Dividing by the number of values",
          body:
            "Divide by the sum of the weights. Weights 3, 2 and 1 mean dividing by 6, not by 3.",
        },
      ],
    },
  ],
};
