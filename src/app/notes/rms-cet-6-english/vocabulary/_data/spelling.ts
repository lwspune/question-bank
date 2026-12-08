import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_VO_SPELLING_NOTE: SubtopicNote = {
  subtopicName: "Spelling and Idioms",
  title: "Spelling and Idioms",
  oneLineDefinition:
    "Spelling questions test double letters and silent letters in long words; idiom questions test phrases whose meaning is not the meaning of their words.",
  whyItMatters:
    "Nineteen questions are here: eight EASY, eight MODERATE and three HARD. Nine ask for the correct spelling, alone or inside a sentence; ten ask what an idiom means or which idiom fits a sentence.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6vosp-spelling",
      name: "Spelling rules",
      intuition:
        "Most spelling mistakes are in a few places: a double letter, a silent letter, or an ending like -ent or -ant. Break a long word into its sounds and check each part.",
      definition:
        "- **Break the word** into parts: re-mem-ber, Wed-nes-day.\n" +
        "- **Double letters** often follow a short vowel: committee, address, tomorrow.\n" +
        "- **i before e, except after c**: believe, receive.\n" +
        "- **-ent / -ant** endings must be learned word by word: different, important.",
      table: {
        columns: ["Correct", "Common mistake"],
        rows: [
          { cells: ["necessary", "neccessary"] },
          { cells: ["beautiful", "beautifull"] },
          { cells: ["tomorrow", "tommorow"] },
          { cells: ["receive", "recieve"] },
          { cells: ["separate", "seperate"] },
          { cells: ["Wednesday", "Wensday"] },
          { cells: ["library", "libary"] },
          { cells: ["government", "goverment"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is correct: 'seperate' or 'separate'?",
        steps: ["There is 'a rat' in sep-a-rate."],
        answer: "separate",
      },
      practiceSet: [
        { prompt: "Correct the spelling: 'recieve'.", answer: "receive" },
        { prompt: "Correct the spelling: 'tommorow'.", answer: "tomorrow" },
        { prompt: "Correct the spelling: 'goverment'.", answer: "government" },
        { prompt: "Correct the spelling: 'neccessary'.", answer: "necessary (one c, double s)" },
      ],
      pyqExampleId: "d4122295-a745-4338-9673-0a218dfd97ea",
      traps: [
        {
          title: "Three wrong spellings look right together",
          body: "Seeing four versions side by side can confuse you. Spell the word in your head first, then find it.",
        },
        {
          title: "A spelling error inside a sentence",
          body: "When the question gives four sentences, check every long word, not just the first one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6vosp-idioms",
      name: "Idioms",
      intuition:
        "An idiom's meaning cannot be guessed from its words. Learn each one as a whole, with a sentence that shows how it is used.",
      definition:
        "- An **idiom** is a fixed phrase with a special meaning.\n" +
        "- In a blank, choose the idiom whose meaning fits the sentence.\n" +
        "- **As ... as** phrases compare: as busy as a bee, as brave as a lion, as cool as a cucumber.\n" +
        "- Someone good at growing plants is said to have **green fingers** (or a green thumb).",
      table: {
        columns: ["Idiom", "Meaning"],
        rows: [
          { cells: ["a piece of cake", "very easy"] },
          { cells: ["once in a blue moon", "very rarely"] },
          { cells: ["hit the books", "study hard"] },
          { cells: ["on cloud nine", "very happy"] },
          { cells: ["get cold feet", "become nervous before something"] },
          { cells: ["let the cat out of the bag", "tell a secret"] },
          { cells: ["a blessing in disguise", "a good thing that first seemed bad"] },
          { cells: ["make both ends meet", "earn just enough to live"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does 'once in a blue moon' mean?",
        steps: ["Read the table."],
        answer: "Very rarely",
      },
      practiceSet: [
        { prompt: "What does 'a piece of cake' mean?", answer: "Very easy" },
        { prompt: "Fill the blank: 'She was on ___ after winning the prize.'", answer: "cloud nine" },
        { prompt: "Complete: 'as busy as a ___'.", answer: "bee" },
        { prompt: "What does 'hit the books' mean?", answer: "Study hard" },
      ],
      pyqExampleId: "a8e074f9-510d-4b83-a845-aa7eb106d8b0",
      traps: [
        {
          title: "The word-for-word meaning",
          body: "One option always takes the idiom literally (a real piece of cake to eat). That option is almost never right.",
        },
        {
          title: "Idioms that look alike",
          body: "Cold feet means nervousness; a cold shoulder means ignoring someone. Learn each idiom whole, not by one word in it.",
        },
      ],
    },
  ],
};
