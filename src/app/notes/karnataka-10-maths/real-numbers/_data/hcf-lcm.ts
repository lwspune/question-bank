import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_RN_HCF_LCM_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM by Prime Factorisation",
  title: "HCF and LCM from Prime Factors, and HCF × LCM = a × b",
  oneLineDefinition:
    "Once two numbers are written as prime powers, the HCF takes the smallest power of each common prime and the LCM the greatest power of every prime, and for two numbers HCF × LCM equals their product.",
  whyItMatters:
    "4 questions. One-mark MCQs asked for the product of the HCF and LCM of 15 and 20 (2024) and the LCM of 2 and 3 (2025). A 2-mark OR in 2025 gave the HCF 4, the LCM 60 and one number 20, and asked for the other. In 2026 a 2-mark question asked for the HCF of 135 and 75 by prime factorisation, and then the LCM of that HCF and 20.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmrn-smallest-greatest",
      name: "HCF and LCM by prime factorisation",
      intuition:
        "The HCF must fit inside both numbers, so it can only use primes both have, and only as many of each as the poorer number holds. The LCM must hold both numbers, so it needs every prime that appears, as many times as the richer number holds.",
      definition:
        "- Write each number as a product of prime powers.\n" +
        "- **HCF** \\(=\\) product of the **smallest** power of each prime common to the numbers.\n" +
        "- **LCM** \\(=\\) product of the **greatest** power of each prime that appears in any of the numbers.\n" +
        "- Two different primes have HCF 1, and their LCM is their product.\n" +
        "- The same method works for three numbers.",
      formula: {
        label: "From prime powers",
        latex: "\\text{HCF} = \\prod p^{\\min}, \\qquad \\text{LCM} = \\prod p^{\\max}",
      },
      authoredExample: {
        prompt: "Find the HCF and the LCM of 84 and 90 by prime factorisation.",
        steps: [
          "\\(84 = 2^2 \\times 3 \\times 7\\) and \\(90 = 2 \\times 3^2 \\times 5\\).",
          "Common primes are 2 and 3. Smallest powers: \\(2^1\\) and \\(3^1\\), so HCF \\(= 2 \\times 3 = 6\\).",
          "All primes: 2, 3, 5, 7. Greatest powers: \\(2^2, 3^2, 5, 7\\), so LCM \\(= 4 \\times 9 \\times 5 \\times 7 = 1260\\).",
          "Check: \\(6 \\times 1260 = 7560 = 84 \\times 90\\).",
        ],
        answer: "HCF 6, LCM 1260",
      },
      selfCheckExample: {
        prompt: "Find the HCF and the LCM of 48 and 180 by prime factorisation.",
        steps: [
          "\\(48 = 2^4 \\times 3\\), \\(180 = 2^2 \\times 3^2 \\times 5\\).",
          "HCF \\(= 2^2 \\times 3\\); LCM \\(= 2^4 \\times 3^2 \\times 5\\).",
        ],
        answer: "HCF 12, LCM 720",
      },
      practiceSet: [
        { prompt: "Find the LCM of 8, 9 and 25.", answer: "\\(2^3 \\times 3^2 \\times 5^2 = 1800\\)" },
        { prompt: "Find the HCF of 6, 72 and 120.", answer: "\\(6 = 2 \\times 3\\), \\(72 = 2^3 \\times 3^2\\), \\(120 = 2^3 \\times 3 \\times 5\\): HCF \\(= 2 \\times 3 = 6\\)" },
        { prompt: "Find the LCM of the primes 7 and 11.", answer: "They share no factor, so the LCM is \\(7 \\times 11 = 77\\)" },
      ],
      pyqExampleId: "a68b67e5-f60b-4421-bb91-01f9ee9b1861",
      traps: [
        {
          title: "Smallest and greatest swapped",
          body: "The HCF is the smaller of your two answers, so it takes the SMALLEST powers. The LCM is the bigger one and takes the GREATEST. Check: the HCF divides both numbers, and both numbers divide the LCM.",
        },
        {
          title: "A prime left out of the LCM",
          body: "A prime that appears in only one of the numbers still goes into the LCM. Only the HCF is limited to the common primes.",
        },
        {
          title: "Two-part questions",
          body: "When a question asks for an HCF and then an LCM that uses it, write the HCF clearly first, factorise it again, and then find the LCM. Each part carries its own mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmrn-product-rule",
      name: "HCF × LCM = product of the two numbers",
      intuition:
        "For each prime, the HCF takes the smaller power and the LCM the larger. Together they use both powers, exactly as multiplying the two numbers does. So for two numbers the HCF times the LCM is the product.",
      definition:
        "- For any two positive integers \\(a\\) and \\(b\\): \\(\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b\\).\n" +
        "- So the other number \\(= \\dfrac{\\text{HCF} \\times \\text{LCM}}{\\text{given number}}\\).\n" +
        "- The HCF always divides the LCM. If it does not, no such pair of numbers exists.\n" +
        "- The rule is for TWO numbers only.",
      formula: {
        label: "For two positive integers",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
      },
      authoredExample: {
        prompt: "The HCF of two numbers is 9 and their LCM is 270. One of the numbers is 54. Find the other.",
        steps: [
          "\\(\\text{HCF} \\times \\text{LCM} = a \\times b\\).",
          "\\(9 \\times 270 = 54 \\times b\\), so \\(b = \\dfrac{2430}{54} = 45\\).",
          "Check: \\(54 = 2 \\times 3^3\\), \\(45 = 3^2 \\times 5\\), HCF \\(= 9\\), LCM \\(= 2 \\times 27 \\times 5 = 270\\).",
        ],
        answer: "45",
      },
      selfCheckExample: {
        prompt: "Find the product of the HCF and the LCM of 18 and 24.",
        steps: [
          "By the rule it is \\(18 \\times 24\\). (HCF 6, LCM 72.)",
        ],
        answer: "432",
      },
      practiceSet: [
        { prompt: "Can two numbers have HCF 8 and LCM 60? Give the reason.", answer: "No. The HCF must divide the LCM, and 8 does not divide 60" },
        { prompt: "The HCF of two numbers is 13 and their product is 2028. Find their LCM.", answer: "\\(2028 \\div 13 = 156\\)" },
        { prompt: "Is HCF \\(\\times\\) LCM equal to the product for the three numbers 2, 3 and 4?", answer: "No. HCF 1 and LCM 12 give 12, but \\(2 \\times 3 \\times 4 = 24\\). The rule holds for two numbers only" },
      ],
      pyqExampleId: "a4da9176-ed66-4567-8c9e-1427db93d461",
      traps: [
        {
          title: "Adding instead of multiplying",
          body: "The rule multiplies the two numbers. A sum of the numbers is a common wrong option in the MCQ.",
        },
        {
          title: "Using the rule on three numbers",
          body: "For three or more numbers the HCF times the LCM is usually not their product. Use prime powers instead.",
        },
        {
          title: "No check at the end",
          body: "After finding the other number, test that it gives the stated HCF and LCM. A quick check catches a division slip.",
        },
      ],
    },
  ],
};
