import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_RN_HCF_LCM_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM by Prime Factorisation",
  title: "Finding the HCF and LCM with Prime Factors",
  oneLineDefinition:
    "Write each number as primes; the HCF keeps only the shared primes at their lowest power, the LCM keeps every prime at its highest power.",
  whyItMatters:
    "11 questions, the biggest page of the chapter. The one-mark MCQ asked the HCF of 6 and 20 in 2023 and 2025 and the LCM of 6 and 15 in 2026, and a written part asked the same HCF of 6 and 20 in 2024. Written answers asked the HCF by prime factors of 96 and 404 (2025) and of 510 and 92 (2026), the HCF and LCM of 8, 9 and 25 (2024), the HCF of 17, 23 and 29 (2023), the LCM of 306 and 657 from their HCF (2023 and 2026), and when two people going round a field meet again (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmrn-shared-primes",
      name: "HCF and LCM from prime factors",
      intuition:
        "The HCF must divide every number, so it can use only primes that all of them have, and no more copies than the poorest one has. The LCM must be divisible by every number, so it needs every prime, with as many copies as the richest one has.",
      definition:
        "- Step 1: write every number as a product of primes in power form.\n" +
        "- **HCF:** multiply the primes common to **all** the numbers, each at its **lowest** power.\n" +
        "- **LCM:** multiply **every** prime that appears in any number, each at its **highest** power.\n" +
        "- If the numbers share no prime (for example, different primes), the HCF is 1.\n" +
        "- **Sense check:** the HCF is never bigger than the smallest number; the LCM is never smaller than the biggest.",
      formula: {
        label: "Lowest powers for the HCF, highest powers for the LCM",
        latex: "2^3 \\cdot 5 \\;\\text{and}\\; 2^2 \\cdot 3 \\cdot 5^2: \\quad \\text{HCF} = 2^2 \\cdot 5, \\quad \\text{LCM} = 2^3 \\cdot 3 \\cdot 5^2",
      },
      authoredExample: {
        prompt: "Find the HCF and LCM of 120 and 252 by the prime factorisation method.",
        steps: [
          "\\(120 = 2^3 \\times 3 \\times 5\\)",
          "\\(252 = 2^2 \\times 3^2 \\times 7\\)",
          "Common primes are 2 and 3. Lowest powers: \\(\\text{HCF} = 2^2 \\times 3 = 12\\).",
          "All primes at their highest powers: \\(\\text{LCM} = 2^3 \\times 3^2 \\times 5 \\times 7 = 2520\\).",
        ],
        answer: "HCF = 12, LCM = 2520",
      },
      selfCheckExample: {
        prompt: "Find the HCF and LCM of 12, 21 and 35 by the prime factorisation method.",
        steps: [
          "\\(12 = 2^2 \\times 3\\), \\(21 = 3 \\times 7\\), \\(35 = 5 \\times 7\\).",
          "No prime is in all three numbers, so \\(\\text{HCF} = 1\\).",
          "\\(\\text{LCM} = 2^2 \\times 3 \\times 5 \\times 7 = 420\\).",
        ],
        answer: "HCF = 1, LCM = 420",
      },
      practiceSet: [
        { prompt: "Find the HCF of 144 and 198 by the prime factorisation method.", answer: "\\(144 = 2^4 \\times 3^2\\), \\(198 = 2 \\times 3^2 \\times 11\\), so HCF \\(= 2 \\times 3^2 = 18\\)" },
        { prompt: "Find the LCM of 14 and 35.", answer: "70" },
        { prompt: "Find the HCF of 19, 31 and 43.", answer: "1, because all three are prime" },
        { prompt: "Find the LCM of 4, 10 and 15.", answer: "\\(2^2 \\times 3 \\times 5 = 60\\)" },
      ],
      pyqExampleId: "571e3918-84dd-4c09-ae47-79be7873f75e",
      traps: [
        {
          title: "Lowest and highest swapped",
          body: "Taking the higher power for the HCF gives an HCF bigger than one of the numbers, which is impossible. Lowest powers go to the HCF, highest powers to the LCM.",
        },
        {
          title: "Picking the product as the LCM",
          body: "An MCQ often offers the product of the two numbers. The product is the LCM only when the HCF is 1; for 6 and 20 the product is 120 but the LCM is 60.",
        },
        {
          title: "Multiplying primes for the HCF",
          body: "When the numbers are different primes, nothing is shared, so the HCF is 1. Their product is the LCM, not the HCF.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmrn-hcf-times-lcm",
      name: "HCF × LCM = product of two numbers",
      intuition:
        "For each prime, one of the two numbers has the lower power and the other the higher. The lower power goes into the HCF and the higher into the LCM, so the HCF and LCM together hold exactly the primes of the two numbers.",
      definition:
        "- For **two** positive integers \\(a\\) and \\(b\\): \\(\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b\\).\n" +
        "- To find the LCM from the HCF: \\(\\text{LCM} = \\dfrac{a \\times b}{\\text{HCF}}\\).\n" +
        "- To find the HCF from the LCM: \\(\\text{HCF} = \\dfrac{a \\times b}{\\text{LCM}}\\).\n" +
        "- **Cancel before you multiply:** divide one of the numbers by the HCF first, so the numbers stay small.\n" +
        "- The HCF always divides the LCM.\n" +
        "- The rule is for **two** numbers only.",
      formula: {
        label: "The product rule for two numbers",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
      },
      authoredExample: {
        prompt: "Given that HCF (252, 105) = 21, find LCM (252, 105).",
        steps: [
          "For two numbers, HCF \\(\\times\\) LCM \\(=\\) product of the numbers.",
          "\\(\\text{LCM} = \\dfrac{252 \\times 105}{21}\\).",
          "Cancel first: \\(105 \\div 21 = 5\\), so \\(\\text{LCM} = 252 \\times 5 = 1260\\).",
        ],
        answer: "LCM (252, 105) = 1260",
      },
      selfCheckExample: {
        prompt: "Given that HCF (45, 75) = 15, find LCM (45, 75).",
        steps: [
          "\\(\\text{LCM} = \\dfrac{45 \\times 75}{15}\\).",
          "\\(45 \\div 15 = 3\\), so \\(\\text{LCM} = 3 \\times 75 = 225\\).",
        ],
        answer: "225",
      },
      practiceSet: [
        { prompt: "Given that LCM (34, 85) = 170, find HCF (34, 85).", answer: "\\(\\dfrac{34 \\times 85}{170} = 17\\)" },
        { prompt: "Two numbers have product 1050 and HCF 5. Find their LCM.", answer: "\\(\\dfrac{1050}{5} = 210\\)" },
        { prompt: "The HCF of two numbers is 7 and their LCM is 140. One number is 28. Find the other.", answer: "\\(\\dfrac{7 \\times 140}{28} = 35\\)" },
        { prompt: "Can two numbers have HCF 18 and LCM 380?", answer: "No, because the HCF must divide the LCM and 18 does not divide 380" },
      ],
      pyqExampleId: "21ef4999-87b7-4588-a7d2-404e459dc76d",
      traps: [
        {
          title: "Dividing by the wrong value",
          body: "To get the LCM, divide the product by the HCF you were given. Dividing by anything else gives a number that is not even a multiple of both.",
        },
        {
          title: "Using the rule for three numbers",
          body: "For 2, 3 and 4 the HCF is 1 and the LCM is 12, but the product is 24. With three numbers, always work from the prime factors.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmrn-hcf-or-lcm-word",
      name: "Word problems: HCF or LCM?",
      intuition:
        "Things that repeat on a cycle meet again at a common multiple, and the first meeting is at the smallest one: the LCM. Cutting or sharing into the biggest equal parts needs a common factor, and the biggest one is the HCF.",
      definition:
        "- **LCM** words: meet again, ring together again, back at the start together, the **smallest** number that each divides.\n" +
        "- **HCF** words: the **greatest** length, the largest equal pieces, the most rows or groups with nothing left over.\n" +
        "- Write the answer as a sentence with its unit (minutes, metres, children).",
      formula: {
        label: "Repeating cycles meet after the LCM",
        latex: "\\text{first meeting time} = \\text{LCM}(t_1, t_2)",
      },
      authoredExample: {
        prompt: "Three bells ring every 9, 15 and 20 minutes. They ring together at 8 a.m. After how many minutes will they next ring together?",
        steps: [
          "They ring together again after the LCM of 9, 15 and 20 minutes.",
          "\\(9 = 3^2\\), \\(15 = 3 \\times 5\\), \\(20 = 2^2 \\times 5\\).",
          "\\(\\text{LCM} = 2^2 \\times 3^2 \\times 5 = 180\\).",
        ],
        answer: "They next ring together after 180 minutes, at 11 a.m.",
      },
      selfCheckExample: {
        prompt: "Two ropes of 105 m and 140 m are to be cut into pieces of the same length, as long as possible, with nothing left over. Find the length of each piece and the number of pieces.",
        steps: [
          "The greatest equal length is the HCF of 105 and 140.",
          "\\(105 = 3 \\times 5 \\times 7\\), \\(140 = 2^2 \\times 5 \\times 7\\), so \\(\\text{HCF} = 5 \\times 7 = 35\\).",
          "Number of pieces \\(= \\dfrac{105}{35} + \\dfrac{140}{35} = 3 + 4 = 7\\).",
        ],
        answer: "Each piece is 35 m long, and there are 7 pieces.",
      },
      practiceSet: [
        { prompt: "Two runners take 16 seconds and 24 seconds to go once round a track. They start together from the same point. After how many seconds are they together at the start again?", answer: "LCM \\(= 48\\) seconds" },
        { prompt: "64 pens and 80 pencils are shared equally among the greatest possible number of children, with none left over. How many children are there?", answer: "HCF \\(= 16\\) children (4 pens and 5 pencils each)" },
        { prompt: "Find the smallest number of sweets that can be packed exactly into boxes of 10 or into boxes of 14.", answer: "LCM \\(= 70\\)" },
      ],
      pyqExampleId: "dfa0518e-aea5-48c3-900d-13ede09f0d5e",
      traps: [
        {
          title: "HCF where the LCM is wanted",
          body: "Meeting again means a common multiple of both times, so the answer must be at least the longer time. If your answer is smaller than one of the given times, you found the HCF by mistake.",
        },
        {
          title: "A bare number as the answer",
          body: "End a word problem with a sentence and the unit, such as 'They meet after 180 minutes'. A lone number can lose the last mark.",
        },
      ],
    },
  ],
};
