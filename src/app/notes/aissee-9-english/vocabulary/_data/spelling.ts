import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_VO_SPELLING_NOTE: SubtopicNote = {
  subtopicName: "Spelling and Alphabetical Order",
  title: "Spelling and Alphabetical Order",
  oneLineDefinition:
    "Spelling questions give four versions of a word, or four words, and ask for the one spelt correctly; an order question asks which list follows the alphabet letter by letter.",
  whyItMatters:
    "7 questions are here: 4 EASY and 3 MODERATE. Six ask for the correctly spelt word, in five of the six papers, and one asks which list of words is in alphabetical order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9vosp-spelling",
      name: "Spotting the correct spelling",
      intuition:
        "Wrong options usually differ from the right word by one or two letters: a doubled letter, a missing letter or a swapped vowel. Break the word into its parts and spell each part; known endings such as -ous, -ance and -ency help.",
      definition:
        "- **Break the word into parts**: dis-crep-an-cy, rec-om-men-da-tion.\n" +
        "- Know the **endings**: -**ous** (famous, autonomous), -**ance** (maintenance), -**ency** (efficiency), -**able** (irreparable).\n" +
        "- A verb and its noun can be spelt differently: maint**ai**n but maint**e**nance; pron**ou**nce but pron**u**nciation.\n" +
        "- Check **double letters**: re**c**o**mm**endation (one c, double m), a**cc**o**mm**odation (double c, double m).\n" +
        "- When four different words are given, check each one; only one is right.",
      table: {
        columns: ["Correct spelling", "Common wrong spelling", "What to watch"],
        rows: [
          { cells: ["maintenance", "maintainance", "e, not ai, in the middle"] },
          { cells: ["benevolent", "benovolent", "bene- (good), then -volent"] },
          { cells: ["autonomous", "autonomus", "ends in -ous"] },
          { cells: ["recommendation", "reccomendation", "one c, double m"] },
          { cells: ["irreparable", "irrepairable", "repar-, not repair-"] },
          { cells: ["conspicuous", "conspicous", "-uous at the end"] },
          { cells: ["connoisseur", "connoseur", "double n, then -oisseur"] },
          { cells: ["renaissance", "renaisance", "double s"] },
          { cells: ["pronunciation", "pronounciation", "nun, not noun"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the correct spelling: accomodation / accommodation / acommodation.",
        steps: ["The word has a double c and a double m."],
        answer: "accommodation",
      },
      practiceSet: [
        { prompt: "Choose the correct spelling: maintainance / maintenance / maintenence.", answer: "maintenance" },
        { prompt: "Choose the correct spelling: reccomendation / recommendation / recomendation.", answer: "recommendation" },
        { prompt: "Choose the correct spelling: pronounciation / pronunciation / pronunsiation.", answer: "pronunciation" },
        { prompt: "Choose the correct spelling: conspicous / conspicuous / conspicuos.", answer: "conspicuous" },
      ],
      pyqExampleId: "82af75ca-b492-4685-b87a-1dda9a43d3c8",
      traps: [
        {
          title: "Spelling the noun like the verb",
          body: "Maintain gives maintenance, not maintainance, and pronounce gives pronunciation, not pronounciation.",
        },
        {
          title: "Doubling the wrong letter",
          body: "Recommendation has one c and two m's. Accommodation has two c's and two m's. Count each double letter.",
        },
        {
          title: "Stopping at the first likely option",
          body: "In a 'four different words' question, a word that looks right can still have one wrong letter. Check all four.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9vosp-order",
      name: "Alphabetical order",
      intuition:
        "To put words in alphabetical order, compare them letter by letter from the left. When the first letters are the same, move to the second; when those match too, move to the third, and so on. The first letter that differs decides.",
      definition:
        "- Compare the **first letter**; if it is the same, compare the **second**, then the third.\n" +
        "- The **first letter that differs** decides the order.\n" +
        "- A shorter word that is the start of a longer one comes first: **car** before **card**.\n" +
        "- To check a list, look at each **neighbouring pair**; one pair out of order makes the whole list wrong.",
      table: {
        columns: ["Words", "Deciding letter", "Order"],
        rows: [
          { cells: ["bat, ball", "third letter: l before t", "ball, bat"] },
          { cells: ["march, magic", "third letter: g before r", "magic, march"] },
          { cells: ["stone, story", "fourth letter: n before r", "stone, story"] },
          { cells: ["car, card", "car is the start of card", "car, card"] },
          { cells: ["tiger, tide, timber", "third letter: d, g, m", "tide, tiger, timber"] },
        ],
      },
      selfCheckExample: {
        prompt: "Put in alphabetical order: garden, garage, gamble.",
        steps: ["All start with ga. Third letter: m (gamble) comes before r. Then garage and garden: fourth letter a before d."],
        answer: "gamble, garage, garden",
      },
      practiceSet: [
        { prompt: "Put in alphabetical order: lemon, ladder, lamp.", answer: "ladder, lamp, lemon" },
        { prompt: "Which comes first in alphabetical order: 'spring' or 'sprint'?", answer: "spring (g comes before t)" },
        { prompt: "Put in alphabetical order: bread, brain, brave.", answer: "brain, brave, bread" },
        { prompt: "Is the list 'cat, cart, castle' in alphabetical order?", answer: "No; the order is cart, castle, cat." },
      ],
      pyqExampleId: "fa531d0e-37b9-4444-9bfc-0e5c924ca43b",
      traps: [
        {
          title: "Stopping at the first letter",
          body: "When several words share their first letters, keep going until a letter differs. Two words starting 'sto' are ordered by their fourth letter.",
        },
        {
          title: "Checking only the first two words",
          body: "A list is in order only if every neighbouring pair is in order. Check each pair from start to end.",
        },
      ],
    },
  ],
};
