import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RC_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Words in a Passage",
  title: "Words in a Passage",
  oneLineDefinition:
    "A word question asks for the meaning of a passage word, or for the passage word that fits a meaning or a new sentence; the sentence around the word is the clue.",
  whyItMatters:
    "5 questions are here: 3 EASY and 2 MODERATE, from four passages. Two ask for the synonym of a word from the passage, and three ask you to find the passage word that matches a meaning or fills a new sentence.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rcwo-synonyms",
      name: "Meaning of a passage word",
      intuition:
        "You do not always need to know a word already. Read its sentence, put each option in its place, and keep the one that leaves the meaning unchanged. The right synonym is also the same part of speech as the word.",
      definition:
        "- Read the **whole sentence** the word sits in.\n" +
        "- **Swap** each option into the sentence; the synonym keeps the meaning the same.\n" +
        "- Match the **part of speech** and the form: a word ending in -ing needs an option ending in -ing.\n" +
        "- Beware an option that only **looks** like the word (generous for generative) or means the **opposite**.",
      table: {
        columns: ["Word", "Meaning", "Example"],
        rows: [
          { cells: ["proximity", "nearness", "The house is in close proximity to the school."] },
          { cells: ["immense", "huge", "The fort has immense walls."] },
          { cells: ["meagre", "very small, not enough", "He lived on a meagre salary."] },
          { cells: ["unanimous", "agreed by everyone", "The vote was unanimous."] },
          { cells: ["treacherous", "dangerous, not to be trusted", "The icy road was treacherous."] },
          { cells: ["generative", "able to create something new", "Generative tools can draw pictures."] },
          { cells: ["affluent", "rich", "an affluent family"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the sentence 'The flood caused immense damage to the crops', choose the synonym of 'immense': huge / tiny / hidden.",
        steps: ["Swap each option in: 'huge damage' keeps the meaning."],
        answer: "huge",
      },
      practiceSet: [
        { prompt: "Give the synonym of 'affluent' from these: rich / poor / clever.", answer: "rich" },
        { prompt: "Give the synonym of 'proximity' from these: nearness / distance / speed.", answer: "nearness" },
        { prompt: "In 'The team gave a unanimous answer', what does 'unanimous' mean?", answer: "agreed by everyone" },
        { prompt: "In 'He survived on meagre savings', what does 'meagre' mean?", answer: "very small, not enough" },
      ],
      pyqExampleId: "efd9a9ae-b342-4dac-b4c3-18768c3499d3",
      traps: [
        {
          title: "A look-alike word",
          body: "Generous looks like generative and immerse looks like immense, but the meanings differ. Test the meaning in the sentence, not the spelling.",
        },
        {
          title: "Picking the opposite",
          body: "Options often include the antonym (destructive for creative). Read the question again: synonym means the same.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rcwo-find",
      name: "Finding the passage word for a meaning",
      intuition:
        "Here the question gives a meaning, or a new sentence with a blank, and the options are all words from the passage. Go back to where each word is used: the passage sentence shows what it means, and only one fits.",
      definition:
        "- Find each option in the passage and read its sentence.\n" +
        "- **Match the part of speech**: a meaning that starts 'to bring' is a verb; 'involving a lot of effort' describes a noun, so it is an adjective.\n" +
        "- A noun such as **exhaustion** cannot fill a describing gap, and an adjective cannot fill a verb's gap.\n" +
        "- For a new sentence, the word must fit the **new** sentence's meaning, not the passage's topic.",
      table: {
        columns: ["Word", "Part of speech", "Meaning"],
        rows: [
          { cells: ["harness", "verb", "to bring under control and use"] },
          { cells: ["formidable", "adjective", "powerful and frightening to face"] },
          { cells: ["silted", "adjective (from a verb)", "blocked with mud"] },
          { cells: ["endeavour", "noun", "a serious attempt"] },
          { cells: ["exhaustion", "noun", "great tiredness"] },
          { cells: ["intrigued", "adjective (from a verb)", "very curious and interested"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which word means 'a serious attempt': endeavour / exhaustion / silted?",
        steps: ["The meaning is a thing (a noun). Endeavour is the noun for a serious attempt."],
        answer: "endeavour",
      },
      practiceSet: [
        { prompt: "Which word means 'blocked with mud': silted / harnessed / intrigued?", answer: "silted" },
        { prompt: "Fill the blank with formidable or endeavour: 'The army faced a ______ enemy.'", answer: "formidable" },
        { prompt: "Which word means 'great tiredness': endeavour / exhaustion / proximity?", answer: "exhaustion" },
        { prompt: "Which word means 'to bring under control and use': harness / silt / intrigue?", answer: "harness" },
      ],
      pyqExampleId: "60cb6503-55c2-41ab-b21f-801ba932ab94",
      traps: [
        {
          title: "The wrong part of speech",
          body: "If the meaning describes something, the answer is an adjective. A noun like exhaustion or endeavour cannot be the answer however close its meaning is.",
        },
        {
          title: "A word that fits the topic, not the sentence",
          body: "Treacherous and formidable both suit a mountain, but only formidable describes a strong opponent. Fit the word to the new sentence.",
        },
      ],
    },
  ],
};
