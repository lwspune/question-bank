import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_ST_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Mean of Grouped Data",
  title: "Mean of Grouped Data: Class Marks and the Direct Method",
  oneLineDefinition:
    "In a grouped table every value in a class is taken to sit at the class mark, its midpoint; multiply each class mark by its frequency, add, and divide by how many values there are.",
  whyItMatters:
    "4 questions, a 3-mark mean of a grouped table in every paper from 2023 to 2026. In 2023 and 2024 the classes were written with gaps, like 1-5 and 6-10, so each class mark comes from that class's own two limits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmst-class-marks",
      name: "Class marks, even when the classes have gaps",
      intuition:
        "A grouped table does not tell you the exact values in a class. So we pretend they all sit at the centre of the class. That centre is the class mark, the average of the two ends of the class.",
      definition:
        "- **Class mark** \\(x_i = \\dfrac{\\text{lower limit} + \\text{upper limit}}{2}\\).\n" +
        "- It works the same for classes written with gaps, such as 32-38, 39-45: the class mark of 32-38 is 35.\n" +
        "- Neighbouring class marks differ by the class width, so once you have the first, add the width each time and check the last one.",
      formula: {
        label: "Class mark",
        latex: "x_i = \\dfrac{\\text{lower limit} + \\text{upper limit}}{2}",
      },
      authoredExample: {
        prompt: "Write the class marks of the classes 32-38, 39-45 and 46-52.",
        steps: [
          "32-38: \\(\\dfrac{32 + 38}{2} = 35\\).",
          "39-45: \\(\\dfrac{39 + 45}{2} = 42\\).",
          "46-52: \\(\\dfrac{46 + 52}{2} = 49\\). The marks go up by 7, the class width (from 32 to 39).",
        ],
        answer: "35, 42, 49",
      },
      selfCheckExample: {
        prompt: "Find the class mark of the class 61-69.",
        steps: ["\\(\\dfrac{61 + 69}{2} = \\dfrac{130}{2}\\)."],
        answer: "65",
      },
      practiceSet: [
        { prompt: "Write the class mark of the class 0-14.", answer: "7" },
        { prompt: "The class marks of a table are 12, 20, 28. What is the class width?", answer: "8" },
        { prompt: "A class of width 10 has class mark 45. Write the class.", answer: "40-50" },
      ],
      pyqExampleId: "b9568f39-c609-40ec-85df-a7a09b6a58b0",
      traps: [
        {
          title: "The upper limit used as the class mark",
          body: "The class mark is the middle of the class, not its end. Add the two limits and halve the sum.",
        },
        {
          title: "Rounding the class mark",
          body: "A class like 10-15 has class mark 12.5. Keep the decimal; rounding it to 12 or 13 changes every product after it.",
        },
        {
          title: "Wrong total frequency",
          body: "Add the frequency column on its own line and write \\(\\Sigma f_i = \\ldots\\) before you divide. A slip in this one sum spoils the whole answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmst-direct-mean",
      name: "The direct method for the mean",
      intuition:
        "If 7 values sit at 18, together they add 7 × 18 to the total. Do this for every class, add up, and share the total over all the values. That is the mean.",
      definition:
        "- Make a table with columns: class, \\(f_i\\), \\(x_i\\), \\(f_ix_i\\).\n" +
        "- Add the \\(f_i\\) column and the \\(f_ix_i\\) column.\n" +
        "- Mean \\(\\bar{x} = \\dfrac{\\Sigma f_ix_i}{\\Sigma f_i}\\).\n" +
        "- With large class marks, NCERT also allows the assumed mean and step-deviation methods; they give the same answer.\n" +
        "- Check: the mean must lie between the first and the last class marks.",
      formula: {
        label: "Mean by the direct method",
        latex: "\\bar{x} = \\dfrac{\\Sigma f_i x_i}{\\Sigma f_i}",
        symbols: [
          { symbol: "\\(f_i\\)", meaning: "frequency of a class" },
          { symbol: "\\(x_i\\)", meaning: "class mark of that class" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean for the classes 0-12, 12-24, 24-36, 36-48 with frequencies 1, 7, 6, 2.",
        steps: [
          "Class marks \\(x_i\\): 6, 18, 30, 42.",
          "\\(f_ix_i\\): \\(1 \\times 6 = 6\\), \\(7 \\times 18 = 126\\), \\(6 \\times 30 = 180\\), \\(2 \\times 42 = 84\\).",
          "\\(\\Sigma f_i = 16\\) and \\(\\Sigma f_ix_i = 396\\).",
          "Mean \\(= \\dfrac{396}{16} = 24.75\\). It lies between 6 and 42, as it must.",
        ],
        answer: "24.75",
      },
      selfCheckExample: {
        prompt: "Find the mean for the classes 100-120, 120-140, 140-160 with frequencies 2, 12, 6.",
        steps: [
          "Class marks 110, 130, 150; \\(f_ix_i\\): 220, 1560, 900.",
          "\\(\\Sigma f_ix_i = 2680\\), \\(\\Sigma f_i = 20\\).",
        ],
        answer: "134",
      },
      practiceSet: [
        { prompt: "Class marks 6, 10, 14 have frequencies 3, 5, 2. Find the mean.", answer: "\\(\\dfrac{18 + 50 + 28}{10} = 9.6\\)" },
        { prompt: "The classes 0-10, 10-20, 20-30 have frequencies 2, \\(k\\), 3, and the mean is 16. Find \\(k\\).", answer: "\\(\\dfrac{10 + 15k + 75}{5 + k} = 16\\) gives \\(85 + 15k = 80 + 16k\\), so \\(k = 5\\)" },
      ],
      pyqExampleId: "401f6524-5db7-4f43-b8d1-b86b7410073d",
      traps: [
        {
          title: "Dividing by the number of classes",
          body: "The mean divides by \\(\\Sigma f_i\\), the total of all the frequencies, not by how many classes the table has.",
        },
        {
          title: "Adding \\(f_i\\) and \\(x_i\\)",
          body: "Each class adds \\(f_i\\) TIMES \\(x_i\\) to the total. Write the \\(f_ix_i\\) column; a missing column is a lost step mark.",
        },
        {
          title: "No check on the answer",
          body: "A mean outside the range of the class marks means a slip in a product or a sum. Look back before you move on.",
        },
      ],
    },
  ],
};
