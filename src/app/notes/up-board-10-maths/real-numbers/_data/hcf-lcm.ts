import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_RN_HCF_LCM_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM by Prime Factorisation",
  title: "HCF and LCM by Prime Factorisation",
  oneLineDefinition:
    "The HCF takes the common primes at their smallest powers, the LCM takes every prime at its greatest power, and for two numbers HCF × LCM equals their product.",
  whyItMatters:
    "24 questions, the busiest page of the chapter. Half ask for the HCF or LCM of given numbers; the other half give one of the two (or one number) and need the product rule to find the rest. Two are written questions worth more marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmrn-hcf-lcm",
      name: "HCF and LCM from the prime factors",
      intuition:
        "The HCF is what the numbers have in common, so it can only use primes they all share, at the lower power. The LCM has to contain each number completely, so it needs every prime at the higher power.",
      definition:
        "- First write each number as a product of primes in power form.\n" +
        "- **HCF** = product of the **common** primes, each at its **smallest** power.\n" +
        "- **LCM** = product of **all** the primes that appear, each at its **greatest** power.\n" +
        "- The method works for three numbers too.\n" +
        "- If the numbers share no prime, the HCF is 1.",
      formula: {
        label: "Smallest powers for the HCF, greatest powers for the LCM",
        latex: "2^3 \\cdot 3 \\;\\text{and}\\; 2 \\cdot 3^2 \\cdot 5: \\quad \\text{HCF} = 2 \\cdot 3, \\quad \\text{LCM} = 2^3 \\cdot 3^2 \\cdot 5",
      },
      authoredExample: {
        prompt: "Find the HCF and LCM of 84 and 126.",
        steps: [
          "\\(84 = 2^2 \\times 3 \\times 7\\) and \\(126 = 2 \\times 3^2 \\times 7\\).",
          "Common primes 2, 3 and 7 at their smallest powers: \\(\\text{HCF} = 2 \\times 3 \\times 7 = 42\\).",
          "Every prime at its greatest power: \\(\\text{LCM} = 2^2 \\times 3^2 \\times 7 = 252\\).",
        ],
        answer: "HCF = 42, LCM = 252",
      },
      selfCheckExample: {
        prompt: "Find the LCM of 8, 9 and 25.",
        steps: [
          "\\(8 = 2^3\\), \\(9 = 3^2\\), \\(25 = 5^2\\): no prime is shared.",
          "\\(\\text{LCM} = 2^3 \\times 3^2 \\times 5^2 = 1800\\).",
        ],
        answer: "1800",
      },
      practiceSet: [
        { prompt: "Find the HCF of 60 and 84.", answer: "12" },
        { prompt: "Find the LCM of 18 and 30.", answer: "90" },
        { prompt: "Find the HCF and LCM of 6, 15 and 18.", answer: "HCF 3, LCM 90" },
        { prompt: "Find the HCF of 17 and 23.", answer: "1, since both are primes" },
      ],
      pyqExampleId: "abc232e5-025b-4359-8804-62b8fb2c90b8",
      traps: [
        {
          title: "Smallest and greatest swapped",
          body: "The HCF uses the smaller power of each shared prime; the LCM uses the larger power of every prime. Mixing them up gives an HCF bigger than one of the numbers, which cannot be.",
        },
        {
          title: "A prime left out of the LCM",
          body: "A prime that appears in only one number still goes into the LCM. Only the HCF ignores primes that are not shared.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmrn-product-rule",
      name: "HCF × LCM = product of the two numbers",
      intuition:
        "Between them, the HCF and the LCM use every prime power of the two numbers exactly once: the smaller power goes to the HCF and the larger to the LCM. So multiplying them gives back the two numbers multiplied together.",
      definition:
        "- For **two** positive integers \\(a\\) and \\(b\\): \\(\\text{HCF} \\times \\text{LCM} = a \\times b\\).\n" +
        "- Given the HCF, find the LCM: \\(\\text{LCM} = \\dfrac{a \\times b}{\\text{HCF}}\\).\n" +
        "- Given the LCM, find the HCF: \\(\\text{HCF} = \\dfrac{a \\times b}{\\text{LCM}}\\).\n" +
        "- Given the HCF, the LCM and one number: other number \\(= \\dfrac{\\text{HCF} \\times \\text{LCM}}{\\text{given number}}\\).\n" +
        "- The rule is **only for two numbers**; it fails for three.",
      formula: {
        label: "Product rule for two numbers",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
      },
      authoredExample: {
        prompt: "The HCF of two numbers is 12 and their LCM is 336. One number is 48. Find the other.",
        steps: [
          "Product of the numbers \\(= 12 \\times 336 = 4032\\).",
          "Other number \\(= \\dfrac{4032}{48} = 84\\).",
          "Check: \\(48 = 2^4 \\times 3\\), \\(84 = 2^2 \\times 3 \\times 7\\); HCF \\(= 12\\), LCM \\(= 2^4 \\times 3 \\times 7 = 336\\).",
        ],
        answer: "84",
      },
      selfCheckExample: {
        prompt: "The HCF of 18 and 24 is 6. Find their LCM.",
        steps: [
          "\\(\\text{LCM} = \\dfrac{18 \\times 24}{6}\\).",
          "\\(= 3 \\times 24 = 72\\).",
        ],
        answer: "72",
      },
      practiceSet: [
        { prompt: "The LCM of 16 and 28 is 112. Find their HCF.", answer: "\\(\\dfrac{16 \\times 28}{112} = 4\\)" },
        { prompt: "Two numbers have HCF 9 and LCM 270. What is their product?", answer: "2430" },
        { prompt: "The HCF of two numbers is 11 and their LCM is 660. One number is 55. Find the other.", answer: "132" },
        { prompt: "Can two numbers have HCF 16 and LCM 380?", answer: "No: the HCF must divide the LCM, and 16 does not divide 380" },
      ],
      pyqExampleId: "7d17d24f-3d41-493f-9957-6d2e1e0462e9",
      traps: [
        {
          title: "Dividing by the wrong one",
          body: "To find the LCM divide the product by the HCF, and to find the HCF divide by the LCM. Divide by the one you were given, never by the one you want.",
        },
        {
          title: "Using the rule for three numbers",
          body: "For three numbers the HCF times the LCM is not their product. Find the HCF and LCM of three numbers from their prime factors.",
        },
      ],
    },
  ],
};
