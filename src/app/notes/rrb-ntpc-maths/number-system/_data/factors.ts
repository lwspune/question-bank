import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_NS_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factorisation, HCF and LCM",
  title: "Factorisation, HCF and LCM",
  oneLineDefinition:
    "Break each number into primes: the HCF keeps the primes they share at their lowest powers, the LCM keeps every prime at its highest power, and for two numbers HCF times LCM is their product.",
  whyItMatters:
    "Thirteen questions in the bank: six EASY and seven MODERATE. Six rest on the product rule: five give the HCF, the LCM and one number and ask for the other, and one gives the LCM as a multiple of the first number. Five more describe the two numbers only by facts such as their HCF, sum, product or difference, and you rebuild them; and two ask for the LCM or HCF of terms written with powers. All three kinds come down to prime factors.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbnsfa-powers",
      name: "HCF and LCM from prime factors",
      intuition:
        "Think of each number as a bag of prime building blocks. The HCF is the biggest bag you could build from blocks that BOTH numbers have, so you can only take a prime as many times as the poorer number has it. The LCM is the smallest bag that contains both bags, so it needs each prime as many times as the richer number has it.",
      definition:
        "- Write each number as a product of prime powers, for example \\(84 = 2^2 \\times 3 \\times 7\\).\n" +
        "- **HCF:** take only the primes common to all the numbers, each at its **lowest** power.\n" +
        "- **LCM:** take every prime that appears in any number, each at its **highest** power.\n" +
        "- The same rule works for letters with powers: the LCM of \\(a^2b^5\\) and \\(a^4b^3\\) is \\(a^4b^5\\) and their HCF is \\(a^2b^3\\). Fractional powers are compared the same way: \\(x^{4.5}\\) is a higher power than \\(x^{3.5}\\).\n" +
        "- **Tidy each term first.** A term written as a fraction or with a square root may simplify to a single power; compare only after it does.\n" +
        "- Two numbers with no common prime (co-prime) have HCF 1 and LCM equal to their product.",
      formula: {
        label: "HCF and LCM by prime powers",
        latex:
          "\\text{HCF} = \\prod p^{\\min} \\qquad \\text{LCM} = \\prod p^{\\max}",
        symbols: [{ symbol: "\\(p\\)", meaning: "each prime in the factorisations, with its lowest or highest power" }],
      },
      authoredExample: {
        prompt: "Find the HCF and the LCM of 84 and 90.",
        steps: [
          "\\(84 = 2^2 \\times 3 \\times 7\\) and \\(90 = 2 \\times 3^2 \\times 5\\).",
          "HCF: the common primes are 2 and 3, at their lowest powers: \\(2 \\times 3 = 6\\).",
          "LCM: every prime at its highest power: \\(2^2 \\times 3^2 \\times 5 \\times 7 = 1260\\).",
          "Check: \\(6 \\times 1260 = 7560 = 84 \\times 90\\).",
        ],
        answer: "HCF 6, LCM 1260",
      },
      selfCheckExample: {
        prompt: "Find the HCF of 72 and 120.",
        steps: [
          "\\(72 = 2^3 \\times 3^2\\) and \\(120 = 2^3 \\times 3 \\times 5\\).",
          "Common primes at their lowest powers: \\(2^3 \\times 3 = 24\\).",
        ],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Find the LCM of 36 and 48.", answer: "\\(2^4 \\times 3^2 = 144\\)" },
        { prompt: "Find the HCF of \\(p^3q^2\\) and \\(p^2q^4\\).", answer: "\\(p^2q^2\\)" },
        { prompt: "Find the LCM of 15, 25 and 40.", answer: "\\(2^3 \\times 3 \\times 5^2 = 600\\)" },
        { prompt: "Find the HCF of 105 and 165.", answer: "\\(105 = 3 \\times 5 \\times 7\\), \\(165 = 3 \\times 5 \\times 11\\), so the HCF is 15" },
      ],
      pyqExampleId: "89dccc24-f968-4880-accc-c85acf1f190b",
      traps: [
        {
          title: "Swapping lowest and highest",
          body:
            "The HCF takes the lowest power of each shared prime and the LCM the highest. Taking the highest power for the HCF gives a number bigger than one of the numbers, which no common factor can be.",
        },
        {
          title: "Comparing terms before simplifying them",
          body:
            "A term like \\(\\frac{y^2}{x^{-3}}\\) is really \\(x^3y^2\\): a negative power in the denominator moves up as a positive power. Rewrite every term as plain powers first, then pick the lowest or highest.",
        },
        {
          title: "Leaving out a prime that only one number has",
          body:
            "The LCM must include every prime from every number. For 84 and 90, the 7 comes only from 84 and the 5 only from 90, and the LCM needs both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbnsfa-product",
      name: "HCF times LCM equals the product",
      intuition:
        "For two numbers, each shared prime power goes into the HCF once at its low power and into the LCM once at its high power. Together they use exactly the primes of both numbers, no more and no less. So HCF times LCM rebuilds the product of the two numbers.",
      definition:
        "- **For two numbers a and b:** \\(\\text{HCF} \\times \\text{LCM} = a \\times b\\). So the other number \\(= \\frac{\\text{HCF} \\times \\text{LCM}}{\\text{known number}}\\).\n" +
        "- **Speed move:** cancel before you multiply. With HCF 14, LCM 420 and one number 70, the other is \\(14 \\times \\frac{420}{70} = 14 \\times 6 = 84\\).\n" +
        "- **A quick sanity test:** the LCM is always a multiple of the HCF, and both numbers are multiples of the HCF. An option that is not a multiple of the HCF is out.\n" +
        "- **When the LCM is k times the first number:** put \\(\\text{LCM} = k \\times a\\) into the rule: \\(\\text{HCF} \\times k \\times a = a \\times b\\), so \\(b = k \\times \\text{HCF}\\).\n" +
        "- **Where it breaks:** the rule is for TWO numbers only. For three numbers 2, 3 and 4 the HCF is 1 and the LCM is 12, but the product is 24.",
      formula: {
        label: "Two numbers a and b",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
      },
      authoredExample: {
        prompt: "The HCF of two numbers is 14 and their LCM is 420. If one number is 70, find the other.",
        steps: [
          "Other number \\(= \\frac{14 \\times 420}{70}\\). Cancel first: \\(\\frac{420}{70} = 6\\), so it is \\(14 \\times 6 = 84\\).",
          "Check: \\(70 = 14 \\times 5\\) and \\(84 = 14 \\times 6\\). Since 5 and 6 share no factor, the HCF is 14 and the LCM is \\(14 \\times 5 \\times 6 = 420\\).",
        ],
        answer: "84",
      },
      selfCheckExample: {
        prompt: "The HCF and LCM of two numbers are 9 and 270. If one of the numbers is 54, what is the other?",
        steps: [
          "Other number \\(= \\frac{9 \\times 270}{54} = 9 \\times 5 = 45\\).",
          "Check: \\(54 = 9 \\times 6\\) and \\(45 = 9 \\times 5\\), so the HCF is 9 and the LCM is \\(9 \\times 30 = 270\\).",
        ],
        answer: "45",
      },
      practiceSet: [
        { prompt: "The product of two numbers is 2400 and their HCF is 20. What is their LCM?", answer: "\\(2400 \\div 20 = 120\\)" },
        {
          prompt: "Two numbers have HCF 16 and LCM 240. One of them is 48. What is the other?",
          answer: "\\(\\frac{16 \\times 240}{48} = 80\\)",
        },
        {
          prompt: "Can two numbers have HCF 12 and LCM 150?",
          answer: "No: the LCM must be a multiple of the HCF, and 150 is not a multiple of 12",
        },
        {
          prompt: "The LCM of two numbers is 18 times the first number and their HCF is 7. What is the second number?",
          answer: "Second number \\(= 18 \\times 7 = 126\\)",
        },
      ],
      pyqExampleId: "638cab70-239e-4d3c-b3f6-64166e4d617e",
      traps: [
        {
          title: "Using the product rule for three numbers",
          body:
            "HCF times LCM equals the product only for two numbers. For three numbers, work from prime factors instead.",
        },
        {
          title: "Stopping at the other number when the question asks for more",
          body:
            "Some questions want the sum or the difference of the two numbers, not the missing one. Find the missing number, then read the question again before marking.",
        },
        {
          title: "Trusting an answer that fails the HCF",
          body:
            "If the number you find is not a multiple of the given HCF, an arithmetic slip has crept in. Both numbers must be multiples of their HCF.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbnsfa-coprime",
      name: "Writing two numbers as the HCF times co-prime parts",
      intuition:
        "Pull the HCF out of both numbers and what is left of each shares nothing more, or the HCF would have been bigger. Those leftovers are small co-prime numbers, so a question about big numbers becomes a question about two small ones.",
      definition:
        "- If the HCF of a and b is H, write \\(a = Hx\\) and \\(b = Hy\\), where x and y are **co-prime** (their HCF is 1).\n" +
        "- Then \\(\\text{LCM} = Hxy\\), \\(a + b = H(x + y)\\) and \\(ab = H^2xy\\).\n" +
        "- **Given the sum:** divide by H to get \\(x + y\\). **Given the product:** divide by \\(H^2\\) to get \\(xy\\). Then list the pairs (x, y) and keep only the co-prime ones.\n" +
        "- **Given a ratio:** a ratio in lowest terms, such as 4 : 7, gives x and y directly, so the LCM is \\(H \\times 4 \\times 7\\). Reduce a ratio like 6 : 9 to 2 : 3 first.\n" +
        "- **Given HCF as a fraction of each number:** if the HCF is one-fifth of a and one-third of b, then \\(a = 5H\\) and \\(b = 3H\\).\n" +
        "- **Speed move for counting pairs:** when \\(x + y\\) is a prime p, every split is co-prime, so there are \\(p - 1\\) ordered pairs.",
      formula: {
        label: "Two numbers with HCF H",
        latex: "a = Hx,\\; b = Hy,\\; \\text{HCF}(x, y) = 1 \\qquad \\text{LCM} = Hxy",
        symbols: [
          { symbol: "\\(H\\)", meaning: "the HCF of the two numbers" },
          { symbol: "\\(x, y\\)", meaning: "the co-prime parts left after dividing by H" },
        ],
      },
      authoredExample: {
        prompt:
          "Two numbers have HCF 12 and their sum is 96. How many such pairs are there, with the smaller number first?",
        steps: [
          "Write the numbers as \\(12x\\) and \\(12y\\): \\(12(x + y) = 96\\), so \\(x + y = 8\\).",
          "Splits of 8 with \\(x < y\\): (1, 7), (2, 6), (3, 5). The pair (4, 4) gives two equal numbers, 48 and 48, whose HCF is 48.",
          "(2, 6) shares the factor 2, which would make the HCF 24. Keep (1, 7) and (3, 5).",
          "So there are 2 pairs: 12 and 84, and 36 and 60.",
        ],
        answer: "2 pairs",
      },
      selfCheckExample: {
        prompt: "Two numbers have HCF 6, LCM 180 and sum 66. Find the two numbers.",
        steps: [
          "Write them as \\(6x\\) and \\(6y\\): LCM \\(= 6xy = 180\\), so \\(xy = 30\\); sum gives \\(x + y = 11\\).",
          "Two numbers with product 30 and sum 11 are 5 and 6.",
          "The numbers are 30 and 36. Check: HCF 6, LCM 180, sum 66.",
        ],
        answer: "30 and 36",
      },
      practiceSet: [
        {
          prompt:
            "The product of two numbers is 1296 and their HCF is 9. How many pairs are possible, with the larger number first?",
          answer: "\\(xy = 1296 \\div 81 = 16\\); only (16, 1) is co-prime, so 1 pair: 144 and 9",
        },
        { prompt: "Two numbers are in the ratio 4 : 7 and their HCF is 13. What is their LCM?", answer: "\\(13 \\times 4 \\times 7 = 364\\)" },
        {
          prompt: "The sum of two numbers is 45 and their difference is one-fifth of their sum. What is their HCF?",
          answer: "Difference 9, so the numbers are 27 and 18, and their HCF is 9",
        },
        {
          prompt: "Two numbers have HCF 17 and LCM 102, and both are greater than 17. Find them.",
          answer: "\\(xy = 102 \\div 17 = 6\\); co-prime pairs (1, 6) and (2, 3); both above 17 needs (2, 3): 34 and 51",
        },
      ],
      pyqExampleId: "7555c3e3-4016-4265-84ca-3f60f1c3287f",
      traps: [
        {
          title: "Counting pairs that are not co-prime",
          body:
            "When \\(xy = 36\\), the splits are (36, 1), (18, 2), (12, 3), (9, 4) and (6, 6), but only (36, 1) and (9, 4) are co-prime. A pair such as (12, 3) shares 3, so the two numbers would have an HCF three times the one given.",
        },
        {
          title: "Taking a ratio that is not in lowest terms as x and y",
          body:
            "Numbers in the ratio 6 : 9 with HCF 5 are not 30 and 45 (their HCF is 15). Reduce the ratio to 2 : 3 first: the numbers are 10 and 15.",
        },
        {
          title: "Dividing a product by H instead of H squared",
          body:
            "Each of the two numbers carries one H, so their product carries \\(H^2\\). With product 1296 and HCF 9, divide by 81, not by 9.",
        },
      ],
    },
  ],
};
