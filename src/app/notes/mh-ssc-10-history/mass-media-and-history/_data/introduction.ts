import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_MM_INTRODUCTION_NOTE: SubtopicNote = {
  subtopicName: "Introduction to Mass Media",
  title: "Introduction to Mass Media: What the Two Words Mean",
  oneLineDefinition:
    "Mass means an aggregation of people and media means the modes of communication, so mass media is the field of mass communication: news sent to many people at once.",
  whyItMatters:
    "This page has 1 question, from the 2025 board paper: explain with reasons why we need mass media to give a free flow of information to all strata of society. Learn the meaning of the two words first; every answer in this chapter starts from it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshmm-meaning",
      name: "Mass media: the meaning and the old way of spreading news",
      intuition:
        "Think of a king who wants every village to hear his order. Long ago a crier ran through the streets beating a drum and shouting the news. Today a newspaper, the radio or the television does the same job for millions of people at the same time.",
      definition:
        "**Mass media** is made of two words:\n" +
        "- **Mass** here means an **aggregation of people**.\n" +
        "- **Media** means the **various modes of communication**.\n\n" +
        "So mass media is a **field of mass communication**. Through a medium of communication we can easily send information to a far away destination.\n\n" +
        "**In the olden days:** a **crier** would run in the streets **beating drums** and crying out important news according to the orders of the king. The news then spread among people **by word of mouth**.\n\n" +
        "**For the reason question:** we need mass media to facilitate a **free flow of information to all strata of society**. Give one point for each medium: newspapers (news, editorials, a platform for readers' opinions, a stronger democracy), radio (special programmes for farmers, workers, the youth and women) and television (the actual visuals of an event).",
      table: {
        columns: ["Word or idea", "Meaning in the book"],
        rows: [
          { cells: ["Mass", "An aggregation of people"] },
          { cells: ["Media", "Various modes of communication"] },
          { cells: ["Mass media", "A field of mass communication"] },
          { cells: ["News in the olden days", "A crier beating drums in the streets, then word of mouth"] },
          { cells: ["Why we need it", "A free flow of information to all strata of society"], pyqExampleId: "96b167d6-cecb-4e9d-9a91-31d9436dce94", noteAmber: "Board 2025 asked this as an 'explain with reasons' item." },
        ],
      },
      pyqExampleId: "96b167d6-cecb-4e9d-9a91-31d9436dce94",
      selfCheckExample: {
        prompt: "In a story set long ago, a man walks through a village beating a drum and shouting that the king has ordered a new tax. What is this man called in the book, and how did his news then spread?",
        steps: [
          "The book says that in the olden days a crier ran in the streets beating drums.",
          "He cried out important news according to the orders of the king.",
          "After that the news spread among people by word of mouth.",
        ],
        answer: "He is a crier; the news then spread among people by word of mouth.",
      },
      practiceSet: [
        { prompt: "What does the word 'mass' mean in 'mass media'?", answer: "An aggregation of people" },
        { prompt: "What does the word 'media' mean?", answer: "Various modes of communication" },
        { prompt: "Mass media is a field of what?", answer: "Mass communication" },
      ],
      traps: [
        {
          title: "Define both words, not just one",
          body: "A definition of mass media needs **both** halves: **mass** is an aggregation of people and **media** is the modes of communication. Writing only 'newspapers and TV' gives examples, not the meaning.",
        },
      ],
    },
  ],
};
