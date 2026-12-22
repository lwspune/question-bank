import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_AV_SUM_NOTE: SubtopicNote = {
  subtopicName: "Sum and Mean",
  title: "Sum and Mean",
  oneLineDefinition:
    "An average is the total shared out equally, so the average times the number of values gives back the total.",
  whyItMatters:
    "Nine questions in the bank, all EASY, each from a different shift. They are the quickest marks in the chapter: find one average from a list or a given sum, or say what happens to an average when every value is doubled, multiplied or cut by the same amount. The second kind needs no total at all.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbavsu-sum",
      name: "Average, sum and count",
      intuition:
        "Imagine pouring all the values into one pot and giving every value an equal share back. That equal share is the average. Because the share times the number of shares rebuilds the pot, knowing any two of average, sum and count gives you the third.",
      definition:
        "- **Average** \\(=\\) sum of the values \\(\\div\\) number of values.\n" +
        "- Read it the other way too: **sum \\(=\\) average \\(\\times\\) count**. Almost every later page starts by turning averages into sums.\n" +
        "- **Speed move (assumed average):** pick a round number near the values, write how far each value is above or below it, add these gaps, divide by the count and add the result to your round number. It always works, because it is the same sum written in smaller pieces.\n" +
        "- The one way the speed move goes wrong is forgetting the last step: the gaps' total must be divided by the count before you add it.",
      formula: {
        label: "Average, sum and count",
        latex:
          "\\text{Average} = \\frac{\\text{Sum}}{\\text{Count}} \\qquad \\text{Sum} = \\text{Average} \\times \\text{Count}",
      },
      authoredExample: {
        prompt:
          "A shop sells goods worth ₹430, ₹410, ₹450, ₹420 and ₹445 on five days. What is the average sale per day?",
        steps: [
          "Long way: sum \\(= 430 + 410 + 450 + 420 + 445 = 2155\\), and \\(2155 \\div 5 = 431\\).",
          "Quick way: take 430 as the assumed average. The gaps are \\(0, -20, +20, -10, +15\\), which add to \\(+5\\).",
          "Share the gap total over the 5 days: \\(5 \\div 5 = 1\\), so the average is \\(430 + 1 = 431\\).",
        ],
        answer: "₹431",
      },
      selfCheckExample: {
        prompt: "The sum of 15 numbers is 690. What is their average?",
        steps: ["Average \\(= \\frac{690}{15} = 46\\).", "Check: \\(15 \\times 46 = 690\\)."],
        answer: "46",
      },
      practiceSet: [
        { prompt: "Find the average of 23, 27, 31 and 35.", answer: "\\(116 \\div 4 = 29\\)" },
        { prompt: "The average of 8 numbers is 17. What is their sum?", answer: "\\(8 \\times 17 = 136\\)" },
        {
          prompt: "Find the average of 205, 198, 210 and 199 by taking 200 as the assumed average.",
          answer: "Gaps add to 12, and \\(12 \\div 4 = 3\\), so the average is 203",
        },
        { prompt: "Find the average of 6.4, 7.2 and 8.6.", answer: "\\(22.2 \\div 3 = 7.4\\)" },
      ],
      pyqExampleId: "cd41ac05-38df-4da2-a60c-5251a1fc38da",
      traps: [
        {
          title: "Dividing by the wrong count",
          body:
            "Count the values before you divide. Four marks divided by 5, or five marks divided by 4, gives a number that is often printed among the options.",
        },
        {
          title: "Adding the gap total without sharing it",
          body:
            "With 200 as the assumed average for 205, 198, 210 and 199, the gaps add to 12. The average is 200 plus 12 divided by 4, which is 203, not 212.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbavsu-scale",
      name: "Changing every value by the same rule",
      intuition:
        "If every value in a list goes up by 5, the equal share goes up by 5 as well. If every value is tripled, the whole pot is tripled, and so is each equal share. The average simply follows whatever was done to every value.",
      definition:
        "- Add \\(k\\) to every value: the new average is the old average \\(+ k\\).\n" +
        "- Take \\(k\\) away from every value: the new average is the old average \\(- k\\).\n" +
        "- Multiply every value by \\(k\\): the new average is \\(k\\) times the old one. Divide every value by \\(k\\): divide the average by \\(k\\).\n" +
        "- Two steps (multiply, then add) are done to the average in the same order.\n" +
        "- The count does not enter at all, so a printed option equal to the count is a distractor.\n" +
        "- **When the shortcut breaks:** it holds only when EVERY value changes by the same rule. If only one or two values change, go back to the total.",
      formula: {
        label: "Every value changed by the same rule",
        latex:
          "\\text{New average} = \\text{Old average} \\pm k \\qquad \\text{New average} = k \\times \\text{Old average}",
      },
      authoredExample: {
        prompt:
          "The average of 9 numbers is 26. Each number is multiplied by 3, and then 5 is added to it. What is the new average?",
        steps: [
          "Do the same two steps to the average: \\(26 \\times 3 = 78\\), then \\(78 + 5 = 83\\).",
          "Check through the total: \\(9 \\times 26 = 234\\); tripled it is 702; adding 5 to each of 9 numbers adds 45, giving 747.",
          "\\(747 \\div 9 = 83\\).",
        ],
        answer: "83",
      },
      selfCheckExample: {
        prompt: "The average of 20 numbers is 35. If 6 is added to each number, what is the new average?",
        steps: ["Adding 6 to every value adds 6 to the average: \\(35 + 6 = 41\\)."],
        answer: "41",
      },
      practiceSet: [
        { prompt: "The average of 11 numbers is 42. Each number is halved. What is the new average?", answer: "21" },
        {
          prompt: "The average of 6 numbers is 50. Each number is decreased by 12. What is the new average?",
          answer: "38",
        },
        {
          prompt: "The average of 25 numbers is 14. Each number is multiplied by 5. What is the new average?",
          answer: "70",
        },
        {
          prompt: "The average weight of 8 boxes is 12 kg. Each box gets 2 kg heavier. What is the new average weight?",
          answer: "14 kg",
        },
      ],
      pyqExampleId: "725ec245-394e-4a25-b7bd-b625c24e514e",
      traps: [
        {
          title: "Bringing the count into it",
          body:
            "When every value changes by the same rule, the number of values plays no part. An option equal to the count, or to the multiplier alone, is there to catch a guess.",
        },
        {
          title: "Adding the change to the total only once",
          body:
            "If 5 is added to each of 9 numbers, the total grows by 45, not by 5. The average grows by exactly 5.",
        },
        {
          title: "Using the rule when only some values change",
          body:
            "If only one value in a list is doubled, the average does not double. Work out the new total and divide by the count.",
        },
      ],
    },
  ],
};
