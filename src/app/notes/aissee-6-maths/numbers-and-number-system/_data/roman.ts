import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_NN_ROMAN_NOTE: SubtopicNote = {
  subtopicName: "Roman Numerals",
  title: "Roman Numerals",
  oneLineDefinition:
    "Roman numerals use seven letters; a letter after a bigger or equal letter is added, and a smaller letter placed before a bigger one is taken away.",
  whyItMatters:
    "Ten questions, seven EASY and three MODERATE, and every paper in the bank has at least one. Five ask you to read or write a Roman numeral or spot a wrong one, and five add or subtract Roman numerals and give the answer in Roman numerals.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6nnro-read",
      name: "Reading and writing Roman numerals",
      intuition:
        "Roman numerals are built by adding letters: VII is 5 + 1 + 1. A smaller letter placed just before a bigger one is taken away instead: IX is 10 − 1. To write a number, split it into hundreds, tens and ones, and write each part on its own.",
      definition:
        "- A letter **after** a bigger or equal letter is **added**: LX = 60, XX = 20.\n" +
        "- A letter **before** a bigger letter is **taken away**. Only six such pairs are used: **IV 4, IX 9, XL 40, XC 90, CD 400, CM 900**.\n" +
        "- I can be taken away only from V and X; X only from L and C; C only from D and M. So 99 is XCIX, never IC.\n" +
        "- I, X, C and M may be written **at most three times** in a row; **V, L and D are never repeated** (VV would just be X).\n" +
        "- To write a number, split it by place: 278 = 200 + 70 + 8 = CC + LXX + VIII = CCLXXVIII.",
      table: {
        columns: ["Letter", "Value"],
        rows: [
          { cells: ["I", "1"] },
          { cells: ["V", "5"] },
          { cells: ["X", "10"] },
          { cells: ["L", "50"] },
          { cells: ["C", "100"] },
          { cells: ["D", "500"] },
          { cells: ["M", "1000"] },
        ],
        caption: "The six taking-away pairs: IV 4, IX 9, XL 40, XC 90, CD 400, CM 900.",
      },
      selfCheckExample: {
        prompt: "Write 299 in Roman numerals.",
        steps: ["299 = 200 + 90 + 9 = CC + XC + IX."],
        answer: "CCXCIX",
      },
      practiceSet: [
        { prompt: "Write 94 in Roman numerals.", answer: "XC + IV = XCIV" },
        { prompt: "Write the Roman numeral CDLXXVIII as a number.", answer: "400 + 70 + 8 = 478" },
        { prompt: "Is XXXX a correct Roman numeral for 40? If not, write 40 correctly.", answer: "No. X cannot be written four times; 40 is XL" },
        { prompt: "Write the Roman numeral MCMXC as a number.", answer: "1000 + 900 + 90 = 1990" },
      ],
      pyqExampleId: "35c840ff-ec29-4b64-afd3-56c14f445b91",
      traps: [
        {
          title: "Writing 49 as IL",
          body: "I is put only before V or X. Split by place: 49 = 40 + 9 = XL + IX = XLIX.",
        },
        {
          title: "Writing a letter four times",
          body: "90 is XC, not LXXXX, and 4 is IV, not IIII. No letter appears more than three times in a row.",
        },
        {
          title: "Reading XL as 60",
          body: "A smaller letter before a bigger one is taken away, so XL is 40. LX, with the smaller letter after, is 60.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6nnro-sums",
      name: "Adding and subtracting Roman numerals",
      intuition:
        "Roman letters are hard to add as they stand. So change every Roman numeral into an ordinary number, do the sum, then change the answer back into Roman numerals, place by place.",
      definition:
        "- **Step 1**: change each Roman numeral into an ordinary number.\n" +
        "- **Step 2**: add or subtract, doing any brackets first.\n" +
        "- **Step 3**: write the answer in Roman numerals by splitting it into hundreds, tens and ones.\n" +
        "- Check the options for broken rules: a letter four times, or a pair like IC or IL, can never be the answer.",
      formula: {
        label: "Roman sums",
        latex: "\\text{Roman} \\to \\text{number} \\to \\text{work out} \\to \\text{Roman}",
        symbols: [{ symbol: "work out", meaning: "add or subtract the ordinary numbers" }],
      },
      authoredExample: {
        prompt: "Find XCVI + LXVIII − XLIV and write the answer in Roman numerals.",
        steps: [
          "XCVI = 90 + 6 = 96, LXVIII = 50 + 18 = 68, XLIV = 40 + 4 = 44.",
          "\\(96 + 68 - 44 = 120\\).",
          "120 = 100 + 20 = C + XX = CXX.",
        ],
        answer: "CXX",
      },
      selfCheckExample: {
        prompt: "Find XXXIV + XLIX in Roman numerals.",
        steps: ["34 + 49 = 83 = 50 + 30 + 3."],
        answer: "LXXXIII",
      },
      practiceSet: [
        { prompt: "Find CL − LXXIV in Roman numerals.", answer: "150 − 74 = 76 = LXXVI" },
        { prompt: "Find DCC + CCCXL in Roman numerals.", answer: "700 + 340 = 1040 = MXL" },
        { prompt: "Find (XL − XXV) + XV in Roman numerals.", answer: "15 + 15 = 30 = XXX" },
        { prompt: "Find XIX + XXVI in Roman numerals.", answer: "19 + 26 = 45 = XLV" },
      ],
      pyqExampleId: "4b46f0f0-449b-462c-87ad-3d8c64c4eaa6",
      traps: [
        {
          title: "Joining the letters instead of adding",
          body: "XL + XV is not XLXV. Change to numbers first: 40 + 15 = 55, which is LV.",
        },
        {
          title: "Reading a taking-away pair as two added letters",
          body: "In XCVI the XC is 90, not 10 + 100. Look for the six pairs IV, IX, XL, XC, CD and CM before adding the rest.",
        },
        {
          title: "Writing the answer with a broken rule",
          body: "400 is CD, not CCCC, and 40 is XL, not XXXX. An option that breaks a rule is wrong even if its value is right.",
        },
      ],
    },
  ],
};
