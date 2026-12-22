import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RAN_SETS_NOTE: SubtopicNote = {
  subtopicName: "Number Set Analogy",
  title: "Number Set Analogy",
  oneLineDefinition:
    "In a number set analogy one member of each triad is made from the other two, by a sum, a difference, a multiple or a product, and the right option is the triad made the same way.",
  whyItMatters:
    "Twenty-one questions in the bank, ten EASY and eleven MODERATE, which makes this the hardest page of the chapter. Every one gives two triads and asks which option is related in the same way. Eight use a sum or difference, five a multiple of one member and eight a product or a square. A quick look at the sizes tells you which family to try first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbranns-sums",
      name: "Sums and differences inside a triad",
      intuition:
        "If the three numbers are of a similar size, one of them is usually the sum or the difference of the other two, sometimes with a small fixed change. Try the three pairings in turn on the first triad.",
      definition:
        "1. **Size check first.** If one member is far bigger than the other two, skip to products and squares. If the sizes are close, try sums and differences.\n" +
        "2. Try each pairing: first + second, first + third, second + third, and the differences. Look for the third member, or for it with a small fixed change (+1, \\(-5\\)).\n" +
        "3. The sum or difference may then be multiplied or divided: (first + third) \\(\\times 2\\) = second, or (first \\(-\\) third) \\(\\div 3\\) = second.\n" +
        "4. Confirm on the second triad, then test the options and strike each one that fails.",
      authoredExample: {
        prompt:
          "Select the set related in the same way as (14, 39, 25) and (8, 30, 22). (a) (17, 42, 25) (b) (17, 41, 25) (c) (9, 30, 20) (d) (12, 33, 20)",
        steps: [
          "The sizes are close, so try sums. \\(14 + 25 = 39\\) and \\(8 + 22 = 30\\): the middle number is the first plus the third.",
          "(a) \\(17 + 25 = 42\\). It fits.",
          "(b) needs 42, not 41. (c) gives 29, not 30. (d) gives 32, not 33.",
        ],
        answer: "(a) (17, 42, 25)",
      },
      selfCheckExample: {
        prompt: "(60, 21, 39) and (47, 18, 29) follow first \\(-\\) second = third. Which set follows the same rule: (52, 17, 35) or (52, 17, 36)?",
        steps: ["\\(52 - 17 = 35\\)."],
        answer: "(52, 17, 35)",
      },
      practiceSet: [
        { prompt: "In (9, 23, 14) the middle number is the sum of the other two. What is the middle number of (16, ?, 27)?", answer: "43" },
        { prompt: "(30, 12, 6) follows (first \\(-\\) second) \\(\\div 3\\) = third. Does (45, 18, 9) follow it?", answer: "Yes", method: "\\((45 - 18) \\div 3 = 9\\)." },
        { prompt: "(5, 22, 6) follows (first + third) \\(\\times 2\\) = second. What is the second number of (8, ?, 3)?", answer: "22" },
      ],
      pyqExampleId: "98e7ce8b-c0b0-43ff-ad49-a35ae2568335",
      traps: [
        {
          title: "Trying only one pairing",
          body:
            "First + second is the first sum most students try, but the middle number is often the result. Test all three pairings before deciding the triad has no sum rule.",
        },
        {
          title: "Accepting a rule that needs a fraction",
          body:
            "The questions use whole numbers. If a rule only works by allowing 7.5 or a remainder, it is not the rule. Look again.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbranns-multiple",
      name: "One member times a number, with another added or taken away",
      intuition:
        "When no plain sum or difference fits, one member is often multiplied first: three times the first plus the second, or four times the first less the second. Take the result, undo the other member, and see whether what is left is a clean multiple.",
      definition:
        "1. Pick the likely result (usually the largest member, or the one in the middle position).\n" +
        "2. Add or take away one of the other members from it.\n" +
        "3. If what is left divides exactly by the remaining member, the quotient is the multiplier k.\n" +
        "4. The rule is **result = k \\(\\times\\) one member \\(\\pm\\) the other**, sometimes with a small fixed change. Confirm k is the same in the second triad.",
      formula: {
        label: "Weighted sum",
        latex: "\\text{result} = k \\times a \\pm b \\qquad k = \\frac{\\text{result} \\mp b}{a}",
        symbols: [
          { symbol: "a", meaning: "the member that is multiplied" },
          { symbol: "b", meaning: "the member that is added or taken away" },
          { symbol: "k", meaning: "the multiplier, the same in every triad" },
        ],
      },
      authoredExample: {
        prompt:
          "Select the set related in the same way as (7, 40, 12) and (10, 56, 16). (a) (5, 30, 10) (b) (6, 30, 8) (c) (9, 45, 8) (d) (3, 20, 9)",
        steps: [
          "\\(7 + 12 = 19\\), not 40, so no plain sum. Undo the third member: \\(40 - 12 = 28 = 4 \\times 7\\).",
          "Second triad: \\(56 - 16 = 40 = 4 \\times 10\\). The rule is middle = 4 \\(\\times\\) first + third.",
          "(a) \\(4 \\times 5 + 10 = 30\\). It fits. (b) gives 32, (c) gives 44, (d) gives 21.",
        ],
        answer: "(a) (5, 30, 10)",
      },
      selfCheckExample: {
        prompt: "(13, 5, 34) and (20, 9, 51) follow one rule. Which set follows it: (11, 6, 27) or (11, 6, 28)?",
        steps: [
          "\\(34 + 5 = 39 = 3 \\times 13\\) and \\(51 + 9 = 60 = 3 \\times 20\\): third = 3 \\(\\times\\) first \\(-\\) second.",
          "\\(3 \\times 11 - 6 = 27\\).",
        ],
        answer: "(11, 6, 27)",
      },
      practiceSet: [
        { prompt: "(8, 3, 27) follows third = 3 \\(\\times\\) first + second. What is the third number of (12, 5, ?)?", answer: "41" },
        { prompt: "(15, 7, 37) and (11, 4, 26) both follow third = k \\(\\times\\) first + second. What is k?", answer: "2" },
        { prompt: "(6, 50, 4) follows second = 5 \\(\\times\\) first + 5 \\(\\times\\) third. Does (3, 35, 4) follow it?", answer: "Yes", method: "\\(15 + 20 = 35\\)." },
      ],
      pyqExampleId: "63fe04ff-7cad-4143-83fa-8c5539eec2c1",
      traps: [
        {
          title: "Fixing k from one triad",
          body:
            "In (4, 14, 2) the middle is 3 \\(\\times\\) 4 + 2 and also 4 \\(\\times\\) 4 \\(-\\) 2. Only the second given triad shows which rule is meant, so find k in both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbranns-products",
      name: "Products and squares",
      intuition:
        "If one member is far bigger than the other two, it is a product or a square. Multiply the two small members, or square one of them, and see how far you are from the big number: the gap is the small fixed change.",
      definition:
        "- **Product:** big = first \\(\\times\\) other, often with a fixed change (+15, \\(-5\\)) or doubled.\n" +
        "- **Square:** big = (one member) squared, with the other member added, taken away or used as a multiplier.\n" +
        "- **Last-digit check:** to test an option fast, multiply only the last digits. 17 \\(\\times\\) 6 must end in 2 (since \\(7 \\times 6 = 42\\)), so 102 can pass and 106 cannot.\n" +
        "- The squares from 11 to 25 on the Number Analogy page settle most of these at sight.",
      formula: {
        label: "Common product and square rules",
        latex: "\\text{big} = a \\times b \\pm k \\qquad \\text{big} = a^2 \\pm b \\qquad \\text{big} = a^2 \\times b",
        symbols: [
          { symbol: "a, b", meaning: "the two smaller members of the triad" },
          { symbol: "k", meaning: "a small fixed number, the same in every triad" },
        ],
      },
      authoredExample: {
        prompt:
          "Select the set related in the same way as (12, 150, 13) and (9, 66, 8). (a) (7, 50, 8) (b) (7, 51, 8) (c) (6, 30, 5) (d) (11, 116, 11)",
        steps: [
          "The middle is far bigger, so multiply the outer two: \\(12 \\times 13 = 156\\), which is 6 more than 150. \\(9 \\times 8 = 72\\), which is 6 more than 66.",
          "Rule: middle = first \\(\\times\\) third \\(-\\) 6. (a) \\(56 - 6 = 50\\). It fits.",
          "(b) needs 50, not 51. (c) gives 24. (d) gives \\(121 - 6 = 115\\), not 116.",
        ],
        answer: "(a) (7, 50, 8)",
      },
      selfCheckExample: {
        prompt: "(15, 228, 3) and (9, 86, 5) follow one rule. Which set follows it: (13, 178, 9) or (13, 176, 9)?",
        steps: [
          "\\(15^2 = 225\\) and \\(225 + 3 = 228\\); \\(9^2 = 81\\) and \\(81 + 5 = 86\\): middle = first squared + third.",
          "\\(13^2 + 9 = 169 + 9 = 178\\).",
        ],
        answer: "(13, 178, 9)",
      },
      practiceSet: [
        { prompt: "(6, 72, 4) follows second = first \\(\\times\\) third \\(\\times\\) 3. What is the second number of (5, ?, 7)?", answer: "105" },
        { prompt: "(4, 48, 3) follows second = first squared \\(\\times\\) third. What is the second number of (7, ?, 2)?", answer: "98" },
        { prompt: "(18, 13, 239) follows third = first \\(\\times\\) second + 5. Does (14, 11, 159) follow it?", answer: "Yes", method: "\\(154 + 5 = 159\\)." },
      ],
      pyqExampleId: "f012262f-df3d-4673-89e7-e76b373b7e39",
      traps: [
        {
          title: "Squaring the wrong member",
          body:
            "In a triad like (6, 40, 4), \\(6^2 + 4 = 40\\) but \\(4^2 + 6 = 22\\). Square the member that brings you close to the big number, then check the gap on the second triad.",
        },
        {
          title: "Stopping at 'nearly'",
          body:
            "A product that lands 1 away from the big number in one triad and 3 away in the other is not the rule. The fixed change must be the same in both triads.",
        },
      ],
    },
  ],
};
