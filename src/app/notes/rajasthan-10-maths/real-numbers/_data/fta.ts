import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_RN_FTA_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Theorem of Arithmetic",
  title: "Fundamental Theorem of Arithmetic: Prime Factors, the Digit Zero and HCF × LCM",
  oneLineDefinition:
    "Every composite number splits into primes in exactly one way, apart from the order of the factors, and that one factorisation decides its HCF, its LCM and the digits it can end in.",
  whyItMatters:
    "8 questions, from every paper of 2023 to 2026. Seven are one-mark parts: the sum of the powers of the prime factors (196 in 2023, 400 in 2025), the LCM of two numbers given as prime powers (2024), the other number from the HCF and LCM (2024), what HCF = LCM tells you (2025), writing a number as a product of primes (2026) and whether 4 to the power n can end in 0 (2026). One written answer in 2025 asked the HCF and LCM of three numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmrn-prime-power-form",
      name: "Writing a number as a product of prime powers",
      intuition:
        "Keep dividing by the smallest prime that goes in: 2 while you can, then 3, then 5, and so on. When only 1 is left, the primes you used are the building blocks of the number. However you start, you always end with the same blocks.",
      definition:
        "- **Fundamental Theorem of Arithmetic:** every composite number can be written as a product of primes, and this factorisation is **unique**, apart from the order of the factors.\n" +
        "- Divide again and again by primes (a factor tree or repeated division), then collect equal primes as powers.\n" +
        "- Write the answer in **power form** with the primes in increasing order, for example \\(2^3 \\times 3^2 \\times 7^2\\).\n" +
        "- The **sum of the powers** means adding the exponents: in \\(2^3 \\times 3^2 \\times 7^2\\) it is \\(3 + 2 + 2\\).\n" +
        "- 1 is neither prime nor composite, so it never appears as a prime factor.",
      formula: {
        label: "Prime factorisation of a composite number",
        latex: "n = p_1^{a_1} \\times p_2^{a_2} \\times \\cdots \\times p_k^{a_k}",
        symbols: [
          { symbol: "\\(p_1, p_2, \\ldots\\)", meaning: "the different primes, in increasing order" },
          { symbol: "\\(a_1, a_2, \\ldots\\)", meaning: "how many times each prime is used" },
        ],
      },
      authoredExample: {
        prompt: "Write 3528 as a product of its prime factors and find the sum of the powers.",
        steps: [
          "\\(3528 \\div 2 = 1764\\), \\(1764 \\div 2 = 882\\), \\(882 \\div 2 = 441\\).",
          "\\(441 \\div 3 = 147\\), \\(147 \\div 3 = 49\\), \\(49 \\div 7 = 7\\), \\(7 \\div 7 = 1\\).",
          "So \\(3528 = 2^3 \\times 3^2 \\times 7^2\\).",
          "Sum of the powers \\(= 3 + 2 + 2\\).",
        ],
        answer: "\\(3528 = 2^3 \\times 3^2 \\times 7^2\\); the sum of the powers is 7.",
      },
      selfCheckExample: {
        prompt: "Express 1050 as a product of its prime factors.",
        steps: [
          "\\(1050 = 2 \\times 525 = 2 \\times 3 \\times 175 = 2 \\times 3 \\times 5 \\times 35 = 2 \\times 3 \\times 5 \\times 5 \\times 7\\).",
        ],
        answer: "\\(1050 = 2 \\times 3 \\times 5^2 \\times 7\\)",
      },
      practiceSet: [
        {
          prompt: "Find the sum of the powers of the prime factors of 360.",
          answer: "\\(360 = 2^3 \\times 3^2 \\times 5\\), so the sum is \\(3 + 2 + 1 = 6\\).",
        },
        {
          prompt: "Express 5005 as a product of its prime factors.",
          answer: "\\(5005 = 5 \\times 7 \\times 11 \\times 13\\)",
        },
      ],
      pyqExampleId: "44a88ccf-1be6-4fa3-ad47-81e08eee6cbc",
      traps: [
        {
          title: "Stopping at a composite factor",
          body: "A factor like 9 or 49 is not prime. Keep dividing until every factor in the product is a prime.",
        },
        {
          title: "Adding the primes instead of the powers",
          body: "\"Sum of the powers\" adds the small raised numbers, the exponents. A prime with no power written has power 1, and it must be counted.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmrn-ends-in-zero",
      name: "Can a power end with the digit zero?",
      intuition:
        "A number ending in 0 is a multiple of 10, and 10 is 2 × 5. So its prime factors must include both 2 and 5. Since the factorisation is unique, a power of a number with no 5 in it can never pick up a 5.",
      definition:
        "- A number ends with the digit 0 exactly when it is divisible by 10, that is by **both 2 and 5**.\n" +
        "- So its prime factorisation must contain **2 and 5**.\n" +
        "- Write the base in prime factors and raise it to n. Raising to a power only repeats the same primes; no new prime can appear (uniqueness of the factorisation).\n" +
        "- If the base has no factor 5 (or no factor 2), no power of it ends with 0.",
      formula: {
        label: "Ending with the digit 0",
        latex: "10 = 2 \\times 5",
      },
      authoredExample: {
        prompt: "Check whether \\(6^n\\) can end with the digit zero for any natural number n.",
        steps: [
          "\\(6 = 2 \\times 3\\), so \\(6^n = 2^n \\times 3^n\\).",
          "To end with 0, \\(6^n\\) would have to be divisible by 5, so 5 would have to be one of its prime factors.",
          "The only primes in \\(6^n\\) are 2 and 3, and by the uniqueness of prime factorisation there are no others.",
        ],
        answer: "No. There is no natural number n for which \\(6^n\\) ends with 0.",
      },
      selfCheckExample: {
        prompt: "Can \\(15^n\\) end with the digit zero for any natural number n?",
        steps: [
          "\\(15^n = 3^n \\times 5^n\\). It has the prime 5 but not the prime 2, so it is odd.",
        ],
        answer: "No. It is never divisible by 2, so it never ends with 0.",
      },
      practiceSet: [
        {
          prompt: "Does \\(20^n\\) end with the digit zero for every natural number n? Give a reason.",
          answer: "Yes. \\(20^n = 2^{2n} \\times 5^n\\) has both 2 and 5 as prime factors, so it is a multiple of 10.",
        },
        {
          prompt: "Check whether \\(9^n\\) can end with the digit zero.",
          answer: "No. \\(9^n = 3^{2n}\\) has only the prime 3.",
        },
      ],
      pyqExampleId: "5870b4f4-360e-494d-a131-e39d895553ae",
      traps: [
        {
          title: "Checking only a few values of n",
          body: "Working out the first few powers is not a proof. The board wants the reason: the prime factorisation has no 5 (or no 2), and it is unique.",
        },
        {
          title: "Needing only the 5",
          body: "A factor 5 alone gives a last digit of 5 or 0. For 0 the number also needs the factor 2, so look for BOTH primes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmrn-hcf-lcm-powers",
      name: "HCF and LCM from prime powers, and HCF × LCM = product",
      intuition:
        "The HCF is what the numbers have in common, so it keeps only the shared primes, each as few times as every number allows. The LCM must contain each number whole, so it keeps every prime, as many times as the greediest number needs. Together the two use up exactly the factors of both numbers.",
      definition:
        "- **HCF** = product of the **common** primes, each to its **smallest** power.\n" +
        "- **LCM** = product of **all** the primes that appear, each to its **greatest** power.\n" +
        "- For **two** positive integers a and b: \\(\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b\\). This does not hold for three numbers.\n" +
        "- The HCF divides each number and each number divides the LCM. So the HCF always divides the LCM, and if HCF = LCM the two numbers are **equal**.",
      formula: {
        label: "Product rule for two numbers",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
      },
      authoredExample: {
        prompt: "Find the HCF and LCM of 84 and 120 by prime factorisation, and check that HCF × LCM equals the product of the numbers.",
        steps: [
          "\\(84 = 2^2 \\times 3 \\times 7\\) and \\(120 = 2^3 \\times 3 \\times 5\\).",
          "HCF \\(= 2^2 \\times 3 = 12\\) (common primes, smallest powers).",
          "LCM \\(= 2^3 \\times 3 \\times 5 \\times 7 = 840\\) (all primes, greatest powers).",
          "Check: \\(12 \\times 840 = 10080\\) and \\(84 \\times 120 = 10080\\).",
        ],
        answer: "HCF = 12, LCM = 840, and \\(12 \\times 840 = 84 \\times 120\\).",
      },
      selfCheckExample: {
        prompt: "The HCF of two numbers is 16 and their LCM is 240. One of the numbers is 48. Find the other.",
        steps: [
          "Other number \\(= \\dfrac{\\text{HCF} \\times \\text{LCM}}{48} = \\dfrac{16 \\times 240}{48} = \\dfrac{3840}{48}\\).",
        ],
        answer: "80",
      },
      practiceSet: [
        {
          prompt: "If \\(x = 2^2 \\times 5^3\\) and \\(y = 2^3 \\times 5\\), find the HCF and LCM of x and y.",
          answer: "HCF \\(= 2^2 \\times 5 = 20\\), LCM \\(= 2^3 \\times 5^3 = 1000\\).",
        },
        {
          prompt: "Can two numbers have HCF 18 and LCM 380? Give a reason.",
          answer: "No. The HCF must divide the LCM, and 18 does not divide 380.",
        },
        {
          prompt: "The HCF and the LCM of two numbers are both 7. What are the numbers?",
          answer: "Both numbers are 7.",
        },
      ],
      pyqExampleId: "4aa7892a-478b-41c5-add0-ce08aa449efb",
      traps: [
        {
          title: "Swapping the power rules",
          body: "HCF takes the SMALLEST power of the COMMON primes; LCM takes the GREATEST power of ALL the primes. Mixing them gives an HCF bigger than the numbers.",
        },
        {
          title: "Using the product rule for three numbers",
          body: "HCF × LCM = product holds for two numbers only. For three numbers find the HCF and LCM separately from the prime factors.",
        },
        {
          title: "Leaving out a prime that only one number has",
          body: "A prime found in just one of the numbers still goes into the LCM, but never into the HCF.",
        },
      ],
    },
  ],
};
