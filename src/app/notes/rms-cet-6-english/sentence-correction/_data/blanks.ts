import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_SC_BLANKS_NOTE: SubtopicNote = {
  subtopicName: "Blanks and Errors",
  title: "Blanks and Errors",
  oneLineDefinition:
    "A blank is filled by the word that fits both the grammar and the meaning of the words around it; an error is a word that breaks a grammar rule.",
  whyItMatters:
    "All nine questions are here: four EASY and five MODERATE. Five fill blanks in one passage (an article, two prepositions, a joining word and a verb form), one completes a sentence with a reason, and three find the error: a wrong verb, a wrong pronoun and a wrong apostrophe.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6scbl-cloze",
      name: "Filling blanks in a passage",
      intuition:
        "Read the whole sentence, then ask what kind of word the blank needs: an article, a preposition, a joining word or a verb. Only then look at the options.",
      definition:
        "- **Articles**: 'the' before a superlative or a thing already known (the tallest, the sun); 'a' before a consonant sound, 'an' before a vowel sound.\n" +
        "- **Prepositions** often go with a fixed verb: go on a trip, good at maths, afraid of dogs, wait for a bus.\n" +
        "- **Joining words**: 'and' adds, 'but' contrasts, 'because' gives a reason, 'so' gives a result.\n" +
        "- After **while**, **before**, **after** or **by**, use the -ing form: 'while reading'.\n" +
        "- When the blank needs a reason, choose the option that actually explains the first half.",
      table: {
        columns: ["Phrase", "Use"],
        rows: [
          { cells: ["go on a trip / a picnic", "on"] },
          { cells: ["interested in music", "in"] },
          { cells: ["good at drawing", "at"] },
          { cells: ["afraid of the dark", "of"] },
          { cells: ["something for everyone", "for"] },
          { cells: ["while walking home", "-ing form"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'Mount Everest is ___ highest mountain in the world.'",
        steps: ["'Highest' is a superlative."],
        answer: "the",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'She is good ___ singing.'", answer: "at" },
        { prompt: "Fill the blank: 'He hurt his leg while ___ (play) football.'", answer: "playing" },
        { prompt: "Fill the blank: 'I wanted to go out, ___ it was raining.'", answer: "but" },
        { prompt: "Fill the blank: 'She ate ___ apple.'", answer: "an" },
      ],
      pyqExampleId: "1d78315e-96ce-41b5-a258-0729c516cf2e",
      traps: [
        {
          title: "Choosing by the word just before",
          body: "The word right before a blank is not always enough. Read to the end of the sentence: the meaning may need a contrast, not an addition.",
        },
        {
          title: "Correct but not a reason",
          body: "When a blank follows 'because', every option may be a true sentence. Pick the one that explains the first part.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6scbl-errors",
      name: "Spotting errors",
      intuition:
        "Most errors break one of a few rules: the verb does not match its subject, the wrong pronoun follows a preposition, or an apostrophe is in the wrong place. Check each sentence against these.",
      definition:
        "- **Subject and verb** agree: one thing takes 'is/has/was', many take 'are/have/were'. A group acting as one (team, class, family) takes the singular.\n" +
        "- After **of**, **to**, **with** or **for**, use **me, him, her, us, them**, not I, he, she, we, they.\n" +
        "- **'one of'** takes a plural noun and a singular verb: 'One of my friends is here.'\n" +
        "- **Its** means belonging to it; **it's** means it is. Plurals need no apostrophe: 'two dogs', not 'two dog's'.\n" +
        "- 'Called' takes no 'as': 'He is called Raju', not 'called as Raju'.",
      table: {
        columns: ["Wrong", "Right"],
        rows: [
          { cells: ["The class are going on a trip.", "The class is going on a trip."] },
          { cells: ["This gift is for you and I.", "This gift is for you and me."] },
          { cells: ["One of the boys were late.", "One of the boys was late."] },
          { cells: ["The dog wagged it's tail.", "The dog wagged its tail."] },
          { cells: ["I bought three book's.", "I bought three books."] },
        ],
      },
      selfCheckExample: {
        prompt: "Correct the sentence: 'My family live in Pune.'",
        steps: ["The family as one unit takes a singular verb."],
        answer: "My family lives in Pune.",
      },
      practiceSet: [
        { prompt: "Correct: 'She go to school by bus.'", answer: "She goes to school by bus." },
        { prompt: "Correct: 'Give the book to he.'", answer: "Give the book to him." },
        { prompt: "Correct: 'Its raining outside.'", answer: "It's raining outside." },
        { prompt: "Correct: 'Each of the girls have a pen.'", answer: "Each of the girls has a pen." },
      ],
      pyqExampleId: "5221b20a-fe1f-458e-951f-c3e8cdf3028d",
      traps: [
        {
          title: "The nearest noun is not always the subject",
          body: "In 'The box of pencils is on the desk', the subject is 'box', not 'pencils', so the verb is singular.",
        },
        {
          title: "Numbers written as figures",
          body: "In a sentence, small numbers are usually written as words: 'three pets', not '3 pets'.",
        },
      ],
    },
  ],
};
