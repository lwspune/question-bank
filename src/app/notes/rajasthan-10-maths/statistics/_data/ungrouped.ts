import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_ST_UNGROUPED_NOTE: SubtopicNote = {
  subtopicName: "Mean, Median and Mode of Ungrouped Data",
  title: "Mean, Median and Mode of Ungrouped Data: Lists and Simple Tables",
  oneLineDefinition:
    "For a plain list or a table of single values, the mean shares the total equally, the median is the middle value once the data are in order, and the mode is the value seen most often.",
  whyItMatters:
    "17 questions, the biggest page of the chapter. The paper asked the mean of a list or a missing value in it (2023, 2024 and twice in 2025), the mean of a table of x and f (every year, with a missing value k in 2024 and P in 2025), the mode of a list or table (every year) and the median of a list or table (twice in 2025, once in 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmst-list-mean",
      name: "Mean of a list and a missing value",
      intuition:
        "The mean is a fair share. Pour all the values into one pot, then share the pot equally among them. If the mean is given and one value is missing, the pot size tells you what is missing.",
      definition:
        "- **Arithmetic mean** of n values = (sum of the values) ÷ n.\n" +
        "- If the mean is given, the sum is mean × n. Take away the known values to find the missing one.\n" +
        "- Handy sums: the first n natural numbers 1 to n have mean \\(\\dfrac{n+1}{2}\\); the first n odd numbers add up to \\(n^2\\), so their mean is n.\n" +
        "- Whole numbers start at 0, so the first n whole numbers are 0 to n − 1, with mean \\(\\dfrac{n-1}{2}\\).",
      formula: {
        label: "Mean of n values",
        latex: "\\bar{x} = \\frac{x_1 + x_2 + \\cdots + x_n}{n}",
      },
      authoredExample: {
        prompt: "The mean of 12, 18, 20, x and 13 is 16. Find x.",
        steps: [
          "There are 5 values, so their sum is \\(16 \\times 5 = 80\\).",
          "The known values add up to \\(12 + 18 + 20 + 13 = 63\\).",
          "So \\(63 + x = 80\\), which gives \\(x = 17\\).",
        ],
        answer: "x = 17",
      },
      selfCheckExample: {
        prompt: "Find the mean of the first eight even natural numbers.",
        steps: [
          "They are 2, 4, 6, 8, 10, 12, 14, 16.",
          "Their sum is 72, and there are 8 of them.",
          "Mean \\(= \\dfrac{72}{8}\\).",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "The mean of 11 numbers is 14. What is their sum?", answer: "154" },
        { prompt: "Find the mean of the first 21 whole numbers.", answer: "They are 0 to 20, sum 210, so the mean is 10." },
        { prompt: "The mean of 15, 22, 18 and \\((y + 1)\\) is 19. Find y.", answer: "\\(56 + y = 76\\), so \\(y = 20\\)" },
      ],
      pyqExampleId: "3fa172e6-cee4-4dc8-84ef-b0030858a629",
      traps: [
        {
          title: "Starting whole numbers at 1",
          body: "The first 21 whole numbers are 0, 1, ..., 20, so their mean is 10. Starting at 1 gives 1 to 21 and a mean of 11, which is wrong.",
        },
        {
          title: "Dropping the number inside a bracket",
          body: "In the practice rep with \\((y + 1)\\), the 1 belongs to the sum. Leaving it out gives \\(y = 21\\) instead of 20.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmst-table-mean",
      name: "Mean of a table of values and frequencies",
      intuition:
        "A table tells you how many times each value comes. A value that comes 6 times adds 6 times itself to the total. So multiply each value by its frequency, add, and share over all the observations.",
      definition:
        "- Make a third row (or column) for \\(f x\\), the value times its frequency.\n" +
        "- Add the frequencies to get \\(\\sum f\\), the number of observations. Add the products to get \\(\\sum f x\\).\n" +
        "- Mean \\(= \\dfrac{\\sum f x}{\\sum f}\\).\n" +
        "- If a value or a frequency is unknown, write the sums with the letter in them, put them equal to the given mean and solve. An unknown frequency appears in both sums.",
      formula: {
        label: "Mean of a frequency table",
        latex: "\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}",
        symbols: [
          { symbol: "\\(x_i\\)", meaning: "a value in the table" },
          { symbol: "\\(f_i\\)", meaning: "how many times that value occurs" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean: x = 12, 14, 16, 18, 20 with f = 2, 7, 6, 3, 2.",
        steps: [
          "\\(\\sum f = 2 + 7 + 6 + 3 + 2 = 20\\).",
          "Products \\(f x\\): 24, 98, 96, 54, 40.",
          "\\(\\sum f x = 312\\).",
          "Mean \\(= \\dfrac{312}{20} = 15.6\\).",
        ],
        answer: "15.6",
      },
      selfCheckExample: {
        prompt: "The mean of the table x = 10, 20, 30, 40 with f = 3, 5, k, 2 is 25. Find k.",
        steps: [
          "\\(\\sum f = 10 + k\\) and \\(\\sum f x = 30 + 100 + 30k + 80 = 210 + 30k\\).",
          "\\(210 + 30k = 25(10 + k) = 250 + 25k\\).",
          "\\(5k = 40\\).",
        ],
        answer: "k = 8",
      },
      practiceSet: [
        { prompt: "Find the mean: x = 6, 8, 10 with f = 5, 10, 5.", answer: "\\(\\dfrac{160}{20} = 8\\)" },
        { prompt: "A table has \\(\\sum f = 25\\) and \\(\\sum f x = 340\\). Find the mean.", answer: "13.6" },
        { prompt: "x = 4, 8, P, 16 have frequencies 2, 3, 3, 2 and the mean is 10. Find P.", answer: "\\(\\dfrac{64 + 3P}{10} = 10\\), so \\(P = 12\\)" },
      ],
      pyqExampleId: "ae5b7fe5-4144-465f-bcb1-c6bc723bd10c",
      traps: [
        {
          title: "Dividing by the number of values",
          body: "In the worked example there are 5 values of x but 20 observations. Divide 312 by 20, not by 5.",
        },
        {
          title: "Adding the values and forgetting f",
          body: "The total is \\(\\sum f x\\), not \\(\\sum x\\). Each value counts as many times as its frequency says.",
        },
        {
          title: "An unknown frequency left out of the bottom",
          body: "When k is a frequency, \\(\\sum f\\) is 10 + k, not 10. Keep the letter in both sums, as in the self-check.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmst-list-mode",
      name: "Mode of a list or a table",
      intuition:
        "The mode is the crowd favourite: the value that turns up the most. Count how often each value appears and pick the winner.",
      definition:
        "- **Mode:** the value among the observations that occurs most often.\n" +
        "- In a list, put the values in order or tally them, so none is missed.\n" +
        "- In a table, find the largest frequency and write the value of x that goes with it.\n" +
        "- If two values tie for the most, the data have more than one mode (they are multimodal).",
      authoredExample: {
        prompt: "Find the mode of 12, 15, 12, 18, 15, 12, 20.",
        steps: [
          "Tally: 12 comes 3 times, 15 comes 2 times, 18 and 20 come once.",
          "12 occurs most often.",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "Find the mode: x = 11, 13, 15, 17 with f = 6, 9, 14, 7.",
        steps: [
          "The largest frequency is 14.",
          "It belongs to x = 15.",
        ],
        answer: "15",
      },
      practiceSet: [
        { prompt: "Find the mode of 21, 23, 21, 25, 23, 23, 27.", answer: "23" },
        { prompt: "Write the modes of 10, 12, 10, 14, 12.", answer: "10 and 12: both occur twice" },
        { prompt: "A shop wants the shoe size it sells most often. Which average should it use?", answer: "The mode" },
      ],
      pyqExampleId: "95f82667-7c6b-4a39-94ee-2963a74d1941",
      traps: [
        {
          title: "Writing the frequency as the mode",
          body: "In the self-check the answer is 15, the value, not 14, its frequency. An option that shows the largest frequency is set to catch this slip.",
        },
        {
          title: "Counting in a jumbled list",
          body: "In 21, 23, 21, 25, 23, 23, 27 it is easy to miss one 23. Tally every value before you choose.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmst-list-median",
      name: "Median of a list or a table",
      intuition:
        "Line the values up from smallest to largest. The median stands in the middle of the line, with as many values below it as above it.",
      definition:
        "- Put the values in order first.\n" +
        "- If n is odd, the median is the \\(\\left(\\dfrac{n+1}{2}\\right)\\)th value.\n" +
        "- If n is even, the median is the mean of the \\(\\left(\\dfrac{n}{2}\\right)\\)th and \\(\\left(\\dfrac{n}{2} + 1\\right)\\)th values.\n" +
        "- In a table, add a cumulative frequency row. The value where the cumulative frequency first reaches the middle position is the median.",
      formula: {
        label: "Median position, n odd",
        latex: "\\text{Median} = \\left(\\frac{n+1}{2}\\right)^{\\text{th}} \\text{ value}",
      },
      authoredExample: {
        prompt: "Find the median of 31, 26, 40, 22, 35, 28.",
        steps: [
          "In order: 22, 26, 28, 31, 35, 40. Here \\(n = 6\\), which is even.",
          "The middle values are the 3rd and 4th: 28 and 31.",
          "Median \\(= \\dfrac{28 + 31}{2} = 29.5\\).",
        ],
        answer: "29.5",
      },
      selfCheckExample: {
        prompt: "Find the median: x = 11, 13, 15, 17, 19 with f = 3, 5, 8, 4, 1.",
        steps: [
          "\\(n = 21\\), which is odd, so the median is the 11th value.",
          "Cumulative frequencies: 3, 8, 16, 20, 21.",
          "The 9th to 16th values are all 15, so the 11th value is 15.",
        ],
        answer: "15",
      },
      practiceSet: [
        { prompt: "Find the median of 14, 9, 22, 17, 11.", answer: "In order 9, 11, 14, 17, 22, so the median is 14." },
        { prompt: "Find the median: x = 12, 14, 16, 18 with f = 5, 4, 7, 4.", answer: "\\(n = 20\\); the 10th and 11th values are both 16, so the median is 16." },
      ],
      pyqExampleId: "d166cdeb-6a63-49fc-8772-d1679f690577",
      traps: [
        {
          title: "Taking the middle of an unsorted list",
          body: "In 31, 26, 40, 22, 35, 28 the middle two as written are 40 and 22. Sort first: the median is 29.5.",
        },
        {
          title: "Only one middle value for an even n",
          body: "When n is even there is no single middle value. Take the mean of the two middle ones.",
        },
        {
          title: "Picking the middle x of a table",
          body: "The median of a table is found from the cumulative frequency, not from the x that sits in the middle of the row. Count the observations.",
        },
      ],
    },
  ],
};
