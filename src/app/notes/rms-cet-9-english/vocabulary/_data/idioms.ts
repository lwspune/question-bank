import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_VO_IDIOMS_NOTE: SubtopicNote = {
  subtopicName: "Idioms and Phrasal Verbs",
  title: "Idioms and Phrasal Verbs",
  oneLineDefinition:
    "An idiom is a fixed group of words whose meaning is not the meaning of its separate words, and a phrasal verb is a verb plus a small word (up, after, off) that together make a new meaning.",
  whyItMatters:
    "13 of the chapter's 76 questions are on this page: 11 idioms (complete the idiom, or choose its meaning) and 2 phrasal verbs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9void-idioms",
      name: "Idioms",
      intuition:
        "Nobody can work out an idiom from its words: to 'spill the beans' has nothing to do with beans. So idioms are learnt as whole units, ideally with a picture or a sentence. The exam asks them two ways: fill in the missing word, or pick the meaning.",
      definition:
        "- An **idiom** is a fixed phrase with a meaning of its own. Its words cannot be changed: it is 'a piece of cake', never 'a piece of bread'.\n" +
        "- Two question types: **complete the idiom** (one missing word) and **choose the meaning**.\n" +
        "- For meaning questions, avoid the **literal** option (the one about real cakes or real beans); the answer is almost always figurative.\n" +
        "- Learn idioms in themes: money, honesty, effort, silence, failure.",
      table: {
        columns: ["Idiom", "Meaning"],
        rows: [
          { cells: ["Once in a blue moon", "Very rarely"] },
          { cells: ["To burn the midnight oil", "To work or study late at night"] },
          { cells: ["To turn over a new leaf", "To change one's behaviour for the better"] },
          { cells: ["A blessing in disguise", "Something good that first looked bad"] },
          { cells: ["To break the ice", "To start a conversation in a stiff situation"] },
          { cells: ["To beat about the bush", "To avoid coming to the point"] },
          { cells: ["To cry over spilt milk", "To regret what cannot be undone"] },
          { cells: ["A white elephant", "A costly thing that is of little use"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does 'to let the cat out of the bag' mean? (a) to free a pet (b) to reveal a secret (c) to start a quarrel (d) to run away",
        steps: ["Option (a) is the literal reading, so set it aside."],
        answer: "(b) to reveal a secret",
      },
      practiceSet: [
        { prompt: "Complete the idiom: to kill two birds with one ______", answer: "Stone" },
        { prompt: "Meaning of 'to be in hot water'", answer: "To be in trouble" },
        { prompt: "Meaning of 'a bolt from the blue'", answer: "A sudden, unexpected event" },
        { prompt: "Complete the idiom: to add fuel to the ______", answer: "Fire" },
      ],
      pyqExampleId: "77ea3853-e0ae-4db6-ac23-ccd590b87aa1",
      traps: [
        {
          title: "The literal option",
          body: "One option nearly always reads the words at face value (about height, food or animals). An idiom almost never means what its words say.",
        },
        {
          title: "Swapping the fixed word",
          body: "In complete-the-idiom questions, several options make sense in ordinary English. Only one is the word the idiom actually uses, so learn the exact wording.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9void-phrasal",
      name: "Phrasal verbs",
      intuition:
        "Change the small word and the meaning changes completely: to look for, to look into, to look up to and to look after are four different actions. So learn each phrasal verb with its particle, as one item.",
      definition:
        "- A **phrasal verb** is a verb + a particle (**up, down, off, after, out, into, for**) with its own meaning.\n" +
        "- **look**: look **for** (search), look **into** (investigate), look **up to** (respect), look **after** (take care of), look **forward to** (wait eagerly).\n" +
        "- **bring**: bring **up** (raise a topic, or a child), bring **out** (publish), bring **about** (cause).\n" +
        "- **put**: put **off** (postpone), put **out** (extinguish), put **up with** (tolerate). **give**: give **up** (stop), give **in** (surrender).",
      table: {
        columns: ["Phrasal verb", "Meaning"],
        rows: [
          { cells: ["Call off", "Cancel"] },
          { cells: ["Carry on", "Continue"] },
          { cells: ["Turn down", "Refuse"] },
          { cells: ["Run out of", "Have none left"] },
          { cells: ["Set off", "Start a journey"] },
          { cells: ["Make up", "Invent a story, or become friends again"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill in: The match was called ______ because of heavy rain.",
        steps: ["The match did not take place: it was cancelled."],
        answer: "off",
      },
      practiceSet: [
        { prompt: "Fill in: Please put ______ the lights before you leave.", answer: "out" },
        { prompt: "Fill in: We have run ______ of sugar.", answer: "out" },
        { prompt: "Meaning of 'to put up with'", answer: "To tolerate" },
        { prompt: "Fill in: The police are looking ______ the theft.", answer: "into" },
      ],
      pyqExampleId: "d0afbbc4-dd3f-4d82-9355-e5189ee507ac",
      traps: [
        {
          title: "Same verb, different particle",
          body: "Options in a phrasal-verb blank usually share the verb and differ only in the particle. Fit each into the sentence's meaning, not just its grammar.",
        },
        {
          title: "Two meanings for one phrasal verb",
          body: "Some phrasal verbs have more than one meaning (make up a story, make up after a quarrel). Read the whole sentence for which is meant.",
        },
      ],
    },
  ],
};
