import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_GR_USAGE_NOTE: SubtopicNote = {
  subtopicName: "Words and Sentences",
  title: "Parts of Speech, Articles and Kinds of Sentences",
  oneLineDefinition:
    "Each word in a sentence does a job (noun, pronoun, preposition, interjection and so on), articles follow the sound of the next word, and sentences are statements, questions, commands or exclamations, each with its own rules for negatives and tags.",
  whyItMatters:
    "11 of the chapter's 28 questions are on this page: 7 on words (articles, kinds of noun, collective nouns, relative pronouns, prepositions, interjections, short forms) and 4 on sentences (kinds of sentence, negatives, question tags, conjunctions).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9grus-words",
      name: "Parts of speech and articles",
      intuition:
        "Grammar questions on single words ask what job the word does. A noun names, a pronoun stands in for a noun, a preposition links a noun to the rest, an interjection is a burst of feeling. Articles are decided by the SOUND of the next word, not its first letter.",
      definition:
        "- **Articles**: **a** before a consonant sound (a uniform, a one-day trip), **an** before a vowel sound (an hour, an MLA), **the** for a particular or already known thing.\n" +
        "- **Kinds of noun**: **proper** (Delhi), **common** (city), **collective** (a team), **material** (gold), **abstract** (a quality or feeling you cannot touch: kindness, honesty).\n" +
        "- **Collective nouns**: a herd of cattle, a flock of sheep, a pack of wolves, a bunch of grapes, a fleet of ships, a crowd of people.\n" +
        "- **Relative pronouns**: **who** (people, as subject), **whom** (people, as object), **which** (things), **whose** (possession), **that** (people or things).\n" +
        "- **Interjections** show feeling: Hurray (joy), Alas (sorrow), Oh (surprise), Bravo (praise). **Short forms**: can't, shouldn't, I'll, they've.\n" +
        "- **Fixed prepositions**: interested **in**, afraid **of**, good **at**, angry **with** a person, prevent **from**, depend **on**.",
      table: {
        columns: ["Collective noun", "For"],
        rows: [
          { cells: ["Herd", "Cattle, elephants"] },
          { cells: ["Pack", "Wolves, cards"] },
          { cells: ["Flock", "Sheep, birds"] },
          { cells: ["Fleet", "Ships"] },
          { cells: ["Bouquet", "Flowers"] },
          { cells: ["Army", "Soldiers, ants"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill in the articles: He is ______ honest man and ______ university teacher.",
        steps: ["Honest starts with a vowel sound (the h is silent); university starts with a 'yu' consonant sound."],
        answer: "an, a",
      },
      practiceSet: [
        { prompt: "Kind of noun: 'Honesty is the best policy.' (honesty)", answer: "Abstract noun" },
        { prompt: "Fill in: The boy ______ father is a doctor sits next to me.", answer: "whose" },
        { prompt: "Fill in: She is afraid ______ the dark.", answer: "of" },
        { prompt: "Short form of 'shall not'", answer: "Shan't" },
      ],
      pyqExampleId: "502c910a-13b9-4612-b9e0-f0e2b1e09ee7",
      traps: [
        {
          title: "Letter against sound",
          body: "A word starting with u or h may take a or an depending on how it is said. Say the word aloud before choosing.",
        },
        {
          title: "Who against whom",
          body: "If the blank does the action of the next verb, use the subject form; if something is done to it, use the object form.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9grus-sentences",
      name: "Kinds of sentences, tags and conjunctions",
      intuition:
        "Every sentence either states, asks, orders or exclaims. Turning one into a negative or adding a question tag follows a mirror rule: a positive sentence takes a negative tag, a negative sentence a positive tag, and the tag uses the same helping verb as the sentence.",
      definition:
        "- **Kinds**: **declarative** (statement), **interrogative** (question), **imperative** (command or request), **exclamatory** (strong feeling, ends with !).\n" +
        "- **Question tags**: positive sentence, negative tag (She is tall, **isn't she?**); negative sentence, positive tag (They can't swim, **can they?**). The tag uses the sentence's **helping verb** and a **pronoun** for the subject; with no helping verb, use do / does / did.\n" +
        "- **Negatives**: both becomes **neither** (for two), all becomes **none**, always becomes **never**. **Neither** and **either** take a **singular** verb.\n" +
        "- **Conjunctions** show the link: **and** (adds), **but** (contrast), **or / otherwise** (if not, then...), **so** (result), **because** (reason).",
      table: {
        columns: ["Sentence", "Question tag"],
        rows: [
          { cells: ["You are coming,", "aren't you?"] },
          { cells: ["He doesn't eat fish,", "does he?"] },
          { cells: ["They went home,", "didn't they?"] },
          { cells: ["I am late,", "aren't I?"] },
          { cells: ["Let's go,", "shall we?"] },
        ],
      },
      selfCheckExample: {
        prompt: "Add the tag: Ravi plays the flute, ______?",
        steps: ["Positive sentence, no helping verb, simple present with he: use doesn't."],
        answer: "doesn't he?",
      },
      practiceSet: [
        { prompt: "Kind of sentence: 'Please close the window.'", answer: "Imperative" },
        { prompt: "Add the tag: The girls were singing, ______?", answer: "weren't they?" },
        { prompt: "Make negative: 'All the students passed.'", answer: "None of the students passed." },
        { prompt: "Choose the conjunction: He was tired, ______ he kept working. (so / but)", answer: "but" },
      ],
      pyqExampleId: "c57e46e3-e2ae-4667-906e-6d3fe221fad4",
      traps: [
        {
          title: "A name in the tag",
          body: "A tag never repeats the noun: it uses he, she, it or they. Turn the subject into a pronoun first, then match the helping verb.",
        },
        {
          title: "What and How open two kinds",
          body: "'What a lovely day!' exclaims; 'What is the time?' asks. A sentence starting with What or How can be either, so the end mark and the word order decide.",
        },
      ],
    },
  ],
};
