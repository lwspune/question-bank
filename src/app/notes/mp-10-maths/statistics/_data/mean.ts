import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_ST_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Mean of Grouped Data",
  title: "Mean of Grouped Data: Class Marks and Short Methods",
  oneLineDefinition:
    "Each class stands for its middle value, the class mark, and the mean of the table is the sum of frequency times class mark divided by the total frequency.",
  whyItMatters:
    "6 questions. Two were one-sentence answers asking the class mark of 20-40 (2023 and 2025). Four were 4-mark questions: the mean literacy rate of a table of cities (2023, and 2025 by the assumed mean method) and the mean daily food expenditure of 25 households by a suitable method (the same table in 2024 and 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmst-class-mark",
      name: "The class mark of a class",
      intuition:
        "Inside a class like 35-55 we do not know the exact values. So we let the middle of the class speak for every value in it. That middle point is the class mark.",
      definition:
        "- **Class mark** (mid-point) of a class = (lower limit + upper limit) ÷ 2.\n" +
        "- It is written \\(x_i\\) and is the value used for that class in every method of finding the mean.\n" +
        "- Class marks of equal classes go up in steps of the class width.",
      formula: {
        label: "Class mark",
        latex: "x_i = \\frac{\\text{upper class limit} + \\text{lower class limit}}{2}",
      },
      authoredExample: {
        prompt: "Find the class mark of the class 35-55.",
        steps: [
          "Add the two limits: \\(35 + 55 = 90\\).",
          "Halve the sum: \\(\\dfrac{90}{2} = 45\\).",
        ],
        answer: "45",
      },
      selfCheckExample: {
        prompt: "A class has lower limit 64 and upper limit 72. What is its class mark?",
        steps: ["\\(\\dfrac{64 + 72}{2} = \\dfrac{136}{2}\\)."],
        answer: "68",
      },
      practiceSet: [
        { prompt: "A class of width 6 has class mark 27. Write the class.", answer: "24-30" },
        { prompt: "The class marks of a table are 7, 13, 19, 25. What is the class width?", answer: "6" },
        { prompt: "Write the class mark of the class 0-12.", answer: "6" },
      ],
      pyqExampleId: "0eb1fe20-57b0-450d-bd80-090ba763428c",
      traps: [
        {
          title: "Halving the width instead of the sum",
          body: "For 35-55, (55 − 35) ÷ 2 = 10 is half the width, not the class mark. Add the limits first: (35 + 55) ÷ 2 = 45.",
        },
        {
          title: "Taking a limit as the class mark",
          body: "The class mark of 0-12 is 6, not 0 or 12. The value used for a class always sits in its middle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmst-direct-mean",
      name: "Mean by the direct method",
      intuition:
        "If every value in a class is taken to be its class mark, then frequency times class mark is that class's total. Add the class totals and share them over all the observations.",
      definition:
        "- Make the table: class, frequency \\(f_i\\), class mark \\(x_i\\), product \\(f_i x_i\\).\n" +
        "- Add the frequency column to get \\(\\sum f_i\\) and the product column to get \\(\\sum f_i x_i\\).\n" +
        "- Mean \\(\\bar{x} = \\dfrac{\\sum f_i x_i}{\\sum f_i}\\).\n" +
        "- Write the answer with its unit (per cent, rupees, hours).",
      formula: {
        label: "Direct method",
        latex: "\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}",
        symbols: [
          { symbol: "\\(f_i\\)", meaning: "frequency of a class" },
          { symbol: "\\(x_i\\)", meaning: "class mark of that class" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean: classes 0-8, 8-16, 16-24, 24-32 with frequencies 6, 9, 4, 1.",
        steps: [
          "Class marks: 4, 12, 20, 28.",
          "Products \\(f_i x_i\\): 24, 108, 80, 28.",
          "\\(\\sum f_i = 20\\) and \\(\\sum f_i x_i = 240\\).",
          "\\(\\bar{x} = \\dfrac{240}{20} = 12\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "Find the mean marks of 30 students: classes 40-50, 50-60, 60-70, 70-80 with frequencies 5, 12, 9, 4.",
        steps: [
          "Class marks: 45, 55, 65, 75.",
          "\\(\\sum f_i x_i = 225 + 660 + 585 + 300 = 1770\\).",
          "\\(\\bar{x} = \\dfrac{1770}{30}\\).",
        ],
        answer: "59 marks",
      },
      practiceSet: [
        { prompt: "Class marks 15, 25, 35 have frequencies 4, 2, 4. Find the mean.", answer: "\\(\\dfrac{60 + 50 + 140}{10} = 25\\)" },
        { prompt: "A table has \\(\\sum f_i x_i = 1386\\) and \\(\\sum f_i = 42\\). Find the mean.", answer: "33" },
      ],
      pyqExampleId: "4ecd273e-143e-446b-b6d6-675a0c6edccd",
      traps: [
        {
          title: "Dividing by the number of classes",
          body: "In the worked example, 240 ÷ 4 = 60 is wrong. Divide by the total frequency: 240 ÷ 20 = 12.",
        },
        {
          title: "A total that does not match the question",
          body: "If the question says 30 students, the frequency column must add to 30. Check it before you divide; a slip there spoils the whole answer.",
        },
        {
          title: "No unit at the end",
          body: "A mean literacy rate is a percentage and a mean expenditure is in rupees. End the answer with its unit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmst-step-deviation",
      name: "Assumed mean and step-deviation methods",
      intuition:
        "Big class marks give big products. Measure each class mark from a central one instead, and divide by the class width too. The numbers shrink, and the mean comes out the same.",
      definition:
        "- **Assumed mean a:** a class mark near the middle of the table.\n" +
        "- **Assumed mean method:** \\(d_i = x_i - a\\), then \\(\\bar{x} = a + \\dfrac{\\sum f_i d_i}{\\sum f_i}\\).\n" +
        "- **Step-deviation method:** with class size h, \\(u_i = \\dfrac{x_i - a}{h}\\), then \\(\\bar{x} = a + h \\times \\dfrac{\\sum f_i u_i}{\\sum f_i}\\).\n" +
        "- Classes below a get negative deviations. Both are short forms of the direct method and give the same mean.\n" +
        "- Step deviation suits a table whose \\(d_i\\) all share a common factor.",
      formula: {
        label: "Step-deviation method",
        latex: "\\bar{x} = a + h \\times \\frac{\\sum f_i u_i}{\\sum f_i}, \\quad u_i = \\frac{x_i - a}{h}",
      },
      authoredExample: {
        prompt: "Find the mean by the step-deviation method: classes 0-40, 40-80, 80-120, 120-160, 160-200 with frequencies 6, 9, 15, 7, 3.",
        steps: [
          "Class marks: 20, 60, 100, 140, 180. Take \\(a = 100\\), \\(h = 40\\).",
          "\\(u_i\\): \\(-2, -1, 0, 1, 2\\).",
          "\\(f_i u_i\\): \\(-12, -9, 0, 7, 6\\), so \\(\\sum f_i u_i = -8\\) and \\(\\sum f_i = 40\\).",
          "\\(\\bar{x} = 100 + 40 \\times \\dfrac{-8}{40} = 100 - 8 = 92\\).",
        ],
        answer: "92",
      },
      selfCheckExample: {
        prompt: "Find the mean by the assumed mean method: classes 10-30, 30-50, 50-70, 70-90 with frequencies 8, 15, 11, 6.",
        steps: [
          "Class marks 20, 40, 60, 80; take \\(a = 40\\), so \\(d_i = -20, 0, 20, 40\\).",
          "\\(f_i d_i = -160, 0, 220, 240\\), so \\(\\sum f_i d_i = 300\\); \\(\\sum f_i = 40\\).",
          "\\(\\bar{x} = 40 + \\dfrac{300}{40}\\).",
        ],
        answer: "47.5",
      },
      practiceSet: [
        { prompt: "With \\(a = 65\\), \\(h = 10\\), \\(\\sum f_i u_i = 9\\) and \\(\\sum f_i = 30\\), find the mean.", answer: "\\(65 + 10 \\times \\dfrac{9}{30} = 68\\)" },
        { prompt: "With \\(a = 150\\), \\(\\sum f_i d_i = -120\\) and \\(\\sum f_i = 40\\), find the mean.", answer: "\\(150 - 3 = 147\\)" },
        { prompt: "For class marks 15, 45, 75, 105, 135 with \\(a = 75\\) and \\(h = 30\\), write the values of \\(u_i\\).", answer: "\\(-2, -1, 0, 1, 2\\)" },
      ],
      pyqExampleId: "6e31f282-f44c-4ae2-9ad0-603bad2afdc8",
      traps: [
        {
          title: "Leaving out h",
          body: "In step deviation, Σfu ÷ Σf counts in steps of h. In the worked example −8 ÷ 40 must be multiplied by 40 before it is added to 100; writing 100 − 0.2 is wrong.",
        },
        {
          title: "Losing the minus signs",
          body: "Class marks below a give negative d and u. Write the minus in the column, or Σfu comes out too big.",
        },
        {
          title: "Using another method than the one asked",
          body: "When the question names the method (for example 'by assumed mean method'), use that one and show its columns. 'A suitable method' lets you choose.",
        },
      ],
    },
  ],
};
