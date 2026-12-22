import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RAN_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Analogy",
  title: "Number Analogy",
  oneLineDefinition:
    "In a number analogy two given pairs share one rule, made of one or two plain operations or a square, and you apply it to the third number.",
  whyItMatters:
    "Twenty-eight questions in the bank, twenty-six EASY and two MODERATE. Seventeen are 'multiply, then add or take away', and the two given pairs let you find both numbers of that rule with one division, which is the fastest move in the chapter. Eight more are a single operation and three are built on squares.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrannm-one",
      name: "One operation: multiply, divide, add or take away",
      intuition:
        "Start with the simplest link. If the second number is a clean multiple of the first in both pairs, the rule is 'multiply'. If the gap between them is the same in both pairs, the rule is 'add' (or 'take away'). Test these two before anything clever.",
      definition:
        "1. Is the second number bigger? Divide it by the first. If both pairs give the same whole number, the rule is multiply by it.\n" +
        "2. If not, subtract. If both pairs give the same gap, the rule is add (or take away) that gap.\n" +
        "3. If the second number is smaller, run the same tests the other way: divide, then subtract.\n" +
        "- **The printed NOTE** in these questions says the operations act on whole numbers. You may not split 37 into 3 and 7 and add them.",
      authoredExample: {
        prompt: "35 is related to 245, and 19 is related to 133. To what is 23 related?",
        steps: [
          "\\(245 \\div 35 = 7\\) and \\(133 \\div 19 = 7\\). Both pairs give 7, so the rule is multiply by 7.",
          "\\(23 \\times 7 = 161\\).",
        ],
        answer: "161",
      },
      selfCheckExample: {
        prompt: "86 is related to 129, and 140 is related to 183. To what is 105 related?",
        steps: [
          "129 is not a whole multiple of 86, so try the gap: \\(129 - 86 = 43\\) and \\(183 - 140 = 43\\).",
          "The rule is add 43: \\(105 + 43 = 148\\).",
        ],
        answer: "148",
      },
      practiceSet: [
        { prompt: "16 is related to 208, and 9 is related to 117. To what is 12 related?", answer: "156", method: "Multiply by 13." },
        { prompt: "350 is related to 14, and 225 is related to 9. To what is 475 related?", answer: "19", method: "Divide by 25." },
        { prompt: "212 is related to 175, and 98 is related to 61. To what is 140 related?", answer: "103", method: "Take away 37." },
      ],
      pyqExampleId: "744992f7-1bac-48f7-8a64-721307c13add",
      traps: [
        {
          title: "Deciding the rule from one pair",
          body:
            "6 to 24 could be 'multiply by 4' or 'add 18'. Only the second pair tells them apart, so never fix a rule before both pairs agree with it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrannm-twostep",
      name: "Multiply, then add: the rule from two pairs",
      intuition:
        "Most RRB number pairs follow 'multiply by m, then add c'. You can guess m and c, or you can find them at once: the outputs move m times as fast as the inputs, so the gap between the outputs divided by the gap between the inputs is m.",
      definition:
        "For two given pairs \\(a_1 \\to b_1\\) and \\(a_2 \\to b_2\\):\n" +
        "1. **Multiplier:** \\(m = (b_2 - b_1) \\div (a_2 - a_1)\\).\n" +
        "2. **Constant:** \\(c = b_1 - m \\times a_1\\). It may be negative, which means 'take away'.\n" +
        "3. **Answer** for a new number x: \\(m \\times x + c\\), or straight from the first pair, \\(b_1 + m \\times (x - a_1)\\).\n" +
        "- **When it is safe:** the rule is a multiply followed by an add or a take-away, or 'add, then multiply' (that is the same kind of rule).\n" +
        "- **When it breaks:** if m is not a whole number, or c comes out large and negative, the rule is probably a square or a number times its neighbour (next concept).\n" +
        "- **'Select the set that follows' form:** find the rule from the given pairs, then apply it to the first number of each option.",
      formula: {
        label: "Rule from two pairs",
        latex: "m = \\frac{b_2 - b_1}{a_2 - a_1} \\qquad c = b_1 - m a_1 \\qquad \\text{answer} = b_1 + m(x - a_1)",
        symbols: [
          { symbol: "\\(a_1, b_1\\)", meaning: "the first given pair" },
          { symbol: "\\(a_2, b_2\\)", meaning: "the second given pair" },
          { symbol: "x", meaning: "the number whose partner you want" },
        ],
      },
      authoredExample: {
        prompt: "14 is related to 47, and 22 is related to 71. To what is 31 related?",
        steps: [
          "\\(m = (71 - 47) \\div (22 - 14) = 24 \\div 8 = 3\\).",
          "\\(c = 47 - 3 \\times 14 = 47 - 42 = 5\\). The rule is multiply by 3, then add 5. Check: \\(22 \\times 3 + 5 = 71\\).",
          "\\(31 \\times 3 + 5 = 98\\). Shortcut: \\(47 + 3 \\times (31 - 14) = 47 + 51 = 98\\).",
        ],
        answer: "98",
      },
      selfCheckExample: {
        prompt: "9 is related to 61, and 15 is related to 103. To what is 20 related?",
        steps: [
          "\\(m = (103 - 61) \\div (15 - 9) = 42 \\div 6 = 7\\).",
          "\\(c = 61 - 63 = -2\\), so the rule is multiply by 7, then take away 2.",
          "\\(20 \\times 7 - 2 = 138\\).",
        ],
        answer: "138",
      },
      practiceSet: [
        { prompt: "11 is related to 38, and 17 is related to 56. To what is 25 related?", answer: "80", method: "Multiply by 3, then add 5." },
        { prompt: "The rule is divide by 3, then add 7. To what is 54 related?", answer: "25" },
        {
          prompt: "The pairs (13, 64) and (21, 104) follow one rule. Which pair follows the same rule: (18, 89) or (18, 90)?",
          answer: "(18, 89)",
          method: "\\(m = 40 \\div 8 = 5\\), \\(c = 64 - 65 = -1\\), and \\(18 \\times 5 - 1 = 89\\).",
        },
        { prompt: "8 is related to 70, and 12 is related to 90. To what is 15 related?", answer: "105", method: "Multiply by 5, then add 30." },
      ],
      pyqExampleId: "0396c0e6-7913-4d3f-bc3b-5532a98e0525",
      traps: [
        {
          title: "Dropping a negative constant",
          body:
            "If \\(c = -2\\), the rule is 'multiply, then take away 2'. Writing it as 'add 2' gives an answer 4 too big, and that number is often printed as an option.",
        },
        {
          title: "Using the shortcut on a curved rule",
          body:
            "7 to 63 and 9 to 99 give \\(m = 36 \\div 2 = 18\\) and \\(c = 63 - 126 = -63\\). A constant that big and negative is a warning: the real rule is \\(n \\times (n + 2)\\), since \\(7 \\times 9 = 63\\) and \\(9 \\times 11 = 99\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrannm-powers",
      name: "Rules built on a square or a cube",
      intuition:
        "When the second number is close to the square of the first, the rule is built on the square: the square plus or minus a little, or the number times the next one. Knowing the squares up to 30 makes these instant.",
      definition:
        "- **Squares** worth knowing: \\(11^2 = 121\\), \\(12^2 = 144\\), \\(13^2 = 169\\), \\(14^2 = 196\\), \\(15^2 = 225\\), \\(16^2 = 256\\), \\(17^2 = 289\\), \\(18^2 = 324\\), \\(19^2 = 361\\), \\(20^2 = 400\\), \\(21^2 = 441\\), \\(22^2 = 484\\), \\(23^2 = 529\\), \\(24^2 = 576\\), \\(25^2 = 625\\).\n" +
        "- **Cubes:** \\(2^3 = 8\\), \\(3^3 = 27\\), \\(4^3 = 64\\), \\(5^3 = 125\\), \\(6^3 = 216\\), \\(7^3 = 343\\), \\(8^3 = 512\\), \\(9^3 = 729\\), \\(10^3 = 1000\\).\n" +
        "- Compare the second number with the square of the first. A small fixed gap means \\(n^2 + k\\) or \\(n^2 - k\\).\n" +
        "- \\(n \\times (n + 1)\\) is the square plus n: 12 goes to 156. Half of \\(n \\times (n - 1)\\) is a number a little under half the square.",
      formula: {
        label: "Rules built on a square",
        latex: "n^2 \\pm k \\qquad n(n + 1) = n^2 + n \\qquad \\frac{n(n - 1)}{2}",
        symbols: [
          { symbol: "n", meaning: "the first number of the pair" },
          { symbol: "k", meaning: "a small fixed number" },
        ],
      },
      authoredExample: {
        prompt: "13 is related to 167, and 21 is related to 439. To what is 16 related?",
        steps: [
          "\\(13^2 = 169\\), which is 2 more than 167. \\(21^2 = 441\\), which is 2 more than 439.",
          "The rule is square, then take away 2: \\(16^2 - 2 = 256 - 2 = 254\\).",
        ],
        answer: "254",
      },
      selfCheckExample: {
        prompt: "6 is related to 42, and 11 is related to 132. To what is 14 related?",
        steps: ["\\(6 \\times 7 = 42\\) and \\(11 \\times 12 = 132\\): each number times the next one.", "\\(14 \\times 15 = 210\\)."],
        answer: "210",
      },
      practiceSet: [
        { prompt: "4 is related to 65, and 5 is related to 126. What is the rule?", answer: "Cube the number, then add 1" },
        { prompt: "9 is related to 36, and 13 is related to 78, by the rule \\(\\frac{n(n - 1)}{2}\\). To what is 16 related?", answer: "120" },
        { prompt: "9 is related to 79, and 15 is related to 223. To what is 20 related?", answer: "398", method: "Square, then take away 2." },
      ],
      pyqExampleId: "84f9a285-5764-4afc-8e4c-fd5d6e43cedc",
      traps: [
        {
          title: "Halving the wrong product",
          body:
            "\\(\\frac{n(n - 1)}{2}\\) for 14 is \\(\\frac{14 \\times 13}{2} = 91\\), and \\(\\frac{n(n + 1)}{2}\\) is 105. Test the rule on a given pair to see which neighbour it uses.",
        },
      ],
    },
  ],
};
