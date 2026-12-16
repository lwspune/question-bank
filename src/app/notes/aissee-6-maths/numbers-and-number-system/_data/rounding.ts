import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_NN_ROUNDING_NOTE: SubtopicNote = {
  subtopicName: "Large Numbers and Rounding",
  title: "Large Numbers and Rounding",
  oneLineDefinition:
    "Large numbers are added and subtracted place by place; to round, look at the digit just to the right of the place you are rounding to; a pattern is found from how each term changes.",
  whyItMatters:
    "Six questions, five EASY and one MODERATE. Three add or subtract large numbers (one with missing digits), two round or estimate, and one finds the missing term of a pattern.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6nnrn-sums",
      name: "Adding and subtracting large numbers",
      intuition:
        "Large numbers are added and taken away exactly like small ones: line up the ones under the ones, the tens under the tens, and work from the right, carrying or borrowing as you go. \"How many are left\" and \"what must be taken away\" are both a subtraction: the part you want is the whole minus the part you know.",
      definition:
        "- Line up the digits by place and work **from the right**.\n" +
        "- **Missing part = whole − known part.** Check by adding the answer back to the known part.\n" +
        "- **1 million = 10 lakh = 10,00,000**, so 3 million is 30,00,000.\n" +
        "- **Missing digits** (shown by a box □): try each option in the sum, or work one column at a time from the right.",
      formula: {
        label: "Missing part",
        latex: "\\text{missing part} = \\text{whole} - \\text{known part}",
        symbols: [
          { symbol: "whole", meaning: "the total, or the number you start from" },
          { symbol: "known part", meaning: "the part the question gives you" },
        ],
      },
      authoredExample: {
        prompt: "A town has 58,42,315 people. Of them, 23,17,480 are men. How many are women?",
        steps: [
          "Women = all people − men: \\(5842315 - 2317480\\).",
          "Working from the right: \\(5842315 - 2317480 = 3524835\\).",
          "Check: \\(2317480 + 3524835 = 5842315\\).",
        ],
        answer: "35,24,835",
      },
      selfCheckExample: {
        prompt: "What must be added to 2,48,659 to make 5 lakh?",
        steps: ["5 lakh is 500000, so find \\(500000 - 248659\\)."],
        answer: "2,51,341",
      },
      practiceSet: [
        { prompt: "Subtract 3,46,208 from 10 lakh.", answer: "10,00,000 − 3,46,208 = 6,53,792" },
        { prompt: "Add 4,507,326 and 2,384,195.", answer: "6,891,521" },
        { prompt: "Find the digit □ if 6□3 + 218 = 891.", answer: "6□3 = 891 − 218 = 673, so □ = 7" },
        { prompt: "What should be subtracted from 2 million to get 1,250,600?", answer: "2,000,000 − 1,250,600 = 749,400" },
      ],
      pyqExampleId: "7722149b-572b-4ae7-81a2-590d4ac31c03",
      traps: [
        {
          title: "Borrowing across zeros",
          body: "In 500000 − 248659 every 0 has to borrow from the place on its left. Go one column at a time, or check by adding the answer back.",
        },
        {
          title: "Reading million as lakh",
          body: "1 million is 10 lakh, not 1 lakh. So 2 million is 20,00,000.",
        },
        {
          title: "Putting a different digit in each box",
          body: "When the same box □ stands in several places, it is the same digit in every place. Test one value in all of them at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6nnrn-round",
      name: "Rounding and estimating",
      intuition:
        "Rounding replaces a number by the nearest easy one. To round to the nearest hundred, ask: is the number nearer the hundred below or the hundred above? The tens digit tells you. 5 or more goes up; 4 or less stays down. Estimating means rounding each number first and then working with the easy numbers.",
      definition:
        "- Look at the digit **just to the right** of the place you round to.\n" +
        "- **5 or more**: the rounding place goes **up** by 1. **4 or less**: it stays the same.\n" +
        "- Every digit to the right of the rounding place becomes **0**.\n" +
        "- **Nearest ten**: look at ones. **Nearest hundred**: look at tens. **Nearest thousand**: look at hundreds.\n" +
        "- To **estimate**, round each number as the question says, then add, subtract or multiply the rounded numbers.",
      formula: {
        label: "Rounding rule",
        latex: "\\text{digit to the right} \\ge 5 \\Rightarrow \\text{round up}; \\quad \\le 4 \\Rightarrow \\text{round down}",
        symbols: [{ symbol: "digit to the right", meaning: "the digit just after the place you round to" }],
      },
      authoredExample: {
        prompt: "Estimate \\(3870 \\times 512\\) by rounding each number to the nearest hundred.",
        steps: [
          "3870: the tens digit is 7, so it rounds up to 3900.",
          "512: the tens digit is 1, so it rounds down to 500.",
          "Estimate: \\(3900 \\times 500 = 1950000\\).",
        ],
        answer: "19,50,000",
      },
      selfCheckExample: {
        prompt: "Round 62,349 to the nearest hundred.",
        steps: ["The tens digit is 4, so the hundreds digit stays 3."],
        answer: "62,300",
      },
      practiceSet: [
        { prompt: "Round 8465 to the nearest ten.", answer: "8470" },
        { prompt: "Round 2,73,518 to the nearest thousand.", answer: "2,74,000" },
        { prompt: "Estimate 689 + 412 by rounding each number to the nearest hundred.", answer: "700 + 400 = 1100" },
        { prompt: "Estimate 4150 × 39 by rounding 4150 to the nearest thousand and 39 to the nearest ten.", answer: "4000 × 40 = 160000" },
      ],
      pyqExampleId: "ef0bf20f-2f71-452d-ab23-30e0628e72b6",
      traps: [
        {
          title: "Looking at the wrong digit",
          body: "For the nearest hundred, look at the tens digit, not the ones digit. 7,452 rounds to 7,500 because its tens digit is 5.",
        },
        {
          title: "Leaving the digits after the rounding place",
          body: "Rounded to the nearest hundred, 3,681 is 3,700. Every digit to the right of the hundreds becomes 0.",
        },
        {
          title: "Counting the zeros wrong in an estimate",
          body: "3000 × 200 has 3 + 2 = 5 zeros after 6: 6,00,000. Count the zeros of both numbers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6nnrn-pattern",
      name: "Number patterns",
      intuition:
        "Look at how you get from one term to the next. If the same number is added each time, keep adding it. If each term is the last one multiplied by the same number, keep multiplying. Test your rule on every pair you are given before you trust it.",
      definition:
        "- **Adding the same number**: 4, 11, 18, 25 go up by 7, so the next is 32.\n" +
        "- **Multiplying by the same number**: 5, 10, 20, 40 are each 2 times the last, so the next is 80.\n" +
        "- **Growing gaps**: 2, 3, 5, 8 have gaps 1, 2, 3, so the next gap is 4 and the next term 12.\n" +
        "- A missing term in the **middle** must fit with the term after it too.",
      formula: {
        label: "Next term of a multiplying pattern",
        latex: "\\text{next term} = \\text{last term} \\times \\text{common multiplier}",
        symbols: [{ symbol: "common multiplier", meaning: "the number each term is multiplied by to get the next" }],
      },
      authoredExample: {
        prompt: "Find the missing term: 2, 8, 32, ?, 512.",
        steps: [
          "\\(8 = 2 \\times 4\\) and \\(32 = 8 \\times 4\\), so each term is 4 times the last.",
          "Missing term: \\(32 \\times 4 = 128\\).",
          "Check with the next term: \\(128 \\times 4 = 512\\).",
        ],
        answer: "128",
      },
      selfCheckExample: {
        prompt: "Find the next term: 6, 13, 20, 27, ?",
        steps: ["Each term is 7 more than the last."],
        answer: "34",
      },
      practiceSet: [
        { prompt: "Find the next term: 7, 14, 28, 56, ?", answer: "112" },
        { prompt: "Find the missing term: 1, 5, 25, ?, 625.", answer: "125" },
        { prompt: "Find the next term: 1, 2, 4, 7, 11, ?", answer: "16 (the gaps are 1, 2, 3, 4, 5)" },
        { prompt: "Find the missing term: 90, 81, ?, 63, 54.", answer: "72 (9 less each time)" },
      ],
      pyqExampleId: "432de64d-b6b5-4b76-b146-93b378aedfdb",
      traps: [
        {
          title: "Adding when the pattern multiplies",
          body: "In 2, 6, 18 the gaps are 4 and 12, not equal. Each term is 3 times the last, so the next is 54, not 30.",
        },
        {
          title: "Not checking with the term after the gap",
          body: "A missing middle term must lead to the term that follows it. Always test your answer against the next number given.",
        },
      ],
    },
  ],
};
