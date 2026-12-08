import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GR_PREPOSITIONS_NOTE: SubtopicNote = {
  subtopicName: "Prepositions and Joining Words",
  title: "Prepositions and Joining Words",
  oneLineDefinition:
    "Prepositions show time, place and how (on Monday, under the table, by bus); conjunctions join ideas (and, but, so, because) and interjections show sudden feeling (Wow!).",
  whyItMatters:
    "Nineteen questions are here: fifteen EASY and four MODERATE. Thirteen ask for a preposition of time, place or travel, and six for a joining word (but, so, because) or an interjection.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6grpr-prepositions",
      name: "Prepositions of time and place",
      intuition:
        "Time prepositions go from small to big: at a clock time, on a day or date, in a month, year or part of the day. Place prepositions say where one thing is compared with another.",
      definition:
        "- **at** a clock time (at 5 o'clock), **on** a day or date (on Monday, on 3 May), **in** a month, year or part of the day (in June, in the evening).\n" +
        "- **between** two people or things; **among** three or more.\n" +
        "- **by** a means of travel (by bus, by car), but **on** foot.\n" +
        "- **about** with worried, anxious, sure: 'worried about the test'.\n" +
        "- **under** below; **over** above without touching; **on** touching the top.",
      table: {
        columns: ["Phrase", "Preposition"],
        rows: [
          { cells: ["___ 7 o'clock", "at"] },
          { cells: ["___ Friday / ___ 15 August", "on"] },
          { cells: ["___ July / ___ 2025 / ___ the morning", "in"] },
          { cells: ["divide ___ two friends", "between"] },
          { cells: ["share ___ five children", "among"] },
          { cells: ["travel ___ train", "by"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'The shop opens ___ 9 o'clock.'",
        steps: ["A clock time."],
        answer: "at",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'My birthday is ___ 12 March.'", answer: "on" },
        { prompt: "Fill the blank: 'We go for a walk ___ the evening.'", answer: "in" },
        { prompt: "Fill the blank: 'The mango was shared ___ the two sisters.'", answer: "between" },
        { prompt: "Fill the blank: 'The ball rolled ___ the bed.'", answer: "under" },
      ],
      pyqExampleId: "1caa0cd2-f707-48d2-a2a9-90629e8e5c26",
      traps: [
        {
          title: "Day plus part of the day",
          body: "When a day is named, the day wins: 'on Sunday evening', 'on Monday morning', not 'in Sunday evening'.",
        },
        {
          title: "In the car, by car",
          body: "'By car' tells how you travel; 'in the car' tells where you are sitting.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6grpr-joining",
      name: "Conjunctions and interjections",
      intuition:
        "Pick the joining word by how the two ideas relate: adding (and), opposite (but), cause (because), result (so), choice (or). An interjection names the feeling of the sentence that follows.",
      definition:
        "- **and** adds; **but** shows a contrast; **or** gives a choice.\n" +
        "- **because** gives the reason; **so** gives the result.\n" +
        "- **until** means up to a time; **although** means in spite of.\n" +
        "- An **interjection** shows sudden feeling and is followed by an exclamation mark.",
      table: {
        columns: ["Interjection", "Feeling"],
        rows: [
          { cells: ["Hurray! / Hurrah!", "joy at a win"] },
          { cells: ["Wow!", "surprise or wonder"] },
          { cells: ["Alas!", "sadness"] },
          { cells: ["Ouch!", "sudden pain"] },
          { cells: ["Oops!", "a small mistake"] },
          { cells: ["Bravo!", "praise"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the interjection: '___! I cut my finger.'",
        steps: ["The feeling is sudden pain."],
        answer: "Ouch",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'I was hungry, ___ I ate an apple.' (so / but)", answer: "so" },
        { prompt: "Fill the blank: 'She stayed home ___ she was ill.'", answer: "because" },
        { prompt: "Choose the interjection: '___! Our grandfather is no more.'", answer: "Alas" },
        { prompt: "Fill the blank: 'You can have tea ___ coffee.'", answer: "or" },
      ],
      pyqExampleId: "3b93541a-0b4b-4550-b69a-646db6f4012f",
      traps: [
        {
          title: "Because and so point opposite ways",
          body: "'Because' comes before the reason, 'so' before the result: 'I ran because I was late'; 'I was late, so I ran.'",
        },
        {
          title: "But needs a contrast",
          body: "Use 'but' only when the second idea goes against what the first leads you to expect.",
        },
      ],
    },
  ],
};
