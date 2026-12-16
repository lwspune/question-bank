import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_VO_OPPOSITES_NOTE: SubtopicNote = {
  subtopicName: "Synonyms and Antonyms",
  title: "Synonyms and Antonyms",
  oneLineDefinition:
    "A synonym has the same or nearly the same meaning as a word; an antonym has the opposite meaning, and many antonyms are made by adding un-, im-, il- or ir- in front.",
  whyItMatters:
    "Twelve questions are here: seven EASY and five MODERATE. Four ask for a word with the same meaning and eight for a word with the opposite meaning, one of them made with a prefix.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6voop-synonyms",
      name: "Words with the same meaning",
      intuition:
        "A synonym could take the word's place in a sentence without changing the meaning. Put each option into a short sentence with the word and see which one still says the same thing.",
      definition:
        "- A **synonym** means the same, or nearly the same, as the given word.\n" +
        "- The options often hide the **opposite** of the word. Do not pick it by mistake.\n" +
        "- A word that is only **close** is not enough: 'surplus' means more than enough, so it is not the same as 'enough'.\n" +
        "- If the word is underlined in a sentence, read the whole sentence; it shows which meaning is wanted.",
      table: {
        columns: ["Word", "Means the same as"],
        rows: [
          { cells: ["sufficient", "enough, adequate"] },
          { cells: ["grief", "sorrow, deep sadness"] },
          { cells: ["gigantic", "very big, huge"] },
          { cells: ["tiny", "very small"] },
          { cells: ["ancient", "very old"] },
          { cells: ["courageous", "brave, bold"] },
          { cells: ["rapid", "fast, quick"] },
          { cells: ["commence", "start, begin"] },
          { cells: ["significant", "important"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the word nearest in meaning to 'commence': end, start, stop, wait.",
        steps: ["'The match will commence at ten' means the match will start at ten."],
        answer: "start",
      },
      practiceSet: [
        { prompt: "Give a word that means the same as 'tiny'.", answer: "very small (little)" },
        { prompt: "Choose the word nearest in meaning to 'ancient': new, very old, modern, young.", answer: "very old" },
        { prompt: "Choose the word nearest in meaning to 'courageous': brave, afraid, lazy, weak.", answer: "brave" },
        { prompt: "Choose the word nearest in meaning to 'rapid': slow, fast, late, calm.", answer: "fast" },
      ],
      pyqExampleId: "a5030d29-9206-4999-a402-a599e6e54ef0",
      traps: [
        {
          title: "Picking the opposite",
          body: "Options often include the antonym of the word, such as 'insignificant' for 'significant'. Read the question again: same meaning or opposite?",
        },
        {
          title: "Close is not the same",
          body: "'Surplus' means more than needed, while 'sufficient' means just enough. Choose the word that matches, not one that is near it.",
        },
        {
          title: "A word from the same topic",
          body: "'Cheerful' and 'grief' are both about feelings, but they are opposites. Being on the same topic does not make two words synonyms.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6voop-antonyms",
      name: "Words with the opposite meaning",
      intuition:
        "An antonym says the reverse: up against down, real against imaginary. Some opposites are separate words; others are made by putting a small part (a prefix) in front of the word.",
      definition:
        "- An **antonym** means the opposite of the given word.\n" +
        "- Prefixes that make opposites: **un-** (unhappy), **dis-** (dislike), **im-** before b, m and p (impossible, impolite), **il-** before l (illegal, illiterate), **ir-** before r (irregular).\n" +
        "- Words that mean nearly the SAME as the given word (menace for threat) are traps in an antonym question.\n" +
        "- **later** is the opposite of earlier; **latter** means the second of two and is the opposite of former.",
      table: {
        columns: ["Word", "Opposite"],
        rows: [
          { cells: ["simple", "complex"] },
          { cells: ["rise", "fall"] },
          { cells: ["earlier", "later"] },
          { cells: ["real", "imaginary"] },
          { cells: ["threat (danger)", "safety"] },
          { cells: ["forgiveness", "revenge"] },
          { cells: ["accept", "reject"] },
          { cells: ["victory", "defeat"] },
          { cells: ["ancient", "modern"] },
          { cells: ["literate", "illiterate"] },
          { cells: ["regular", "irregular"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the opposite of 'regular' using a prefix.",
        steps: ["The word begins with r, so the prefix is ir-."],
        answer: "irregular",
      },
      practiceSet: [
        { prompt: "Give the opposite of 'legal'.", answer: "illegal" },
        { prompt: "Choose the opposite of 'accept': take, reject, keep, agree.", answer: "reject" },
        { prompt: "Give the opposite of 'possible' using a prefix.", answer: "impossible" },
        { prompt: "Choose the opposite of 'ancient': old, modern, past, early.", answer: "modern" },
      ],
      pyqExampleId: "85583c39-4cc8-425e-9e95-d7018791efbf",
      traps: [
        {
          title: "Picking a synonym",
          body: "In an opposite question, a word with the same meaning is the commonest wrong choice. 'Menace' means the same as 'threat'; the opposite is 'safety'.",
        },
        {
          title: "Made-up prefixes",
          body: "Only one prefix is right for each word. The opposite of 'literate' is 'illiterate'; 'unliterate' and 'misliterate' are not words.",
        },
        {
          title: "Later and latter",
          body: "Later means after in time and is the opposite of earlier. Latter means the second of two and is the opposite of former.",
        },
      ],
    },
  ],
};
