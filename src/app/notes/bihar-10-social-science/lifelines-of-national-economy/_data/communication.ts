import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_LL_COMMUNICATION_NOTE: SubtopicNote = {
  subtopicName: "Communication",
  title: "Communication",
  oneLineDefinition:
    "Communication is of two kinds, personal (post, telephone) and mass (radio, television, newspapers, films); India has the largest postal network in the world, and radio broadcasting began here in 1923.",
  whyItMatters:
    "1 question. A 2024 MCQ asked who started radio broadcasting in India. Learn the firsts and the largest of Indian communication with their names.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxll-media",
      name: "Personal and mass communication, and the beginning of radio",
      intuition:
        "A letter or a phone call reaches one person; a radio programme or a newspaper reaches lakhs at once. Sort every means of communication into personal or mass, and remember who began each.",
      definition:
        "- **Personal communication:** letters, cards and telephone calls, between one person and another.\n" +
        "- **Mass communication:** radio, television, newspapers, magazines, books and films. It entertains and makes people aware of national programmes and policies.\n" +
        "- **Post:** the Indian postal network is the **largest in the world**. Cards and envelopes are **first-class mail**, carried by air; book packets and registered newspapers are **second-class mail**, carried by surface.\n" +
        "- **Radio:** broadcasting in India began with the **Radio Club of Bombay in 1923**. Today **All India Radio (Akashvani)** broadcasts in national, regional and local languages.\n" +
        "- **Television:** **Doordarshan**, the national channel, is one of the largest terrestrial networks in the world.\n" +
        "- **Newspapers** come out in about 100 languages and dialects; the most are in Hindi, then English and Urdu. India is the **largest producer of feature films** in the world.",
      table: {
        columns: ["Means", "Fact to remember"],
        rows: [
          {
            cells: ["Radio", "Began with the Radio Club of Bombay in 1923; now All India Radio (Akashvani)"],
            noteAmber: "Board 2024 asked who started radio broadcasting in India.",
          },
          { cells: ["Post", "Largest postal network in the world"] },
          { cells: ["Television", "Doordarshan, one of the largest terrestrial networks in the world"] },
          { cells: ["Newspapers", "Published in about 100 languages; most in Hindi"] },
          { cells: ["Films", "India is the largest producer of feature films in the world"] },
        ],
      },
      pyqExampleId: "25212fc1-03d7-4f14-91e0-2175bc0bef80",
      practiceSet: [
        { prompt: "In which language are the largest number of newspapers in India published?", answer: "Hindi" },
        { prompt: "Is a book packet first-class or second-class mail?", answer: "Second-class mail, carried by surface" },
        { prompt: "What is the national television channel of India called?", answer: "Doordarshan" },
      ],
      traps: [
        {
          title: "Akashvani began radio",
          body: "Akashvani (All India Radio) came later. Broadcasting was begun by a private club, the Radio Club of Bombay, in 1923; the Calcutta club followed.",
        },
        {
          title: "Telephone as mass communication",
          body: "A telephone call is between two people, so it is personal communication. Mass communication reaches many at once: radio, television, newspapers and films.",
        },
      ],
    },
  ],
};
