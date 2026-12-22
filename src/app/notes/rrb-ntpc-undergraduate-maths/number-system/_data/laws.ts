import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_NS_LAWS_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM Laws and Fractions",
  title: "HCF and LCM Laws and Fractions",
  oneLineDefinition:
    "The HCF takes each shared prime at its lowest power and the LCM takes every prime at its highest; for two numbers, HCF times LCM equals their product.",
  whyItMatters:
    "Twelve questions in the bank. The five MODERATE ones are a single template: the LCM of a whole number and two decimals. The other seven find a pair's HCF, test which pair fits a given HCF and LCM, or use the product rule to find a missing number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrunsla-powers",
      name: "HCF and LCM from prime powers",
      intuition:
        "A common factor can only use primes that every number has, and no more copies than the number with fewest. A common multiple must hold every prime that any number has, as many times as the number with most.",
      definition:
        "- Break each number into primes and group equal primes as powers.\n" +
        "- **HCF:** the primes common to **all** the numbers, each at its **lowest** power.\n" +
        "- **LCM:** **every** prime that appears, each at its **highest** power.\n" +
        "- The HCF divides every number, and every number divides the LCM, so the HCF always divides the LCM.\n" +
        "- 'The greatest number that divides them exactly' is the HCF; 'the smallest number they all divide' is the LCM.",
      formula: {
        label: "HCF and LCM from prime powers",
        latex: "\\text{HCF} = \\prod p^{\\,\\min} \\qquad \\text{LCM} = \\prod p^{\\,\\max}",
      },
      authoredExample: {
        prompt: "Find the HCF and the LCM of 84 and 90.",
        steps: [
          "\\(84 = 2^2 \\times 3 \\times 7\\) and \\(90 = 2 \\times 3^2 \\times 5\\).",
          "HCF: the shared primes 2 and 3 at their lowest powers, \\(2 \\times 3 = 6\\).",
          "LCM: \\(2^2 \\times 3^2 \\times 5 \\times 7 = 1260\\).",
        ],
        answer: "HCF 6, LCM 1260",
      },
      selfCheckExample: {
        prompt: "Find the HCF of 48, 72 and 120.",
        steps: [
          "\\(48 = 2^4 \\times 3\\), \\(72 = 2^3 \\times 3^2\\), \\(120 = 2^3 \\times 3 \\times 5\\).",
          "Lowest powers of the shared primes: \\(2^3 \\times 3 = 24\\).",
        ],
        answer: "24",
      },
      practiceSet: [
        { prompt: "What is the LCM of 18 and 24?", answer: "72", method: "\\(2^3 \\times 3^2 = 72\\)." },
        { prompt: "What is the HCF of 56 and 98?", answer: "14", method: "\\(56 = 2^3 \\times 7\\), \\(98 = 2 \\times 7^2\\)." },
        { prompt: "Can two numbers have HCF 12 and LCM 90?", answer: "No: 12 does not divide 90" },
        { prompt: "What is the greatest number that divides 64, 96 and 160 exactly?", answer: "32", method: "\\(2^6\\), \\(2^5 \\times 3\\), \\(2^5 \\times 5\\): HCF \\(2^5\\)." },
      ],
      pyqExampleId: "e9b602d2-a189-4b64-80a3-a364bf3f14eb",
      traps: [
        {
          title: "Taking the highest power for the HCF",
          body: "The HCF uses the lowest power of each shared prime. For 48 and 72 that is \\(2^3 \\times 3 = 24\\), not \\(2^4 \\times 3^2 = 144\\), which does not even divide 48.",
        },
        {
          title: "Checking only the product of a pair",
          body: "16 and 27 multiply to 432, which is \\(6 \\times 72\\), yet their HCF is 1, not 6. When options give pairs, check the HCF of each pair as well as the product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsla-product",
      name: "HCF × LCM = the product of two numbers",
      intuition:
        "Each prime of two numbers goes either to the HCF (the lower power) or to the LCM (the higher power), so between them the HCF and LCM hold exactly the primes of the two numbers. That is why their product equals the product of the numbers.",
      definition:
        "- For **two** numbers \\(a\\) and \\(b\\): \\(a \\times b = \\text{HCF} \\times \\text{LCM}\\).\n" +
        "- **Missing number:** other number \\(= \\frac{\\text{HCF} \\times \\text{LCM}}{\\text{given number}}\\).\n" +
        "- **HCF h with a sum or an LCM given:** write the numbers as \\(hx\\) and \\(hy\\) with \\(x\\) and \\(y\\) co-prime. Then \\(\\text{LCM} = hxy\\), so \\(xy = \\text{LCM} \\div h\\), and \\(x + y = \\text{sum} \\div h\\).\n" +
        "- The rule does **not** hold for three numbers.",
      formula: {
        label: "Product rule for two numbers",
        latex: "a \\times b = \\text{HCF} \\times \\text{LCM} \\qquad a = hx,\\; b = hy,\\; \\text{LCM} = hxy",
        symbols: [
          { symbol: "h", meaning: "the HCF" },
          { symbol: "x, y", meaning: "co-prime numbers" },
        ],
      },
      authoredExample: {
        prompt: "Two numbers have HCF 12 and LCM 360, and one of them is 72. Find the other.",
        steps: [
          "Other number \\(= \\frac{12 \\times 360}{72} = 60\\).",
          "Check: \\(72 = 2^3 \\times 3^2\\) and \\(60 = 2^2 \\times 3 \\times 5\\) give HCF 12 and LCM 360.",
        ],
        answer: "60",
      },
      selfCheckExample: {
        prompt: "Two numbers have HCF 9 and LCM 189, and they add up to 90. Find the numbers.",
        steps: [
          "Write them as \\(9x\\) and \\(9y\\) with \\(x\\), \\(y\\) co-prime: \\(xy = 189 \\div 9 = 21\\) and \\(x + y = 90 \\div 9 = 10\\).",
          "So \\(x\\) and \\(y\\) are 3 and 7.",
        ],
        answer: "27 and 63",
      },
      practiceSet: [
        { prompt: "Two numbers have product 1,350 and HCF 15. What is their LCM?", answer: "90", method: "\\(1350 \\div 15 = 90\\)." },
        { prompt: "Two numbers have HCF 4 and LCM 120, and one of them is 24. Find the other.", answer: "20", method: "\\(4 \\times 120 \\div 24 = 20\\)." },
        { prompt: "Two co-prime numbers have LCM 91. What is their product?", answer: "91", method: "Their HCF is 1, so the product equals the LCM." },
        { prompt: "Two numbers have HCF 5 and LCM 60, and one of them is 15. Find the other.", answer: "20", method: "\\(5 \\times 60 \\div 15 = 20\\)." },
      ],
      pyqExampleId: "6afd6895-f16c-4e9b-9b3f-5af318c42b6d",
      traps: [
        {
          title: "Using the product rule on three numbers",
          body: "2, 4 and 8 have HCF 2 and LCM 8, so HCF × LCM is 16, while their product is 64. The rule is for two numbers only.",
        },
        {
          title: "Splitting the HCF into factors that are not co-prime",
          body: "With HCF 4 and LCM 48 the numbers are \\(4x\\) and \\(4y\\) with \\(xy = 12\\). The split 2 and 6 shares a factor: it gives 8 and 24, whose HCF is 8, not 4. Only 1 and 12 or 3 and 4 work.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsla-decimal",
      name: "LCM and HCF of decimals and fractions",
      intuition:
        "A decimal is a whole number of tenths or hundredths. Count everything in the same small unit, find the LCM as whole numbers, and turn the answer back into ordinary units at the end.",
      definition:
        "- **Decimals:** give every number the same number of decimal places, drop the point, find the LCM (or HCF) of the whole numbers, then put the point back by dividing by 10, 100 or 1000.\n" +
        "- **Fractions in lowest terms:** LCM \\(= \\frac{\\text{LCM of numerators}}{\\text{HCF of denominators}}\\) and HCF \\(= \\frac{\\text{HCF of numerators}}{\\text{LCM of denominators}}\\).\n" +
        "- A decimal can be turned into a fraction first: \\(2.5 = \\frac{5}{2}\\), \\(0.75 = \\frac{3}{4}\\).\n" +
        "- **Fast route:** the LCM must be a multiple of every whole number in the list, so drop the options that are not. Then divide each survivor by the decimals; the smallest one that gives whole numbers every time is the LCM.",
      formula: {
        label: "LCM and HCF of fractions",
        latex: "\\text{LCM}\\left(\\tfrac{a}{b}, \\tfrac{c}{d}\\right) = \\frac{\\text{LCM}(a, c)}{\\text{HCF}(b, d)} \\qquad \\text{HCF}\\left(\\tfrac{a}{b}, \\tfrac{c}{d}\\right) = \\frac{\\text{HCF}(a, c)}{\\text{LCM}(b, d)}",
      },
      authoredExample: {
        prompt: "Find the LCM of 0.6, 1.5 and 4.",
        steps: [
          "In tenths: 6, 15 and 40.",
          "\\(\\text{LCM}(6, 15, 40) = 2^3 \\times 3 \\times 5 = 120\\) tenths.",
          "\\(120\\) tenths \\(= 12\\). Check: \\(12 \\div 0.6 = 20\\), \\(12 \\div 1.5 = 8\\), \\(12 \\div 4 = 3\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "Find the HCF of \\(\\frac{2}{3}\\), \\(\\frac{8}{9}\\) and \\(\\frac{10}{27}\\).",
        steps: [
          "HCF of the numerators: \\(\\text{HCF}(2, 8, 10) = 2\\).",
          "LCM of the denominators: \\(\\text{LCM}(3, 9, 27) = 27\\).",
          "HCF \\(= \\frac{2}{27}\\). Check: \\(\\frac{2}{3} \\div \\frac{2}{27} = 9\\) and \\(\\frac{10}{27} \\div \\frac{2}{27} = 5\\).",
        ],
        answer: "\\(\\frac{2}{27}\\)",
      },
      practiceSet: [
        { prompt: "Find the LCM of 2.5 and 4.", answer: "20", method: "In tenths: 25 and 40, LCM 200 tenths \\(= 20\\)." },
        { prompt: "Find the LCM of \\(\\frac{3}{4}\\) and \\(\\frac{5}{6}\\).", answer: "\\(\\frac{15}{2}\\)", method: "\\(\\frac{\\text{LCM}(3, 5)}{\\text{HCF}(4, 6)} = \\frac{15}{2}\\)." },
        { prompt: "Find the HCF of 1.2 and 1.8.", answer: "0.6", method: "In tenths: \\(\\text{HCF}(12, 18) = 6\\) tenths." },
        { prompt: "Find the LCM of 0.5, 0.75 and 3.", answer: "3", method: "In hundredths: 50, 75, 300, LCM 300 hundredths \\(= 3\\)." },
      ],
      pyqExampleId: "9d3fffb6-fde3-4763-a888-3d8a463afcb9",
      traps: [
        {
          title: "Giving the decimals different numbers of places",
          body: "For 0.6 and 0.25, write 0.60 and 0.25, that is 60 and 25 hundredths. Their LCM is 300 hundredths, so the answer is 3. Taking 6 tenths beside 25 hundredths mixes two units and gives a wrong answer.",
        },
        {
          title: "Swapping the two fraction rules",
          body: "The LCM of fractions divides by the HCF of the denominators, and the HCF of fractions divides by the LCM of the denominators. Check the answer: the LCM must be a whole-number multiple of every fraction.",
        },
      ],
    },
  ],
};
