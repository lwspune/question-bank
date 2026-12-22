import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RAL_ROWS_NOTE: SubtopicNote = {
  subtopicName: "Letter, Number and Symbol Rows",
  title: "Letter, Number and Symbol Rows",
  oneLineDefinition:
    "A printed row mixes letters, single-digit numbers and symbols, and the question either drops one kind and asks for a place, or counts items by what stands beside them.",
  whyItMatters:
    "Ten questions in the bank: four drop one kind of item and ask what stands in a place from one end, and six count the items with a given kind on each side. Nine are EASY and one is MODERATE. The row is long and the items look alike, so the marks go to students who label each item once and then count.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbralrw-dropped",
      name: "Dropping one kind, then finding a place",
      intuition:
        "When one kind of item is dropped, the others close up and the places shift. You do not have to rewrite the whole row: start at the end the question names, count only the items that survive, and stop when you reach the place asked.",
      definition:
        "1. Note what is dropped: letters (A to Z), numbers (0 to 9) or symbols (everything else, including signs such as \\(\\Omega\\), £, © and €).\n" +
        "2. Start from the end the stem names: 'from the right' means start at the right end.\n" +
        "3. Move inwards, skipping every dropped item and counting every kept one, until you reach the place asked.\n" +
        "- **Fast route:** for a place near one end, count from that end and stop early; for a place near the middle, rewrite the kept items once and use the rule from the earlier page, kth from the right is \\((n - k + 1)\\)th from the left.",
      authoredExample: {
        prompt:
          "Refer to the row (Left) 4 K # 7 P 2 & M 9 @ R 3 % T (Right). If all the numbers are dropped, which item will be fourth from the right?",
        steps: [
          "Start at the right end and skip numbers: T (1), % (2), skip 3, R (3), @ (4).",
          "Check by rewriting the kept items: K # P & M @ R % T. From the right: T, %, R, @.",
        ],
        answer: "@",
      },
      selfCheckExample: {
        prompt:
          "Refer to the row (Left) H 2 * Q 8 # 6 L & 1 W ? 4 (Right). If all the symbols are dropped, which item will be fifth from the left?",
        steps: [
          "Kept items from the left: H, 2, Q, 8, 6, L, 1, W, 4.",
          "Fifth from the left is 6.",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "In the row 3 A @ 5 B 7 # C, if all the letters are dropped, which item is second from the left?", answer: "@", method: "Kept: 3 @ 5 7 #." },
        { prompt: "In the row Z & 4 Y 9 * X, if all the numbers are dropped, which item is third from the right?", answer: "Y", method: "Kept: Z & Y * X. From the right: X, *, Y." },
        { prompt: "In a row of 12 items, which place from the left is the 5th from the right?", answer: "The 8th", method: "12 minus 5 plus 1 = 8." },
        { prompt: "In a row of letters, numbers and symbols, is © counted as a letter, a number or a symbol?", answer: "A symbol" },
      ],
      pyqExampleId: "f590fd82-a90d-439a-b345-209078022582",
      traps: [
        {
          title: "Counting from the end the question did not name",
          body:
            "Sixth from the right and sixth from the left are different items. Put your pen on the end the stem names before you begin, and count from there.",
        },
        {
          title: "Dropping the kind that should stay",
          body:
            "'If all the numbers are dropped' keeps the letters and the symbols. Read the dropped kind twice: removing letters when the stem said numbers gives a completely different row.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbralrw-neighbours",
      name: "Counting items by their neighbours",
      intuition:
        "A stem such as 'how many letters are each immediately preceded by a symbol and immediately followed by a symbol' asks for a three-item pattern: symbol, letter, symbol. Turn the row into a short code of its kinds, and the pattern stands out in one pass.",
      definition:
        "1. Under each item write its kind: L for a letter, N for a number, S for a symbol.\n" +
        "2. With counting from left to right, 'preceded by' is the item just to the LEFT and 'followed by' is the item just to the RIGHT.\n" +
        "3. Write the pattern the stem asks for as three codes, for example S L S, and count how many times the middle item fits.\n" +
        "4. The first item has nothing before it and the last has nothing after it, so neither can ever count.\n" +
        "- **Fast route:** only the items of the middle kind can count, so look at each of those alone and check its two neighbours. Safe for every stem of this kind; just never skip the end items' missing neighbour.",
      authoredExample: {
        prompt:
          "Refer to the row (Left) A # 3 % K * 7 @ P 5 & Q 2 % (Right). How many numbers are each immediately preceded by a symbol and immediately followed by a symbol?",
        steps: [
          "The pattern is S N S. The numbers are 3, 7, 5 and 2.",
          "3 sits between # and %: S N S, it counts.",
          "7 sits between * and @: it counts.",
          "5 has P before it and 2 has Q before it: letters, so neither counts.",
        ],
        answer: "Two",
      },
      selfCheckExample: {
        prompt:
          "Refer to the row (Left) M & D 4 * R 8 T # 6 F @ K 1 (Right). How many letters are each immediately preceded by a symbol and immediately followed by a number?",
        steps: [
          "The pattern is S L N. The letters are M, D, R, T, F and K.",
          "M is first, so it has nothing before it. D sits between & and 4: it counts. R sits between * and 8: it counts.",
          "T has 8 before it, F has 6 before it: no. K sits between @ and 1: it counts.",
        ],
        answer: "Three",
      },
      practiceSet: [
        { prompt: "In the row P 3 # Q, which item is immediately followed by #?", answer: "3" },
        { prompt: "In the row & B % C 4 D @, how many letters are each immediately preceded by a symbol and immediately followed by a symbol?", answer: "One (B)", method: "C is followed by 4 and D is preceded by 4." },
        { prompt: "In the row 5 * 6 # 7 ? 8, how many symbols are each immediately preceded by a number and immediately followed by a number?", answer: "Three", method: "*, # and ? each sit between two numbers." },
        { prompt: "Can the first item of a row be 'immediately preceded' by anything?", answer: "No. Nothing stands before the first item." },
      ],
      pyqExampleId: "9b906940-da2f-45ae-a190-4d583e8da63d",
      traps: [
        {
          title: "Swapping 'preceded' and 'followed'",
          body:
            "When counting runs from left to right, 'preceded by' means the item on the left. Reading it as the item on the right checks the pattern backwards, and S L N becomes N L S.",
        },
        {
          title: "Counting an end item",
          body:
            "The last item of a row is never 'immediately followed' by anything. A letter at the right end after a symbol looks like a fit, but it fails the second half of the test.",
        },
        {
          title: "Counting the neighbours instead of the items asked",
          body:
            "The answer counts the middle kind only. In 7 # 8 % 9 two symbols sit between numbers, so 'how many symbols are each preceded and followed by a number' is 2, not the 3 numbers around them.",
        },
      ],
    },
  ],
};
