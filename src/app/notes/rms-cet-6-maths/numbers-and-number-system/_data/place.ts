import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_NN_PLACE_NOTE: SubtopicNote = {
  subtopicName: "Place Value and Forming Numbers",
  title: "Place Value and Forming Numbers",
  oneLineDefinition:
    "The place value of a digit is the digit times the value of its place; the face value is the digit itself; the greatest number from given digits puts them in decreasing order and the smallest in increasing order, never starting with 0.",
  whyItMatters:
    "The biggest page of the chapter: sixteen questions, eleven EASY and five MODERATE. Five ask for a place value or face value, five for the greatest, smallest or count of numbers with so many digits, five for a number formed from given digits and one for an estimate.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6nnpl-value",
      name: "Place value and face value",
      intuition:
        "In 329075 the 7 does not mean seven: it sits in the tens place, so it is worth 70. That worth is its place value. The digit itself, 7, is its face value, and it never changes wherever the digit sits.",
      definition:
        "- **Face value** = the digit itself.\n" +
        "- **Place value** = digit × value of its place (ones, tens, hundreds and so on).\n" +
        "- A digit in the **ones place** has place value equal to its face value, so their difference is 0.\n" +
        "- After the decimal point the places are **tenths, hundredths, thousandths**: in 896.368 the last 8 is worth 0.008.\n" +
        "- A number on its own has **exponent 1**: \\(8 = 8^1\\).",
      table: {
        columns: ["Place", "Value"],
        rows: [
          { cells: ["Ones", "1"] },
          { cells: ["Tens", "10"] },
          { cells: ["Hundreds", "100"] },
          { cells: ["Thousands", "1,000"] },
          { cells: ["Ten thousands", "10,000"] },
          { cells: ["Lakhs", "1,00,000"] },
          { cells: ["Ten lakhs", "10,00,000"] },
          { cells: ["Tenths", "0.1"] },
          { cells: ["Hundredths", "0.01"] },
          { cells: ["Thousandths", "0.001"] },
        ],
        caption: "Each place to the left is worth 10 times the one to its right.",
      },
      selfCheckExample: {
        prompt: "What is the place value of 5 in 452318?",
        steps: ["The 5 is in the ten thousands place."],
        answer: "50000",
      },
      practiceSet: [
        { prompt: "What is the face value of 9 in 39042?", answer: "9" },
        { prompt: "Find the difference between the place value and face value of 4 in 6423.", answer: "400 − 4 = 396" },
        { prompt: "Find the sum of the place values of 3 in 3053.", answer: "3000 + 3 = 3003" },
        { prompt: "Which number is 7 thousand less than 45210?", answer: "38210" },
      ],
      pyqExampleId: "e3354067-cc54-4a14-874d-da602b05473f",
      traps: [
        {
          title: "Giving the face value for the place value",
          body: "The place value of 7 in 329075 is 70, not 7. Only in the ones place are the two the same.",
        },
        {
          title: "Misreading the decimal places",
          body: "The third place after the point is thousandths: an 8 there is 0.008, not 0.08.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6nnpl-count",
      name: "Greatest, smallest and how many",
      intuition:
        "The greatest number with a given number of digits is all 9s; the smallest is 1 followed by 0s. To count how many there are, take last minus first and add 1, because both ends are counted.",
      definition:
        "- **Greatest n-digit number**: n nines (99999 has 5 digits).\n" +
        "- **Smallest n-digit number**: 1 then (n − 1) zeros (10000).\n" +
        "- **How many numbers from a to b**: b − a + 1.\n" +
        "- So there are 9 one-digit, 90 two-digit and 900 three-digit numbers.",
      formula: {
        label: "Counting from a to b",
        latex: "\\text{count} = b - a + 1",
        symbols: [
          { symbol: "a", meaning: "the first number" },
          { symbol: "b", meaning: "the last number" },
        ],
      },
      authoredExample: {
        prompt: "How many four-digit numbers are there?",
        steps: [
          "They run from 1000 to 9999.",
          "\\(9999 - 1000 + 1 = 9000\\).",
        ],
        answer: "9000",
      },
      selfCheckExample: {
        prompt: "Find the difference between the greatest 4-digit number and the smallest 3-digit number.",
        steps: ["9999 − 100."],
        answer: "9899",
      },
      practiceSet: [
        { prompt: "What is the smallest 6-digit number?", answer: "100000" },
        { prompt: "How many two-digit numbers are there?", answer: "90" },
        { prompt: "Add 1 to the greatest 6-digit number.", answer: "1000000 (ten lakh)" },
        { prompt: "Find the difference between the smallest 5-digit number and the greatest 4-digit number.", answer: "1" },
      ],
      pyqExampleId: "44bc3fa4-dccd-443b-b466-8bd49a7d2224",
      traps: [
        {
          title: "Forgetting the + 1 when counting",
          body: "From 100 to 999 there are 900 numbers, not 899: both 100 and 999 are counted.",
        },
        {
          title: "Taking 11111 as the smallest 5-digit number",
          body: "The smallest 5-digit number is 10000; zeros are allowed after the first digit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6nnpl-form",
      name: "Forming numbers from given digits",
      intuition:
        "To make the biggest number, put the biggest digit in the biggest place: write the digits in decreasing order. For the smallest, write them in increasing order, but a number cannot start with 0, so the smallest non-zero digit goes first and the 0 comes next.",
      definition:
        "- **Greatest**: digits in **decreasing** order (8, 7, 6, 5, 5, 2, 1, 0 gives 87655210).\n" +
        "- **Smallest**: digits in **increasing** order, but put the smallest **non-zero** digit first, then the 0.\n" +
        "- If digits may **repeat**, fill the extra places with the largest digit for the greatest number (and still use every digit you are told to use).\n" +
        "- **Smallest with different digits**: 1023 for four digits, 10234 for five.",
      formula: {
        label: "Greatest and smallest",
        latex: "\\text{greatest: decreasing order} \\qquad \\text{smallest: increasing, no leading } 0",
        symbols: [
          { symbol: "leading 0", meaning: "a 0 in the first place, which is not allowed" },
        ],
      },
      authoredExample: {
        prompt: "Form the smallest 5-digit number using the digits 7, 0, 2, 9 and 5 once each.",
        steps: [
          "Increasing order is 0, 2, 5, 7, 9, but 0 cannot be first.",
          "Put the smallest non-zero digit, 2, first, then 0, then 5, 7, 9.",
        ],
        answer: "20579",
      },
      selfCheckExample: {
        prompt: "Form the greatest 4-digit number using 3, 9, 0 and 6 once each.",
        steps: ["Decreasing order."],
        answer: "9630",
      },
      practiceSet: [
        { prompt: "Form the smallest 4-digit number using 6, 0, 1 and 8 once each.", answer: "1068" },
        { prompt: "Find the difference between the greatest and smallest 3-digit numbers formed with 4, 1 and 7 once each.", answer: "741 − 147 = 594" },
        { prompt: "What is the greatest 5-digit number using both digits 2 and 5 (repetition allowed)?", answer: "55552" },
        { prompt: "What is the smallest 4-digit number with all digits different?", answer: "1023" },
      ],
      pyqExampleId: "beebd64a-b53f-49ab-a47b-b0585579a793",
      traps: [
        {
          title: "Starting the smallest number with 0",
          body: "With 3, 0, 8, 4 and 1 the smallest 5-digit number is 10348, not 01348, which has only four digits.",
        },
        {
          title: "Dropping a digit you were told to use",
          body: "A number using three different digits cannot be 88888 or 88881: check that every digit asked for appears.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6nnpl-estimate",
      name: "Estimating an answer",
      intuition:
        "When a question says approximate, round each number to something easy before calculating. The options are usually far enough apart that a rough answer picks the right one.",
      definition:
        "- **Round** each number to the nearest ten, hundred or thousand, whichever keeps the sum easy.\n" +
        "- A digit of **5 or more** rounds up; **4 or less** rounds down (45 to 50, 44 to 40).\n" +
        "- Do the easy sum, then pick the **closest option**.",
      formula: {
        label: "Estimate",
        latex: "\\text{round each number, then calculate}",
        symbols: [
          { symbol: "round", meaning: "replace by the nearest ten, hundred or thousand" },
        ],
      },
      authoredExample: {
        prompt: "Estimate \\((4890 + 3120) \\div (395 + 405)\\).",
        steps: [
          "Top: \\(4900 + 3100 = 8000\\).",
          "Bottom: \\(400 + 400 = 800\\).",
          "\\(8000 \\div 800 = 10\\).",
        ],
        answer: "About 10",
      },
      selfCheckExample: {
        prompt: "Estimate 598 × 21.",
        steps: ["600 × 20."],
        answer: "About 12000",
      },
      practiceSet: [
        { prompt: "Round 3672 to the nearest hundred.", answer: "3700" },
        { prompt: "Round 45 to the nearest ten.", answer: "50" },
        { prompt: "Estimate 7980 ÷ 41.", answer: "8000 ÷ 40 = 200" },
        { prompt: "Estimate 2903 + 6120 to the nearest hundred.", answer: "2900 + 6100 = 9000" },
      ],
      pyqExampleId: "9ec1f544-a51b-4e5c-885d-efe4dbd3408a",
      traps: [
        {
          title: "Calculating exactly when asked to estimate",
          body: "Exact working wastes time; round first and the closest option is the answer.",
        },
      ],
    },
  ],
};
