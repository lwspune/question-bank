import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_AP_SUM_NOTE: SubtopicNote = {
  subtopicName: "Sum of First n Terms of an AP",
  title: "Sum of n Terms: The Two Formulas and Sums of Number Lists",
  oneLineDefinition:
    "The sum of the first n terms of an AP is n/2 times (2a + (n − 1)d), or n/2 times (first term + last term) when the last term is known.",
  whyItMatters:
    "7 questions, and every paper from 2023 to 2026 has one. Three are one-mark MCQs: the sum of the first five multiples of 3 (2024), the sum formula itself and a sum from the first and tenth terms (2026). The four written ones add the first 40 multiples of 6 (2023), the odd numbers below 50 (2024), 15 terms of an AP given by its nth term (2025) and the first 15 even numbers (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmap-sum-rule",
      name: "The two sum formulas",
      intuition:
        "Write the sum forwards and backwards and add the two lines: every pair adds up to first term plus last term, and there are n such pairs. Half of that is the sum.",
      definition:
        "- \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\) when you know a and d.\n" +
        "- \\(S_n = \\dfrac{n}{2}(a + l)\\) when you know the first term a and the last term l.\n" +
        "- \\(a + (n - 1)d\\) is the nth term, not the sum: an MCQ puts it beside the sum formula.\n" +
        "- If the AP is given by its nth term, find \\(a_1\\) and \\(a_n\\) from it, then use the second formula.\n" +
        "- If the number of terms is not given, find n first from the last term.",
      formula: {
        label: "Sum of the first n terms",
        latex: "S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)",
        symbols: [
          { symbol: "\\(S_n\\)", meaning: "sum of the first n terms" },
          { symbol: "\\(l\\)", meaning: "last (nth) term" },
        ],
      },
      authoredExample: {
        prompt: "Find the sum of the first 16 terms of the AP \\(4, 9, 14, \\ldots\\)",
        steps: [
          "\\(a = 4\\), \\(d = 5\\), \\(n = 16\\).",
          "\\(S_{16} = \\dfrac{16}{2}[2 \\times 4 + 15 \\times 5] = 8[8 + 75]\\).",
          "\\(= 8 \\times 83\\).",
        ],
        answer: "664",
      },
      selfCheckExample: {
        prompt: "Find the sum of the first 12 terms of the AP whose nth term is \\(4n + 1\\).",
        steps: [
          "\\(a_1 = 5\\) and \\(a_{12} = 49\\).",
          "\\(S_{12} = \\dfrac{12}{2}(5 + 49) = 6 \\times 54\\).",
        ],
        answer: "324",
      },
      practiceSet: [
        { prompt: "Find the sum \\(40 + 37 + 34 + \\ldots + 1\\).", answer: "\\(n - 1 = \\dfrac{1 - 40}{-3} = 13\\), so 14 terms: \\(7 \\times 41 = 287\\)" },
        { prompt: "How many terms of the AP \\(3, 5, 7, \\ldots\\) must be taken to make a sum of 120?", answer: "\\(\\dfrac{n}{2}[6 + 2(n - 1)] = n(n + 2) = 120\\), so \\(n = 10\\)" },
      ],
      pyqExampleId: "c8f66b5a-29c9-4fdd-bdaa-61e7b3669607",
      traps: [
        {
          title: "The nth term picked as the sum",
          body: "\\(a + (n - 1)d\\) gives one term. The sum has \\(\\dfrac{n}{2}\\) in front and \\(2a\\) inside the bracket.",
        },
        {
          title: "Dropping the half",
          body: "\\(n(a + l)\\) is twice the sum. Pairing the terms gives n pairs from two copies of the list, so halve it.",
        },
        {
          title: "Using a + l without the last term",
          body: "\\(\\dfrac{n}{2}(a + l)\\) needs l to be the nth term itself. If you only know d, use the other formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmap-number-sums",
      name: "Sums of multiples, odd numbers and even numbers",
      intuition:
        "Multiples of a number, odd numbers and even numbers all form APs. Write the first term, the common difference and how many there are, and the sum formula does the rest.",
      definition:
        "- **First n multiples of k:** \\(a = k\\), \\(d = k\\), last term \\(kn\\).\n" +
        "- **First n even numbers** \\(2, 4, 6, \\ldots\\): sum \\(n(n + 1)\\).\n" +
        "- **First n odd numbers** \\(1, 3, 5, \\ldots\\): sum \\(n^2\\).\n" +
        "- **First n natural numbers:** sum \\(\\dfrac{n(n + 1)}{2}\\).\n" +
        "- For numbers \"between\" two limits, find the first and last inside them and count n first.",
      formula: {
        label: "First n natural numbers",
        latex: "1 + 2 + 3 + \\cdots + n = \\frac{n(n + 1)}{2}",
      },
      authoredExample: {
        prompt: "Find the sum of the first 25 multiples of 4.",
        steps: [
          "The list is \\(4, 8, 12, \\ldots, 100\\): \\(a = 4\\), \\(l = 4 \\times 25 = 100\\), \\(n = 25\\).",
          "\\(S = \\dfrac{25}{2}(4 + 100) = 25 \\times 52\\).",
        ],
        answer: "1300",
      },
      selfCheckExample: {
        prompt: "Find the sum of the odd numbers from 1 to 79.",
        steps: [
          "\\(1 + (n - 1) \\times 2 = 79\\), so \\(n = 40\\).",
          "\\(S = \\dfrac{40}{2}(1 + 79) = 20 \\times 80\\), or \\(40^2\\).",
        ],
        answer: "1600",
      },
      practiceSet: [
        { prompt: "Find the sum of all two-digit numbers divisible by 5.", answer: "\\(10, 15, \\ldots, 95\\): \\(n = 18\\), \\(S = 9 \\times 105 = 945\\)" },
        { prompt: "The sum of the first n even numbers is 420. Find n.", answer: "\\(n(n + 1) = 420 = 20 \\times 21\\), so \\(n = 20\\)" },
      ],
      pyqExampleId: "1cc95c3b-ff12-445e-b7c4-4ebef927065f",
      traps: [
        {
          title: "Counting every number, not every odd one",
          body: "The odd numbers below 30 are \\(1, 3, \\ldots, 29\\): 15 of them, not 30. Find n with the nth term formula.",
        },
        {
          title: "Starting the even numbers at 0",
          body: "The first even number in these questions is 2. Starting at 0 adds a term and shifts the last one.",
        },
        {
          title: "The wrong last multiple",
          body: "The 25th multiple of 4 is \\(4 \\times 25 = 100\\). Writing \\(4 + 25\\) for it mixes up the nth term with a count.",
        },
      ],
    },
  ],
};
