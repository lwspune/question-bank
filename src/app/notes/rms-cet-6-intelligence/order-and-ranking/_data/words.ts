import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_OR_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Logical Order of Words",
  title: "Logical Order of Words",
  oneLineDefinition:
    "Words are put in a logical order by finding the kind of order they follow: what happens first to last, smallest to largest, or a part to the whole it belongs to.",
  whyItMatters:
    "Eight of the eighteen questions: five EASY, two MODERATE and the chapter's one HARD question. They order a seed to a table, a plant to a sandwich, a letter to a book, an illness to recovery, a letter in the post, the Earth down to a district, and a village up to a state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6orwo-sequence",
      name: "Finding the order",
      intuition:
        "First decide what kind of order the words follow. Is it a story in time (ill, doctor, treatment, recovery)? A growth from small to big? Parts building a whole? Once you know the kind, the first and last words are usually obvious, and the options with the wrong first word can be dropped at once.",
      definition:
        "- Decide the **kind of order**: **time** (what happens first), **size** (smallest to largest or the reverse), or **part to whole**.\n" +
        "- Find the **first word** and **last word**; drop every option that does not start and end with them.\n" +
        "- Place the middle words by asking what must happen just before each.\n" +
        "- Read your answer as a sentence: seed grows into a plant, the plant into a tree.",
      table: {
        columns: ["Kind of order", "Example"],
        rows: [
          { cells: ["Time", "Seed, Plant, Flower, Fruit"] },
          { cells: ["Size, small to large", "House, Street, Town, City"] },
          { cells: ["Part to whole", "Page, Chapter, Book, Library"] },
          { cells: ["Making something", "Cotton, Thread, Cloth, Shirt"] },
        ],
        caption: "Check whether the options go small to large or large to small.",
      },
      selfCheckExample: {
        prompt: "Arrange in a logical order: 1. Cloth 2. Cotton 3. Shirt 4. Thread.",
        steps: ["Cotton is spun into thread, woven into cloth, sewn into a shirt."],
        answer: "2, 4, 1, 3",
      },
      practiceSet: [
        { prompt: "Arrange: 1. Infant 2. Adult 3. Child 4. Teenager.", answer: "1, 3, 4, 2" },
        { prompt: "Arrange: 1. Night 2. Morning 3. Evening 4. Noon.", answer: "2, 4, 3, 1" },
        { prompt: "Arrange: 1. City 2. House 3. Street 4. Country.", answer: "2, 3, 1, 4" },
        { prompt: "Arrange: 1. Harvest 2. Sowing 3. Ploughing 4. Watering.", answer: "3, 2, 4, 1" },
      ],
      pyqExampleId: "e9bb9159-93f1-4341-9f2f-3e22741ed81c",
      traps: [
        {
          title: "Going the wrong way",
          body: "If the options start with the biggest item, the order runs large to small; check the first word of each option.",
        },
        {
          title: "Mixing two kinds of order",
          body: "Pick one kind (time, size, or part to whole) and keep to it for every word.",
        },
      ],
    },
  ],
};
