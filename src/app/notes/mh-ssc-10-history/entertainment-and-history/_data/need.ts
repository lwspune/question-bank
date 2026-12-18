import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_EN_NEED_NOTE: SubtopicNote = {
  subtopicName: "Why do we need Entertainment",
  title: "Why do we need Entertainment: Active and Passive Entertainment",
  oneLineDefinition:
    "Things that refresh our minds and make us happy are sources of entertainment; healthy entertainment builds personality and efficiency, and it can be active or passive.",
  whyItMatters:
    "This page has 2 questions: a short note on the need of entertainment, set in the 2020 board paper and again in the book's exercise. Learn the book's four benefits and its two categories with an example each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshen-need",
      name: "The need for entertainment",
      intuition:
        "After hours of study a game of cricket or a favourite song makes you feel fresh again. That fresh feeling is what the book means by entertainment, and it is why entertainment helps you work better.",
      definition:
        "**Sources of entertainment:** things that help **refresh our minds** and give a **feeling of happiness**, such as various hobbies, games, drama and film, writing and reading.\n\n" +
        "**Why we need it:**\n" +
        "- **Healthy entertainment of excellent quality** is essential for the **healthy growth of one's personality**.\n" +
        "- It keeps our minds **lively and fresh**.\n" +
        "- It may also make us feel **physically more energetic**, so our **efficiency at work improves**.\n" +
        "- Pursuing **hobbies and games** helps in **personality development**.\n\n" +
        "**In India:** many **festivals, sports and dance and music** were developed as forms of entertainment **since ancient times**, and varied forms are available in the modern period as well.",
      table: {
        columns: ["Benefit", "What the book says"],
        rows: [
          { cells: ["Personality", "Healthy entertainment is essential for the healthy growth of personality"] },
          { cells: ["Mind", "Keeps our minds lively and fresh"] },
          { cells: ["Body and work", "Makes us more energetic, so efficiency at work improves"] },
          { cells: ["Hobbies and games", "Help in personality development"] },
        ],
      },
      pyqExampleId: "a5a4e730-28d7-4ea4-8bed-c095b283040d",
      selfCheckExample: {
        prompt: "Riya plays badminton every evening and finds she studies better afterwards. Which two benefits of entertainment from the book does this show?",
        steps: [
          "Entertainment keeps the mind lively and fresh.",
          "It makes us feel physically more energetic, so efficiency at work improves.",
        ],
        answer: "A lively, fresh mind, and more energy that improves her efficiency at work.",
      },
      practiceSet: [
        { prompt: "Name any three sources of entertainment given in the book.", answer: "Any three: hobbies, games, drama and film, writing and reading" },
        { prompt: "What kind of entertainment is essential for the healthy growth of personality?", answer: "Healthy entertainment of excellent quality" },
        { prompt: "Name two forms of entertainment developed in India since ancient times.", answer: "Any two: festivals, sports, dance and music" },
      ],
      traps: [
        {
          title: "Write the book's benefits, not your own essay",
          body: "The short note is marked on the book's points: **healthy growth of personality, a lively and fresh mind, more energy and better efficiency, hobbies and games for personality development**. General lines about rest and fun earn little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshen-active-passive",
      name: "Active and passive entertainment",
      intuition:
        "Playing football is entertainment you do; watching a football match is entertainment you only watch. The book calls the first active and the second passive.",
      definition:
        "Entertainment can be classified into **two categories, active and passive**.\n\n" +
        "- **Active entertainment** expects an individual's **mental and physical participation**. Examples: **practising handicrafts** and **taking part in sports**.\n" +
        "- **Passive entertainment:** we are **not actual participants but only viewers**. Examples: **watching a sports match**, **listening to music**, **watching a movie**.",
      table: {
        columns: ["Category", "Meaning", "Examples from the book"],
        rows: [
          { cells: ["Active", "Mental and physical participation", "Practising handicrafts, taking part in sports"] },
          { cells: ["Passive", "Only a viewer, not a participant", "Watching a match, listening to music, watching a movie"] },
        ],
      },
      pyqExampleId: "fbd7412b-f4a2-4b34-97c3-12d8e6f39ccb",
      selfCheckExample: {
        prompt: "Sort these into active and passive entertainment: making a clay pot, watching a film, playing kabaddi, listening to a song.",
        steps: [
          "Active means taking part with mind and body: making a clay pot (a handicraft) and playing kabaddi (a sport).",
          "Passive means only viewing or listening: watching a film and listening to a song.",
        ],
        answer: "Active: making a clay pot, playing kabaddi. Passive: watching a film, listening to a song.",
      },
      practiceSet: [
        { prompt: "Into how many categories does the book classify entertainment? Name them.", answer: "Two: active and passive" },
        { prompt: "In which type of entertainment are we only viewers?", answer: "Passive entertainment" },
        { prompt: "Give one example of active entertainment from the book.", answer: "Practising handicrafts or taking part in sports" },
      ],
      traps: [
        {
          title: "Watching sport is passive",
          body: "A **sports match you watch** is **passive** entertainment; **taking part** in sport is **active**. The same game can be either, depending on whether you play or watch.",
        },
      ],
    },
  ],
};
