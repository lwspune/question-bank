import type { SubtopicNote } from "@/app/notes/_types";

export const BITE_VO_SYNONYMS_NOTE: SubtopicNote = {
  subtopicName: "Synonyms",
  title: "Synonyms",
  oneLineDefinition:
    "Choosing the word closest in meaning, alone or inside a sentence.",
  whyItMatters:
    "9 questions, 9 of them EASY. The options often include the opposite word, so read all of them before you mark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitevo-syn-single",
      name: "A word on its own",
      intuition:
        "With no sentence to help, fix the meaning of the word in your own simple words first. Then match it with an option.",
      definition:
        "- **Own meaning first**: say what the word means before you read the options.\n" +
        "- **Feel of the word**: decide whether it is praise, blame or neutral. A synonym keeps the same feel.\n" +
        "- **Trap option**: an antonym is often printed among the choices.\n" +
        "- **Related is not same**: a word from the same topic is not a synonym.",
      table: {
        columns: ["Word","Meaning","Close synonym"],
        rows: [
          { cells: ["Denouement","the final part where matters are settled","outcome"] },
          { cells: ["Gauche","awkward and lacking grace with people","tactless"] },
          { cells: ["Candid","open and honest in speech","frank"] },
          { cells: ["Frugal","careful with money","thrifty"] },
          { cells: ["Lucid","easy to understand","clear"] },
          { cells: ["Placid","not easily disturbed","calm"] },
          { cells: ["Verbose","using more words than needed","wordy"] },
          { cells: ["Ephemeral","lasting a very short time","fleeting"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the word nearest in meaning to ZENITH: bottom, peak, border or middle.",
        steps: [
          "Zenith is the highest point.",
          "Bottom is the opposite, so reject it.",
        ],
        answer: "peak",
      },
      practiceSet: [
        { prompt: "Synonym of candid?", answer: "frank" },
        { prompt: "Synonym of frugal?", answer: "thrifty" },
        { prompt: "Synonym of verbose?", answer: "wordy" },
        { prompt: "Synonym of ephemeral?", answer: "fleeting" },
      ],
      pyqExampleId: "74360a1d-cb69-45b1-8c4c-b0dab331f1e4",
      traps: [
        {
          title: "The opposite in disguise",
          body: "For a word about poor manners, a word such as \"polished\" sits among the options. It is the reverse of what you need. Check the direction of your choice.",
        },
        {
          title: "Another story word",
          body: "If the word is about the ending of a story, words such as \"action\" or \"character\" belong to stories too. Belonging to the same topic does not make them mean the same.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitevo-syn-context",
      name: "A word inside a sentence",
      intuition:
        "The sentence is a free clue. Put each option in place of the underlined word and see which one keeps the sense of the whole sentence.",
      definition:
        "- **Cause and result**: words such as \"so\", \"as\" and \"because\" tell you what the underlined word must mean.\n" +
        "- **Substitute and reread**: the sentence should mean the same after the swap.\n" +
        "- **Closest, not perfect**: pick the nearest option even if it is not an exact match.\n" +
        "- **Too narrow or too strong**: reject an option that adds a new idea, such as money or violence.",
      table: {
        columns: ["Word","Meaning","Close synonym"],
        rows: [
          { cells: ["Fortitude","courage in pain or danger","bravery"] },
          { cells: ["Dissipate","to fade away until nothing is left","disappear"] },
          { cells: ["Hoax","a planned deception","trick"] },
          { cells: ["Magnanimous","generous and noble","chivalrous"] },
          { cells: ["Forthrightness","being direct and honest","outspokenness"] },
          { cells: ["Meticulous","very careful about details","thorough"] },
          { cells: ["Obsolete","no longer in use","outdated"] },
          { cells: ["Mitigate","to make less serious","lessen"] },
        ],
      },
      selfCheckExample: {
        prompt: "\"The doctor gave a medicine to MITIGATE the pain.\" Choose: increase, lessen, hide or study.",
        steps: [
          "A medicine for pain reduces it.",
          "Increase is the opposite.",
        ],
        answer: "lessen",
      },
      practiceSet: [
        { prompt: "Synonym of meticulous?", answer: "thorough" },
        { prompt: "Synonym of obsolete?", answer: "outdated" },
        { prompt: "Synonym of fortitude?", answer: "bravery" },
        { prompt: "Synonym of hoax?", answer: "trick" },
      ],
      pyqExampleId: "8be3b9af-d52a-4b36-8f71-338d13761ec6",
      traps: [
        {
          title: "Vague against direct",
          body: "Options such as \"obliqueness\" and \"equivocation\" both mean being unclear, and \"mendacity\" means lying. For a word about plain speaking all of them fail.",
        },
        {
          title: "Cause of a false belief",
          body: "A \"delusion\" is a false belief in your own mind. A planned act to fool others is different, so look at who creates the falsehood.",
        },
        {
          title: "Sound of a word",
          body: "A rare word is not right just because it sounds grand. \"Chimerical\" means imaginary and \"cherubic\" means innocent looking: neither describes a generous act.",
        },
      ],
    },
  ],
};
