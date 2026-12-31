import type { SubtopicNote } from "@/app/notes/_types";

export const BITE_VO_ONE_WORD_NOTE: SubtopicNote = {
  subtopicName: "One-word Substitution",
  title: "One-word Substitution",
  oneLineDefinition:
    "One word that stands for a whole phrase.",
  whyItMatters:
    "9 questions, 8 of them EASY. The options usually come from one family of ideas, so the small difference between them decides.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitevo-ows-people",
      name: "Words for qualities and writing",
      intuition:
        "Underline the key part of the phrase. Every part of it must be covered by the word you choose.",
      definition:
        "- **Key words**: find the one or two words in the phrase that no option may miss.\n" +
        "- **Endings**: -ible or -able means \"able to be\". -ist is a person, -ism is a belief or practice.\n" +
        "- **Roots**: phil means love, mis means hatred, anthrop means human, ego means self.",
      table: {
        columns: ["Word","Meaning"],
        rows: [
          { cells: ["Altruism","unselfish concern for others"] },
          { cells: ["Egoism","concern mainly for oneself"] },
          { cells: ["Misanthropy","dislike of human beings"] },
          { cells: ["Philanthropy","love of humanity, shown by giving"] },
          { cells: ["Nepotism","favouring one's relatives"] },
          { cells: ["Exegesis","critical explanation of a text"] },
          { cells: ["Divisible","able to be divided"] },
          { cells: ["Affidavit","a written statement sworn to be true"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give one word for \"a person who hates human beings\".",
        steps: [
          "Mis means hate and anthrop means human.",
          "The ending must name a person.",
        ],
        answer: "misanthrope",
      },
      practiceSet: [
        { prompt: "One word: favouring one's own relatives.", answer: "nepotism" },
        { prompt: "One word: able to be eaten.", answer: "edible" },
        { prompt: "One word: a sworn written statement.", answer: "affidavit" },
        { prompt: "One word: critical explanation of a text.", answer: "exegesis" },
      ],
      pyqExampleId: "c23f9ba3-cc7b-4db0-8cb0-005a2da5a66e",
      traps: [
        {
          title: "Giving against caring",
          body: "\"Philanthropy\" is shown mostly through gifts and charity. A phrase about selflessness as a rule of conduct points to \"altruism\".",
        },
        {
          title: "Wrong part of the sum",
          body: "Dividend, quotient and remainder are names of numbers in a division. A phrase meaning \"able to be divided\" needs an adjective ending in -ible.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitevo-ows-things",
      name: "Words for things and events",
      intuition:
        "Many options name a part, a neighbour or a wider class of the thing described. Pick the word that fits exactly, no bigger and no smaller.",
      definition:
        "- **Part or whole**: one object of a set is not the word for the whole set.\n" +
        "- **Sworn or plain, old or new**: check for extra conditions hidden in an option.\n" +
        "- **Scale**: phrases such as \"on a mass scale\" need a word of that size.",
      table: {
        columns: ["Word","Meaning"],
        rows: [
          { cells: ["Regalia","all the symbols of royalty"] },
          { cells: ["Sceptre","the rod held by a monarch"] },
          { cells: ["Holocaust","destruction or slaughter on a mass scale"] },
          { cells: ["Cenotaph","memorial to people buried elsewhere"] },
          { cells: ["Protocol","rules of diplomatic etiquette and precedence"] },
          { cells: ["Hierarchy","a system of ranks"] },
          { cells: ["Relief","a carving raised from its surface"] },
          { cells: ["Tracery","ornamental stonework in windows"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give one word for \"a monument to dead people whose bodies lie somewhere else\".",
        steps: [
          "The body is not under it, so it is not a tomb.",
        ],
        answer: "cenotaph",
      },
      practiceSet: [
        { prompt: "One word: a system of ranks.", answer: "hierarchy" },
        { prompt: "One word: the rod held by a king.", answer: "sceptre" },
        { prompt: "One word: raised carving on a wall.", answer: "relief" },
        { prompt: "One word: rules of diplomatic manners.", answer: "protocol" },
      ],
      pyqExampleId: "f952b247-ab05-4522-b9af-446aed61b31d",
      traps: [
        {
          title: "One item for the whole set",
          body: "A single rod or crown is only one symbol. When the phrase says \"symbols\", choose the word for the whole collection.",
        },
        {
          title: "Close but not exact",
          body: "\"Formalism\" and \"statesmanship\" sound official. Formalism is love of form and statesmanship is skill in public affairs, so neither names a code of manners.",
        },
      ],
    },
  ],
};
