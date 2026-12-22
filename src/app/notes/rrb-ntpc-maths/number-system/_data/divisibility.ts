import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_NS_DIVISIBILITY_NOTE: SubtopicNote = {
  subtopicName: "Number Forms and Divisibility Rules",
  title: "Number Forms and Divisibility Rules",
  oneLineDefinition:
    "A divisibility test reads a number's digits instead of dividing it, and a number can be rewritten (as a fraction, or around a middle value) to make a question short.",
  whyItMatters:
    "Thirteen questions in the bank, all EASY. Eleven hide one digit as A and ask for the largest or smallest A that makes the number divisible by 3, 4, 6 or 9. They take seconds once you know which digits each test reads. One more turns a recurring decimal into a fraction and one finds two consecutive odd numbers from the sum of their squares.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbnsdi-digitsum",
      name: "Digit-sum tests for 3, 9 and 6",
      intuition:
        "Every power of 10 is one more than a multiple of 9 (10 is 9 + 1, 100 is 99 + 1). So a number leaves the same remainder on division by 9, or by 3, as the sum of its digits does. That is why adding a few digits tells you about the whole number.",
      definition:
        "- **Divisible by 3:** the digit sum is a multiple of 3.\n" +
        "- **Divisible by 9:** the digit sum is a multiple of 9.\n" +
        "- **Divisible by 6:** the number is even (last digit 0, 2, 4, 6 or 8) AND its digit sum is a multiple of 3. Both parts are needed.\n" +
        "- **Missing digit A:** add the known digits, then list the digits 0 to 9 that bring the total to a multiple. For 3 there are three or four such digits, three apart (for example 1, 4, 7). For 9 there is one, or two when 0 works (0 and 9).\n" +
        "- **Speed move (casting out):** strike out digits or pairs that already make 9 (such as 4 and 5, or 1 and 8) before adding. The leftover tells you what A must supply.\n" +
        "- Read the question word: **largest** A or **smallest** A picks one value from the list.",
      formula: {
        label: "Digit-sum tests",
        latex:
          "3 \\mid N \\Leftrightarrow 3 \\mid (\\text{digit sum}) \\qquad 9 \\mid N \\Leftrightarrow 9 \\mid (\\text{digit sum}) \\qquad 6 \\mid N \\Leftrightarrow 2 \\mid N \\text{ and } 3 \\mid N",
      },
      authoredExample: {
        prompt: "The 7-digit number 6A41852 is divisible by 9. What is the value of A?",
        steps: [
          "Known digits: \\(6 + 4 + 1 + 8 + 5 + 2 = 26\\).",
          "Quick way: strike out 1 and 8 (they make 9) and 4 and 5 (they make 9). Left are 6 and 2, which add to 8.",
          "The leftover 8 needs 1 more to reach 9, so \\(A = 1\\). The full sum is then \\(27\\), a multiple of 9.",
          "The next multiple, 36, would need \\(A = 10\\), which is not a digit. So A = 1 is the only value.",
        ],
        answer: "A = 1",
      },
      selfCheckExample: {
        prompt: "What is the largest digit A that makes the 7-digit number 52A8137 divisible by 3?",
        steps: [
          "Known digits: \\(5 + 2 + 8 + 1 + 3 + 7 = 26\\).",
          "\\(26 + A\\) must be a multiple of 3, so A is 1, 4 or 7.",
          "The largest is 7 (digit sum 33).",
        ],
        answer: "A = 7",
      },
      practiceSet: [
        { prompt: "Is the number 740385 divisible by 9?", answer: "Yes: the digit sum is 27, a multiple of 9" },
        {
          prompt: "Find the smallest digit A so that the 6-digit number 31A472 is divisible by 6.",
          answer: "The number is even; \\(17 + A\\) must be a multiple of 3, so A = 1",
        },
        {
          prompt: "Find the smallest digit A so that the 6-digit number 8A0215 is divisible by 3.",
          answer: "\\(16 + A\\) must be a multiple of 3, so A = 2",
        },
        {
          prompt: "Can any digit A make the 4-digit number 4A35 divisible by 6?",
          answer: "No: it ends in 5, so it is odd, and an odd number is never divisible by 6",
        },
      ],
      pyqExampleId: "2cc49066-165d-4696-8792-17bc038c413f",
      traps: [
        {
          title: "Testing 6 by the digit sum alone",
          body:
            "A number is divisible by 6 only when it is even and its digit sum is a multiple of 3. The number 4035 has digit sum 12 but is odd, so 6 does not divide it.",
        },
        {
          title: "Missing the second value for 9",
          body:
            "If A = 0 brings the digit sum to a multiple of 9, then A = 9 does too, because 9 more is still a multiple of 9. A question asking for the largest A then wants 9.",
        },
        {
          title: "Giving the first value that works when the largest is asked",
          body:
            "For divisibility by 3 several digits work, three apart. Write the whole list, such as 2, 5 and 8, and pick the one the question asks for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbnsdi-lastdigits",
      name: "Last-digits tests for 2, 4, 5, 8 and 10",
      intuition:
        "100 is a multiple of 4, so everything to the left of the last two digits is already a multiple of 4. Only the last two digits can spoil the division. In the same way 1000 is a multiple of 8, so only the last three digits matter for 8, and 10 is a multiple of 2 and 5, so only the last digit matters for those.",
      definition:
        "- **2:** the last digit is even. **5:** the last digit is 0 or 5. **10:** the last digit is 0.\n" +
        "- **4:** the number formed by the last two digits is a multiple of 4.\n" +
        "- **8:** the number formed by the last three digits is a multiple of 8.\n" +
        "- **25:** the last two digits are 00, 25, 50 or 75.\n" +
        "- **Missing digit A, the fast check:** first see WHERE A sits. If A is not among the digits the test reads, it does not matter at all: every digit works, so the largest A is 9 and the smallest is 0.\n" +
        "- If A is the tens digit and the units digit is 0, A0 is a multiple of 4 exactly when A is even. If the units digit is 6 (or 2), A6 (or A2) is a multiple of 4 exactly when A is odd. A units digit of 4 or 8 needs A even.",
      formula: {
        label: "Last-digits tests",
        latex:
          "4 \\mid N \\Leftrightarrow 4 \\mid (\\text{last two digits}) \\qquad 8 \\mid N \\Leftrightarrow 8 \\mid (\\text{last three digits})",
      },
      authoredExample: {
        prompt: "The 7-digit number 30915A6 is divisible by 4. What is the largest possible value of A?",
        steps: [
          "Only the last two digits matter, and they are A6.",
          "Try them: 16, 36, 56, 76 and 96 are multiples of 4; 06, 26, 46, 66 and 86 are not. So A must be odd.",
          "The largest odd digit is 9, giving 96 \\(= 4 \\times 24\\).",
        ],
        answer: "A = 9",
      },
      selfCheckExample: {
        prompt: "What is the largest digit A so that the 6-digit number 9A3172 is divisible by 4?",
        steps: [
          "The last two digits are 72, and \\(72 = 4 \\times 18\\).",
          "A is not one of the last two digits, so every digit works. The largest is 9.",
        ],
        answer: "A = 9",
      },
      practiceSet: [
        { prompt: "Is the number 581736 divisible by 8?", answer: "Yes: the last three digits, 736, are \\(8 \\times 92\\)" },
        {
          prompt: "Find the smallest digit A so that the 6-digit number 4351A2 is divisible by 4.",
          answer: "A2 must be a multiple of 4: 02 is not, 12 is, so A = 1",
        },
        {
          prompt: "Find the largest digit A so that the 6-digit number 2864A0 is divisible by 4.",
          answer: "A0 is a multiple of 4 when A is even, so A = 8",
        },
        { prompt: "Which digits can a number divisible by 5 end in?", answer: "0 or 5" },
      ],
      pyqExampleId: "d8e85d2d-4087-4158-b234-3bdace5024ef",
      traps: [
        {
          title: "Reading only the units digit for 4",
          body:
            "An even last digit is enough for 2, not for 4. The number 726 ends in 6 but 26 is not a multiple of 4, so 726 is not divisible by 4.",
        },
        {
          title: "Using two digits for 8",
          body:
            "The test for 8 reads the last three digits. The number 2044 ends in 44, a multiple of 4, but 044 is not a multiple of 8, so 2044 is not divisible by 8.",
        },
        {
          title: "Working hard on a digit the test never reads",
          body:
            "When the missing digit is not in the last two places, the test for 4 does not see it. Do not add digits or try values: any digit works.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbnsdi-recurring",
      name: "A recurring decimal as a fraction",
      intuition:
        "One ninth is 0.111..., so a single digit repeating forever is that digit over 9. One ninety-ninth is 0.0101..., so a block of two digits repeating is that block over 99. The number of nines matches the length of the repeating block.",
      definition:
        "- A **rational number** can be written as \\(\\frac{p}{q}\\) with whole numbers p and q, \\(q \\neq 0\\). Its decimal either stops (0.25) or repeats (0.333...). A decimal that never stops and never repeats, like \\(\\sqrt{2}\\) or \\(\\pi\\), is **irrational**.\n" +
        "- **Pure recurring:** the repeating block over as many 9s as it has digits: \\(0.\\overline{5} = \\frac{5}{9}\\), \\(0.\\overline{27} = \\frac{27}{99}\\).\n" +
        "- **Mixed recurring** (some digits before the repeat): (all the digits after the point minus the digits that do not repeat) over (one 9 for each repeating digit, then one 0 for each digit that does not repeat). For example \\(0.1\\overline{6} = \\frac{16 - 1}{90} = \\frac{1}{6}\\).\n" +
        "- **A whole-number part** stays outside: write \\(4.\\overline{3} = 4 + \\frac{3}{9}\\), then add.\n" +
        "- **Speed check:** divide your fraction back (or test it on the options) to see the same repeating digits.",
      formula: {
        label: "Recurring decimals",
        latex:
          "0.\\overline{a} = \\frac{a}{9} \\qquad 0.\\overline{ab} = \\frac{ab}{99} \\qquad 0.a\\overline{b} = \\frac{ab - a}{90}",
      },
      authoredExample: {
        prompt: "Write \\(3.\\overline{45}\\) (that is, 3.454545...) in the form \\(\\frac{p}{q}\\).",
        steps: [
          "Keep the whole part apart: \\(3.\\overline{45} = 3 + 0.\\overline{45}\\).",
          "Two digits repeat, so \\(0.\\overline{45} = \\frac{45}{99} = \\frac{5}{11}\\).",
          "\\(3 + \\frac{5}{11} = \\frac{33 + 5}{11} = \\frac{38}{11}\\).",
          "Check: \\(38 \\div 11 = 3.4545...\\)",
        ],
        answer: "\\(\\frac{38}{11}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(0.\\overline{7}\\) (that is, 0.777...) as a fraction.",
        steps: ["One digit repeats, so it is that digit over 9: \\(\\frac{7}{9}\\)."],
        answer: "\\(\\frac{7}{9}\\)",
      },
      practiceSet: [
        { prompt: "Write \\(0.\\overline{36}\\) as a fraction in lowest terms.", answer: "\\(\\frac{36}{99} = \\frac{4}{11}\\)" },
        { prompt: "Write \\(5.\\overline{3}\\) as a fraction.", answer: "\\(5 + \\frac{3}{9} = \\frac{16}{3}\\)" },
        { prompt: "Write \\(0.4\\overline{6}\\) as a fraction in lowest terms.", answer: "\\(\\frac{46 - 4}{90} = \\frac{42}{90} = \\frac{7}{15}\\)" },
        { prompt: "Write \\(1.\\overline{18}\\) as a fraction.", answer: "\\(1 + \\frac{18}{99} = 1 + \\frac{2}{11} = \\frac{13}{11}\\)" },
      ],
      pyqExampleId: "3e2ee7bf-62dd-422a-8469-a4784cbbef56",
      traps: [
        {
          title: "Putting the repeating block over 100",
          body:
            "0.36 that stops is \\(\\frac{36}{100}\\), but 0.3636... that repeats is \\(\\frac{36}{99}\\). A repeating block goes over nines, one 9 for each repeating digit.",
        },
        {
          title: "Dropping the whole-number part",
          body:
            "In \\(7.\\overline{2}\\) only the 0.222... becomes \\(\\frac{2}{9}\\). The answer is \\(7 + \\frac{2}{9} = \\frac{65}{9}\\), not \\(\\frac{72}{9}\\) or \\(\\frac{2}{9}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbnsdi-consecutive",
      name: "Consecutive odd and even numbers",
      intuition:
        "Two consecutive odd numbers, such as 37 and 39, sit one step either side of the even number between them. Writing them as m minus 1 and m plus 1 makes the cross terms cancel when you square and add, so the middle number falls out at once.",
      definition:
        "- Consecutive odd numbers (and consecutive even numbers) differ by **2**, not by 1.\n" +
        "- Write two of them around their middle number m: \\(m - 1\\) and \\(m + 1\\). Then:\n" +
        "- **Sum** \\(= 2m\\). **Product** \\(= m^2 - 1\\). **Sum of squares** \\(= 2m^2 + 2\\). **Difference of squares** \\(= (m+1)^2 - (m-1)^2 = 4m\\), which is 2 times their sum.\n" +
        "- For three or more consecutive odd (or even) numbers, the middle one is the sum divided by how many there are.\n" +
        "- **Speed move:** from a sum of squares S, halve it, take away 1, and take the square root to get m. Always check the answer by squaring back.",
      formula: {
        label: "Two consecutive odd or even numbers, m minus 1 and m plus 1",
        latex:
          "(m-1) + (m+1) = 2m \\qquad (m-1)(m+1) = m^2 - 1 \\qquad (m-1)^2 + (m+1)^2 = 2m^2 + 2",
        symbols: [{ symbol: "\\(m\\)", meaning: "the number exactly between the two" }],
      },
      authoredExample: {
        prompt: "The sum of the squares of two consecutive even numbers is 1252. Find the two numbers.",
        steps: [
          "Call them \\(m - 1\\) and \\(m + 1\\). Then \\(2m^2 + 2 = 1252\\).",
          "Halve and take away 1: \\(m^2 = 626 - 1 = 625\\), so \\(m = 25\\).",
          "The numbers are 24 and 26.",
          "Check: \\(24^2 + 26^2 = 576 + 676 = 1252\\).",
        ],
        answer: "24 and 26",
      },
      selfCheckExample: {
        prompt: "The product of two consecutive odd numbers is 323. What is their sum?",
        steps: [
          "Product \\(= m^2 - 1 = 323\\), so \\(m^2 = 324\\) and \\(m = 18\\).",
          "The numbers are 17 and 19, and their sum is \\(2m = 36\\).",
        ],
        answer: "36",
      },
      practiceSet: [
        { prompt: "Three consecutive odd numbers add up to 87. What is the largest of them?", answer: "The middle one is 29, so the largest is 31" },
        {
          prompt: "The sum of the squares of two consecutive odd numbers is 394. What is the smaller number?",
          answer: "\\(m^2 = 197 - 1 = 196\\), m = 14, so the numbers are 13 and 15: the smaller is 13",
        },
        { prompt: "Four consecutive even numbers add up to 100. What is the smallest of them?", answer: "They average 25, so they are 22, 24, 26, 28: the smallest is 22" },
        { prompt: "What is \\(23^2 - 21^2\\)?", answer: "Twice their sum: \\(2 \\times 44 = 88\\)" },
      ],
      pyqExampleId: "8e0cb902-bbd9-40d1-a5df-ba98d47cf21d",
      traps: [
        {
          title: "Taking consecutive odd numbers one apart",
          body:
            "Consecutive odd numbers are n and n + 2. Writing n and n + 1 makes one of them even and gives an equation with no whole-number answer.",
        },
        {
          title: "Answering with the middle number",
          body:
            "The square root gives m, the number between the two. If the question asks for their sum, the answer is 2m; if it asks for the smaller one, it is m minus 1.",
        },
      ],
    },
  ],
};
