import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_RC_SETS_NOTE: SubtopicNote = {
  subtopicName: "Statement Sets",
  title: "Statement Sets",
  oneLineDefinition:
    "Questions that list two to six statements or items and ask which of them the passage supports, answered by codes such as Only (a) and (c).",
  whyItMatters:
    "Statement sets are the most common question shape in the bank. One wrong judgement on a single statement costs the whole mark, so the method matters more than speed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsrcse-each",
      name: "Judge each statement on its own",
      intuition:
        "Mark every statement true or false against the passage before you look at the codes. Then the codes pick themselves.",
      definition:
        "- Take statement (a) alone, find its line in the passage, and write **T** or **F** beside it.\n" +
        "- Do the same for every statement. A statement the passage does not support is **F**, even if it is true in the world.\n" +
        "- Only then read the answer codes and pick the one that matches your T and F marks.\n" +
        "- If you are sure of two marks, use them to **strike out** codes: often only one code survives without the third mark.",
      table: {
        columns: ["Question", "Marks", "Code"],
        rows: [
          { cells: ["Which forests produce more oxygen: tropical, savannah, mountain, temperate", "T, T, F, F", "Only (a) and (b)"], pyqExampleId: "b9bd71a9-f058-4182-9e18-d93462097036" },
          { cells: ["Chlorophyll is present in algae, bryophytes, pteridophytes, gymnosperms", "T, T, T, T", "All four"], pyqExampleId: "de6ff5de-b858-44d6-b617-ec841e19c575" },
          { cells: ["Human rights are legal rights; are fundamental rights; fundamental rights are human rights", "F, F, T", "Only (c)"], pyqExampleId: "f75207ec-47d9-4492-927f-4bdb758e9e27" },
          { cells: ["Healthcare and the SDGs: four claims", "T, T, T, T", "a, b, c and d"], pyqExampleId: "ca3fee2f-9ba8-4a10-8ef0-f0650d1b4d64" },
          { cells: ["What the Swaraj concept itself includes: two parts of it, then who spread it and who explained it", "A, B are the concept; C, D are true but about its history", "Only A and B"], pyqExampleId: "56e66b4b-7053-4868-a0f2-d44abbbc68ed" },
        ],
      },
      pyqExampleId: "b9bd71a9-f058-4182-9e18-d93462097036",
      selfCheckExample: {
        prompt: "You have marked (a) T and (b) F, and are unsure of (c). The codes are: (A) a and b, (B) a and c, (C) b and c, (D) a only. Which can you strike out?",
        steps: [
          "Any code with (b) is out, because (b) is F: strike (A) and (C).",
          "(B) and (D) remain; they differ only on (c).",
          "Now read the passage for (c) alone.",
        ],
        answer: "Strike (A) and (C); decide between (B) and (D) on statement (c).",
      },
      practiceSet: [
        { prompt: "A statement is true in your textbook but the passage never says it. How do you mark it?", answer: "False: in comprehension, unsupported means false" },
      ],
      traps: [
        {
          title: "Reading the codes first",
          body: "Looking at the codes first makes you hunt for a pattern. Mark the statements first; the codes are only a way of writing your marks.",
        },
        {
          title: "True, but not what was asked",
          body: "A statement can be true and still not answer the question. Asked what the Swaraj **concept includes**, the facts that Tilak spread it and Gandhi explained it are true but are not part of the concept.",
        },
        {
          title: "Half-true is false",
          body: "A statement with one wrong part, such as the right scheme with the wrong year, is **false** as a whole.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrcse-two",
      name: "Two statements: both, neither or one",
      intuition:
        "With only two statements there are four answers: only (a), only (b), both, neither. Two honest marks settle it.",
      definition:
        "- The four codes are always the same: **only (a)**, **only (b)**, **both**, **neither**.\n" +
        "- Mark each statement T or F, then read off the code.\n" +
        "- Some sets add a link: **A is the reason for B**. Then check three things: is A true, is B true, and does the passage join them.\n" +
        "- MPSC asks for the correct pair as often as the incorrect pair: underline which one the question wants.",
      table: {
        columns: ["Question", "Marks", "Code"],
        rows: [
          { cells: ["Biotechnology is a natural process; its products are often accidental, not designed", "F, F", "Both are incorrect"], pyqExampleId: "dcea797c-457f-488c-bf6d-b31aeaf2f8e2" },
          { cells: ["Chemistry is the superior most science; no life without chemistry", "F, T", "Only (b)"], pyqExampleId: "d0f547e2-7bcc-4951-a3e8-cc69b2eeabac" },
          { cells: ["PM-Kisan gives Rs 6,000 a year; it is paid in instalments", "T, T", "Both correct"], pyqExampleId: "b2fab2b1-e303-4883-b003-5f5ffb23da96" },
          { cells: ["Henry VIII was against Christianity; secularism is only for ordinary people", "F, F", "Neither"], pyqExampleId: "7588ffe3-a3d5-4037-8baf-e9f6f62baf9c" },
          { cells: ["Managers work through other people; managers need human skills", "T, T, and A explains B", "Both correct, A the reason for B"], pyqExampleId: "b0578235-0d44-4c99-90e0-52c0332bcffe" },
        ],
      },
      pyqExampleId: "d0f547e2-7bcc-4951-a3e8-cc69b2eeabac",
      selfCheckExample: {
        prompt: "Statement A is true, statement B is true, but the passage never says A causes B. The options include 'both true and A explains B' and 'both true'. Which do you choose?",
        steps: [
          "Both statements are true, so both options look possible.",
          "The link must be in the passage, not just plausible.",
          "No link is stated.",
        ],
        answer: "Both true, without the reason.",
      },
      practiceSet: [
        { prompt: "Name the four possible answers to a two-statement question.", answer: "Only (a), only (b), both, neither" },
      ],
      traps: [
        {
          title: "Correct or incorrect",
          body: "The same two statements can be asked as **which is correct** or **which is incorrect**. If you mark T and F and then forget which was asked, you pick the mirror answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrcse-qualifier",
      name: "Small words that decide a statement",
      intuition:
        "All, only, never, always, completely, partially: one such word can turn a true line into a false statement.",
      definition:
        "- **All** and **every**: one exception in the passage makes the statement false.\n" +
        "- **Only**: the passage must exclude everything else, not just mention this one.\n" +
        "- **Partially true** is an answer of its own when a rule has exceptions the passage names.\n" +
        "- A sentence in two halves (one claim, then another) is true only if **both halves** are true.",
      table: {
        columns: ["Statement", "The deciding word", "Verdict"],
        rows: [
          { cells: ["All essential oils are named after their plant of origin", "All: the passage gives exceptions", "Partially true"], pyqExampleId: "a41f08a7-3914-4e07-926c-639b2253ab6d" },
          { cells: ["Algae depend on other organisms for food and have various pigments", "Two halves: algae make their own food", "First half wrong: Only (d)"], pyqExampleId: "286939d3-4b06-4c13-9d52-75594fcebf42" },
        ],
      },
      pyqExampleId: "a41f08a7-3914-4e07-926c-639b2253ab6d",
      selfCheckExample: {
        prompt: "The passage says most rivers of the region flow east. A statement says: 'The rivers of the region flow only east.' True or false?",
        steps: [
          "Most leaves room for some that do not flow east.",
          "Only shuts out every other direction.",
        ],
        answer: "False: only is stronger than most.",
      },
      practiceSet: [
        { prompt: "Which single word in a statement should make you look for an exception in the passage?", answer: "All, every, always, never or only" },
      ],
      traps: [
        {
          title: "Most is not all",
          body: "Passages hedge: **usually**, **most**, **often**. Statements in the options drop the hedge. Compare the strength of the two words, not just the topic.",
        },
      ],
    },
  ],
};
