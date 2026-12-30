import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_RN_HCF_LCM_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM by Prime Factorisation",
  title: "HCF and LCM by Prime Factorisation",
  oneLineDefinition:
    "The HCF is the product of the common primes at their smallest powers and the LCM the product of all the primes at their greatest powers; for two numbers HCF × LCM equals their product, and word problems turn on knowing which one a situation asks for.",
  whyItMatters:
    "105 questions, ninety-four of them from the board papers, the busiest part of the chapter. Every year from 2023 to 2026 the board set both a direct HCF and LCM question and a word problem: bells or traffic lights that change together, the greatest number leaving given remainders, the fewest rooms or containers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmrn-hcf-lcm",
      name: "HCF and LCM from the prime factorisations",
      intuition:
        "The HCF can only use what both numbers have, so it takes each shared prime at the lower power. The LCM must contain each number whole, so it takes every prime at the higher power.",
      definition:
        "- Write each number as a product of primes in power form.\n" +
        "- **HCF** = product of the **common** prime factors, each to its **smallest** power.\n" +
        "- **LCM** = product of **all** the prime factors, each to its **greatest** power.\n" +
        "- For **two** positive integers: \\(\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b\\). This does **not** hold for three numbers.\n" +
        "- If \\(a\\) is a multiple of \\(b\\), then \\(\\text{HCF} = b\\) and \\(\\text{LCM} = a\\).\n" +
        "- **Co-prime** numbers (including two different primes) have HCF 1 and LCM equal to their product.",
      formula: {
        label: "HCF and LCM of two numbers",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
      },
      authoredExample: {
        prompt: "Find the HCF and LCM of 84 and 90 by prime factorisation, and verify that HCF × LCM = product of the numbers.",
        steps: [
          "\\(84 = 2^2 \\times 3 \\times 7\\) and \\(90 = 2 \\times 3^2 \\times 5\\).",
          "Common primes 2 and 3 at their smallest powers: \\(\\text{HCF} = 2 \\times 3 = 6\\).",
          "All primes at their greatest powers: \\(\\text{LCM} = 2^2 \\times 3^2 \\times 5 \\times 7 = 1260\\).",
          "Check: \\(6 \\times 1260 = 7560\\) and \\(84 \\times 90 = 7560\\).",
        ],
        answer: "HCF = 6, LCM = 1260",
      },
      selfCheckExample: {
        prompt: "The HCF of 45 and 75 is 15. Find their LCM without factorising again.",
        steps: [
          "\\(\\text{LCM} = \\dfrac{45 \\times 75}{15}\\).",
          "\\(= \\dfrac{3375}{15} = 225\\).",
        ],
        answer: "225",
      },
      practiceSet: [
        { prompt: "Find the HCF and LCM of 60 and 126.", answer: "HCF 6, LCM 1260" },
        { prompt: "Find the HCF and LCM of 12, 18 and 30.", answer: "HCF 6, LCM 180" },
        { prompt: "If \\(a = 2^3 \\times 3\\) and \\(b = 2 \\times 3^2 \\times 5\\), find HCF(a, b) and LCM(a, b).", answer: "HCF \\(= 6\\), LCM \\(= 2^3 \\times 3^2 \\times 5 = 360\\)" },
        { prompt: "Two numbers are in the ratio 3 : 4 and their HCF is 7. Find their LCM.", answer: "The numbers are 21 and 28; LCM = 84" },
      ],
      pyqExampleId: "3e5481fc-a540-4178-b25b-869b2cba0617",
      traps: [
        {
          title: "LCM of two primes taken as their sum",
          body: "Two different primes share no factor, so their HCF is 1 and their LCM is their product, not their sum or the larger prime (board 2025 assertion-reason items).",
        },
        {
          title: "Smallest and greatest powers swapped",
          body: "HCF uses the smallest power of each common prime, LCM the greatest power of every prime. For p = x²y³ and q = xy⁴, HCF = xy³ and LCM = x²y⁴ (board 2025).",
        },
        {
          title: "Using HCF × LCM = product for three numbers",
          body: "The product rule is for two numbers only. For 6, 72 and 120 the HCF times the LCM is not the product of the three.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmrn-word-problems",
      name: "Word problems: HCF or LCM?",
      intuition:
        "Ask whether you are cutting things up or waiting for things to line up. Cutting into the biggest equal pieces is an HCF; waiting for events to happen together again is an LCM.",
      definition:
        "- **HCF** situations: the **greatest** number, **largest** size, **maximum** tile, plank or grill that fits **exactly** into several given amounts; the **fewest** rooms, stacks or containers when each holds the same amount.\n" +
        "- **LCM** situations: when bells, lights or runners next happen **together**; the **least** number divisible by all of several numbers; the **minimum** number of books that can be shared equally in either section.\n" +
        "- **Remainders given:** the greatest number dividing \\(a\\) and \\(b\\) leaving remainders \\(r_1\\) and \\(r_2\\) is \\(\\text{HCF}(a - r_1, b - r_2)\\).\n" +
        "- **Same remainder \\(r\\) wanted:** the least number that leaves \\(r\\) when divided by each of several numbers is \\(\\text{LCM} + r\\).\n" +
        "- For the fewest containers, find the HCF (the size of one container), then divide each total by it and add.",
      formula: {
        label: "Greatest divisor leaving remainders",
        latex: "\\text{greatest divisor} = \\text{HCF}(a - r_1,\\; b - r_2)",
      },
      authoredExample: {
        prompt: "Find the greatest number which divides 100 and 135, leaving remainders 4 and 7 respectively.",
        steps: [
          "Remove the remainders: \\(100 - 4 = 96\\) and \\(135 - 7 = 128\\). The number divides both exactly.",
          "\\(96 = 2^5 \\times 3\\) and \\(128 = 2^7\\).",
          "\\(\\text{HCF} = 2^5 = 32\\).",
          "Check: \\(100 = 3 \\times 32 + 4\\) and \\(135 = 4 \\times 32 + 7\\).",
        ],
        answer: "32",
      },
      selfCheckExample: {
        prompt: "Two buses leave a depot every 20 minutes and every 30 minutes. They leave together at 8 a.m. When do they next leave together?",
        steps: [
          "Waiting for two events to line up again: an LCM.",
          "\\(\\text{LCM}(20, 30) = 2^2 \\times 3 \\times 5 = 60\\) minutes.",
          "60 minutes after 8 a.m. is 9 a.m.",
        ],
        answer: "9 a.m.",
      },
      practiceSet: [
        { prompt: "Find the least number which, when divided by 8, 10 and 15, leaves remainder 3 in each case.", answer: "LCM 120, so 123" },
        { prompt: "Find the side of the largest square tile that can exactly cover a floor 360 cm by 450 cm.", answer: "HCF(360, 450) = 90 cm" },
        { prompt: "Three runners take 6, 8 and 9 minutes for one round of a track. Starting together, after how long do they meet again at the start?", answer: "LCM = 72 minutes" },
        { prompt: "A shop has 96 red and 120 blue pens to pack in boxes of equal size, one colour per box. What is the fewest number of boxes?", answer: "Box size HCF = 24; 4 + 5 = 9 boxes" },
      ],
      pyqExampleId: "4af5e29b-7c48-46af-a4c7-0b983942a12f",
      traps: [
        {
          title: "Forgetting to subtract the remainders",
          body: "The divisor goes exactly into the numbers minus their remainders, not into the numbers themselves. Subtract first, then take the HCF (board 2023, 2024, 2025 and 2026).",
        },
        {
          title: "Stopping at the HCF when the question asks for a count",
          body: "For the fewest rooms or containers, the HCF is the size of one; the answer is the totals divided by it, added up (board 2024 rooms, board 2026 containers).",
        },
        {
          title: "HCF where the situation wants an LCM",
          body: "Bells or lights 'together again', and the minimum number of books shared equally in two sections, are LCM questions; the answer is bigger than every given number (board 2023, 2024 and 2026).",
        },
      ],
    },
  ],
};
