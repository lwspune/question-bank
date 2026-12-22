import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_ST_MEDIAN_NOTE: SubtopicNote = {
  subtopicName: "Median of Grouped Data",
  title: "Median of Grouped Data: Cumulative Frequency and the Median Class",
  oneLineDefinition:
    "The median is the middle value of the data; in a grouped table the running total of the frequencies shows which class holds the middle observation, and a formula places the median inside it.",
  whyItMatters:
    "2 questions: a 3-mark median by the formula (2025, the OR of Q30, beside a mean) and a one-mark answer naming the median class from a cumulative frequency table (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmst-median-class",
      name: "Cumulative frequency and the median class",
      intuition:
        "Line all the observations up in order. The middle one is observation number n/2. The running total of the frequencies tells you how many observations have passed by the end of each class, so the class where the total first goes past n/2 is where the middle one sits.",
      definition:
        "- **Cumulative frequency** of a class: the sum of its frequency and all the frequencies before it.\n" +
        "- The last cumulative frequency is \\(n\\), the total. Use it to check your column.\n" +
        "- Work out \\(\\dfrac{n}{2}\\).\n" +
        "- **Median class:** the class whose cumulative frequency is the first one GREATER than \\(\\dfrac{n}{2}\\).",
      formula: {
        label: "Where the middle observation sits",
        latex: "\\text{median class: first } cf > \\dfrac{n}{2}",
      },
      authoredExample: {
        prompt: "Write the median class for the classes 0-5, 5-10, 10-15, 15-20 with frequencies 6, 9, 11, 4.",
        steps: [
          "Cumulative frequencies: 6, 15, 26, 30, so \\(n = 30\\) and \\(\\dfrac{n}{2} = 15\\).",
          "15 is not GREATER than 15, so the class 5-10 is not the one.",
          "The first cumulative frequency greater than 15 is 26, the class 10-15.",
        ],
        answer: "10-15",
      },
      selfCheckExample: {
        prompt: "Write the median class for the classes 10-20, 20-30, 30-40, 40-50, 50-60 with frequencies 5, 8, 12, 9, 6.",
        steps: [
          "Cumulative frequencies 5, 13, 25, 34, 40; \\(\\dfrac{n}{2} = 20\\).",
          "The first one greater than 20 is 25.",
        ],
        answer: "30-40",
      },
      practiceSet: [
        { prompt: "The classes 0-10, 10-20, 20-30, 30-40 have frequencies 8, 8, 11, 8. Write the median class.", answer: "Cumulative 8, 16, 27, 35; \\(\\dfrac{n}{2} = 17.5\\); the median class is 20-30" },
        { prompt: "A cumulative frequency column ends with 64. What is \\(\\dfrac{n}{2}\\)?", answer: "\\(n = 64\\), so \\(\\dfrac{n}{2} = 32\\)" },
      ],
      pyqExampleId: "10446d65-35e2-4137-9fcc-9704ebfeb18a",
      traps: [
        {
          title: "The class of highest frequency",
          body: "The busiest class is the MODAL class. For the median class you need the running totals and \\(\\dfrac{n}{2}\\); the two classes often differ.",
        },
        {
          title: "A cumulative frequency equal to n/2",
          body: "The rule is the first cumulative frequency GREATER than \\(\\dfrac{n}{2}\\). If one equals it exactly, the median class is the next class.",
        },
        {
          title: "Using \\(\\dfrac{n + 1}{2}\\)",
          body: "For grouped data the book takes \\(\\dfrac{n}{2}\\), not \\(\\dfrac{n + 1}{2}\\). Write \\(\\dfrac{n}{2}\\) and its value on a line of its own.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmst-median-formula",
      name: "The median formula",
      intuition:
        "By the start of the median class, cf observations have passed. We need n/2 of them, so n/2 minus cf more are still to come from inside this class. If the class's f observations are spread evenly across its width h, that many more takes us that share of the way across.",
      definition:
        "- \\(l\\): lower limit of the median class; \\(h\\): class size.\n" +
        "- \\(n\\): total frequency.\n" +
        "- \\(cf\\): cumulative frequency of the class BEFORE the median class.\n" +
        "- \\(f\\): frequency of the median class itself.\n" +
        "- Make a cumulative frequency column first; write \\(l, n, cf, f, h\\) before you substitute.\n" +
        "- Check: the median must lie inside the median class.",
      formula: {
        label: "Median of grouped data",
        latex: "\\text{Median} = l + \\left(\\dfrac{\\frac{n}{2} - cf}{f}\\right) \\times h",
        symbols: [
          { symbol: "\\(l\\)", meaning: "lower limit of the median class" },
          { symbol: "\\(n\\)", meaning: "total frequency" },
          { symbol: "\\(cf\\)", meaning: "cumulative frequency of the class before the median class" },
          { symbol: "\\(f\\)", meaning: "frequency of the median class" },
          { symbol: "\\(h\\)", meaning: "class size" },
        ],
      },
      authoredExample: {
        prompt: "Find the median for the classes 40-50, 50-60, 60-70, 70-80, 80-90 with frequencies 2, 8, 20, 6, 4.",
        steps: [
          "Cumulative frequencies: 2, 10, 30, 36, 40. So \\(n = 40\\) and \\(\\dfrac{n}{2} = 20\\).",
          "The first cumulative frequency greater than 20 is 30: the median class is 60-70.",
          "\\(l = 60\\), \\(cf = 10\\), \\(f = 20\\), \\(h = 10\\).",
          "Median \\(= 60 + \\dfrac{20 - 10}{20} \\times 10 = 60 + 5\\).",
        ],
        answer: "65",
      },
      selfCheckExample: {
        prompt: "Find the median for the classes 0-4, 4-8, 8-12, 12-16 with frequencies 3, 5, 8, 4.",
        steps: [
          "Cumulative 3, 8, 16, 20; \\(\\dfrac{n}{2} = 10\\); median class 8-12.",
          "\\(l = 8\\), \\(cf = 8\\), \\(f = 8\\), \\(h = 4\\): \\(8 + \\dfrac{10 - 8}{8} \\times 4\\).",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Find the median for the classes 100-110, 110-120, 120-130 with frequencies 5, 10, 5.", answer: "\\(\\dfrac{n}{2} = 10\\), median class 110-120: \\(110 + \\dfrac{10 - 5}{10} \\times 10 = 115\\)" },
        { prompt: "The median class is 30-40 with frequency 22. The cumulative frequency before it is 14 and \\(n = 50\\). Find the median.", answer: "\\(30 + \\dfrac{25 - 14}{22} \\times 10 = 30 + 5 = 35\\)" },
      ],
      pyqExampleId: "263a94fd-90ab-4142-bedc-dabd9dab5723",
      traps: [
        {
          title: "The median class's own cumulative frequency",
          body: "Take \\(cf\\) from the row just above the median class. Taking it from the median class's own row makes the top of the fraction negative or throws the median out of its class.",
        },
        {
          title: "\\(f\\) taken as a cumulative frequency",
          body: "\\(f\\) is the plain frequency of the median class, read from the frequency column, not the cumulative one.",
        },
        {
          title: "No cumulative frequency column",
          body: "The column is part of the working. Without it the examiner cannot see how you found the median class and \\(cf\\).",
        },
      ],
    },
  ],
};
