import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_VO_PHRASES_NOTE: SubtopicNote = {
  subtopicName: "One-Word Substitutes and Idioms",
  title: "One-Word Substitutes and Idioms",
  oneLineDefinition:
    "A one-word substitute puts a single word in place of a whole description; an idiom is a fixed phrase whose meaning is not the meaning of its words.",
  whyItMatters:
    "Eight questions are here: five EASY and three MODERATE. Three ask for the one word that fits a description, four ask what an idiom means or complete one, and one asks you to spot a simile.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6voph-oneword",
      name: "One word for a description",
      intuition:
        "English has single words for many people, lists and kinds of talk. Learn them in small families: people and their work, words ending in -logue, and words for what people believe.",
      definition:
        "- **People and their work**: a carpenter makes furniture from wood; a plumber repairs water pipes and taps; an electrician fixes wires and lights; a tailor stitches clothes.\n" +
        "- **-logue words**: a **monologue** is a speech by one person, a **dialogue** is a talk between two or more, a **catalogue** is a list of books or things.\n" +
        "- **Belief**: a **theist** believes in God; an **atheist** does not (a- means without).",
      table: {
        columns: ["Description", "One word"],
        rows: [
          { cells: ["one who believes in God", "theist"] },
          { cells: ["one who does not believe in God", "atheist"] },
          { cells: ["a list of books in a library", "catalogue"] },
          { cells: ["a speech by one person", "monologue"] },
          { cells: ["a talk between two or more people", "dialogue"] },
          { cells: ["a person who stitches clothes", "tailor"] },
          { cells: ["a person who makes furniture from wood", "carpenter"] },
          { cells: ["a person who repairs water pipes and taps", "plumber"] },
          { cells: ["a person who fixes electric wires and lights", "electrician"] },
          { cells: ["a doctor who treats animals", "veterinarian (vet)"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the one word for 'a person who makes furniture from wood'?",
        steps: ["Furniture from wood is the work of a carpenter."],
        answer: "carpenter",
      },
      practiceSet: [
        { prompt: "One word for 'a person who repairs water pipes and taps'.", answer: "plumber" },
        { prompt: "One word for 'a talk between two or more people'.", answer: "dialogue" },
        { prompt: "One word for 'one who believes in God'.", answer: "theist" },
        { prompt: "One word for 'a doctor who treats animals'.", answer: "veterinarian (vet)" },
      ],
      pyqExampleId: "4a1ea55f-84fd-4a6e-8499-14f71dab1730",
      traps: [
        {
          title: "Theist and atheist",
          body: "The a- at the front means 'without'. A theist believes in God; an atheist does not.",
        },
        {
          title: "Mixing up the -logue words",
          body: "Monologue is one person speaking, dialogue is two or more talking, and catalogue is a list. Only catalogue is not about speaking.",
        },
        {
          title: "Plumber and electrician",
          body: "A plumber works with water pipes and taps. Wires, bulbs and switches are an electrician's work.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6voph-idioms",
      name: "Idioms and similes",
      intuition:
        "An idiom is a group of words with a meaning of its own: 'a piece of cake' has nothing to do with cake; it means something easy. A simile is different: it openly compares two things using like or as.",
      definition:
        "- An **idiom** must be learnt as a whole; its words taken one by one mislead you.\n" +
        "- A **simile** compares two things with **like** or **as**: 'as brave as a lion', 'swims like a fish'.\n" +
        "- A **metaphor** says one thing IS another, with no like or as: 'He is a lion in battle.'\n" +
        "- Some idiom questions give a sentence and ask which meaning fits; others ask you to complete a saying.",
      table: {
        columns: ["Idiom", "Meaning"],
        rows: [
          { cells: ["birds of a feather flock together", "people who are alike stay together"] },
          { cells: ["beat the air", "make useless efforts"] },
          { cells: ["live in an ivory tower", "live in a dream world, cut off from real life"] },
          { cells: ["a piece of cake", "something very easy"] },
          { cells: ["once in a blue moon", "very rarely"] },
          { cells: ["break the ice", "start talking so people feel at ease"] },
          { cells: ["under the weather", "slightly ill"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does 'once in a blue moon' mean?",
        steps: ["It does not mean a moon at all; it means something that happens very seldom."],
        answer: "very rarely",
      },
      practiceSet: [
        { prompt: "What does 'a piece of cake' mean?", answer: "something very easy" },
        { prompt: "What does 'under the weather' mean?", answer: "slightly ill" },
        { prompt: "Which sentence uses a simile: 'She is as busy as a bee.' or 'She is busy.'?", answer: "'She is as busy as a bee.' It compares with as ... as." },
        { prompt: "What does 'break the ice' mean?", answer: "to start talking so that people feel at ease" },
      ],
      pyqExampleId: "65ceff5f-7e85-4a9b-ae44-49298567b785",
      traps: [
        {
          title: "Reading an idiom word by word",
          body: "The words of an idiom do not add up to its meaning. 'Beat the air' is not about hitting anything; it means making useless efforts.",
        },
        {
          title: "A comparison without like or as",
          body: "'He is a lion' compares but has no like or as, so it is a metaphor, not a simile.",
        },
        {
          title: "A sentence with no comparison",
          body: "'He plays cricket' compares nothing, so it has no simile. Look for like or as joining two different things.",
        },
      ],
    },
  ],
};
