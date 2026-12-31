import type { SubtopicNote } from "@/app/notes/_types";

export const BITE_GR_USAGE_NOTE: SubtopicNote = {
  subtopicName: "Errors, Blanks and Figures of Speech",
  title: "Errors, Blanks and Figures of Speech",
  oneLineDefinition:
    "Picking the right word form for a blank and naming the figure of speech.",
  whyItMatters:
    "3 questions, 3 of them EASY. Look for the signal word in the sentence: a verb, a time phrase or a human action.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitegr-figures",
      name: "Figures of speech",
      intuition:
        "A figure of speech is a way of saying something for effect. Ask what the sentence is doing: comparing, stretching, calling out or giving life to a thing.",
      definition:
        "- **Simile**: compares with \"like\" or \"as\".\n" +
        "- **Metaphor**: says one thing is another.\n" +
        "- **Personification**: a thing or idea acts like a human.\n" +
        "- **Hyperbole**: deliberate exaggeration.\n" +
        "- **Apostrophe**: speaking to someone absent or to a thing.",
      table: {
        columns: ["Figure","Example"],
        rows: [
          { cells: ["Simile","Her smile is like sunshine."] },
          { cells: ["Metaphor","The classroom was a zoo."] },
          { cells: ["Personification","The wind whispered to the trees."] },
          { cells: ["Hyperbole","I have told you a million times."] },
          { cells: ["Apostrophe","O Death, where is your sting?"] },
          { cells: ["Alliteration","She sells sea shells."] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the figure: \"The sun smiled on the village.\"",
        steps: [
          "Smiling is a human action given to the sun.",
        ],
        answer: "Personification",
      },
      practiceSet: [
        { prompt: "The bag weighs a tonne.", answer: "hyperbole" },
        { prompt: "He is as brave as a lion.", answer: "simile" },
        { prompt: "Time is a thief.", answer: "metaphor" },
        { prompt: "O Sleep, come to me!", answer: "apostrophe" },
      ],
      pyqExampleId: "69145e4a-d6e4-40a4-b29e-54175ee0466b",
      traps: [
        {
          title: "Every image is not a metaphor",
          body: "If an idea is shown doing something only people do, the sharper name is personification, even though it is also a picture in words.",
        },
        {
          title: "Apostrophe is a call",
          body: "An apostrophe speaks directly to someone or something. A sentence that only talks about it is not one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitegr-verbs",
      name: "Verb forms and adverbs",
      intuition:
        "A blank or an underlined part is fixed by the words around it: the subject, the time phrase and what the word has to describe.",
      definition:
        "- **Habit**: every day, always, usually take the simple present for a present habit.\n" +
        "- **Agreement**: they, we, you and plural nouns take the verb without s.\n" +
        "- **Main verb**: a past participle or an -ing form cannot stand alone as the verb.\n" +
        "- **Adverbs**: a word that tells how an action is done. Some keep the adjective form: fast, hard, late.\n" +
        "- **Comparison**: use -er or -est only when something is being compared.",
      table: {
        columns: ["Adjective","Adverb","Note"],
        rows: [
          { cells: ["quick","quickly","adds ly"] },
          { cells: ["fast","fast","same form"] },
          { cells: ["hard","hard","hardly means scarcely"] },
          { cells: ["late","late","lately means recently"] },
          { cells: ["good","well","new word"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: \"She works very ____.\" (hard, hardly, harder, hardest)",
        steps: [
          "How she works: an adverb.",
          "No comparison, and hardly means scarcely.",
        ],
        answer: "hard",
      },
      practiceSet: [
        { prompt: "He sings (good, well).", answer: "well" },
        { prompt: "My father ____ tea every morning. (drink)", answer: "drinks" },
        { prompt: "The train arrived ____. (late, lately)", answer: "late" },
        { prompt: "The boys ____ football on Sundays. (play)", answer: "play" },
      ],
      pyqExampleId: "aaa97dfb-37f6-43ce-a5e8-73382896b488",
      traps: [
        {
          title: "An invented adverb",
          body: "Adding \"ly\" to a word that is already an adverb can give a non-word. Check that the form exists.",
        },
        {
          title: "Comparison with nothing",
          body: "A comparative or superlative needs a second thing or a group. Without it, use the plain form.",
        },
      ],
    },
  ],
};
