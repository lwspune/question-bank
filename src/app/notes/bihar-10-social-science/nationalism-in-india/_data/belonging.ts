import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_NI_BELONGING_NOTE: SubtopicNote = {
  subtopicName: "The Sense of Collective Belonging",
  title: "The Sense of Collective Belonging",
  oneLineDefinition:
    "Writers, painters and leaders made Indians feel they were one people: Bankim's Vande Mataram, Abanindranath's Bharat Mata, Rabindranath Tagore's folk collections, national flags and new histories of India's past.",
  whyItMatters:
    "1 question: the 2026 paper asked, as an MCQ, to whom Gandhiji gave the title of Gurudev. Learn which title each leader gave the other, and who made which song, painting or flag.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxni-culture-symbols",
      name: "Titles, songs, pictures and flags of the nation",
      intuition:
        "People will march for something they can see and sing. So the nation was given a mother's face, a hymn, a flag and a proud story. Even the names leaders gave one another, Mahatma and Gurudev, became part of that shared feeling.",
      definition:
        "- **Gurudev and Mahatma:** Gandhiji called **Rabindranath Tagore 'Gurudev'**, and Tagore is credited with calling Gandhiji **'Mahatma'**.\n" +
        "- **Vande Mataram:** a hymn to the motherland written by **Bankim Chandra Chattopadhyay** in the 1870s and later placed in his novel **Anandamath**. It was sung widely in the Swadeshi movement in Bengal. Bankim first created the image of **Bharat Mata**.\n" +
        "- **Bharat Mata painting:** by **Abanindranath Tagore**, who showed her as a calm, spiritual ascetic.\n" +
        "- **Folklore:** Rabindranath Tagore gathered ballads, nursery rhymes and myths in Bengal; Natesa Sastri brought out Tamil folk tales as The Folklore of Southern India.\n" +
        "- **Flags:** the Swadeshi flag of Bengal (red, green and yellow, with eight lotuses); Gandhiji's Swaraj flag of 1921 (red, green and white, with a spinning wheel in the middle).\n" +
        "- **History:** Indians wrote of a glorious past to answer the British claim that Indians were backward. Because these symbols and stories were mostly Hindu, people of other communities often felt left out.",
      table: {
        columns: ["Title, song or picture", "By whom", "For whom or what"],
        rows: [
          { cells: ["Gurudev", "Gandhiji", "Rabindranath Tagore"], pyqExampleId: "28c6af03-0efd-4e14-a73b-bdb84348d44f", noteAmber: "Board 2026 asked to whom Gandhiji gave this title." },
          { cells: ["Mahatma", "Credited to Rabindranath Tagore", "Gandhiji"] },
          { cells: ["Vande Mataram", "Bankim Chandra Chattopadhyay", "The motherland, later in the novel Anandamath"] },
          { cells: ["Bharat Mata painting", "Abanindranath Tagore", "India as a calm, spiritual mother"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which novel was Vande Mataram included, and in which movement was it sung widely?",
        steps: [
          "Bankim Chandra Chattopadhyay wrote the hymn and later put it in his novel Anandamath.",
          "It was sung widely during the Swadeshi movement in Bengal.",
        ],
        answer: "Anandamath; the Swadeshi movement",
      },
      practiceSet: [
        { prompt: "Who painted the famous image of Bharat Mata as an ascetic?", answer: "Abanindranath Tagore" },
        { prompt: "What was in the middle of Gandhiji's Swaraj flag?", answer: "A spinning wheel" },
        { prompt: "Why did some communities feel left out of these national symbols?", answer: "The past and the images celebrated were mostly Hindu" },
      ],
      pyqExampleId: "28c6af03-0efd-4e14-a73b-bdb84348d44f",
      traps: [
        {
          title: "Titles swapped",
          body: "Gandhiji gave Tagore the name Gurudev; Tagore gave Gandhiji the name Mahatma. Do not reverse them.",
        },
        {
          title: "Abanindranath and Rabindranath confused",
          body: "Abanindranath Tagore painted Bharat Mata. Rabindranath Tagore wrote poems and collected folk songs and tales.",
        },
      ],
    },
  ],
};
