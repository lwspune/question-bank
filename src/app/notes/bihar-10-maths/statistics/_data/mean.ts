import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_ST_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Mean of Grouped Data",
  title: "Class Size, Class Marks and the Mean of Grouped Data",
  oneLineDefinition:
    "In grouped data each class is stood in for by its class mark, the middle of the class, so the mean is the sum of f times the class mark divided by the sum of f.",
  whyItMatters:
    "2 questions, both from 2025: an MCQ on the length of the classes 2-5, 5-8, 8-11, and a short answer finding the mean of a table of seven classes with frequencies.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmst-class-size",
      name: "Class size and class mark",
      intuition:
        "A class like 20-30 is a box holding every value from 20 up to 30. Its width is the class size, and its middle point is the one number that stands for the whole box.",
      definition:
        "- In the class 20-30, 20 is the **lower limit** and 30 the **upper limit**.\n" +
        "- **Class size** (length of the class) \\(=\\) upper limit \\(-\\) lower limit. In a table of equal classes it is also the gap between two lower limits.\n" +
        "- **Class mark** \\(= \\dfrac{\\text{upper limit} + \\text{lower limit}}{2}\\), the middle of the class.\n" +
        "- Two class marks next to each other also differ by the class size.",
      formula: {
        label: "Class mark",
        latex: "x_i = \\frac{\\text{upper limit} + \\text{lower limit}}{2}",
      },
      authoredExample: {
        prompt: "For the classes 10-16, 16-22, 22-28, find the class size and the class mark of each class.",
        steps: [
          "Class size \\(= 16 - 10 = 6\\).",
          "Class marks: \\(\\dfrac{10 + 16}{2} = 13\\), \\(\\dfrac{16 + 22}{2} = 19\\), \\(\\dfrac{22 + 28}{2} = 25\\).",
        ],
        answer: "Class size 6; class marks 13, 19, 25",
      },
      selfCheckExample: {
        prompt: "Find the class mark of the class 35-50.",
        steps: ["\\(\\dfrac{35 + 50}{2} = \\dfrac{85}{2}\\)."],
        answer: "42.5",
      },
      practiceSet: [
        {
          prompt: "The class marks of a table are 14, 21, 28, 35. Find the class size.",
          answer: "\\(21 - 14 = 7\\)",
        },
      ],
      pyqExampleId: "c270a79a-8ae6-49b1-af17-bba914778e65",
      traps: [
        {
          title: "Taking the class mark as the class size",
          body: "For 10-16 the size is 6, the width of the class. The middle point, 13, is the class mark. An MCQ may print both.",
        },
        {
          title: "Adding the limits instead of subtracting",
          body: "Class size is upper minus lower. Upper plus lower, halved, is the class mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmst-grouped-mean",
      name: "Mean of grouped data (direct method)",
      intuition:
        "We do not know the exact values inside a class, so we take every value in it to sit at the class mark. Then the table works just like a frequency table of single values.",
      definition:
        "- Make the columns: class, class mark \\(x_i\\), frequency \\(f_i\\), and \\(f_i x_i\\).\n" +
        "- Add the last two columns to get \\(\\sum f_i\\) and \\(\\sum f_i x_i\\).\n" +
        "- Mean \\(= \\dfrac{\\sum f_i x_i}{\\sum f_i}\\).\n" +
        "- A written answer shows the full table with its total row, then the formula and the division.\n" +
        "- The mean must lie between the smallest and the largest class mark: use this to check.",
      formula: {
        label: "Mean of grouped data",
        latex: "\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}",
        symbols: [
          { symbol: "\\(x_i\\)", meaning: "class mark of a class" },
          { symbol: "\\(f_i\\)", meaning: "frequency of that class" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean: classes 0-10, 10-20, 20-30, 30-40 with frequencies 4, 6, 7, 3.",
        steps: [
          "Class marks \\(x_i\\): 5, 15, 25, 35.",
          "\\(f_i x_i\\): 20, 90, 175, 105, so \\(\\sum f_i x_i = 390\\).",
          "\\(\\sum f_i = 4 + 6 + 7 + 3 = 20\\).",
          "Mean \\(= \\dfrac{390}{20} = 19.5\\).",
        ],
        answer: "19.5",
      },
      selfCheckExample: {
        prompt: "Find the mean: classes 2-6, 6-10, 10-14 with frequencies 3, 5, 2.",
        steps: ["Class marks 4, 8, 12; \\(\\sum f_i x_i = 12 + 40 + 24 = 76\\); \\(\\sum f_i = 10\\)."],
        answer: "7.6",
      },
      practiceSet: [
        {
          prompt: "Find the mean: classes 50-60, 60-70, 70-80 with frequencies 2, 5, 3.",
          answer: "Class marks 55, 65, 75: \\(\\dfrac{110 + 325 + 225}{10} = 66\\)",
        },
      ],
      pyqExampleId: "089d6a53-1090-4f3d-a9f1-65b238909439",
      traps: [
        {
          title: "Using a class limit instead of the class mark",
          body: "Multiply each frequency by the middle of its class. Using the lower limit makes the mean too small by half a class.",
        },
        {
          title: "No table in a written answer",
          body: "The marks are given for the steps. Show the class mark and \\(f_i x_i\\) columns with their totals, not just the final division.",
        },
      ],
    },
  ],
};
