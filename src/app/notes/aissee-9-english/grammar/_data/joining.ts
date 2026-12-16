import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_GR_JOINING_NOTE: SubtopicNote = {
  subtopicName: "Prepositions and Conjunctions",
  title: "Prepositions and Conjunctions",
  oneLineDefinition:
    "A preposition links a noun to the rest of the sentence and often belongs to a fixed phrase; a conjunction joins two parts and is chosen by the meaning of the link.",
  whyItMatters:
    "13 questions are here: 7 EASY, 5 MODERATE and 1 HARD. Four fill in a preposition or a prepositional phrase, three test conjunctions that come in pairs (not only, neither, though), and six choose a conjunction by meaning (contrast, condition, choice).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9grjo-prepositions",
      name: "Fixed prepositions and phrases",
      intuition:
        "Many verbs and adjectives always take the same preposition, and the pair has to be learnt as one unit: depend on, afraid of, interested in. A change of preposition can change the meaning: to speak to someone is to talk with them, but to speak for someone is to speak on their behalf.",
      definition:
        "- **Verb + preposition**: depend **on**, listen **to**, resort **to** (use something, often bad), agree **with** a person, wait **for**.\n" +
        "- **Adjective + preposition**: afraid **of**, fond **of**, good **at**, interested **in**, angry **with** a person.\n" +
        "- **Direction**: climb **up** a tree, jump **into** the river, walk **across** the road.\n" +
        "- **Speak for** someone = speak on their behalf; **speak to** someone = talk with them.\n" +
        "- **Phrases**: **in lieu of** = in place of; **on behalf of** = for, as the voice of; **in spite of** = without being stopped by; **instead of** = in place of.",
      table: {
        columns: ["Pair or phrase", "Example"],
        rows: [
          { cells: ["depend on", "Plants depend on sunlight."] },
          { cells: ["afraid of", "She is afraid of dogs."] },
          { cells: ["interested in", "He is interested in music."] },
          { cells: ["good at", "Ravi is good at chess."] },
          { cells: ["listen to", "Listen to your teacher."] },
          { cells: ["jump into", "The boy jumped into the pool."] },
          { cells: ["in spite of", "We played in spite of the rain."] },
          { cells: ["on behalf of", "The captain thanked the coach on behalf of the team."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'Children are usually fond ______ sweets.'",
        steps: ["Fond always takes the same preposition."],
        answer: "of",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'Our success depends ______ hard work.'", answer: "on" },
        { prompt: "Fill the blank: 'Meera is good ______ drawing.'", answer: "at" },
        { prompt: "Fill the blank: 'He is interested ______ science.'", answer: "in" },
        { prompt: "Fill the blank: 'The match went on ______ spite of the rain.'", answer: "in" },
      ],
      pyqExampleId: "3582075a-0654-4a4a-a7ef-89ab5944746a",
      traps: [
        {
          title: "Translating the preposition",
          body: "Fixed pairs do not follow a rule you can work out. Good at, afraid of and depend on must be learnt as units.",
        },
        {
          title: "On a tree and up a tree",
          body: "A bird sits on a branch, but a boy climbing goes up the tree, because the movement is upwards.",
        },
        {
          title: "Mixing up two phrases",
          body: "In lieu of means in place of. On behalf of means for someone, as their voice. Read the sentence to see which meaning each blank needs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9grjo-pairs",
      name: "Conjunctions that come in pairs",
      intuition:
        "Some joining words always travel with a partner. When you see the first word of the pair in a sentence, the blank almost always wants its partner.",
      definition:
        "- **not only ... but also**: Ram is not only clever but also kind.\n" +
        "- **neither ... nor**: Neither Tom nor Sam came. (Never 'neither ... or'.)\n" +
        "- **either ... or**: You can either stay or go.\n" +
        "- **both ... and**: Both Asha and Leela sing.\n" +
        "- **though (although) ... yet**: Though he was ill, yet he came. (Never 'though ... but'.)\n" +
        "- **no sooner ... than**: No sooner had we left than it rained.\n" +
        "- **whether ... or**: I do not know whether he will come or not.",
      table: {
        columns: ["First word", "Partner", "Example"],
        rows: [
          { cells: ["not only", "but also", "She plays not only the flute but also the guitar."] },
          { cells: ["neither", "nor", "Neither the bus nor the train was on time."] },
          { cells: ["either", "or", "Either you or I must go."] },
          { cells: ["both", "and", "Both the dog and the cat slept."] },
          { cells: ["though", "yet", "Though it was late, yet he kept working."] },
          { cells: ["no sooner", "than", "No sooner did the bell ring than the boys ran out."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'Either you finish the work ______ you lose the prize.'",
        steps: ["Either has a fixed partner."],
        answer: "or",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'Both Raju ______ Ravi play cricket.'", answer: "and" },
        { prompt: "Fill the blank: 'No sooner had the guests arrived ______ the lights went out.'", answer: "than" },
        { prompt: "Fill the blank: 'The book is not only cheap ______ useful.'", answer: "but also" },
        { prompt: "Fill the blank: 'Neither the teacher ______ the students knew the answer.'", answer: "nor" },
      ],
      pyqExampleId: "f0ccb142-8fc7-4757-a2e9-26e0ebd7717d",
      traps: [
        {
          title: "Neither with or",
          body: "Neither always pairs with nor, and either always pairs with or. 'Neither ... or' is wrong.",
        },
        {
          title: "Though with but",
          body: "Though (although) pairs with yet or with nothing at all. 'Though she tried, but she lost' uses two joining words for one link.",
        },
        {
          title: "Not only with but alone",
          body: "Not only takes but also. 'Not only rice but dal' drops half of the pair.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9grjo-meaning",
      name: "Choosing a conjunction by meaning",
      intuition:
        "First decide how the two parts are linked: do they contrast, does one give a condition, a reason or a time, or is there a choice between yes and no? Then pick the word that carries that link. Also check what follows: some words need a full clause, others only a noun.",
      definition:
        "- **Contrast**: although, though, but, yet. Although + a clause: Although it rained, we played.\n" +
        "- **Despite** and **in spite of** take a noun, not a clause: Despite the rain, we played.\n" +
        "- **Condition**: if; **unless** = if not; **provided (that)** = only on the condition that.\n" +
        "- **Reason**: because, since, as. **Time**: when, while, until, before, after.\n" +
        "- **whether** = if it is true or not: Check whether the door is locked.\n" +
        "- **that** joins a describing clause to a thing: the pen that I bought.\n" +
        "- **As well as** = besides, and takes a noun or an -ing word: As well as singing, she dances. 'In addition' needs 'to': in addition to singing.",
      table: {
        columns: ["Link", "Word", "Example"],
        rows: [
          { cells: ["contrast + clause", "although", "Although he is rich, he is unhappy."] },
          { cells: ["contrast + noun", "despite", "Despite his wealth, he is unhappy."] },
          { cells: ["condition", "unless", "You will miss the bus unless you hurry."] },
          { cells: ["only on a condition", "provided that", "You may go out provided that you finish your homework."] },
          { cells: ["reason", "because", "He stayed home because he was ill."] },
          { cells: ["if true or not", "whether", "Ask whether the shop is open."] },
          { cells: ["besides", "as well as", "As well as painting, he writes poems."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'You will fail ______ you work hard.' (unless / although)",
        steps: ["The meaning is 'if you do not work hard', a condition."],
        answer: "unless",
      },
      practiceSet: [
        { prompt: "Fill the blank: '______ the heavy traffic, we reached on time.' (Although / Despite)", answer: "Despite (a noun follows)" },
        { prompt: "Fill the blank: 'He stayed in bed ______ he had a fever.' (because / unless)", answer: "because" },
        { prompt: "Fill the blank: 'Please find out ______ the train is late.' (whether / unless)", answer: "whether" },
        { prompt: "Fill the blank: 'You may borrow my bicycle ______ you return it by evening.' (provided / lest)", answer: "provided" },
      ],
      pyqExampleId: "e49df16b-fd67-4fea-a4c7-6db254e7c452",
      traps: [
        {
          title: "Despite before a clause",
          body: "Despite and in spite of take a noun (despite the rain). Before a clause with its own verb, use although or though.",
        },
        {
          title: "Unless with not",
          body: "Unless already means 'if not'. 'Unless you do not hurry' says the opposite of what you mean.",
        },
        {
          title: "In addition without to",
          body: "In addition needs to before a noun or -ing word: in addition to teaching. As well as needs nothing more.",
        },
      ],
    },
  ],
};
