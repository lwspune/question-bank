import type { SubtopicNote } from "@/app/notes/_types";

export const BITE_VO_ANTONYMS_NOTE: SubtopicNote = {
  subtopicName: "Antonyms",
  title: "Antonyms",
  oneLineDefinition:
    "Choosing the word opposite in meaning, alone or inside a sentence.",
  whyItMatters:
    "9 questions, 9 of them EASY. The commonest slip is to mark a synonym, which is nearly always among the options.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitevo-ant-single",
      name: "The direct opposite",
      intuition:
        "Find the meaning, turn it round, and only then look at the options. Words with the same meaning are placed there to catch a hurried reader.",
      definition:
        "- **Two steps**: meaning first, then its reverse.\n" +
        "- **Cross out synonyms**: they are never the answer here.\n" +
        "- **Full reversal**: a milder or side idea (such as taking care) is not the opposite of danger itself.\n" +
        "- **Roots help**: caco means bad sound, eu means good, bene means well, mal means badly.",
      table: {
        columns: ["Word","Meaning","Opposite"],
        rows: [
          { cells: ["Impertinent","rude, disrespectful","polite"] },
          { cells: ["Reprimand","to scold formally","praise"] },
          { cells: ["Famous","widely known","obscure"] },
          { cells: ["Jeopardy","danger of harm","safety"] },
          { cells: ["Cacophony","harsh mixture of sounds","symphony"] },
          { cells: ["Culmination","the final, highest point","beginning"] },
          { cells: ["Benevolent","kind and helpful","malevolent"] },
          { cells: ["Scarce","in short supply","plentiful"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the word opposite in meaning to FRUGAL: thrifty, careful, wasteful or poor.",
        steps: [
          "Frugal means careful with money.",
          "Thrifty and careful are synonyms.",
        ],
        answer: "wasteful",
      },
      practiceSet: [
        { prompt: "Opposite of scarce?", answer: "plentiful" },
        { prompt: "Opposite of benevolent?", answer: "malevolent" },
        { prompt: "Opposite of jeopardy?", answer: "safety" },
        { prompt: "Opposite of famous?", answer: "obscure" },
        { prompt: "Opposite of reprimand?", answer: "praise" },
      ],
      pyqExampleId: "bd7fc36f-8725-4bd6-8c5a-87c28685c6a1",
      traps: [
        {
          title: "Marking the synonym",
          body: "For a word meaning danger, \"risk\" and \"danger\" both look familiar. They mean the same. Ask for the reverse before you mark.",
        },
        {
          title: "Near opposite only",
          body: "\"Appreciate\", \"encourage\" or \"reward\" are warm words, but the plain reverse of scolding is praise. Choose the exact reverse.",
        },
        {
          title: "Lookalike words",
          body: "Words ending in the same sound, such as \"polyphony\" and \"antiphony\", are kinds of music. The ending tells you nothing about good or harsh sound.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitevo-ant-context",
      name: "Opposite of a word in a sentence",
      intuition:
        "Read the sentence to see which sense of the word is used. The answer reverses that sense and no other.",
      definition:
        "- **Find the sense**: a word may have more than one meaning, so use the sentence.\n" +
        "- **Same quality**: the opposite measures the same quality. Hidden is reversed by open, not by reasonable.\n" +
        "- **Substitute**: the new sentence should say the reverse in a natural way.",
      table: {
        columns: ["Word","Meaning","Opposite"],
        rows: [
          { cells: ["Covert","hidden, secret","obvious"] },
          { cells: ["Hostile","unfriendly","friendly"] },
          { cells: ["Rigid","not bending","flexible"] },
          { cells: ["Tentative","not yet certain","definite"] },
          { cells: ["Superficial","only on the surface","thorough"] },
        ],
      },
      selfCheckExample: {
        prompt: "\"The committee took a TENTATIVE decision.\" Choose the opposite: hasty, final, secret or fair.",
        steps: [
          "Tentative means not yet fixed.",
          "Its reverse is fixed for good.",
        ],
        answer: "final",
      },
      practiceSet: [
        { prompt: "Opposite of covert?", answer: "obvious" },
        { prompt: "Opposite of hostile?", answer: "friendly" },
        { prompt: "Opposite of rigid?", answer: "flexible" },
        { prompt: "Opposite of superficial?", answer: "thorough" },
      ],
      pyqExampleId: "abb0b79c-fbfc-4d26-aa47-fd246e74123b",
      traps: [
        {
          title: "Judging instead of reversing",
          body: "Words such as \"unjustifiable\" or \"flimsy\" say how good a reason is. If the word is about secrecy, the opposite must be about openness.",
        },
        {
          title: "A negative is not an opposite",
          body: "A word with a similar bad feel, such as \"punitive\" or \"aggressive\", may suit the sentence but does not reverse the marked word.",
        },
      ],
    },
  ],
};
