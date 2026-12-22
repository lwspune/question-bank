import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RMO_SWAPS_NOTE: SubtopicNote = {
  subtopicName: "Interchanging Signs and Numbers",
  title: "Interchanging Signs and Numbers",
  oneLineDefinition:
    "Two pairs of signs, or two numbers, trade places in the row. Make the swap exactly as the stem says, then work out the row in BODMAS order.",
  whyItMatters:
    "Twenty questions in the bank. Sixteen interchange two pairs of signs and ask for the value, all EASY: thirteen swap + with − and × with ÷, and three pair the signs across the BODMAS levels. The other four, all MODERATE, ask which two numbers to interchange so that an equation becomes true.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurmosw-standard",
      name: "Swapping + with − and × with ÷",
      intuition:
        "An interchange works in both directions. If + and − are interchanged, every + in the row becomes − and every − becomes +. The numbers and their order do not move.",
      definition:
        "1. Read the two pairs in the stem.\n" +
        "2. Rewrite the row: each sign of a pair becomes its partner. Signs in neither pair stay as they are.\n" +
        "3. Work out the new row in BODMAS order.\n\n" +
        "- **Speed move:** with + and − swapped and × and ÷ swapped, no sign changes level. Every block of multiplying and dividing stays a block, only flipped inside, so you can read the blocks straight off the printed row: a printed \\(1428 \\times 14\\) is really \\(1428 \\div 14\\).\n" +
        "- **Where it stops:** when the stem pairs a sign with one from the other level (+ with \\(\\times\\), say), the blocks change. That is the next concept.",
      authoredExample: {
        prompt:
          "If + and \\(-\\) are interchanged and \\(\\times\\) and \\(\\div\\) are interchanged, what is the value of \\(36 \\times 4 - 7 \\div 8 + 11\\)?",
        steps: [
          "Swap each sign for its partner: \\(36 \\div 4 + 7 \\times 8 - 11\\).",
          "Blocks first: \\(36 \\div 4 = 9\\) and \\(7 \\times 8 = 56\\).",
          "Then left to right: \\(9 + 56 - 11 = 54\\).",
        ],
        answer: "54",
      },
      selfCheckExample: {
        prompt:
          "If + and \\(-\\) are interchanged and \\(\\times\\) and \\(\\div\\) are interchanged, what is the value of \\(975 \\times 25 - 6 \\div 12 + 4\\)?",
        steps: [
          "After the swap: \\(975 \\div 25 + 6 \\times 12 - 4\\).",
          "\\(975 \\div 25 = 39\\) and \\(6 \\times 12 = 72\\).",
          "\\(39 + 72 - 4 = 107\\).",
        ],
        answer: "107",
      },
      practiceSet: [
        {
          prompt: "If + and \\(-\\) are interchanged and \\(\\times\\) and \\(\\div\\) are interchanged, what is the value of \\(18 \\times 3 + 2\\)?",
          answer: "4",
          method: "The row becomes \\(18 \\div 3 - 2\\).",
        },
        {
          prompt: "If + and \\(-\\) are interchanged and \\(\\times\\) and \\(\\div\\) are interchanged, what is the value of \\(56 \\div 3 - 19 + 90 \\times 6\\)?",
          answer: "172",
          method: "\\(56 \\times 3 + 19 - 90 \\div 6 = 168 + 19 - 15\\).",
        },
        {
          prompt: "If + and \\(-\\) are interchanged and \\(\\times\\) and \\(\\div\\) are interchanged, what is the value of \\(25 - 4 \\div 6 \\times 3 + 9\\)?",
          answer: "24",
          method: "\\(25 + 4 \\times 6 \\div 3 - 9 = 25 + 8 - 9\\).",
        },
        {
          prompt: "If + and \\(-\\) are interchanged and \\(\\times\\) and \\(\\div\\) are interchanged, what is the value of \\(1428 \\times 14 - 30 \\div 3 + 50\\)?",
          answer: "142",
          method: "\\(1428 \\div 14 + 30 \\times 3 - 50 = 102 + 90 - 50\\).",
        },
      ],
      pyqExampleId: "4a7bad52-c5ef-4ea8-b06a-873e23d0e6ce",
      traps: [
        {
          title: "Changing only the first sign of each pair",
          body:
            "If + and \\(-\\) are interchanged, every \\(-\\) in the row becomes + as well. Changing only the + signs does half of the swap and gives a different value.",
        },
        {
          title: "Working out the printed row first",
          body:
            "The value of the printed row is no help: the swap changes which numbers are multiplied, divided, added and taken away. Rewrite the row first, then calculate once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurmosw-cross",
      name: "Pairs that cross the BODMAS levels",
      intuition:
        "Some stems pair + with \\(\\times\\), or + with \\(\\div\\). Then a sign jumps to the other level of BODMAS, and the row splits into new blocks.",
      definition:
        "1. Copy the two pairs exactly as printed. '+ and \\(\\div\\) are interchanged, \\(-\\) and \\(\\times\\) are interchanged' is not the usual pair.\n" +
        "2. Rewrite every sign by its partner.\n" +
        "3. Find the new blocks of \\(\\times\\) and \\(\\div\\) in the NEW row and work them first, left to right. Then do + and \\(-\\) left to right.\n\n" +
        "- In the bank, three rows did this: two paired + with \\(\\div\\) and \\(-\\) with \\(\\times\\), and one paired + with \\(\\times\\) and \\(-\\) with \\(\\div\\).\n" +
        "- **Speed move:** before you look at the row, read the second sign of each pair in the stem. A student who sees '+ and' and assumes \\(-\\) rewrites the whole row wrongly.",
      authoredExample: {
        prompt:
          "If + and \\(\\times\\) are interchanged and \\(-\\) and \\(\\div\\) are interchanged, what is the value of \\(9 + 4 \\div 30 - 6 \\times 5\\)?",
        steps: [
          "The pairs are + with \\(\\times\\) and \\(-\\) with \\(\\div\\).",
          "Rewrite: \\(9 \\times 4 - 30 \\div 6 + 5\\).",
          "The new blocks: \\(9 \\times 4 = 36\\) and \\(30 \\div 6 = 5\\).",
          "Then \\(36 - 5 + 5 = 36\\).",
        ],
        answer: "36",
      },
      selfCheckExample: {
        prompt:
          "If + and \\(\\div\\) are interchanged and \\(-\\) and \\(\\times\\) are interchanged, what is the value of \\(20 - 3 + 4 \\div 18 \\times 5\\)?",
        steps: [
          "Rewrite: \\(20 \\times 3 \\div 4 + 18 - 5\\).",
          "The block \\(20 \\times 3 \\div 4\\) is \\(60 \\div 4 = 15\\).",
          "Then \\(15 + 18 - 5 = 28\\).",
        ],
        answer: "28",
      },
      practiceSet: [
        {
          prompt: "If + and \\(\\times\\) are interchanged, what is the value of \\(7 + 3\\)?",
          answer: "21",
          method: "The row becomes \\(7 \\times 3\\).",
        },
        {
          prompt: "If + and \\(\\div\\) are interchanged and \\(-\\) and \\(\\times\\) are interchanged, what is the value of \\(84 + 7 - 5 \\div 11 \\times 2\\)?",
          answer: "69",
          method: "\\(84 \\div 7 \\times 5 + 11 - 2 = 60 + 11 - 2\\).",
        },
        {
          prompt: "If + and \\(\\times\\) are interchanged and \\(-\\) and \\(\\div\\) are interchanged, what is the value of \\(12 + 5 \\div 48 - 8 \\times 3\\)?",
          answer: "57",
          method: "\\(12 \\times 5 - 48 \\div 8 + 3 = 60 - 6 + 3\\).",
        },
        {
          prompt: "If \\(-\\) and \\(\\times\\) are interchanged, while + and \\(\\div\\) keep their meaning, what is the value of \\(6 - 7 \\times 2 + 10\\)?",
          answer: "50",
          method: "\\(6 \\times 7 - 2 + 10 = 42 - 2 + 10\\).",
        },
      ],
      pyqExampleId: "c7f45ba0-681c-47fa-9c40-6827ae71871d",
      traps: [
        {
          title: "Assuming the usual pairs",
          body:
            "A stem can pair + with \\(\\div\\) instead of with \\(-\\). Swapping + with \\(-\\) out of habit builds a different row with a different value. Read both pairs before you rewrite.",
        },
        {
          title: "Doing the printed products first",
          body:
            "Once + has become \\(\\times\\), the numbers beside it form a new product, and a printed \\(\\times\\) may now be a subtraction. Find the blocks in the rewritten row, never in the printed one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurmosw-numbers",
      name: "Which two numbers to interchange",
      intuition:
        "Here the signs stay put and two numbers trade places. Work out the left side as printed: the gap between it and the right side shows how much the swap has to change.",
      definition:
        "1. Work out the left side as printed and note the gap to the right side.\n" +
        "2. Take each option in turn: put the two numbers in each other's places, keep every sign and bracket, and work out the row.\n" +
        "3. The answer is the option that makes the left side equal the right side exactly.\n\n" +
        "- Swap whole numbers, never their digits.\n" +
        "- **Speed move, no change at all:** swapping two numbers that are both plain added terms, or two factors of the same product, leaves the value as it was. Such an option is out at once.\n" +
        "- **Speed move, the size of the change:** swapping p and q in \\(a \\times p - b \\times q\\) changes the value by \\((a + b)(q - p)\\); in \\(a \\times p + b \\times q\\) it changes by \\((a - b)(q - p)\\). Compare that with the gap.\n" +
        "- **Where it stops:** the second rule holds only when each swapped number is a plain multiplier in its own product. A number that divides, or sits inside a bracket with other signs, changes the value in another way: work that option in full.",
      formula: {
        label: "Change when p and q are swapped",
        latex: "a \\times p - b \\times q \\;\\rightarrow\\; a \\times q - b \\times p: \\quad \\text{change} = (a + b)(q - p)",
      },
      authoredExample: {
        prompt:
          "Which two numbers should be interchanged to make the equation correct? \\(8 \\times 3 + 36 \\div 4 - 5 \\times 2 = 34\\). Options: 3 and 2, 8 and 5, 4 and 2, 3 and 4.",
        steps: [
          "As printed: \\(24 + 9 - 10 = 23\\). The swap must add 11.",
          "3 and 2: \\(8 \\times 2 + 36 \\div 4 - 5 \\times 3 = 16 + 9 - 15 = 10\\). No.",
          "8 and 5: \\(5 \\times 3 + 9 - 8 \\times 2 = 15 + 9 - 16 = 8\\). No.",
          "4 and 2: \\(24 + 36 \\div 2 - 5 \\times 4 = 24 + 18 - 20 = 22\\). No.",
          "3 and 4: \\(8 \\times 4 + 36 \\div 3 - 5 \\times 2 = 32 + 12 - 10 = 34\\). Correct.",
        ],
        answer: "3 and 4",
      },
      selfCheckExample: {
        prompt:
          "Which two numbers should be interchanged to make the equation correct? \\(45 \\div 9 + 6 \\times 4 - 3 \\times 7 = 15\\).",
        options: ["4 and 7", "6 and 7", "9 and 3", "4 and 3"],
        steps: [
          "As printed: \\(5 + 24 - 21 = 8\\). The swap must add 7.",
          "(A) \\(5 + 6 \\times 7 - 3 \\times 4 = 5 + 42 - 12 = 35\\).",
          "(B) \\(5 + 7 \\times 4 - 3 \\times 6 = 5 + 28 - 18 = 15\\). Correct.",
          "(C) \\(45 \\div 3 + 24 - 9 \\times 7 = 15 + 24 - 63 = -24\\).",
          "(D) \\(5 + 6 \\times 3 - 4 \\times 7 = 5 + 18 - 28 = -5\\).",
        ],
        answer: "(B) 6 and 7",
      },
      practiceSet: [
        {
          prompt: "In \\(12 + 5 + 9 = 26\\), does interchanging 12 and 9 change the value of the left side?",
          answer: "No",
          method: "Both are plain added numbers, so their order does not matter.",
        },
        {
          prompt: "Which interchange makes \\(7 \\times 3 + 2 \\times 9 = 41\\) correct: 3 and 9, or 3 and 2?",
          answer: "3 and 2",
          method: "\\(7 \\times 2 + 3 \\times 9 = 14 + 27 = 41\\). The other gives \\(63 + 6 = 69\\).",
        },
        {
          prompt: "Which interchange makes \\(40 \\div 8 + 6 \\times 2 = 68\\) correct: 8 and 2, or 2 and 6?",
          answer: "8 and 2",
          method: "\\(40 \\div 2 + 6 \\times 8 = 20 + 48\\). Swapping 2 and 6 keeps the product 12, so the value stays 17.",
        },
        {
          prompt: "By how much does the value of \\(5 \\times 4 - 2 \\times 9\\) change when 4 and 9 are interchanged?",
          answer: "It rises by 35, from 2 to 37",
          method: "\\((5 + 2)(9 - 4) = 35\\), or directly \\(45 - 8 = 37\\).",
        },
      ],
      pyqExampleId: "8eb42938-d260-4cd9-b812-89fa8e46b53d",
      traps: [
        {
          title: "Swapping digits instead of numbers",
          body:
            "To interchange 36 and 21, move the whole number 36 to where 21 stood and 21 to where 36 stood. Moving single digits, such as the 3 and the 1, is not the swap the stem asks for.",
        },
        {
          title: "Moving a sign along with its number",
          body:
            "Only the two numbers trade places. Every sign and bracket stays exactly where it was printed, so a number that was subtracted in one place can end up multiplied in its new place.",
        },
        {
          title: "Testing a swap inside one product",
          body:
            "\\(6 \\times 2\\) and \\(2 \\times 6\\) are equal. An option that swaps two factors of the same product never changes the value, so it can never be the answer when the printed row is wrong.",
        },
        {
          title: "Taking a value close to the target",
          body:
            "A swap must make the left side equal the right side exactly. A value one or two away means that option is wrong, not that you made a small slip: check the other options.",
        },
      ],
    },
  ],
};
