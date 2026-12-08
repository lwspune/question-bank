import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_SC_SENTENCES_NOTE: SubtopicNote = {
  subtopicName: "Right Word, Right Place",
  title: "Filling Blanks and Spotting Errors",
  oneLineDefinition:
    "A blank is filled by the word that fits both the grammar (adjective or adverb, since or for) and the meaning of the sentence, and an error is spotted by testing each part against the same few rules.",
  whyItMatters:
    "All 12 questions of the chapter are on this page: 10 fill-in-the-blanks (adjective or adverb, since and for, the right word for the meaning) and 2 spot-the-error items from 2024.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9scse-blanks",
      name: "Filling the blank",
      intuition:
        "First ask what kind of word the blank needs: something describing a noun (an adjective) or describing a verb (an adverb), a time word, a noun. That usually cuts four options to two. Then read the sentence with each and keep the one that makes sense.",
      definition:
        "- **Adjective** describes a **noun**: a **quick** reply, a **soft** voice.\n" +
        "- **Adverb** describes a **verb**: she replied **quickly**, he spoke **softly**. Many adverbs end in -ly, but **fast, hard, late, well** do not change (there is no 'fastly').\n" +
        "- **Since** + a point in time (since Monday, since 2020, since we met); **for** + a length of time (for two hours, for a week).\n" +
        "- Some adverbs go with particular words: **deeply** hurt, **badly** injured, **fully** aware, **bitterly** cold.\n" +
        "- Look-alike words: **dairy** (milk products) and **diary** (a daily record); **accept** and **except**; **lose** and **loose**.",
      table: {
        columns: ["Look-alikes", "Meanings"],
        rows: [
          { cells: ["Accept / except", "Take / leaving out"] },
          { cells: ["Lose / loose", "Fail to keep / not tight"] },
          { cells: ["Principal / principle", "Head of a school / a rule"] },
          { cells: ["Stationary / stationery", "Not moving / paper and pens"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill in: She has lived in Pune ______ ten years. (since / for)",
        steps: ["Ten years is a length of time, not a starting point."],
        answer: "for",
      },
      practiceSet: [
        { prompt: "Fill in: He answered the question ______. (correct / correctly)", answer: "correctly" },
        { prompt: "Fill in: We have been waiting ______ morning. (since / for)", answer: "since" },
        { prompt: "Fill in: The soldier was ______ injured. (badly / bad)", answer: "badly" },
        { prompt: "Fill in: He works ______ to pass the exam. (hard / hardly)", answer: "hard" },
      ],
      pyqExampleId: "3be4d685-b19f-41e7-8e70-447a91cb1024",
      traps: [
        {
          title: "Hard and hardly",
          body: "Some words change meaning with -ly: hardly means almost not, lately means recently. Do not add -ly just because the blank describes a verb.",
        },
        {
          title: "Grammatical but wrong",
          body: "More than one option can fit the grammar. When that happens, the meaning of the rest of the sentence decides.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9scse-errors",
      name: "Spotting the error",
      intuition:
        "Error questions at this level test a short list of rules. Read each part, and for each ask: does the verb agree with its subject, is the right preposition used, is the right word (like or alike) chosen? The part that fails a rule is the answer.",
      definition:
        "- **Subject-verb agreement**: the verb agrees with the **real subject**, not with a noun that sits in an 'of ...' phrase between them.\n" +
        "- **Each, every, either, neither** take a **singular** verb.\n" +
        "- **Like** compares (**unlike** other birds, the penguin cannot fly); **alike** comes after the things compared (the twins look **alike**).\n" +
        "- Common slips: **between you and me** (not I), **one of my friends** (plural noun after one of), **no sooner ... than**.",
      table: {
        columns: ["Wrong", "Right"],
        rows: [
          { cells: ["Each of the boys have a pen.", "Each of the boys has a pen."] },
          { cells: ["She is one of my friend.", "She is one of my friends."] },
          { cells: ["Between you and I", "Between you and me"] },
          { cells: ["Neither of them are here.", "Neither of them is here."] },
        ],
      },
      selfCheckExample: {
        prompt: "Spot the error: (A) Every student / (B) in the class / (C) have passed / (D) the test.",
        steps: ["Every takes a singular verb."],
        answer: "(C): it should be 'has passed'",
      },
      practiceSet: [
        { prompt: "Correct: 'The list of names are on the board.'", answer: "The list of names is on the board." },
        { prompt: "Correct: 'Each of the players were tired.'", answer: "Each of the players was tired." },
        { prompt: "Fill in: The two sisters look ______. (like / alike)", answer: "alike" },
        { prompt: "Correct: 'He is one of the best player in the team.'", answer: "He is one of the best players in the team." },
      ],
      pyqExampleId: "fcc81ec0-dda3-4dac-9958-873cb4258948",
      traps: [
        {
          title: "The nearest noun is not the subject",
          body: "In 'The box of chocolates is...', the verb agrees with box, not chocolates. Cross out the 'of ...' phrase to find the real subject.",
        },
        {
          title: "Ignore punctuation",
          body: "These questions say to ignore punctuation errors. Look for grammar and word choice only.",
        },
      ],
    },
  ],
};
