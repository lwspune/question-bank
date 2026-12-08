import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_RC_READING_NOTE: SubtopicNote = {
  subtopicName: "Reading Passages and Poems",
  title: "Reading Passages and Poems",
  oneLineDefinition:
    "Comprehension questions test whether you can find a fact in the passage, see what it implies, and, for a poem, read its pictures and figures of speech; the answer always comes from the text, not from what you already know.",
  whyItMatters:
    "All 18 questions of the chapter are on this page: 13 on prose passages (a museum piece, International Women's Day, a passage on great books) and 5 on a poem. Each paper set one or two passages of five to eight questions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9rcre-prose",
      name: "Reading a prose passage",
      intuition:
        "Read the questions first, then the passage, so you know what to look for. Most questions point to one or two sentences. Find those sentences, read them closely, and choose the option that says the same thing in other words.",
      definition:
        "- **Fact questions** (who, when, where, how many): the answer is stated. Find the sentence; check every detail (a year, a place, a number) against it.\n" +
        "- **Meaning and purpose questions**: the answer is a fair summary of the passage's main point, usually from its first or last paragraph.\n" +
        "- **Not given / not true questions**: three options are in the passage; the answer is the one that is **not there or is contradicted**.\n" +
        "- **Statement sets** (which of (a), (b), (c) are true): test each statement on its own against the text, then pick the option with exactly the true ones.\n" +
        "- Never answer from outside knowledge: if the passage says something, that is the answer here.",
      table: {
        columns: ["Question word", "Look for"],
        rows: [
          { cells: ["When / in which year", "A date or year in the passage, and the event tied to it"] },
          { cells: ["Where", "A place name next to the event asked about"] },
          { cells: ["Why", "Because, so, as, since, for this reason"] },
          { cells: ["Which is NOT given", "The option you cannot find, or that the text contradicts"] },
        ],
      },
      selfCheckExample: {
        prompt: "A passage says: 'The library opened in 1920 as a reading room. In 1935 it became a public library with 10,000 books.' When did the public library open?",
        steps: ["Two years are given; tie each to its event."],
        answer: "1935",
      },
      practiceSet: [
        { prompt: "Where in a passage is its main idea most often found?", answer: "In the first or the last paragraph" },
        { prompt: "An option is true in real life but not in the passage. Should you choose it?", answer: "No; answer only from the passage" },
        { prompt: "In a 'which is not given' question, how many options are in the passage?", answer: "Three" },
        { prompt: "What should you read first: the passage or the questions?", answer: "The questions" },
      ],
      pyqExampleId: "477917ae-1bf0-45d1-b178-aa696e00b502",
      traps: [
        {
          title: "Two dates, two events",
          body: "Passages about history give several years and places close together. Tie each one to its own event before answering, and match the exact words of the question.",
        },
        {
          title: "Part of the answer",
          body: "An option that gives only one of several listed items is incomplete. If the passage lists three demands, the answer names all three.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9rcre-poem",
      name: "Reading a poem",
      intuition:
        "A poem says a lot in few words, through pictures. Read it twice: once for the story (who, where, what time of day), and once for the pictures (what is compared to what). Questions ask for both.",
      definition:
        "- First read for the **scene**: time of day, place, who speaks.\n" +
        "- **Simile**: a comparison using **like** or **as** (her smile, like sunshine).\n" +
        "- **Metaphor**: a comparison without like or as (life is a journey).\n" +
        "- **Personification**: a thing given human actions or feelings (the wind whispered).\n" +
        "- **Alliteration**: the same **first sound** repeated in nearby words (**s**ilver **s**ands **s**hine).\n" +
        "- **Word meanings in a poem**: older words appear, like **bower** (a shady place under trees or climbing plants) and **grove** (a small group of trees).",
      table: {
        columns: ["Line", "Figure of speech"],
        rows: [
          { cells: ["The stars danced in the sky", "Personification"] },
          { cells: ["As brave as a lion", "Simile"] },
          { cells: ["The classroom was a zoo", "Metaphor"] },
          { cells: ["Peter picked a peck of peppers", "Alliteration"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the figure of speech: 'The lake was a mirror of glass.'",
        steps: ["A comparison, without like or as."],
        answer: "Metaphor",
      },
      practiceSet: [
        { prompt: "Name the figure of speech: 'The leaves sang in the breeze.'", answer: "Personification" },
        { prompt: "Name the figure of speech: 'Busy bees buzz.'", answer: "Alliteration" },
        { prompt: "Name the figure of speech: 'His heart was as cold as ice.'", answer: "Simile" },
        { prompt: "What is a grove?", answer: "A small group of trees" },
      ],
      pyqExampleId: "566b3218-2309-4787-846e-cc41317a374e",
      traps: [
        {
          title: "Two figures in one line",
          body: "A line can hold more than one figure of speech. When the question quotes only part of a line, look at those words alone.",
        },
        {
          title: "Literal against poetic",
          body: "When a poem gives an ordinary word an unusual adjective, the question usually wants the poetic reason, not the plain meaning of the word.",
        },
      ],
    },
  ],
};
