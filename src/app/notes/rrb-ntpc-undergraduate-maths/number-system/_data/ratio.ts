import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_NS_RATIO_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM from a Ratio",
  title: "HCF and LCM from a Ratio",
  oneLineDefinition:
    "Numbers in the ratio a : b : c (in lowest terms) are ak, bk and ck: their HCF is k and their LCM is k times the LCM of a, b and c.",
  whyItMatters:
    "Twenty questions, every one rated EASY, and fourteen of them are one template: three numbers in a given ratio, their LCM given, their HCF asked. One division settles each, so these are the quickest marks in the chapter. The other six give two numbers in a ratio with their HCF, LCM or HCF × LCM.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrunsra-three",
      name: "Three numbers in a ratio, with the LCM given",
      intuition:
        "A ratio fixes the numbers up to one common multiplier k. Once the ratio terms share no factor among all three, that multiplier is exactly the HCF, and the LCM is the LCM of the ratio terms scaled up by k.",
      definition:
        "- Reduce the ratio until \\(a\\), \\(b\\) and \\(c\\) have no common factor. The numbers are \\(ak\\), \\(bk\\), \\(ck\\).\n" +
        "- **HCF = k** and **LCM = k × LCM(a, b, c)**.\n" +
        "- So \\(k = \\text{LCM} \\div \\text{LCM}(a, b, c)\\), and \\(k\\) is the answer when the HCF is asked.\n" +
        "- **Fast route:** when \\(a\\), \\(b\\) and \\(c\\) are pairwise co-prime (no two share a factor), \\(\\text{LCM}(a, b, c) = a \\times b \\times c\\), so divide the given LCM by the product of the ratio terms.\n" +
        "- **When the shortcut breaks:** if two terms share a factor (4 : 6 : 9), the product overstates the LCM of the terms. Use \\(\\text{LCM}(4, 6, 9) = 36\\), not 216.",
      formula: {
        label: "Numbers in a ratio",
        latex: "\\text{HCF} = k \\qquad \\text{LCM} = k \\times \\text{LCM}(a, b, c)",
        symbols: [
          { symbol: "a, b, c", meaning: "the ratio terms, with no factor common to all three" },
          { symbol: "k", meaning: "the common multiplier, which is the HCF" },
        ],
      },
      authoredExample: {
        prompt: "Three numbers are in the ratio 2 : 5 : 7 and their LCM is 1,890. Find their HCF.",
        steps: [
          "2, 5 and 7 are pairwise co-prime, so \\(\\text{LCM}(2, 5, 7) = 70\\).",
          "\\(k = 1890 \\div 70 = 27\\), and the HCF is 27.",
          "Check: the numbers 54, 135 and 189 are \\(2 \\times 3^3\\), \\(3^3 \\times 5\\) and \\(3^3 \\times 7\\), with LCM \\(2 \\times 3^3 \\times 5 \\times 7 = 1890\\).",
        ],
        answer: "27",
      },
      selfCheckExample: {
        prompt: "Three numbers are in the ratio 4 : 6 : 9 and their LCM is 1,080. Find their HCF.",
        steps: [
          "4 and 6 share 2, so use \\(\\text{LCM}(4, 6, 9) = 36\\), not the product 216.",
          "\\(k = 1080 \\div 36 = 30\\).",
          "Check: 120, 180 and 270 have HCF 30 and LCM 1080.",
        ],
        answer: "30",
      },
      practiceSet: [
        { prompt: "Three numbers are in the ratio 3 : 5 : 7 and their LCM is 2,520. Find their HCF.", answer: "24", method: "\\(2520 \\div 105 = 24\\)." },
        { prompt: "Three numbers are in the ratio 1 : 2 : 3 and their HCF is 12. Find their LCM.", answer: "72", method: "\\(12 \\times \\text{LCM}(1, 2, 3) = 12 \\times 6\\)." },
        { prompt: "Three numbers are in the ratio 2 : 3 : 5 and their HCF is 8. What are the numbers?", answer: "16, 24 and 40" },
        {
          prompt: "Three numbers are in the ratio 6 : 10 : 15 and their LCM is 600. Find their HCF.",
          answer: "20",
          method: "\\(\\text{LCM}(6, 10, 15) = 30\\), so \\(k = 600 \\div 30 = 20\\).",
        },
      ],
      pyqExampleId: "cbbdd485-278d-4d18-864c-7325fa09e805",
      traps: [
        {
          title: "Multiplying ratio terms that share a factor",
          body: "For 4 : 6 : 9 the LCM of the terms is 36, not \\(4 \\times 6 \\times 9 = 216\\). Multiply the terms only when no two of them share a factor.",
        },
        {
          title: "Giving k as the LCM",
          body: "k is the common multiplier, which is the HCF. The LCM is k times the LCM of the ratio terms, so it is always the bigger of the two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsra-two",
      name: "Two numbers in a ratio",
      intuition:
        "Two numbers in the ratio a : b, with a and b co-prime, are ak and bk. Everything about them (HCF, LCM, sum, product) is a simple expression in k, so the stem's one given value fixes k.",
      definition:
        "- Reduce the ratio to lowest terms first: 6 : 4 is 3 : 2.\n" +
        "- The numbers are \\(ak\\) and \\(bk\\): HCF \\(= k\\), LCM \\(= abk\\), sum \\(= (a + b)k\\).\n" +
        "- HCF × LCM \\(= ab\\,k^2\\), the product of the two numbers.\n" +
        "- **Fast route:** with the HCF given, the LCM is HCF × a × b in one step; with the LCM given, \\(k = \\text{LCM} \\div ab\\).",
      formula: {
        label: "Two numbers in the ratio a : b",
        latex: "\\text{LCM} = a \\times b \\times k \\qquad \\text{HCF} \\times \\text{LCM} = ab\\,k^2",
      },
      authoredExample: {
        prompt: "Two numbers are in the ratio 5 : 7 and their HCF is 13. Find their LCM.",
        steps: [
          "5 and 7 are co-prime, so the numbers are 65 and 91.",
          "LCM \\(= 5 \\times 7 \\times 13 = 455\\).",
        ],
        answer: "455",
      },
      selfCheckExample: {
        prompt: "Two numbers are in the ratio 3 : 4 and their LCM is 180. Find their sum.",
        steps: [
          "LCM \\(= 12k = 180\\), so \\(k = 15\\).",
          "The numbers are 45 and 60, and their sum is 105.",
        ],
        answer: "105",
      },
      practiceSet: [
        { prompt: "Two numbers are in the ratio 2 : 7 and their HCF is 6. Find their LCM.", answer: "84", method: "\\(2 \\times 7 \\times 6 = 84\\)." },
        {
          prompt: "Two numbers are in the ratio 5 : 6 and the product of their HCF and LCM is 270. Find the smaller number.",
          answer: "15",
          method: "\\(30k^2 = 270\\), so \\(k = 3\\) and the numbers are 15 and 18.",
        },
        { prompt: "Two numbers are in the ratio 9 : 6 and their HCF is 5. Find the numbers.", answer: "15 and 10", method: "9 : 6 is 3 : 2." },
        { prompt: "Two numbers are in the ratio 1 : 3 and their HCF is 11. Find their LCM.", answer: "33" },
      ],
      pyqExampleId: "b1260905-0f9e-426b-aed5-5ab8c44dc737",
      traps: [
        {
          title: "Using a ratio that is not in lowest terms",
          body: "Two numbers in the ratio 10 : 4 with HCF 3 are 15 and 6 (the ratio 5 : 2), with LCM 30. Taking 30 and 12 gives a pair whose HCF is 6, not 3.",
        },
        {
          title: "Squaring k in the LCM",
          body: "The LCM of ak and bk is abk, with k once. It is the product of the two numbers, HCF × LCM, that carries \\(k^2\\).",
        },
      ],
    },
  ],
};
