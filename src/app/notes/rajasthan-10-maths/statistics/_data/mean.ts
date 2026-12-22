import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_ST_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Mean of Grouped Data",
  title: "Mean of Grouped Data: Class Marks, Direct and Short Methods",
  oneLineDefinition:
    "In a grouped table each class is stood for by its middle value, the class mark, and the mean is the sum of frequency times class mark shared over the total frequency.",
  whyItMatters:
    "7 questions. Two were one-mark blanks on the class mark: the class mark of 60-75 (2024) and a lower limit found from the class mark 17 (2025). The written ones asked the mean of a table by the direct method (2023, and SO₂ readings in 2026), with an assumed mean of 17.5 (2024), by the step-deviation method for the daily spending of 30 workers (2026), and a missing frequency k from a mean of 21.5 (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmst-mid-value",
      name: "Class mark and the missing class limit",
      intuition:
        "We cannot see the single values hidden inside a class such as 45-63. So we let the point halfway between its limits speak for all of them. That halfway point is the class mark.",
      definition:
        "- **Class mark** (mid-point) = (upper class limit + lower class limit) ÷ 2.\n" +
        "- It is the \\(x_i\\) used for the class in every method of finding the mean.\n" +
        "- If the class mark and one limit are known, the other limit = 2 × class mark − the known limit.\n" +
        "- In a table of equal classes, class marks go up by the class width each time.",
      formula: {
        label: "Class mark",
        latex: "x_i = \\frac{\\text{upper class limit} + \\text{lower class limit}}{2}",
      },
      authoredExample: {
        prompt: "Find the class mark of the class 45-63.",
        steps: [
          "Add the limits: \\(45 + 63 = 108\\).",
          "Halve the sum: \\(\\dfrac{108}{2} = 54\\).",
        ],
        answer: "54",
      },
      selfCheckExample: {
        prompt: "Write the class marks of the classes 10-16, 16-22 and 22-28.",
        steps: [
          "\\(\\dfrac{10 + 16}{2} = 13\\), \\(\\dfrac{16 + 22}{2} = 19\\), \\(\\dfrac{22 + 28}{2} = 25\\).",
          "They go up by 6, the class width.",
        ],
        answer: "13, 19, 25",
      },
      practiceSet: [
        { prompt: "Find the class mark of the class 150-175.", answer: "162.5" },
        { prompt: "Two class marks next to each other in a table are 33 and 41. What is the class width?", answer: "8" },
        { prompt: "Find the class mark of the class 0.10-0.15.", answer: "0.125" },
      ],
      pyqExampleId: "1de00873-2324-46c0-b8da-521e950120fd",
      traps: [
        {
          title: "Halving the gap instead of the sum",
          body: "For 45-63, (63 − 45) ÷ 2 = 9 is half the width. The class mark adds the limits: (45 + 63) ÷ 2 = 54.",
        },
        {
          title: "Halving when you should double",
          body: "To get a missing limit, double the class mark and take away the known limit. Halving the class mark gives a number that is not a limit at all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmst-direct-table",
      name: "Mean by the direct method",
      intuition:
        "Pretend every value in a class equals its class mark. Then frequency times class mark is the total of that class. Add up all the class totals and share them out over everyone.",
      definition:
        "- Draw the table with four columns: class, \\(f_i\\), class mark \\(x_i\\) and \\(f_i x_i\\).\n" +
        "- Total the \\(f_i\\) column and the \\(f_i x_i\\) column.\n" +
        "- Mean \\(= \\dfrac{\\sum f_i x_i}{\\sum f_i}\\).\n" +
        "- If a frequency is missing, put the letter into both totals, set the fraction equal to the given mean and solve.\n" +
        "- End with the unit the question uses (marks, rupees, kg).",
      formula: {
        label: "Direct method",
        latex: "\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}",
        symbols: [
          { symbol: "\\(f_i\\)", meaning: "frequency of a class" },
          { symbol: "\\(x_i\\)", meaning: "class mark of that class" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean: classes 30-40, 40-50, 50-60, 60-70, 70-80 with frequencies 4, 9, 13, 10, 4.",
        steps: [
          "Class marks \\(x_i\\): 35, 45, 55, 65, 75.",
          "Products \\(f_i x_i\\): 140, 405, 715, 650, 300.",
          "\\(\\sum f_i = 40\\) and \\(\\sum f_i x_i = 2210\\).",
          "Mean \\(= \\dfrac{2210}{40} = 55.25\\).",
        ],
        answer: "55.25",
      },
      selfCheckExample: {
        prompt: "Classes 0-10, 10-20, 20-30, 30-40 have frequencies 7, k, 10, 3, and the mean is 18. Find k.",
        steps: [
          "Class marks 5, 15, 25, 35, so \\(\\sum f_i x_i = 35 + 15k + 250 + 105 = 390 + 15k\\).",
          "\\(\\sum f_i = 20 + k\\).",
          "\\(390 + 15k = 18(20 + k) = 360 + 18k\\), so \\(3k = 30\\).",
        ],
        answer: "k = 10",
      },
      practiceSet: [
        { prompt: "A grouped table has \\(\\sum f_i = 24\\) and \\(\\sum f_i x_i = 1068\\). Find the mean.", answer: "44.5" },
        { prompt: "Find the mean: classes 100-120, 120-140, 140-160 with frequencies 3, 5, 2.", answer: "\\(\\dfrac{330 + 650 + 300}{10} = 128\\)" },
      ],
      pyqExampleId: "7545ce84-5695-4383-9ea9-4b853fc7f6b0",
      traps: [
        {
          title: "Dividing by the number of classes",
          body: "In the worked example there are 5 classes but 40 observations. 2210 ÷ 5 = 442 cannot be the mean of values that all lie between 30 and 80.",
        },
        {
          title: "Decimal class marks",
          body: "With classes like 1.5-2.5 the class mark is 2.0, and the products carry decimals. Keep every decimal place until the last line, then round.",
        },
        {
          title: "A mean outside the table",
          body: "A true mean can never fall below the first class or above the last one. An answer out there means a product or a total has gone wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmst-short-cuts",
      name: "Assumed mean and step-deviation methods",
      intuition:
        "Big class marks make big products. Pick a class mark near the middle as a base, measure the others from it, and the numbers shrink. Dividing by the class width as well shrinks them further. The mean that comes out is the same.",
      definition:
        "- **Assumed mean a:** a class mark near the centre of the table (or the one the question gives).\n" +
        "- **Assumed mean method:** \\(d_i = x_i - a\\), then \\(\\bar{x} = a + \\dfrac{\\sum f_i d_i}{\\sum f_i}\\).\n" +
        "- **Step-deviation method:** with class size h, \\(u_i = \\dfrac{x_i - a}{h}\\), then \\(\\bar{x} = a + h \\times \\dfrac{\\sum f_i u_i}{\\sum f_i}\\).\n" +
        "- Classes below a have negative \\(d_i\\) and \\(u_i\\).\n" +
        "- All three methods give the same mean. Use the one the question names.",
      formula: {
        label: "Step-deviation method",
        latex: "\\bar{x} = a + h \\times \\frac{\\sum f_i u_i}{\\sum f_i}, \\quad u_i = \\frac{x_i - a}{h}",
      },
      authoredExample: {
        prompt: "Find the mean by the assumed mean method: classes 0-6, 6-12, 12-18, 18-24, 24-30 with frequencies 4, 9, 14, 8, 5.",
        steps: [
          "Class marks: 3, 9, 15, 21, 27. Take \\(a = 15\\).",
          "\\(d_i = x_i - 15\\): \\(-12, -6, 0, 6, 12\\).",
          "\\(f_i d_i\\): \\(-48, -54, 0, 48, 60\\), so \\(\\sum f_i d_i = 6\\) and \\(\\sum f_i = 40\\).",
          "Mean \\(= 15 + \\dfrac{6}{40} = 15 + 0.15 = 15.15\\).",
        ],
        answer: "15.15",
      },
      selfCheckExample: {
        prompt: "Find the mean by the step-deviation method: classes 50-70, 70-90, 90-110, 110-130 with frequencies 6, 10, 9, 7.",
        steps: [
          "Class marks 60, 80, 100, 120. Take \\(a = 80\\), \\(h = 20\\).",
          "\\(u_i\\): \\(-1, 0, 1, 2\\), so \\(f_i u_i\\): \\(-6, 0, 9, 14\\) and \\(\\sum f_i u_i = 17\\).",
          "\\(\\sum f_i = 32\\), so mean \\(= 80 + 20 \\times \\dfrac{17}{32} = 80 + 10.625\\).",
        ],
        answer: "90.625",
      },
      practiceSet: [
        { prompt: "With \\(a = 45\\), \\(h = 10\\), \\(\\sum f_i u_i = -6\\) and \\(\\sum f_i = 24\\), find the mean.", answer: "\\(45 - 2.5 = 42.5\\)" },
        { prompt: "With \\(a = 27.5\\), \\(\\sum f_i d_i = 35\\) and \\(\\sum f_i = 50\\), find the mean.", answer: "\\(27.5 + 0.7 = 28.2\\)" },
        { prompt: "Class marks are 25, 75, 125, 175. With \\(a = 125\\) and \\(h = 50\\), write the values of \\(u_i\\).", answer: "\\(-2, -1, 0, 1\\)" },
      ],
      pyqExampleId: "1e33119a-9329-4c5b-83cd-706939a58691",
      traps: [
        {
          title: "Forgetting to multiply by h",
          body: "In the self-check, 17 ÷ 32 counts in steps of 20. Writing 80 + 0.53 instead of 80 + 20 × 0.53 loses most of the answer.",
        },
        {
          title: "Dropping a minus sign",
          body: "Class marks below a give negative deviations. In the worked example, losing the signs of −48 and −54 makes the sum 210 instead of 6.",
        },
        {
          title: "Choosing your own a when one is given",
          body: "If the question says take the assumed mean as a certain value, use that value and show the d column. Another a gives the same mean but does not follow the question.",
        },
      ],
    },
  ],
};
