import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RMO_SUBST_NOTE: SubtopicNote = {
  subtopicName: "Symbol Substitution",
  title: "Symbol Substitution",
  oneLineDefinition:
    "Each letter or sign in the row stands for some other sign. Put the true sign in every place, then work out the row in BODMAS order.",
  whyItMatters:
    "Thirty-six questions in the bank, 34 EASY and 2 MODERATE. Twenty give a letter for each of the four signs, ten write the code in signs (+ means −, and so on), and six put the ? on the right side or ask which option gives a stated value.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurmosu-letters",
      name: "Letter codes and the BODMAS order",
      intuition:
        "The letters are only a key. Once each letter is replaced by its sign, the row is plain arithmetic, and the one skill left is doing the steps in the right order.",
      definition:
        "1. Copy the row again with the true sign under each letter. Keep every number and bracket where it was.\n" +
        "2. Work out any bracket first.\n" +
        "3. Then do division and multiplication. They are one level: take them from left to right, in the order they appear.\n" +
        "4. Last, do addition and subtraction. They are also one level: take them from left to right.\n\n" +
        "- **Same level, left to right:** \\(24 \\div 6 \\times 2\\) is \\(4 \\times 2 = 8\\), not \\(24 \\div 12 = 2\\). And \\(30 - 10 + 5\\) is 25, not 15.\n" +
        "- **Speed move:** when a division does not come out whole, do not write a decimal. Keep it as a fraction and finish the block: \\(14 \\div 35 \\times 10 = \\frac{14 \\times 10}{35} = 4\\).\n" +
        "- **Speed move:** with no division in the row, the last digit of the answer comes from the last digits alone. If only one option ends in that digit, it is the answer. **Where it stops:** a division anywhere in the row, or two options with the same last digit. Then work the row in full.\n" +
        "- A small x in the key ('B stands for x') is the times sign.",
      authoredExample: {
        prompt:
          "If ‘P’ stands for ‘+’, ‘Q’ for ‘\\(-\\)’, ‘R’ for ‘\\(\\times\\)’ and ‘S’ for ‘\\(\\div\\)’, what is the value of 50 S 5 P 7 R 3 Q 12?",
        steps: [
          "Put the signs in: \\(50 \\div 5 + 7 \\times 3 - 12\\).",
          "Division and multiplication first: \\(50 \\div 5 = 10\\) and \\(7 \\times 3 = 21\\).",
          "Then left to right: \\(10 + 21 - 12 = 19\\).",
        ],
        answer: "19",
      },
      selfCheckExample: {
        prompt:
          "If ‘K’ stands for ‘\\(\\times\\)’, ‘L’ for ‘\\(\\div\\)’, ‘M’ for ‘+’ and ‘N’ for ‘\\(-\\)’, what is the value of (63 L 9) K 4 M 18 L 6 N 5?",
        steps: [
          "Put the signs in: \\((63 \\div 9) \\times 4 + 18 \\div 6 - 5\\).",
          "Bracket first: \\(63 \\div 9 = 7\\), so the first block is \\(7 \\times 4 = 28\\).",
          "Next block: \\(18 \\div 6 = 3\\).",
          "Then \\(28 + 3 - 5 = 26\\).",
        ],
        answer: "26",
      },
      practiceSet: [
        { prompt: "Work out \\(36 \\div 4 \\times 3\\) in BODMAS order.", answer: "27", method: "Same level, left to right: \\(9 \\times 3\\)." },
        {
          prompt: "If ‘A’ stands for ‘\\(-\\)’, ‘B’ for ‘\\(\\times\\)’, ‘C’ for ‘+’ and ‘D’ for ‘\\(\\div\\)’, find the value of 30 C 18 D 6 A 4 B 2.",
          answer: "25",
          method: "\\(30 + 18 \\div 6 - 4 \\times 2 = 30 + 3 - 8\\).",
        },
        { prompt: "Work out \\(15 \\div 25 \\times 20\\).", answer: "12", method: "\\(\\frac{15 \\times 20}{25} = \\frac{300}{25}\\)." },
        {
          prompt: "If ‘X’ stands for ‘+’, ‘Y’ for ‘\\(\\div\\)’, ‘Z’ for ‘\\(\\times\\)’ and ‘W’ for ‘\\(-\\)’, find the value of 7 Z 8 W 48 Y 12 X 9.",
          answer: "61",
          method: "\\(7 \\times 8 - 48 \\div 12 + 9 = 56 - 4 + 9\\).",
        },
        { prompt: "Work out \\(45 - 15 + 6\\).", answer: "36", method: "Left to right: \\(30 + 6\\), not \\(45 - 21\\)." },
      ],
      pyqExampleId: "61bf3e33-6939-4788-9d6d-5c2983c35cb0",
      traps: [
        {
          title: "Multiplying before dividing every time",
          body:
            "Division and multiplication share one level. In \\(48 \\div 8 \\times 2\\), go left to right: \\(6 \\times 2 = 12\\). Multiplying first gives \\(48 \\div 16 = 3\\), which is wrong.",
        },
        {
          title: "Adding before subtracting",
          body:
            "Addition and subtraction also share one level. \\(20 - 8 + 2\\) is \\(12 + 2 = 14\\). Adding first gives \\(20 - 10 = 10\\), which is wrong.",
        },
        {
          title: "Turning a fraction into a rough decimal",
          body:
            "A division such as \\(9 \\div 12\\) in the middle of a block is often cancelled by the multiplication after it. Rounding it to 0.7 leaves an answer that matches no option. Keep it as a fraction until the block is done.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurmosu-signs",
      name: "Sign codes written in signs",
      intuition:
        "Here the key is written with the signs themselves: + means −, − means ×, and so on. Each sign in the printed row is replaced once, by the meaning the key gives it.",
      definition:
        "1. Write the key as a short list: printed sign, then the sign to use.\n" +
        "2. Rewrite the row under the printed one, sign under sign. Take each new sign from the printed row, never from the row you are writing.\n" +
        "3. Work out the new row in BODMAS order.\n\n" +
        "- All ten such rows in the bank use one key: + means −, − means ×, × means ÷ and ÷ means +. Still read the key every time, because the four signs can be paired in any way.\n" +
        "- **Speed move:** with that key, the printed row usually reads a − b ÷ c + d × e, which turns into \\(a \\times b + c - d \\div e\\). The printed × becomes a division, so d should divide evenly by e. If it does not, check that you read the key right.",
      authoredExample: {
        prompt:
          "If + means \\(\\times\\), \\(\\times\\) means \\(-\\), \\(-\\) means \\(\\div\\) and \\(\\div\\) means +, what is the value of \\(6 + 7 \\div 45 - 9 \\times 4\\)?",
        steps: [
          "The printed signs in order are +, \\(\\div\\), \\(-\\), \\(\\times\\).",
          "By the key they become \\(\\times\\), +, \\(\\div\\), \\(-\\): \\(6 \\times 7 + 45 \\div 9 - 4\\).",
          "Division and multiplication first: \\(42 + 5 - 4\\).",
          "Then left to right: 43.",
        ],
        answer: "43",
      },
      selfCheckExample: {
        prompt:
          "If \\(-\\) means +, + means \\(\\div\\), \\(\\div\\) means \\(\\times\\) and \\(\\times\\) means \\(-\\), what is the value of \\(12 - 56 + 8 \\times 3 \\div 5\\)?",
        steps: [
          "The printed signs \\(-\\), +, \\(\\times\\), \\(\\div\\) become +, \\(\\div\\), \\(-\\), \\(\\times\\).",
          "The row is \\(12 + 56 \\div 8 - 3 \\times 5\\).",
          "That is \\(12 + 7 - 15 = 4\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        {
          prompt: "If + means \\(-\\), \\(-\\) means \\(\\times\\), \\(\\times\\) means \\(\\div\\) and \\(\\div\\) means +, what is the value of \\(5 - 6 \\div 2\\)?",
          answer: "32",
          method: "The row becomes \\(5 \\times 6 + 2\\).",
        },
        {
          prompt: "If + means \\(-\\), \\(-\\) means \\(\\times\\), \\(\\times\\) means \\(\\div\\) and \\(\\div\\) means +, what is the value of \\(13 - 4 \\div 27 + 72 \\times 8\\)?",
          answer: "70",
          method: "\\(13 \\times 4 + 27 - 72 \\div 8 = 52 + 27 - 9\\).",
        },
        {
          prompt: "If \\(\\times\\) means +, + means \\(\\times\\), \\(\\div\\) means \\(-\\) and \\(-\\) means \\(\\div\\), what is the value of \\(9 + 6 \\div 40 - 8 \\times 3\\)?",
          answer: "52",
          method: "\\(9 \\times 6 - 40 \\div 8 + 3 = 54 - 5 + 3\\).",
        },
        {
          prompt: "If + means \\(\\div\\) and \\(\\div\\) means +, while \\(\\times\\) and \\(-\\) keep their meaning, what is the value of \\(64 + 8 \\div 5 \\times 3 - 6\\)?",
          answer: "17",
          method: "\\(64 \\div 8 + 5 \\times 3 - 6 = 8 + 15 - 6\\).",
        },
      ],
      pyqExampleId: "bc21c345-4e35-413d-913c-fbaa2b1dcbe6",
      traps: [
        {
          title: "Changing one sign two times",
          body:
            "Each printed sign changes once. If you turn + into \\(-\\) and then read that new \\(-\\) as \\(\\times\\), one sign has been changed twice. Take every sign from the printed question, not from your own new row.",
        },
        {
          title: "Using the key from the last question",
          body:
            "Most rows in the bank share one key, so it is easy to stop reading it. The stem can pair the signs another way, and one changed pair gives a different row. Read the key before every question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurmosu-unknown",
      name: "A ? on the right, or an option to test",
      intuition:
        "Two small twists on the same move. The ? can sit on the right side next to a coded sign, so you finish with a one-step equation. Or each option is a whole coded row, and you look for the one that gives the stated value.",
      definition:
        "1. **A ? on the right side:** rewrite BOTH sides, including the letter beside the ?. Work out the left side. Then undo the sign next to the ?: if the right side is ? + 20, take 20 away; if it is ? − 10, add 10 back.\n" +
        "2. **Which option gives N:** rewrite each option with the true signs and work it out. The answer is the option that gives exactly N.\n\n" +
        "- **Speed move:** if N is a whole number and an option has exactly one division that does not come out whole, that option cannot give N. Rule it out without finishing it.\n" +
        "- **Where it stops:** two such fractions can add up to a whole number (\\(7 \\div 2 + 9 \\div 2 = 8\\)), and a multiplication after the division can cancel it. Use the rule only when one term is a fraction and nothing cancels it.",
      authoredExample: {
        prompt:
          "If ‘A’ stands for ‘\\(\\times\\)’, ‘B’ for ‘+’, ‘C’ for ‘\\(\\div\\)’ and ‘D’ for ‘\\(-\\)’, what comes in place of ? in 48 C 6 B 9 A 3 = ? D 15?",
        steps: [
          "Rewrite both sides: \\(48 \\div 6 + 9 \\times 3 = ? - 15\\).",
          "Left side: \\(8 + 27 = 35\\).",
          "So \\(? - 15 = 35\\). Undo the subtraction by adding 15: \\(? = 50\\).",
        ],
        answer: "50",
      },
      selfCheckExample: {
        prompt:
          "If ‘P’ stands for ‘+’, ‘Q’ for ‘\\(-\\)’, ‘R’ for ‘\\(\\times\\)’ and ‘S’ for ‘\\(\\div\\)’, which row gives 30?",
        options: ["60 S 4 P 5 R 3", "60 R 4 Q 5 S 3", "60 S 4 Q 5 P 3", "60 Q 4 S 5 P 3"],
        steps: [
          "(A) \\(60 \\div 4 + 5 \\times 3 = 15 + 15 = 30\\).",
          "(B) \\(60 \\times 4 - 5 \\div 3\\): the only fraction is \\(5 \\div 3\\), so the value is not whole.",
          "(C) \\(60 \\div 4 - 5 + 3 = 13\\).",
          "(D) \\(60 - 4 \\div 5 + 3\\): again one fraction, \\(4 \\div 5\\), so not whole.",
        ],
        answer: "(A) 60 S 4 P 5 R 3",
      },
      practiceSet: [
        {
          prompt: "If ‘A’ stands for ‘+’, ‘B’ for ‘\\(\\times\\)’, ‘C’ for ‘\\(-\\)’ and ‘D’ for ‘\\(\\div\\)’, what comes in place of ? in 72 D 8 A 6 B 4 = ? A 10?",
          answer: "23",
          method: "\\(9 + 24 = 33 = ? + 10\\).",
        },
        {
          prompt: "If ‘L’ stands for ‘\\(\\div\\)’, ‘M’ for ‘\\(\\times\\)’, ‘N’ for ‘+’ and ‘O’ for ‘\\(-\\)’, what comes in place of ? in 15 M 4 O 36 L 9 = ? O 4?",
          answer: "60",
          method: "\\(60 - 4 = 56 = ? - 4\\).",
        },
        {
          prompt: "If ‘P’ stands for ‘\\(\\times\\)’, ‘Q’ for ‘\\(\\div\\)’, ‘R’ for ‘+’ and ‘S’ for ‘\\(-\\)’, does 81 Q 9 R 7 P 6 S 20 give 31?",
          answer: "Yes",
          method: "\\(81 \\div 9 + 7 \\times 6 - 20 = 9 + 42 - 20 = 31\\).",
        },
        {
          prompt: "Can \\(17 + 40 \\div 6 - 3\\) be a whole number?",
          answer: "No",
          method: "\\(40 \\div 6\\) is the only fraction and nothing cancels it. The value is about 20.67.",
        },
      ],
      pyqExampleId: "6ec5df79-2a06-4637-9a0b-cbef88cdf756",
      traps: [
        {
          title: "Leaving the code letter beside the ?",
          body:
            "In a right side such as ? C 20, the letter C is a coded sign too. Rewrite it with the key before you solve for ?, or you will undo the wrong operation.",
        },
        {
          title: "Undoing the sign the wrong way",
          body:
            "If the left side is 33 and the right side is ? \\(-\\) 10, then ? is 43: add back what was taken away. Taking 10 away again gives 23, which is wrong.",
        },
        {
          title: "Using the fraction rule on two fractions",
          body:
            "\\(5 \\div 2 + 7 \\div 2 = 6\\) is whole, though each part is a fraction. The rule that rules an option out works only when one term in the row is not whole.",
        },
      ],
    },
  ],
};
