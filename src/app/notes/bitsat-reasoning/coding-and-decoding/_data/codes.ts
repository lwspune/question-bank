import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_CD_CODES_NOTE: SubtopicNote = {
  subtopicName: "Letter and Number Codes",
  title: "Letter and Number Codes",
  oneLineDefinition:
    "Finding the rule that turns a word into a code and applying it.",
  whyItMatters:
    "6 questions, 4 of them EASY. Check the rule on every letter of the example before you use it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrcd-numbers",
      name: "Number codes from letters",
      intuition:
        "A number code is usually a letter's position, changed by one fixed step, or a count of the letters.",
      definition:
        "- **Positions**: E 5, J 10, O 15, T 20, Y 25.\n" +
        "- **Plus or minus**: position plus 1, plus 2, and so on.\n" +
        "- **From a fixed number**: a fixed number minus the position.\n" +
        "- **Sum**: add all the positions for a single number.\n" +
        "- **Count**: number of letters times a fixed number.\n" +
        "- **Joined numbers**: two digit values are written side by side, so split with care.",
      visualizationSlug: "ssc-alphabet-positions",
      formula: {
        label: "Letter position",
        latex: "A=1,\\ B=2,\\ \\dots,\\ Z=26",
      },
      authoredExample: {
        prompt: "If each letter is written as its position plus 2, what is the code for BAD?",
        steps: [
          "B is 2, A is 1, D is 4.",
          "Add 2: \\(4, 3, 6\\).",
        ],
        answer: "4-3-6",
      },
      selfCheckExample: {
        prompt: "If the code of a word is the sum of its letter positions, find the code for DOG.",
        steps: [
          "\\(4+15+7=26\\).",
        ],
        answer: "\\(26\\)",
      },
      practiceSet: [
        { prompt: "Position of M?", answer: "\\(13\\)" },
        { prompt: "SUN as a sum of positions?", answer: "\\(54\\)" },
        { prompt: "A word of 4 letters, code is letters times 7. Code?", answer: "\\(28\\)" },
        { prompt: "Z as position from the end (27 minus)?", answer: "\\(1\\)" },
      ],
      pyqExampleId: "1b6b27d7-93b4-4911-8afb-7cbda6370007",
      traps: [
        {
          title: "Off by one",
          body: "Position, position plus 1 and position minus 1 give options that differ slightly. Test the rule on two letters.",
        },
        {
          title: "One letter checked",
          body: "A rule that fits the first letter may fail later. Verify all of them before you apply it.",
        },
        {
          title: "Splitting the string",
          body: "A long number code is several values joined. Write each letter's number separately and then join them.",
        },
        {
          title: "Sum instead of list",
          body: "Some codes add all the positions into one number, others list them. The shape of the example code tells which.",
        },
        {
          title: "Reading a count as a sum",
          body: "A short code for a short word may depend only on how many letters it has. Test that before adding positions.",
        },
        {
          title: "Wrong end of the alphabet",
          body: "If early letters get large numbers, the code counts backwards. Check it against one letter of the example.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrcd-letters",
      name: "Shifts and swaps",
      intuition:
        "Compare each letter of the word with the letter at the same place in the code. If places do not match, check for swapping.",
      definition:
        "- **Fixed shift**: each letter moves the same number of places.\n" +
        "- **Different shifts**: the step may change from letter to letter.\n" +
        "- **Swaps**: pairs of letters may change places.\n" +
        "- **Mixed rule**: swap some letters and shift others.\n" +
        "- **Wrap**: after Z comes A.",
      formula: {
        label: "Shift of k places",
        latex: "\\text{code position}=\\text{letter position}+k",
      },
      authoredExample: {
        prompt: "PEN is coded as SHQ. Code CUP.",
        steps: [
          "Each letter moves \\(+3\\).",
          "C to F, U to X, P to S.",
        ],
        answer: "FXS",
      },
      selfCheckExample: {
        prompt: "PLANT is coded with the first two letters swapped, the next two swapped, and the last moved 2 places back. Give the code.",
        steps: [
          "PL becomes LP and AN becomes NA.",
          "T moved 2 back is R.",
        ],
        answer: "LPNAR",
      },
      practiceSet: [
        { prompt: "Code of BY with shift \\(+2\\)?", answer: "DA" },
        { prompt: "Code of NET with shift \\(-1\\)?", answer: "MDS" },
        { prompt: "Swap pairs of letters in ABCD.", answer: "BADC" },
        { prompt: "Letter 3 places after Y?", answer: "B" },
      ],
      pyqExampleId: "1c560301-bf5d-4693-aa15-80a7f5a0e61d",
      traps: [
        {
          title: "Shift before swap",
          body: "If a rule both swaps and shifts, apply each to the right letters. Do not move a letter that only changes place.",
        },
        {
          title: "Right first letters only",
          body: "Options often start alike. Compare the last letters as well.",
        },
        {
          title: "Direction of shift",
          body: "A code moving forward needs forward moves for your word. Check one letter both ways.",
        },
        {
          title: "Missing the odd letter",
          body: "In a word with five letters, the last one may follow a different rule from the pairs before it.",
        },
        {
          title: "Copying the example",
          body: "Apply the rule to the new word itself. An option made of letters from the example word is a trap.",
        },
        {
          title: "Not wrapping round",
          body: "A letter near Z moved forward restarts at A. Write the alphabet if you are unsure.",
        },
      ],
    },
  ],
};
