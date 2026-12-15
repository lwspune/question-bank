import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_RC_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Order and Matching",
  title: "Order and Matching",
  oneLineDefinition:
    "Questions that ask you to put events from the passage in time order, or to match names, places and ideas in two lists.",
  whyItMatters:
    "A matching or ordering answer is only right if every pair or position is right. A fixed method finds it with two or three checks, not four.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsrcor-time",
      name: "Time order from the passage",
      intuition:
        "Write each event with its date beside it, then sort. Passages give dates in years, centuries or 'years ago', so put them on one scale first.",
      definition:
        "- Find each event's **date or clue** in the passage and write it down.\n" +
        "- Put them on **one scale**: all as years AD, or all as years ago.\n" +
        "- In **years ago**, the bigger number is earlier.\n" +
        "- Fix the **first** and **last** event first; usually only one option has both right.",
      table: {
        columns: ["Question", "Dates the passage gives", "Order"],
        rows: [
          { cells: ["Forest laws, Salt Satyagraha, Sangamner office, Bhilwad satyagraha", "After 1866; May 1930; the office before 22 July 1930; Bhilwad on 5 August", "d, b, c, a"], pyqExampleId: "52ee2df5-58a5-40a5-9f5f-fa90b9541d8e" },
          { cells: ["Homo erectus, Dryopithecus, cave art, Australopithecus", "1.9 million, 15 million, 18,000, about 4 million years ago", "Dryopithecus, Australopithecus, Homo erectus, cave art"], pyqExampleId: "17de41aa-45d9-43f5-a9cd-ee89dfcabe06" },
          { cells: ["Hominid species from earliest to modern", "Habilis 2.6, erectus 1.9 million years ago, then heidelbergensis and sapiens", "Habilis, erectus, heidelbergensis, sapiens"], pyqExampleId: "7509b1c7-1f02-4792-80f7-4b1f2bb737fa" },
        ],
      },
      pyqExampleId: "17de41aa-45d9-43f5-a9cd-ee89dfcabe06",
      selfCheckExample: {
        prompt: "Put in order: an event 500,000 years ago, one 2 million years ago, one 10,000 years ago.",
        steps: ["Years ago: the biggest number is earliest.", "2 million, then 500,000, then 10,000."],
        answer: "2 million, 500,000, 10,000 years ago.",
      },
      practiceSet: [
        { prompt: "Which two positions should you fix first in an ordering question?", answer: "The first and the last" },
      ],
      traps: [
        {
          title: "Years ago, read forwards",
          body: "Sorting 'years ago' figures from small to large gives the order from **latest to earliest**: the reverse of what most questions ask.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrcor-match",
      name: "Matching two lists",
      intuition:
        "Start with the pair you are surest of, strike out every option that gets it wrong, and repeat. Two sure pairs usually leave one option.",
      definition:
        "- Find the item whose match the passage states most plainly.\n" +
        "- Strike out every option that pairs it differently.\n" +
        "- Take the next surest pair among the options left.\n" +
        "- Some questions allow **more than one** match per item; read the instruction above the lists.",
      table: {
        columns: ["Lists", "Surest pair to start with", "Answer"],
        rows: [
          { cells: ["Archaeologists and their ideas", "Ian Hodder with Contextual Archaeology", "(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)"], pyqExampleId: "2f8e9470-856a-47bc-b4e3-e96fbcca46ae" },
          { cells: ["Places of the 1930 forest satyagraha and what happened there", "Sangamner with the Jungle Satyagraha Samiti office", "a-IV, b-III, c-I, d-II"], pyqExampleId: "0fff9dc0-64e8-4622-88ae-9836801a02d4" },
          { cells: ["Instruments that use mirrors, and those that use lenses", "Headlights use a mirror", "(i), (iv), (v); (ii), (iii), (vi)"], pyqExampleId: "f5bfe7bc-7532-45ea-8d60-d69d7b324c78" },
          { cells: ["Atoms and ions by electron count, more than one match allowed", "10 electrons: neon and the ions with 10", "I-a, b, c, d; II-d; III-b, d; IV-a, c"], pyqExampleId: "1c6cc9c3-9e66-4d65-a6b7-c2324f428fb4" },
        ],
      },
      pyqExampleId: "2f8e9470-856a-47bc-b4e3-e96fbcca46ae",
      selfCheckExample: {
        prompt: "You are sure (a) matches (ii). Options: (A) a-ii, b-i; (B) a-iii, b-ii; (C) a-ii, b-iii; (D) a-i, b-ii. Which remain?",
        steps: ["Keep only options with a-ii.", "(A) and (C) keep it; (B) and (D) do not."],
        answer: "(A) and (C); now settle (b).",
      },
      practiceSet: [
        { prompt: "In a matching question, which pair do you check first?", answer: "The one the passage states most plainly" },
      ],
      traps: [
        {
          title: "Three right, one wrong",
          body: "Options are built so that each shares most pairs with the answer. An option with three correct pairs scores nothing: check the last pair too.",
        },
      ],
    },
  ],
};
