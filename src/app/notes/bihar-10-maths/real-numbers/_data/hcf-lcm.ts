import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_RN_HCF_LCM_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM by Prime Factorisation",
  title: "HCF and LCM from Prime Factors, and HCF × LCM",
  oneLineDefinition:
    "The HCF takes the smallest power of each common prime factor, the LCM takes the greatest power of every prime factor, and for two numbers HCF × LCM equals their product.",
  whyItMatters:
    "3 questions, all Section A MCQs: the product of two numbers from their HCF and LCM (2024), the HCF of two consecutive odd numbers (2024), and the rule HCF × LCM = product of the numbers, written in letters (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmrn-hcf-lcm",
      name: "HCF, LCM and their product",
      intuition:
        "Factorise both numbers. The HCF keeps only the primes they share, each at its smaller power. The LCM keeps every prime that shows up, each at its bigger power. Between them they use each factor of the two numbers once, so HCF times LCM is the product of the numbers.",
      definition:
        "- **HCF** = product of the **smallest** power of each **common** prime factor.\n" +
        "- **LCM** = product of the **greatest** power of **every** prime factor that appears.\n" +
        "- For any two positive integers \\(a\\) and \\(b\\): HCF\\((a, b) \\times\\) LCM\\((a, b) = a \\times b\\).\n" +
        "- The rule holds for **two** numbers only; it fails for three.\n" +
        "- The HCF always divides the LCM.",
      formula: {
        label: "HCF × LCM rule",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
      },
      authoredExample: {
        prompt: "Find the HCF and LCM of 84 and 120 by prime factorisation, and check that HCF × LCM equals the product.",
        steps: [
          "\\(84 = 2^2 \\times 3 \\times 7\\) and \\(120 = 2^3 \\times 3 \\times 5\\).",
          "HCF \\(= 2^2 \\times 3 = 12\\).",
          "LCM \\(= 2^3 \\times 3 \\times 5 \\times 7 = 840\\).",
          "Check: \\(12 \\times 840 = 10080\\) and \\(84 \\times 120 = 10080\\).",
        ],
        answer: "HCF \\(= 12\\), LCM \\(= 840\\)",
      },
      selfCheckExample: {
        prompt: "The HCF of two numbers is 9 and their LCM is 270. One number is 45. Find the other.",
        steps: [
          "Other number \\(= \\dfrac{\\text{HCF} \\times \\text{LCM}}{45} = \\dfrac{9 \\times 270}{45}\\)",
          "\\(= \\dfrac{2430}{45}\\)",
        ],
        answer: "54",
      },
      practiceSet: [
        { prompt: "The HCF of 18 and 27 is 9. Find their LCM.", answer: "\\(\\dfrac{18 \\times 27}{9} = 54\\)" },
        { prompt: "Can two numbers have HCF 12 and LCM 100?", answer: "No: the HCF must divide the LCM, and 12 does not divide 100" },
      ],
      pyqExampleId: "d4767dde-63c5-4f83-84e8-ef8bf42b0b75",
      traps: [
        {
          title: "Using the rule for three numbers",
          body: "For 2, 3 and 4 the HCF is 1 and the LCM is 12, but the product is 24. HCF × LCM = product works for two numbers only.",
        },
        {
          title: "Taking the wrong power",
          body: "If one number has \\(2^3\\) and the other \\(2^2\\), the HCF takes \\(2^2\\) and the LCM takes \\(2^3\\). Swapping them gives the HCF bigger than the LCM, which is impossible.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmrn-coprime",
      name: "Co-prime numbers: HCF 1",
      intuition:
        "Two numbers are co-prime when 1 is their only common factor. Two numbers next to each other are always co-prime, and so are two odd numbers next to each other: any common factor would have to divide their small difference.",
      definition:
        "- **Co-prime:** HCF\\((a, b) = 1\\).\n" +
        "- Two consecutive integers \\(n\\) and \\(n + 1\\) are co-prime: a common factor would divide their difference, 1.\n" +
        "- Two consecutive odd numbers \\(n\\) and \\(n + 2\\) are co-prime: a common factor divides 2, but both numbers are odd.\n" +
        "- Two different primes are co-prime.\n" +
        "- For co-prime \\(a\\) and \\(b\\), LCM\\((a, b) = a \\times b\\).",
      formula: {
        label: "Co-prime numbers",
        latex: "\\text{HCF}(a, b) = 1 \\;\\Rightarrow\\; \\text{LCM}(a, b) = ab",
      },
      authoredExample: {
        prompt: "Find the HCF and LCM of 15 and 17.",
        steps: [
          "\\(15 = 3 \\times 5\\) and 17 is a prime.",
          "They share no prime factor, so HCF \\(= 1\\).",
          "LCM \\(= 15 \\times 17\\)",
        ],
        answer: "HCF \\(= 1\\), LCM \\(= 255\\)",
      },
      selfCheckExample: {
        prompt: "Find the HCF and LCM of 49 and 50.",
        steps: [
          "49 and 50 are consecutive integers, so they are co-prime.",
          "LCM \\(= 49 \\times 50\\)",
        ],
        answer: "HCF \\(= 1\\), LCM \\(= 2450\\)",
      },
      practiceSet: [
        { prompt: "Find the LCM of 8 and 9.", answer: "They are co-prime, so LCM \\(= 72\\)" },
        { prompt: "True or False: the HCF of two consecutive even numbers is 1.", answer: "False: both are divisible by 2, so their HCF is 2" },
      ],
      pyqExampleId: "549ff20a-bc88-41a0-a99a-ad672a6ed305",
      traps: [
        {
          title: "Thinking co-prime means prime",
          body: "8 and 15 are co-prime (HCF 1), yet neither is a prime. Co-prime describes a pair, not each number.",
        },
      ],
    },
  ],
};
