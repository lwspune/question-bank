import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_DH_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Mean, Median and Mode",
  title: "Mean, Median and Mode",
  oneLineDefinition:
    "The mean shares the total equally, the median is the middle value once the data is in order, and the mode is the value that occurs most often.",
  whyItMatters:
    "Ten of the chapter's 23 questions are here. Four use the mean (a plain mean, a missing value, taking 2 from every value, and the average read off a line graph), four find a median (one only after a missing value is found from a mean), and two use the mode.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9dhme-mean",
      name: "The mean",
      intuition:
        "The mean is what each value would be if the total were shared out equally. Five boxes with 4, 6, 5, 7 and 3 pencils hold 25 pencils; shared equally, each box would hold 5. So 5 is the mean.",
      definition:
        "- **Mean = sum of the observations ÷ number of observations.**\n" +
        "- **Total = mean × number of observations.** A missing value is the total minus the values you know.\n" +
        "- **Add** (or take away) the same number from every value: the mean goes up (or down) by that number.\n" +
        "- **Multiply** every value by the same number: the mean is multiplied by that number.",
      formula: {
        label: "Mean",
        latex: "\\text{Mean} = \\frac{\\text{sum of the observations}}{\\text{number of observations}}",
        symbols: [
          { symbol: "sum", meaning: "all the values added together" },
          { symbol: "number", meaning: "how many values there are" },
        ],
      },
      authoredExample: {
        prompt: "The mean of 4, 9, 7, \\(y\\) and 10 is 8. Find \\(y\\), and the new mean if 3 is added to every value.",
        steps: [
          "Five values with mean 8 add to \\(5 \\times 8 = 40\\).",
          "The known values add to \\(4 + 9 + 7 + 10 = 30\\), so \\(y = 40 - 30 = 10\\).",
          "Adding 3 to every value adds 3 to the mean: \\(8 + 3 = 11\\).",
        ],
        answer: "\\(y = 10\\); new mean 11",
      },
      selfCheckExample: {
        prompt: "Find the mean of 12, 15, 9, 20, 14 and 8.",
        steps: ["The sum is 78 and there are 6 values: \\(78 \\div 6\\)."],
        answer: "13",
      },
      practiceSet: [
        { prompt: "Find the mean of the first five odd numbers.", answer: "(1 + 3 + 5 + 7 + 9) ÷ 5 = 5" },
        { prompt: "The mean of 5 numbers is 18. Four of them are 15, 20, 12 and 25. Find the fifth.", answer: "90 − 72 = 18" },
        { prompt: "The mean of 8 numbers is 20. If every number is multiplied by 3, what is the new mean?", answer: "60" },
        { prompt: "A shop sold 40, 55, 35, 50 and 45 shirts on five days. Find the mean number sold a day.", answer: "225 ÷ 5 = 45" },
      ],
      pyqExampleId: "5d6b573e-8b40-4d2a-b90b-0c194b8d8cb3",
      traps: [
        {
          title: "Dividing by the wrong count",
          body: "Count the values you added, repeats included. In 5, 5, 8 and 2 there are four values, so divide 20 by 4.",
        },
        {
          title: "Changing the mean by the change times the count",
          body: "Taking 4 from each of 10 values lowers the mean by 4, not 40. The total falls by 40, but it is shared over the same 10 values.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9dhme-median",
      name: "The median",
      intuition:
        "Line up five children by height. The one in the middle, with two shorter and two taller, has the median height. With six children there is no single middle child, so take the mean of the two in the middle.",
      definition:
        "- **First arrange the data in order**, smallest to largest.\n" +
        "- If the number of values n is **odd**, the median is the **((n + 1) ÷ 2)th** value.\n" +
        "- If n is **even**, the median is the **mean of the (n ÷ 2)th and the (n ÷ 2 + 1)th** values.\n" +
        "- For numbers that go up in equal steps (such as 5, 8, 11, 14), the median equals the mean: (first + last) ÷ 2.",
      formula: {
        label: "Position of the median",
        latex: "n \\text{ odd: the } \\left(\\tfrac{n+1}{2}\\right)\\text{th value} \\qquad n \\text{ even: the mean of the } \\left(\\tfrac{n}{2}\\right)\\text{th and } \\left(\\tfrac{n}{2}+1\\right)\\text{th values}",
        symbols: [
          { symbol: "n", meaning: "the number of values, after they are put in order" },
        ],
      },
      authoredExample: {
        prompt: "Find the median of 21, 14, 30, 17, 25 and 19.",
        steps: [
          "In order: 14, 17, 19, 21, 25, 30. There are 6 values, an even number.",
          "The middle two are the 3rd and 4th values, 19 and 21.",
          "Median \\(= \\frac{19 + 21}{2} = 20\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "Find the median of 9, 3, 15, 7 and 11.",
        steps: ["In order: 3, 7, 9, 11, 15. The 3rd value is the middle one."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Find the median of 6, 2, 9, 4, 8, 5 and 7.", answer: "In order 2, 4, 5, 6, 7, 8, 9: median 6" },
        { prompt: "Find the median of 1.2, 3.5, 2.8 and 4.1.", answer: "(2.8 + 3.5) ÷ 2 = 3.15" },
        { prompt: "Find the median of the first eight odd numbers.", answer: "(7 + 9) ÷ 2 = 8" },
        { prompt: "Find the median of 10, 20, 30, 40, 50, 60, 70, 80 and 90.", answer: "50" },
      ],
      pyqExampleId: "b9e1d97e-ecbb-47b8-b863-30d43591ba77",
      traps: [
        {
          title: "Taking the middle value before sorting",
          body: "In 3, 11, 8 the middle value as written is 11, but the median is 8. Put the values in order first.",
        },
        {
          title: "Picking one of two middle values",
          body: "With an even number of values, the median is the mean of the two middle values. For 2, 4, 6, 8 it is 5, not 4 or 6.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9dhme-mode",
      name: "The mode",
      intuition:
        "Ask a class for their shoe sizes and one size comes up more often than any other. That most common size is the mode: it is what a shopkeeper should stock the most of.",
      definition:
        "- **Mode**: the observation that occurs **most often**.\n" +
        "- If an unknown value must make a given number the mode, the unknown must equal that number (when every other value occurs once).\n" +
        "- For a fairly balanced spread of data, the three averages are linked: **Mode = 3 × Median − 2 × Mean**.",
      formula: {
        label: "Link between mode, median and mean",
        latex: "\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}",
        symbols: [
          { symbol: "Mode, Median, Mean", meaning: "the three averages of the same data" },
        ],
      },
      authoredExample: {
        prompt: "Find the mode of 4, 7, 9, 7, 3, 9, 7 and 5. Then, for another set of data with mean 10 and median 12, find the mode from the link between the three.",
        steps: [
          "7 occurs three times, more than any other value, so the mode is 7.",
          "Mode \\(= 3 \\times 12 - 2 \\times 10 = 36 - 20 = 16\\).",
        ],
        answer: "7, and 16",
      },
      selfCheckExample: {
        prompt: "The mode of a distribution is 18 and its median is 15. Find its mean using Mode = 3 Median − 2 Mean.",
        steps: ["\\(18 = 45 - 2 \\times \\text{Mean}\\), so \\(2 \\times \\text{Mean} = 27\\)."],
        answer: "13.5",
      },
      practiceSet: [
        { prompt: "Find the mode of 2, 5, 3, 5, 7, 2 and 5.", answer: "5" },
        { prompt: "Find the mode of 10, 12, 10, 14, 12, 10 and 16.", answer: "10" },
        { prompt: "The mean of a distribution is 20 and its median is 22. Find its mode using Mode = 3 Median − 2 Mean.", answer: "66 − 40 = 26" },
        { prompt: "The values 6, 8, 3, 10 and (x + 2) have mode 8. Find x.", answer: "x + 2 = 8, so x = 6" },
      ],
      pyqExampleId: "ef6afe0a-8155-443c-90a1-1821b699a3bc",
      traps: [
        {
          title: "Taking the largest value as the mode",
          body: "The mode is the value that occurs most often, not the biggest. In 3, 3, 9 the mode is 3.",
        },
        {
          title: "Swapping median and mean in the link",
          body: "It is 3 × Median − 2 × Mean. Writing 3 × Mean − 2 × Median gives a different, wrong answer.",
        },
      ],
    },
  ],
};
