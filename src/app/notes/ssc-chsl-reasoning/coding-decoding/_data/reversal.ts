import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RCD_REVERSAL_NOTE: SubtopicNote = {
  subtopicName: "Reversal and Opposite Letters",
  title: "Reversal and Opposite Letters",
  oneLineDefinition:
    "The word is written backwards or rearranged, often before a shift, or its letters are turned into reverse places (Z = 1, A = 26) or into a sum.",
  whyItMatters:
    "Nine questions in the bank, one from the 2024 shifts and eight from the 2025 shifts; 1 EASY, 7 MODERATE and 1 HARD, so this is the slowest page of the chapter. Four write the word backwards and then shift, three use reverse places or sums, and two only reverse or rearrange the letters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrcdre-reverse",
      name: "Writing backwards and rearranging",
      intuition:
        "Before counting any shift, look at the letters. If the code uses exactly the letters of the word, nothing moved in the alphabet: only the order changed.",
      definition:
        "- **Check the letters first.** Same letters as the word means a rearrangement, not a shift.\n" +
        "- **Try the common orders** in turn: the whole word backwards, each half backwards, neighbouring pairs swapped.\n" +
        "- **If none fits**, number the word's letters 1, 2, 3 and so on, and write down which number stands in each place of the code (for example 3, 4, 1, 2, 5, 6). Apply that order to the new word.\n" +
        "- Fast route: a code that is the whole word backwards can be read straight off. Check the new word's last letter against the options' first letter.",
      authoredExample: {
        prompt: "In a certain code language, 'GARDEN' is coded as 'RAGNED'. What is the code for 'MARKET'?",
        steps: [
          "RAGNED uses the same letters as GARDEN, so this is a rearrangement.",
          "GAR is written RAG and DEN is written NED: each half is reversed.",
          "MARKET: MAR becomes RAM and KET becomes TEK, giving RAMTEK.",
        ],
        answer: "RAMTEK",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'PLANET' is coded as 'LPNATE'. How is 'SILVER' coded?",
        steps: [
          "Same letters again. Split PLANET into pairs: PL, AN, ET become LP, NA, TE.",
          "So each pair of neighbouring letters is swapped.",
          "SILVER: SI to IS, LV to VL, ER to RE, giving ISVLRE.",
        ],
        answer: "ISVLRE",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'STREAM' is coded as 'MAERTS'. What is the code for 'BRIDGE'?",
          answer: "EGDIRB",
          method: "The whole word is written backwards.",
        },
        {
          prompt: "In a certain code language, 'CANDLE' is coded as 'NDCALE'. What is the code for 'BUTTER'?",
          answer: "TTBUER",
          method: "The code takes letters 3, 4, 1, 2, 5, 6 of the word.",
        },
        {
          prompt: "In a certain code language, 'FLOWER' is coded as 'WOLFRE'. What is the code for 'GLOBAL'?",
          answer: "BOLGLA",
          method: "The first four letters are reversed, then the last two: GLOB to BOLG, AL to LA.",
        },
      ],
      pyqExampleId: "946489c4-7ef1-4347-8d7f-4e67aba78bb9",
      traps: [
        {
          title: "Counting shifts on a rearranged word",
          body:
            "If 'GARDEN' is 'RAGNED', comparing G with R gives a move of +11 that fits nothing. A code with the same letters as the word is a reordering; look for the order, not a move.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrcdre-combined",
      name: "Write backwards, then shift",
      intuition:
        "When no single move fits the first letter, the word may have been turned round first. Compare the code with the word written backwards, and the moves often become simple.",
      definition:
        "- **Test the plain shift first.** If the moves from the word to the code look random, write the word backwards and compare again.\n" +
        "- **Find the moves** from the reversed word to the code, place by place, and look for their shape (all the same, or two taking turns).\n" +
        "- **Check** on the second example, then reverse the new word and apply the same moves in the same order.\n" +
        "- **Watch for part reversals**: sometimes only the middle letters are reversed while the first and last stay in place, each with its own move.\n" +
        "- Fast route: the code's first letter comes from the word's last letter. Work that one letter out and drop the options that do not start with it.",
      authoredExample: {
        prompt: "In a certain code language, 'LAMP' is coded as 'QNBM'. What is the code for 'DESK'?",
        steps: [
          "L to Q is +5 but A to N is +13, so no single move fits. LAMP backwards is PMAL.",
          "PMAL to QNBM: P + 1 = Q, M + 1 = N, A + 1 = B, L + 1 = M. Every move is +1.",
          "DESK backwards is KSED, and +1 on each letter gives LTFE.",
        ],
        answer: "LTFE",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'CLOUD' is coded as 'GWRNF'. How is 'STORM' coded?",
        steps: [
          "CLOUD backwards is DUOLC. D + 3 = G, U + 2 = W, O + 3 = R, L + 2 = N, C + 3 = F: the moves are +3, +2, +3, +2, +3.",
          "STORM backwards is MROTS.",
          "M + 3 = P, R + 2 = T, O + 3 = R, T + 2 = V, S + 3 = V, giving PTRVV.",
        ],
        answer: "PTRVV",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, a word is written backwards and then every letter moves one place forward. How is 'MILK' written?",
          answer: "LMJN",
          method: "MILK backwards is KLIM; +1 gives LMJN.",
        },
        {
          prompt: "In a certain code language, 'BEND' is coded as 'CMDA'. What is the code for 'HOPE'?",
          answer: "DONG",
          method: "Write the word backwards (EPOH) and move every letter back 1.",
        },
        {
          prompt: "In a certain code language, 'BRICK' is coded as 'LDJSC'. What is the code for 'BOAT'?",
          answer: "UBPC",
          method: "Write the word backwards (TAOB) and move every letter forward 1.",
        },
      ],
      pyqExampleId: "ff11742f-b4de-438f-839e-4bf398d54940",
      traps: [
        {
          title: "Shifting first and reversing after",
          body:
            "With moves that take turns, such as +3, +2, +3, the order matters: the first move goes on the reversed word's first letter, which is the original word's last letter. Shift the word before reversing it and the moves land on the wrong letters.",
        },
        {
          title: "Missing a part reversal",
          body:
            "If the first and last letters of the code fit a move but the middle does not, try reversing only the middle letters. The ends may each keep their own move.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrcdre-opposite",
      name: "Opposite letters and reverse places",
      intuition:
        "Count the alphabet from the other end and Z becomes 1, A becomes 26. A letter and its opposite always add to 27, so one subtraction turns a forward place into a reverse place.",
      definition:
        "- **Reverse place** of a letter = 27 minus its forward place. E (5) has reverse place 22; T (20) has reverse place 7.\n" +
        "- **Opposite letter**: the letter at the same place from the other end. The pairs are A and Z, B and Y, C and X, D and W, E and V, F and U, G and T, H and S, I and R, J and Q, K and P, L and O, M and N.\n" +
        "- **Digit codes** written as one long number are the places of the letters put side by side, so read them in groups: 2518923 is 25, 18, 9, 23.\n" +
        "- **Sum codes**: add the letters' places (forward first, then reverse), compare the total with the code, and find the fixed change (plus a number, minus a number, times a number). It must be the same change for every example.\n" +
        "- Fast route: learn the 13 opposite pairs as a list. Then a reverse place needs no counting at all.",
      formula: {
        label: "Reverse place and opposite letter",
        latex: "\\text{reverse place} = 27 - n, \\qquad n + \\text{place of opposite} = 27",
      },
      authoredExample: {
        prompt:
          "In a certain code language, each letter is written as its place counted from Z (Z = 1, A = 26), and 'BELT' is coded as '2522157'. What is the code for 'RUN'?",
        steps: [
          "Check BELT: \\(27 - 2 = 25\\), \\(27 - 5 = 22\\), \\(27 - 12 = 15\\), \\(27 - 20 = 7\\), giving 25, 22, 15, 7.",
          "RUN: \\(27 - 18 = 9\\), \\(27 - 21 = 6\\), \\(27 - 14 = 13\\).",
          "So RUN is coded as 9613.",
        ],
        answer: "9613",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'COLD' is coded as '68' and 'MILD' is coded as '76'. What is the code for 'WARM'?",
        steps: [
          "Forward places: COLD is \\(3 + 15 + 12 + 4 = 34\\) and MILD is \\(13 + 9 + 12 + 4 = 38\\).",
          "\\(68 = 2 \\times 34\\) and \\(76 = 2 \\times 38\\), so the code is twice the sum. (Adding 34 fits the first but gives 72 for the second.)",
          "WARM: \\(23 + 1 + 18 + 13 = 55\\), and \\(2 \\times 55 = 110\\).",
        ],
        answer: "110",
      },
      practiceSet: [
        {
          prompt: "Which letter is the opposite of K in the English alphabet?",
          answer: "P",
          method: "K is 11, and \\(27 - 11 = 16\\), which is P.",
        },
        {
          prompt: "In a certain code language, each letter is written as its opposite letter, so A is written as Z and B as Y. How is 'GIFT' written?",
          answer: "TRUG",
          method: "G and T, I and R, F and U, T and G are opposite pairs.",
        },
        {
          prompt: "In a certain code language, 'ACE' is coded as '9' and 'BAD' is coded as '7'. What is the code for 'FED'?",
          answer: "15",
          method: "The code is the sum of forward places: \\(6 + 5 + 4\\).",
        },
        {
          prompt: "In a certain code language, each letter is written as its place counted from Z (Z = 1, A = 26). What is the code for 'ZOO'?",
          answer: "11212",
          method: "Z is 1 and O is \\(27 - 15 = 12\\), giving 1, 12, 12.",
        },
      ],
      pyqExampleId: "8b458152-109b-4aee-89c7-8b557aa26c6a",
      traps: [
        {
          title: "Using 26 instead of 27",
          body:
            "A letter and its opposite add to 27, not 26: M is 13 and N is 14. Using 26 shifts every reverse place by one and lands on a neighbouring option.",
        },
        {
          title: "Trying only forward places for a sum",
          body:
            "If the forward sums do not give a steady change across the examples, add the reverse places instead. Several SSC sum codes are built on Z = 1.",
        },
        {
          title: "Reading a long digit code one digit at a time",
          body:
            "In a code like 2522157, the letters are 25, 22, 15 and 7. Split the digits so that every group is 1 to 26 and the number of groups equals the number of letters.",
        },
      ],
    },
  ],
};
