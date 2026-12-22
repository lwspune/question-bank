import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_ST_UNGROUPED_NOTE: SubtopicNote = {
  subtopicName: "Mean, Median and Mode of Ungrouped Data",
  title: "Mean, Median and Mode of a List of Numbers",
  oneLineDefinition:
    "The mean shares the total out equally, the median is the middle value once the numbers are in order, and the mode is the value that occurs most often.",
  whyItMatters:
    "12 questions, the biggest page of the chapter. Ten are one-mark MCQs: the mean of the first ten odd numbers (2024), the first six even numbers (2025), consecutive numbers with one unknown (2024 and 2025), the median of a list (2024) and of the first ten primes (2026), the mode of a list (2024 and 2025), a symmetrical distribution and twenty-four numbers with mean zero (2026). Two are short answers: the mean of a frequency table (2024) and of the first ten primes (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmst-mean-list",
      name: "Mean of a list of numbers",
      intuition:
        "The mean is the fair share. Add up every value, then share the total equally among the values. If the numbers go up by the same step each time, the mean is simply the middle one.",
      definition:
        "- **Mean** \\(\\bar{x} = \\dfrac{\\text{sum of the observations}}{\\text{number of observations}}\\). So the sum is the number of observations times the mean.\n" +
        "- **Shortcuts:** the first \\(n\\) natural numbers have mean \\(\\dfrac{n + 1}{2}\\); the first \\(n\\) odd numbers add up to \\(n^2\\), so their mean is \\(n\\); the first \\(n\\) even numbers have mean \\(n + 1\\).\n" +
        "- **Equally spaced numbers** (like \\(x, x + 2, x + 4\\)): the mean is the middle term, or the average of the first and the last.\n" +
        "- **Primes** start at 2; the number 1 is not prime.\n" +
        "- A mean of 0 means the sum is 0. The values need not all be 0: positives can be cancelled by a negative.",
      formula: {
        label: "Mean of n observations",
        latex: "\\bar{x} = \\frac{x_1 + x_2 + \\cdots + x_n}{n}",
        symbols: [
          { symbol: "\\(\\bar{x}\\)", meaning: "the mean" },
          { symbol: "\\(n\\)", meaning: "number of observations" },
        ],
      },
      authoredExample: {
        prompt:
          "(i) Find the mean of the first five multiples of 3. (ii) The mean of five consecutive even numbers is 18. Find the numbers.",
        steps: [
          "(i) The numbers are 3, 6, 9, 12, 15. Sum \\(= 45\\), so mean \\(= \\dfrac{45}{5} = 9\\).",
          "(ii) Let the numbers be \\(x, x + 2, x + 4, x + 6, x + 8\\).",
          "Mean \\(= \\dfrac{5x + 20}{5} = x + 4 = 18\\), so \\(x = 14\\).",
          "The numbers are 14, 16, 18, 20, 22.",
        ],
        answer: "(i) 9, (ii) 14, 16, 18, 20, 22",
      },
      selfCheckExample: {
        prompt: "Find the mean of the first seven natural numbers.",
        steps: ["\\(1 + 2 + \\cdots + 7 = 28\\), and \\(\\dfrac{28}{7} = 4\\)."],
        answer: "4",
      },
      practiceSet: [
        {
          prompt: "The mean of 8 numbers is 15. Find their sum.",
          answer: "\\(8 \\times 15 = 120\\)",
        },
        {
          prompt: "The mean of \\(x\\), \\(x + 3\\) and \\(x + 6\\) is 9. Find \\(x\\).",
          answer: "The mean is the middle term: \\(x + 3 = 9\\), so \\(x = 6\\)",
        },
      ],
      pyqExampleId: "0dc7e6ff-290f-41d5-a23a-a5c898a16c97",
      traps: [
        {
          title: "Starting the primes at 1",
          body: "The first prime is 2. A list that starts at 1 has a wrong sum and a wrong count, so the mean comes out wrong too.",
        },
        {
          title: "Reading mean 0 as every value 0",
          body: "A mean of 0 only says the values add up to 0. Some values can be positive as long as at least one negative value cancels them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmst-mean-table",
      name: "Mean of a frequency table",
      intuition:
        "A frequency tells you how many times a value occurs. Instead of writing the value again and again, multiply it by its frequency, add these products, and divide by the total frequency.",
      definition:
        "- Make three columns: \\(x_i\\), \\(f_i\\) and \\(f_i x_i\\).\n" +
        "- Add the \\(f_i\\) column to get \\(\\sum f_i\\), the number of observations.\n" +
        "- Add the \\(f_i x_i\\) column to get \\(\\sum f_i x_i\\), the total of all the observations.\n" +
        "- Mean \\(= \\dfrac{\\sum f_i x_i}{\\sum f_i}\\). Divide by the total frequency, never by the number of rows.",
      formula: {
        label: "Mean of a frequency table",
        latex: "\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}",
        symbols: [
          { symbol: "\\(x_i\\)", meaning: "a value" },
          { symbol: "\\(f_i\\)", meaning: "how many times that value occurs" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean: values 15, 20, 25, 30 with frequencies 5, 9, 4, 2.",
        steps: [
          "\\(\\sum f_i = 5 + 9 + 4 + 2 = 20\\).",
          "\\(f_i x_i\\): \\(75, 180, 100, 60\\), so \\(\\sum f_i x_i = 415\\).",
          "Mean \\(= \\dfrac{415}{20} = 20.75\\).",
        ],
        answer: "20.75",
      },
      selfCheckExample: {
        prompt: "Find the mean: values 2, 5, 7 with frequencies 1, 2, 2.",
        steps: ["\\(\\sum f_i = 5\\) and \\(\\sum f_i x_i = 2 + 10 + 14 = 26\\)."],
        answer: "\\(\\dfrac{26}{5} = 5.2\\)",
      },
      practiceSet: [
        {
          prompt: "Find the mean: values 1, 2, 3 with frequencies 5, 3, 2.",
          answer: "\\(\\dfrac{5 + 6 + 6}{10} = 1.7\\)",
        },
      ],
      pyqExampleId: "fdf12c69-02f2-475e-af10-b0c9fc0f6802",
      traps: [
        {
          title: "Dividing by the number of values",
          body: "A table with 4 rows may hold 20 observations. Divide \\(\\sum f_i x_i\\) by \\(\\sum f_i\\), the total frequency.",
        },
        {
          title: "Adding the values without the frequencies",
          body: "Each value counts as often as its frequency says. Adding only the \\(x_i\\) column treats every value as if it came once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmst-median-list",
      name: "Median of a list of numbers",
      intuition:
        "Line the numbers up from smallest to largest. The median is the one standing in the middle, with as many values on its left as on its right.",
      definition:
        "- First arrange the values in order. This step is where most marks are lost.\n" +
        "- \\(n\\) **odd:** the median is the \\(\\left(\\dfrac{n + 1}{2}\\right)\\)th value.\n" +
        "- \\(n\\) **even:** the median is the mean of the \\(\\left(\\dfrac{n}{2}\\right)\\)th and the \\(\\left(\\dfrac{n}{2} + 1\\right)\\)th values.\n" +
        "- The median need not be one of the values when \\(n\\) is even.",
      formula: {
        label: "Median, n odd",
        latex: "\\text{Median} = \\left(\\frac{n + 1}{2}\\right)\\text{th value}",
      },
      authoredExample: {
        prompt: "Find the median of (i) 13, 7, 21, 4, 18, 9, 15 and (ii) 31, 25, 40, 28, 36, 22.",
        steps: [
          "(i) In order: 4, 7, 9, 13, 15, 18, 21. \\(n = 7\\), so the median is the 4th value, 13.",
          "(ii) In order: 22, 25, 28, 31, 36, 40. \\(n = 6\\), so take the 3rd and 4th values.",
          "Median \\(= \\dfrac{28 + 31}{2} = 29.5\\).",
        ],
        answer: "(i) 13, (ii) 29.5",
      },
      selfCheckExample: {
        prompt: "Find the median of 5, 14, 3, 9, 11.",
        steps: ["In order: 3, 5, 9, 11, 14. The 3rd value is the middle."],
        answer: "9",
      },
      practiceSet: [
        {
          prompt: "Find the median of 2.5, 1.8, 3.1, 2.2.",
          answer: "In order 1.8, 2.2, 2.5, 3.1: \\(\\dfrac{2.2 + 2.5}{2} = 2.35\\)",
        },
        {
          prompt: "Find the median of 44, 38, 50, 41, 47, 39, 52.",
          answer: "In order 38, 39, 41, 44, 47, 50, 52: the 4th value, 44",
        },
      ],
      pyqExampleId: "09a090c7-4c5a-4cb7-9737-6f67b86ab53f",
      traps: [
        {
          title: "Picking the middle of the list as printed",
          body: "The middle of an unsorted list is just a random value. Write the numbers in order first, then find the middle.",
        },
        {
          title: "Taking one middle value when n is even",
          body: "With an even count there are two middle values. Add them and halve: for 6 values, the 3rd and the 4th.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmst-mode-list",
      name: "Mode of a list, and a symmetrical distribution",
      intuition:
        "The mode is the most popular value. Count how often each value comes; the one that comes the most times wins.",
      definition:
        "- **Mode:** the value that occurs most often. Make a tally if the list is long.\n" +
        "- The mode is the VALUE, not the number of times it occurs.\n" +
        "- If two values tie for the most, the data have two modes (the data are multimodal).\n" +
        "- **Symmetrical distribution:** the values balance about the centre, so **mean = median = mode**.",
      formula: {
        label: "Mode",
        latex: "\\text{Mode} = \\text{the value with the highest frequency}",
      },
      authoredExample: {
        prompt: "Find the mode of 12, 15, 11, 15, 13, 12, 15, 14.",
        steps: [
          "Count: 11 once, 12 twice, 13 once, 14 once, 15 three times.",
          "15 occurs most often.",
        ],
        answer: "15",
      },
      selfCheckExample: {
        prompt: "Find the mode of 6, 11, 2, 11, 6, 1, 11.",
        steps: ["11 occurs three times; 6 occurs twice."],
        answer: "11",
      },
      practiceSet: [
        {
          prompt: "Find the mode of 3, 3, 5, 5, 8.",
          answer: "3 and 5 both occur twice, so there are two modes: 3 and 5",
        },
        {
          prompt: "In a symmetrical distribution the mean is 42. Find the median and the mode.",
          answer: "Both are 42",
        },
      ],
      pyqExampleId: "b85393d5-1f83-4704-82a3-eca956ecd6c8",
      traps: [
        {
          title: "Writing the count as the mode",
          body: "If 11 occurs four times, the mode is 11, not 4. The answer is the value that repeats.",
        },
        {
          title: "Ordering the averages in a symmetrical distribution",
          body: "Options with mean greater than mode, or mode between mean and median, are wrong here. In a symmetrical distribution all three are equal.",
        },
      ],
    },
  ],
};
