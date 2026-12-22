import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RSE_BLANKS_NOTE: SubtopicNote = {
  subtopicName: "Letter Series with Blanks",
  title: "Letter Series with Blanks",
  oneLineDefinition:
    "Cut the row of letters and blanks into equal groups, find what every group shares or how each group changes, and read the missing letters off left to right.",
  whyItMatters:
    "Thirteen questions, and eleven of them are MODERATE, which makes this the slowest page of letter work in the chapter. Six repeat one fixed block of letters. In the other seven every group changes by a rule: one letter steps along the alphabet, the group turns round by one place, or each letter is written once more than before.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrsebl-block",
      name: "Finding the block that repeats",
      intuition:
        "A row like a b _ b a a b x b _ looks like noise until you see that it is one short word written again and again. Find the length of that word and the blanks fill themselves, column by column.",
      definition:
        "1. **Count every place**, blanks included.\n" +
        "2. **Try a block length that divides the count:** 20 places suggests blocks of 4 or 5, 16 suggests 4, 15 suggests 3 or 5, 12 suggests 3, 4 or 6.\n" +
        "3. **Write the row in groups of that length**, one group under another. In each column every printed letter must be the same; if two printed letters in one column differ, try another length.\n" +
        "4. **Fill each blank from its column.**\n" +
        "5. **Read the answer left to right along the whole row**, not group by group out of order.\n\n" +
        "**Fast route:** after finding the block, compare only the blanks where the options differ.",
      authoredExample: {
        prompt: "Fill the blanks: c _ d d c a _ d c _ d d _ a d d",
        steps: [
          "There are 16 places, so try groups of 4: c _ d d | c a _ d | c _ d d | _ a d d.",
          "The columns read c, a, d, d with no clash, so the block is cadd.",
          "The blanks, left to right, are a, d, a and c.",
        ],
        answer: "adac",
      },
      selfCheckExample: {
        prompt: "Fill the blanks: p q _ r p _ q r _ q q _",
        steps: [
          "There are 12 places. Groups of 4: p q _ r | p _ q r | _ q q _.",
          "The block is pqqr, so the blanks are q, q, p and r.",
        ],
        answer: "qqpr",
      },
      practiceSet: [
        { prompt: "Fill the blanks: x y _ x y z _ y z", answer: "zx", method: "Nine places, block xyz written three times." },
        { prompt: "Fill the blanks: m n _ m n o _ n o m _ o", answer: "omn", method: "Twelve places, block mno written four times." },
        { prompt: "How many letters long is the repeating block in a b b c a b b c a b b c?", answer: "4", method: "The block abbc is written three times." },
        { prompt: "Fill the blanks: d _ f d e _ d e f", answer: "ef", method: "Block def written three times." },
      ],
      pyqExampleId: "ae0298aa-2d0d-42bf-8ddb-2a7de7d0c83f",
      traps: [
        {
          title: "Reading the answer in the wrong order",
          body:
            "The answer lists the blanks in the order they appear from the left of the whole row. Filling group one, then jumping to whichever group looks easiest, scrambles the order, and the scrambled order is usually printed as an option.",
        },
        {
          title: "Trying a block length that does not divide the count",
          body:
            "With 15 places a block of 4 leaves a broken group at the end. Try the lengths that divide the count first (3 or 5 here); only when none of them fits look for a block that changes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsebl-changing",
      name: "Groups that change by a rule",
      intuition:
        "Sometimes no single block fits, yet the row still falls into groups of the same size, or groups that grow. Then the groups are cousins, not twins: most of each group stays put and one thing moves on in a steady way.",
      definition:
        "- **One place steps along the alphabet:** BOAT, DOAT, FOAT: the first letter moves 2 each time while the rest stays.\n" +
        "- **The group turns round:** klmn, lmnk, mnkl: the first letter goes to the back each time. An odd letter that moves one place along a row of a's (baaa, abaa, aaba) is the same rule.\n" +
        "- **The step inside a group changes:** ABCD, CCCC, EDCB: forward 1, then still, then back 1.\n" +
        "- **Each letter is written once more:** xyz, xxyyzz, xxxyyyzzz. The groups grow, so count 3, 6, 9 places, not equal groups.\n" +
        "- **Method:** split the row into groups, mark what stays the same, find the one change, carry it on, then fill the blanks.",
      authoredExample: {
        prompt: "Fill the blanks: B O A T _ O A T F O _ T H O A _",
        steps: [
          "16 places: groups of 4 give B O A T | _ O A T | F O _ T | H O A _.",
          "OAT stays; the first letters are B, ?, F, H, which are 2, ?, 6, 8. The gap is 4, D.",
          "So the groups are BOAT, DOAT, FOAT, HOAT, and the blanks are D, A, T.",
        ],
        answer: "DAT",
      },
      selfCheckExample: {
        prompt: "Fill the blanks: k l m n l m _ k m n k _ n k l _",
        steps: [
          "Groups of 4: klmn | lm_k | mnk_ | nkl_.",
          "Each group is the one before with its first letter moved to the back: klmn, lmnk, mnkl, nklm.",
          "The blanks are n, l and m.",
        ],
        answer: "nlm",
      },
      practiceSet: [
        { prompt: "Fill the blank: p q p p q q p p p q q _", answer: "q", method: "The groups are pq, ppqq, pppqqq: each letter is written once more each time." },
        { prompt: "Fill the blank: R A T E S A T E T A T E _ A T E", answer: "U", method: "The groups are RATE, SATE, TATE, so the first letter moves 1 each time and the next is U." },
        { prompt: "What comes next: baaa, abaa, aaba, ?", answer: "aaab", method: "The b moves one place to the right each time." },
        { prompt: "Fill the blanks: A C E G B D F _ C E G _", answer: "HI", method: "Groups ACEG, BDFH, CEGI: the step inside is 2 and the first letter moves 1." },
      ],
      pyqExampleId: "1beb6440-6457-4aab-afce-7a980c595cf2",
      traps: [
        {
          title: "Forcing one fixed block onto changing groups",
          body:
            "If two printed letters in the same column clash for every block length, the groups are not copies. Look for the one place that changes from group to group instead of trying more lengths.",
        },
        {
          title: "Turning the group the wrong way",
          body:
            "From pqrs to qrsp the first letter goes to the back. Carrying it on the other way gives spqr, which is a different group. Check the turn on two pairs of groups before you continue it.",
        },
      ],
    },
  ],
};
