import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GR_PREPOSITIONS_NOTE: SubtopicNote = {
  subtopicName: "Prepositions and Conjunctions",
  title: "Prepositions and Conjunctions",
  oneLineDefinition:
    "A preposition shows how a noun is linked to the rest of the sentence (afraid of, at home, since Monday); a conjunction joins two ideas and shows how they are related.",
  whyItMatters:
    "Eleven questions are here: seven EASY and four MODERATE. Six ask for the preposition that fits a phrase, a place or a time, and five ask for a joining word that shows a reason, a choice or a condition.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6grpr-prepositions",
      name: "Prepositions that go with words",
      intuition:
        "Many prepositions are fixed by the word before them: we are afraid of something, good at something, and we retire from a job. These pairs are learnt like spellings. With time, since gives the starting point and for gives how long.",
      definition:
        "- **since** + a point of time (since Monday, since 2015, since yesterday).\n" +
        "- **for** + a length of time (for two days, for an hour).\n" +
        "- **at home**, at school, at the station.\n" +
        "- **above** means at a higher level than something.\n" +
        "- Fixed pairs: afraid **of**, fond **of**, good **at**, angry **with** a person, retire **from**.\n" +
        "- **go off the subject** means to wander away from the topic.",
      table: {
        columns: ["Words that go together", "Example"],
        rows: [
          { cells: ["afraid of", "She is afraid of the dark."] },
          { cells: ["fond of", "I am fond of music."] },
          { cells: ["good at", "He is good at drawing."] },
          { cells: ["at home", "We stayed at home on Sunday."] },
          { cells: ["since + a point of time", "It has been raining since Monday."] },
          { cells: ["for + a length of time", "It has been raining for two days."] },
          { cells: ["retire from", "My grandfather retired from the army."] },
          { cells: ["above (higher than)", "The fan is above the table."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'He has lived in Pune ___ 2015.' (for / since)",
        steps: ["2015 is a point of time, not a length of time."],
        answer: "since",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'The children are fond ___ ice cream.'", answer: "of" },
        { prompt: "Fill the blank: 'We have waited ___ three hours.' (for / since)", answer: "for" },
        { prompt: "Fill the blank: 'My sister is good ___ maths.'", answer: "at" },
        { prompt: "Fill the blank: 'Grandmother is not at work today; she is ___ home.'", answer: "at" },
      ],
      pyqExampleId: "f52313f9-72d7-4a8a-8498-464317e29e75",
      traps: [
        {
          title: "Since and for",
          body: "Since names the starting point (since Monday). For names how long (for three days). 'Since three days' is wrong.",
        },
        {
          title: "In home",
          body: "We stay at home, not in home.",
        },
        {
          title: "Guessing the preposition from its meaning",
          body: "Fixed pairs do not follow a rule: it is afraid of, not afraid from; good at, not good in. Learn each pair with its word.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6grpr-conjunctions",
      name: "Joining words",
      intuition:
        "Read both parts of the sentence and ask how they are related: is the second a reason, a result, a contrast, a choice or a condition? The joining word names that link.",
      definition:
        "- **and** adds; **but** shows a contrast.\n" +
        "- **because** comes before the reason; **so** comes before the result.\n" +
        "- **either ... or** gives one of two choices; **neither ... nor** says not this and not that.\n" +
        "- **unless** means 'if not'.\n" +
        "- **whether ... or not** is used when there are two choices, yes or no.\n" +
        "- **why** joins 'I don't know' or 'I wonder' to a reason.",
      table: {
        columns: ["Joining word", "Use", "Example"],
        rows: [
          { cells: ["but", "a contrast", "He is poor but honest."] },
          { cells: ["so", "a result", "It was cold, so I wore a sweater."] },
          { cells: ["because", "a reason", "She stayed home because she was ill."] },
          { cells: ["either ... or", "one of two choices", "You can either walk or take the bus."] },
          { cells: ["neither ... nor", "not this and not that", "He is neither tall nor short."] },
          { cells: ["unless", "if not", "You will miss the bus unless you hurry."] },
          { cells: ["whether ... or not", "yes or no", "Tell me whether you like it or not."] },
          { cells: ["why", "the reason", "I wonder why he is late."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'She was tired, ___ she went to bed early.' (so / because)",
        steps: ["Going to bed early is the result of being tired."],
        answer: "so",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'Neither Ravi ___ Sohan came to school.'", answer: "nor" },
        { prompt: "Fill the blank: 'You will fail ___ you work hard.' (unless / and)", answer: "unless" },
        { prompt: "Fill the blank: 'He was late ___ he missed the bus.' (because / so)", answer: "because" },
        { prompt: "Fill the blank: 'He is poor ___ he is honest.' (but / so)", answer: "but" },
      ],
      pyqExampleId: "ae1c0c08-71a8-4547-8ea7-09be03cff558",
      traps: [
        {
          title: "Breaking the pairs",
          body: "Either goes with or, and neither goes with nor. 'Either ... nor' and 'neither ... or' are wrong.",
        },
        {
          title: "Because and so point opposite ways",
          body: "Because comes before the reason, so before the result: 'I ran because I was late'; 'I was late, so I ran.'",
        },
        {
          title: "Unless with another not",
          body: "Unless already means 'if not'. 'Unless you do not hurry' says the opposite of what you mean.",
        },
      ],
    },
  ],
};
