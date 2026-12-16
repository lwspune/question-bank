import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_NN_PRIMES_NOTE: SubtopicNote = {
  subtopicName: "Prime and Composite Numbers",
  title: "Prime and Composite Numbers",
  oneLineDefinition:
    "A prime number has exactly two factors, 1 and itself; a composite number has more than two; 1 is neither; every composite number is a product of primes.",
  whyItMatters:
    "Ten questions, eight EASY and two MODERATE. Five test what prime and composite mean (the number 1, twin primes, four composite numbers in a row, true or false statements), four list or add the primes in a range or pick a prime from a clue, and one asks for a prime factorisation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6nnpr-primes",
      name: "Primes, composites and the number 1",
      intuition:
        "A prime number can only be split as 1 times itself: 7 is only 1 × 7. A composite number can be split in more ways: 12 is 2 × 6 and 3 × 4. The number 1 has just one factor, so it is in neither group.",
      definition:
        "- **Prime**: exactly two factors, 1 and itself.\n" +
        "- **Composite**: more than two factors. The smallest composite number is **4**.\n" +
        "- **1 is neither** prime nor composite.\n" +
        "- **2 is the only even prime.** Composite numbers can be odd (9, 15, 21).\n" +
        "- **Twin primes** are two primes that differ by 2: 3 and 5, 11 and 13, 41 and 43.\n" +
        "- The **sum** of two primes need not be prime (3 + 5 = 8); the **product** of two composite numbers is always composite.\n" +
        "- In an **Assertion and Reason** question, first decide whether each statement is true, then whether the Reason explains the Assertion.",
      table: {
        columns: ["Range", "Primes"],
        rows: [
          { cells: ["1 to 10", "2, 3, 5, 7"] },
          { cells: ["11 to 20", "11, 13, 17, 19"] },
          { cells: ["21 to 30", "23, 29"] },
          { cells: ["31 to 40", "31, 37"] },
          { cells: ["41 to 50", "41, 43, 47"] },
          { cells: ["51 to 60", "53, 59"] },
          { cells: ["61 to 70", "61, 67"] },
          { cells: ["71 to 80", "71, 73, 79"] },
          { cells: ["81 to 90", "83, 89"] },
          { cells: ["91 to 100", "97"] },
        ],
        caption: "25 primes below 100. 51, 57, 87 and 91 look prime but are not.",
      },
      selfCheckExample: {
        prompt: "Is the sum of the prime numbers 5 and 11 a prime number?",
        steps: ["5 + 11 = 16, and 16 = 2 × 8."],
        answer: "No, 16 is composite",
      },
      practiceSet: [
        { prompt: "What is the smallest composite number?", answer: "4" },
        { prompt: "Write the pair of twin primes between 40 and 50.", answer: "41 and 43" },
        { prompt: "Is 51 a prime or a composite number?", answer: "Composite: 51 = 3 × 17" },
        { prompt: "Write four consecutive composite numbers between 24 and 30.", answer: "25, 26, 27, 28" },
      ],
      pyqExampleId: "6af65d27-2039-47ba-907e-4013d884b1b9",
      traps: [
        {
          title: "Calling every odd number prime",
          body: "9, 15, 21, 27 and 33 are odd but composite. Check for a factor before calling a number prime.",
        },
        {
          title: "Calling every prime odd",
          body: "2 is a prime number and it is even. It is the only even prime.",
        },
        {
          title: "Trusting a number that looks prime",
          body: "51 = 3 × 17, 87 = 3 × 29 and 91 = 7 × 13. Try 3 and 7 before deciding.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6nnpr-lists",
      name: "Finding primes in a range",
      intuition:
        "To find the primes between two numbers, write the numbers down and cross out the ones that are not prime. Cross out the even numbers first, then the ones ending in 5, then the multiples of 3 and 7. Whatever is left (below 100) is prime.",
      definition:
        "- Cross out **even** numbers (except 2) and numbers ending in **5** (except 5).\n" +
        "- Cross out multiples of **3** (digit sum divides by 3) and of **7**.\n" +
        "- Every number from 11 to 100 that survives is **prime**.\n" +
        "- \"Between 40 and 70\" usually means the numbers after 40 and before 70.\n" +
        "- For a clue like \"subtract 2 from me and I divide by 7\", test each option against every clue.",
      formula: {
        label: "Prime test for numbers up to 100",
        latex: "\\text{a number from 11 to 100 is prime if none of } 2, 3, 5, 7 \\text{ divides it}",
        symbols: [{ symbol: "2, 3, 5, 7", meaning: "the primes whose squares are below 100" }],
      },
      authoredExample: {
        prompt: "How many prime numbers are there between 60 and 80, and what is their sum?",
        steps: [
          "Leave out the even numbers and 65, 75. Left: 61, 63, 67, 69, 71, 73, 77, 79.",
          "63 and 69 divide by 3, and 77 = 7 × 11. Cross them out.",
          "Primes: 61, 67, 71, 73, 79, which is 5 primes. Sum: \\(61 + 67 + 71 + 73 + 79 = 351\\).",
        ],
        answer: "5 primes, sum 351",
      },
      selfCheckExample: {
        prompt: "Find the sum of all the prime numbers less than 15.",
        steps: ["The primes are 2, 3, 5, 7, 11 and 13."],
        answer: "41",
      },
      practiceSet: [
        { prompt: "How many prime numbers are there between 10 and 30?", answer: "6 (11, 13, 17, 19, 23, 29)" },
        { prompt: "Find the sum of the prime numbers between 40 and 50.", answer: "41 + 43 + 47 = 131" },
        { prompt: "I am a prime number between 20 and 30. When 1 is added to me, I become divisible by 8. Who am I?", answer: "23" },
        { prompt: "Write the prime numbers less than 50 that end in 7.", answer: "7, 17, 37, 47 (27 is not prime)" },
      ],
      pyqExampleId: "593fdf62-edf7-450b-a76b-c4732242eb44",
      traps: [
        {
          title: "Forgetting 2 when adding the primes",
          body: "2 is prime. The sum of the primes less than 10 is 2 + 3 + 5 + 7 = 17, not 15.",
        },
        {
          title: "Keeping a number ending in 3 or 9 without testing it",
          body: "Not every odd number ending in 3 or 9 is prime: 33 = 3 × 11, 39 = 3 × 13 and 69 = 3 × 23. Test each one.",
        },
        {
          title: "Leaving out a multiple of 7",
          body: "49, 77 and 91 pass the tests for 2, 3 and 5 but are multiples of 7. Test 7 too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6nnpr-factor",
      name: "Prime factorisation",
      intuition:
        "Every composite number can be broken down into primes multiplied together, and there is only one way to do it. Keep dividing by the smallest prime that works until only 1 is left. The primes you divided by are the prime factors.",
      definition:
        "- Divide by **2** as long as you can, then by **3**, then **5**, then **7**, and so on.\n" +
        "- Stop when the quotient is **1**.\n" +
        "- Every factor in the answer must be **prime**. \\(4 \\times 9\\) equals 36 but is not its prime factorisation.\n" +
        "- A number ending in **00** gives \\(2 \\times 2 \\times 5 \\times 5\\) at once, since \\(100 = 2^2 \\times 5^2\\).",
      formula: {
        label: "Prime factorisation of 100",
        latex: "100 = 2 \\times 2 \\times 5 \\times 5 = 2^2 \\times 5^2",
        symbols: [{ symbol: "2, 5", meaning: "the prime factors of 100" }],
      },
      authoredExample: {
        prompt: "Write the prime factorisation of 1800.",
        steps: [
          "\\(1800 = 18 \\times 100\\).",
          "\\(18 = 2 \\times 3 \\times 3\\) and \\(100 = 2 \\times 2 \\times 5 \\times 5\\).",
          "So \\(1800 = 2 \\times 2 \\times 2 \\times 3 \\times 3 \\times 5 \\times 5 = 2^3 \\times 3^2 \\times 5^2\\).",
        ],
        answer: "\\(2^3 \\times 3^2 \\times 5^2\\)",
      },
      selfCheckExample: {
        prompt: "Write 252 as a product of prime numbers.",
        steps: ["\\(252 = 4 \\times 63 = 2 \\times 2 \\times 7 \\times 9\\), and \\(9 = 3 \\times 3\\)."],
        answer: "\\(2 \\times 2 \\times 3 \\times 3 \\times 7\\)",
      },
      practiceSet: [
        { prompt: "Write the prime factorisation of 90.", answer: "\\(2 \\times 3 \\times 3 \\times 5\\)" },
        { prompt: "Write the prime factorisation of 1000.", answer: "\\(2^3 \\times 5^3\\)" },
        { prompt: "Write the prime factorisation of 210.", answer: "\\(2 \\times 3 \\times 5 \\times 7\\)" },
        { prompt: "Which is the prime factorisation of 48: \\(2 \\times 2 \\times 12\\) or \\(2 \\times 2 \\times 2 \\times 2 \\times 3\\)?", answer: "\\(2 \\times 2 \\times 2 \\times 2 \\times 3\\), because 12 is not prime" },
      ],
      pyqExampleId: "f39607ea-3c4c-48e8-89bf-6752d9937f16",
      traps: [
        {
          title: "Leaving a composite number in the answer",
          body: "\\(8 \\times 9 \\times 5\\) equals 360 but is not its prime factorisation, because 8 and 9 are not prime. Break them down: \\(2^3 \\times 3^2 \\times 5\\).",
        },
        {
          title: "Losing a factor along the way",
          body: "Multiply your primes back together. If the product is not the number you started with, a factor is missing or extra.",
        },
      ],
    },
  ],
};
