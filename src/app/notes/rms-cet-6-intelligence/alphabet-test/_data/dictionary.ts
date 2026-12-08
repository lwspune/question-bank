import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_AT_DICTIONARY_NOTE: SubtopicNote = {
  subtopicName: "Dictionary Order",
  title: "Dictionary Order",
  oneLineDefinition:
    "Words are put in dictionary order by comparing them letter by letter; the first letter where two words differ decides which comes first, and a shorter word comes before a longer word that begins with it.",
  whyItMatters:
    "Six of the ten questions, three EASY and three MODERATE. Five ask for the dictionary order of four or five words (fruits beginning with A, words beginning with Ext or Sel), and one asks which word is third when the order is reversed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6atdi-order",
      name: "Putting words in dictionary order",
      intuition:
        "A dictionary sorts by the first letter, then, among words with the same first letter, by the second, and so on. So look along the words together and stop at the first letter where they differ: only that letter matters.",
      definition:
        "- Compare the **first letters**; the one earlier in the alphabet comes first.\n" +
        "- If they match, move to the **next letter**, and keep going until two letters differ.\n" +
        "- A word that is the **start of a longer word** comes first: Sell before Seller, Plan before Planet.\n" +
        "- With many words sharing a start (Extract, Extradition, Extravagant), sort by the **first letter after the shared part**.",
      formula: {
        label: "Deciding letter",
        latex: "\\text{first position where the letters differ}",
        symbols: [
          { symbol: "earlier letter", meaning: "that word comes first" },
        ],
      },
      authoredExample: {
        prompt: "Arrange in dictionary order: Plant, Planet, Plan, Plate.",
        steps: [
          "All begin with Pla. Plan is the start of Planet and Plant, so it comes first.",
          "Planet against Plant: plan-e and plan-t, and e comes before t.",
          "Plate: pla-t against pla-n, so it comes after both.",
        ],
        answer: "Plan, Planet, Plant, Plate",
      },
      selfCheckExample: {
        prompt: "Which comes first in a dictionary: Garden or Garage?",
        steps: ["gar-a against gar-d."],
        answer: "Garage",
      },
      practiceSet: [
        { prompt: "Arrange in dictionary order: Mint, Mango, Mustard, Melon.", answer: "Mango, Melon, Mint, Mustard" },
        { prompt: "Which comes third in dictionary order: Cable, Cabin, Cab, Cabbage?", answer: "Cabin (Cab, Cabbage, Cabin, Cable)" },
        { prompt: "Arrange in dictionary order: Pencil, Pen, Penny, Pension.", answer: "Pen, Pencil, Penny, Pension" },
        { prompt: "Which comes last in dictionary order: Stone, Storm, Stove, Stop?", answer: "Stove" },
      ],
      pyqExampleId: "0ecf032d-8653-42a0-a63b-f2771373d64e",
      traps: [
        {
          title: "Putting the shorter word last",
          body: "Pen comes before Pencil: when one word runs out, it comes first.",
        },
        {
          title: "Stopping at the first letter",
          body: "When the first letters match, the answer is decided further along; Bonus comes before Bound because n comes before u in the third place.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6atdi-reverse",
      name: "Reverse dictionary order",
      intuition:
        "Reverse dictionary order is the normal order read from the bottom up. The safest way is to sort the words normally first, then count from the other end.",
      definition:
        "- Sort the words in **normal** dictionary order first.\n" +
        "- **Reverse order** is that list read backwards.\n" +
        "- Of n words, the **k-th in reverse** is the **(n − k + 1)-th** in normal order.",
      formula: {
        label: "Position in reverse",
        latex: "k\\text{-th in reverse} = (n - k + 1)\\text{-th in normal order}",
        symbols: [
          { symbol: "n", meaning: "the number of words" },
          { symbol: "k", meaning: "the place asked for in reverse order" },
        ],
      },
      authoredExample: {
        prompt: "In reverse dictionary order, which word is second: Kite, King, Kind, Kiss?",
        steps: [
          "Normal order: Kind, King, Kiss, Kite.",
          "Second in reverse is \\(4 - 2 + 1 = 3\\)rd in normal order.",
        ],
        answer: "Kiss",
      },
      selfCheckExample: {
        prompt: "Of 5 words, the 2nd in reverse order is which place in normal order?",
        steps: ["5 − 2 + 1."],
        answer: "4th",
      },
      practiceSet: [
        { prompt: "In reverse dictionary order, which comes first: Apple, Bat, Cat?", answer: "Cat" },
        { prompt: "Write Rain, Rail, Raid in reverse dictionary order.", answer: "Rain, Rail, Raid" },
        { prompt: "Of 6 words, the first in reverse order is which in normal order?", answer: "The 6th" },
        { prompt: "Which comes last in reverse dictionary order: Zebra, Yak, Ant?", answer: "Ant" },
      ],
      pyqExampleId: "a1f9f93a-86d2-41ed-9a7e-419159be131c",
      traps: [
        {
          title: "Answering from the normal list",
          body: "Sort normally, then count from the end: of four words, the 3rd in reverse order is the 2nd in normal order.",
        },
      ],
    },
  ],
};
