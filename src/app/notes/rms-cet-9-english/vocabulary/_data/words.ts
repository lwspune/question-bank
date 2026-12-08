import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_VO_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Synonyms and Antonyms",
  title: "Synonyms and Antonyms",
  oneLineDefinition:
    "A synonym is a word of nearly the same meaning and an antonym a word of opposite meaning; in a sentence, the right one is the word that can replace the given word without changing the sense.",
  whyItMatters:
    "37 of the chapter's 76 questions are on this page: 28 synonyms (alone, or underlined in a sentence) and 9 antonyms. Synonyms are the single biggest question type in the RMS CET Class 9 English paper.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9vowo-synonyms",
      name: "Synonyms",
      intuition:
        "Most options in a synonym question are chosen to trap you: one is the opposite, one sounds like the given word, one is from the same topic but means something else. Put each option into a simple sentence in place of the word; the one that keeps the meaning is the answer.",
      definition:
        "- A **synonym** has the same or nearly the same meaning: big, large; begin, start.\n" +
        "- **In a sentence**: replace the bold or underlined word with each option and read the sentence again. Keep the one that does not change the sense, even if another option is a closer dictionary match.\n" +
        "- **Word parts help**: **bene-** (good: benefit), **mal-** (bad: malice), **-phile** (lover of), **-cide** (killing), **loqu-** (speak: eloquent), **chron-** (time: chronic).\n" +
        "- Build word families: **audacious, audacity**; **lethargic, lethargy**; **frugal, frugality**.",
      table: {
        columns: ["Word", "Synonym", "A likely wrong option"],
        rows: [
          { cells: ["Frugal", "Thrifty", "Fragile (sounds alike)"] },
          { cells: ["Lethargic", "Sluggish", "Energetic (the opposite)"] },
          { cells: ["Candid", "Frank", "Candle-like (looks alike)"] },
          { cells: ["Meticulous", "Careful in detail", "Messy (the opposite)"] },
          { cells: ["Ominous", "Threatening", "Huge (wrong guess)"] },
          { cells: ["Benevolent", "Kind", "Wealthy (wrong guess)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the synonym of the underlined word: The guide gave a lucid account of the old fort. (a) bright (b) clear (c) long (d) dull",
        steps: ["Replace lucid with each option. A clear account keeps the sense; bright is a dictionary trap."],
        answer: "(b) clear",
      },
      practiceSet: [
        { prompt: "Synonym of ABUNDANT", answer: "Plentiful" },
        { prompt: "Synonym of VACANT", answer: "Empty" },
        { prompt: "Synonym of PRUDENT", answer: "Wise, sensible" },
        { prompt: "Synonym of the underlined word: The villagers were HOSPITABLE to every traveller.", answer: "Welcoming" },
      ],
      pyqExampleId: "613ed68a-3e38-4d0f-9572-8470bc02330c",
      traps: [
        {
          title: "The opposite hides among the options",
          body: "Examiners nearly always put the antonym in a synonym question. If you half-remember a word, you may pick its opposite; slow down on any option that feels strongly related.",
        },
        {
          title: "Sounds alike, means something else",
          body: "Words that share letters with the given word are often there to catch a quick reader. Meaning matters, not spelling.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9vowo-antonyms",
      name: "Antonyms",
      intuition:
        "An antonym is the opposite, so first find the word's own meaning in one plain word, then flip it. Many antonyms are made by a prefix (un-, in-, dis-, im-), but just as many are completely different words.",
      definition:
        "- An **antonym** has the opposite meaning: hot, cold; ancient, modern.\n" +
        "- **Prefix antonyms**: **un**known, **in**complete, **dis**honest, **im**possible, **ir**regular, **il**legal, **non**-violent.\n" +
        "- **Word antonyms**: no prefix helps: **generous, mean**; **rigid, flexible**; **victory, defeat**.\n" +
        "- Method: say the word's meaning in one plain word, take its opposite, then look for the option that matches.",
      table: {
        columns: ["Word", "Antonym"],
        rows: [
          { cells: ["Ancient", "Modern"] },
          { cells: ["Rigid", "Flexible"] },
          { cells: ["Humble", "Arrogant"] },
          { cells: ["Expand", "Contract"] },
          { cells: ["Profit", "Loss"] },
          { cells: ["Transparent", "Opaque"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the antonym of TIMID: (a) shy (b) bold (c) quiet (d) gentle",
        steps: ["Timid means easily frightened. Its opposite is unafraid."],
        answer: "(b) bold",
      },
      practiceSet: [
        { prompt: "Antonym of CONCEAL", answer: "Reveal" },
        { prompt: "Antonym of TEMPORARY", answer: "Permanent" },
        { prompt: "Antonym of OPTIMIST", answer: "Pessimist" },
        { prompt: "Antonym of SCARCE", answer: "Plentiful" },
      ],
      pyqExampleId: "acca7715-40b0-4bcd-815b-ecfea83e72bc",
      traps: [
        {
          title: "The synonym hides among the options",
          body: "The mirror of the synonym trap: an antonym question usually offers a word of the SAME meaning too. Check the direction before you mark.",
        },
        {
          title: "Not every opposite takes un-",
          body: "Adding a prefix does not always make a real word (unbrave is not English). When no prefix fits, look for a separate word.",
        },
      ],
    },
  ],
};
