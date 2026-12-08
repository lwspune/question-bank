import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_VO_ONEWORD_NOTE: SubtopicNote = {
  subtopicName: "One Word and Spelling",
  title: "One-word Substitutes and Spelling",
  oneLineDefinition:
    "A one-word substitute replaces a whole phrase with one exact word, and spelling questions test the words most often misspelt, silent letters and plurals.",
  whyItMatters:
    "26 of the chapter's 76 questions are on this page: 17 one-word substitutes and 9 on spelling, including a silent letter and a plural.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9voon-substitution",
      name: "One-word substitution",
      intuition:
        "One-word substitutes come in families. Learn them by theme (people, animals, killing, beliefs, places) and by word ending: -cide is a killing, -vore an eater, -ary or -arium a place for keeping something, -logy a study.",
      definition:
        "- **Endings**: **-cide** killing (pesticide, genocide); **-vore** eater (**herbivore**, omnivore); **-arium / -ary** place (**aviary** for birds, **apiary** for bees); **-logy** study (zoology); **-phile** lover; **-phobia** fear.\n" +
        "- **People**: **pedestrian** (walks on the road), **optimist** (always hopeful), **novice** (a beginner), **philanthropist** (gives to the poor), **polyglot** (speaks many languages), **teetotaller** (never drinks alcohol).\n" +
        "- **Beliefs**: **theist** believes in God; **atheist** does not; **agnostic** says we cannot know.\n" +
        "- **Speech and writing**: **autobiography** (one's own life story), **extempore** (spoken without preparation), **anonymous** (by an unknown author), **illegible** (cannot be read).",
      table: {
        columns: ["Phrase", "One word"],
        rows: [
          { cells: ["A place where bees are kept", "Apiary"] },
          { cells: ["One who knows many languages", "Polyglot"] },
          { cells: ["A period of two weeks", "Fortnight"] },
          { cells: ["A hundred years", "Century"] },
          { cells: ["Writing that cannot be read", "Illegible"] },
          { cells: ["One who loves his country", "Patriot"] },
          { cells: ["A list of items for a meeting", "Agenda"] },
        ],
      },
      selfCheckExample: {
        prompt: "One word for: an animal that eats both plants and flesh.",
        steps: ["Omni- means all; -vore means eater."],
        answer: "Omnivore",
      },
      practiceSet: [
        { prompt: "One word for: a place where birds are kept", answer: "Aviary" },
        { prompt: "One word for: a person new to a job", answer: "Novice" },
        { prompt: "One word for: a book written by an unknown author", answer: "Anonymous" },
        { prompt: "One word for: the killing of a king", answer: "Regicide" },
      ],
      pyqExampleId: "bffef831-a7dd-43b2-89b8-0f4a59ab5330",
      traps: [
        {
          title: "Close relatives among the options",
          body: "Options in a one-word question are often from the same family (three kinds of killing, three places for animals). Match every word of the phrase, not just the theme.",
        },
        {
          title: "A biography is not an autobiography",
          body: "The prefix auto- means self. Without it, the life story is written by someone else.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9voon-spelling",
      name: "Spelling, silent letters and plurals",
      intuition:
        "Spelling options differ by one or two letters, so check the word in small pieces (syllables) and compare each piece across the options. A few rules cover most of the common traps.",
      definition:
        "- **i before e except after c**: believe, field; but **receive, ceiling**. (Exceptions: seize, weird.)\n" +
        "- **Double letters**: accommodate, committee, embarrass, necessary (one c, double s), occasion (double c, one s).\n" +
        "- **-ible / -able**: visible, possible; but comfortable, reliable.\n" +
        "- **Silent letters**: k in **knife**, w in **write**, b in **thumb**, h in **honest**, t in **castle** and in French words like **ballet**.\n" +
        "- **Plurals**: a consonant + y becomes **-ies** (city, cities); a **vowel + y** just adds **-s** (key, keys; journey, journeys).",
      table: {
        columns: ["Often misspelt", "Correct"],
        rows: [
          { cells: ["Seperate", "Separate"] },
          { cells: ["Occured", "Occurred"] },
          { cells: ["Definately", "Definitely"] },
          { cells: ["Goverment", "Government"] },
          { cells: ["Recomend", "Recommend"] },
          { cells: ["Tommorow", "Tomorrow"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which letter is silent in the word 'Debt'?",
        steps: ["Say it aloud: det."],
        answer: "b",
      },
      practiceSet: [
        { prompt: "Correct spelling: acommodate, accommodate, accomodate", answer: "Accommodate" },
        { prompt: "Plural of 'valley'", answer: "Valleys" },
        { prompt: "Plural of 'lady'", answer: "Ladies" },
        { prompt: "Silent letter in 'Island'", answer: "s" },
      ],
      pyqExampleId: "533b208c-6900-49df-b78f-15fab33232c0",
      traps: [
        {
          title: "A vowel before the y",
          body: "Words ending in a vowel + y do not change the y in the plural. Check the letter just before the y before writing -ies.",
        },
        {
          title: "Spelt the way it sounds",
          body: "Options written the way a word is spoken are usually wrong. English spelling keeps letters you do not hear.",
        },
      ],
    },
  ],
};
