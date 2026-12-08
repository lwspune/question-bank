import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_SA_ARRANGE_NOTE: SubtopicNote = {
  subtopicName: "Rearranging Sentences",
  title: "Rearranging Sentences and Words",
  oneLineDefinition:
    "Jumbled sentences are put in order by finding the opening sentence, then following the linking words (these, this, however, thus) from one sentence to the next; jumbled words are put in order by the subject, verb, object pattern.",
  whyItMatters:
    "All seven questions of the chapter are from the 2024 paper: five on the order of a six-sentence paragraph (first, second, third, fifth, last) and two on ordering the words of one sentence.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9saar-sentences",
      name: "Ordering a paragraph",
      intuition:
        "A paragraph is a chain. The first sentence introduces the topic and can stand on its own; every later sentence leans on an earlier one through a word like 'this', 'these', 'however' or 'also'. Find the opener, then follow the hooks.",
      definition:
        "- **The opener** introduces the subject by its full name and needs nothing before it. A sentence beginning with **this, these, such, however, also, thus, while** cannot come first.\n" +
        "- **Pointing words** (this fuel, these problems, such people) point back to a sentence that named the thing.\n" +
        "- **Contrast words** (**however, but, yet**) turn from good points to bad, or the other way.\n" +
        "- **Conclusion words** (**thus, therefore, so, in the end**) usually begin the **last** sentence, which sums up.\n" +
        "- Once you have the full order, answer each question (first, third, last) from it, and check the order reads smoothly aloud.",
      table: {
        columns: ["Word at the start", "Usually"],
        rows: [
          { cells: ["A full name of the topic", "First sentence"] },
          { cells: ["This / these / such", "Follows the sentence that named it"] },
          { cells: ["However / but", "Turns to the other side of the argument"] },
          { cells: ["Thus / therefore / so", "Last sentence"] },
        ],
      },
      selfCheckExample: {
        prompt: "Order these: (P) These help them find food at night. (Q) Owls are birds that hunt in the dark. (R) Thus owls are perfect night hunters. (S) They have very large eyes and sharp hearing.",
        steps: [
          "Q names owls: the opener.",
          "S says what they have; P points back with 'These'; R sums up with 'Thus'.",
        ],
        answer: "Q, S, P, R",
      },
      practiceSet: [
        { prompt: "Can a sentence starting with 'However' be the first sentence of a paragraph?", answer: "No" },
        { prompt: "Which kind of word usually begins the last sentence?", answer: "A conclusion word: thus, therefore, so" },
        { prompt: "What does 'these problems' tell you about the sentence before it?", answer: "It named or listed the problems" },
        { prompt: "What do you look for first in a jumbled paragraph?", answer: "The sentence that introduces the topic and needs nothing before it" },
      ],
      pyqExampleId: "3ba74918-6b54-43d9-88c6-76e370afed29",
      traps: [
        {
          title: "A strong sentence is not always the opener",
          body: "A sentence with big ideas may still begin with a linking word that points backwards. Check its first word before putting it first.",
        },
        {
          title: "Answering before the whole order",
          body: "Questions ask for different positions. Fix the whole order once, then answer them all from it, rather than guessing each position on its own.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9saar-words",
      name: "Ordering words in a sentence",
      intuition:
        "English sentences follow a set order: who, does what, to what, where, when. Put the subject first, then the verb, then the object, then place and time; a describing word goes before its noun.",
      definition:
        "- Normal order: **Subject + Verb + Object + Place + Time** (She reads books in the library every day).\n" +
        "- **Commands** start with the verb, and a negative command with **Do not** (Do not run on the stairs).\n" +
        "- In a **noun phrase**, words go: article or determiner, then adjective, then noun (the whole class, a tall old tree).\n" +
        "- After a preposition comes a noun phrase or a verb + -ing (fond **of reading**, good **at drawing**).",
      table: {
        columns: ["Jumbled", "In order"],
        rows: [
          { cells: ["park / the / play / in / children", "Children play in the park."] },
          { cells: ["shout / not / do / class / in", "Do not shout in class."] },
          { cells: ["old / a / blue / car", "An old blue car"] },
          { cells: ["of / fond / is / painting / she", "She is fond of painting."] },
        ],
      },
      selfCheckExample: {
        prompt: "Rearrange: morning / every / walks / grandfather / the park / in",
        steps: ["Subject, verb, place, time."],
        answer: "Grandfather walks in the park every morning.",
      },
      practiceSet: [
        { prompt: "Rearrange: late / be / do not / school / for", answer: "Do not be late for school." },
        { prompt: "Rearrange: a / delicious / cake / baked / mother", answer: "Mother baked a delicious cake." },
        { prompt: "Rearrange into a noun phrase: (class / whole / the)", answer: "the whole class" },
        { prompt: "Rearrange: is / at / good / Raju / swimming", answer: "Raju is good at swimming." },
      ],
      pyqExampleId: "74779a5f-8300-4ac3-8479-c95b4dfd5f37",
      traps: [
        {
          title: "Moving the meaning",
          body: "An option can use every word and still change the meaning, for example by making an adjective into an adverb or moving the subject. It must say the same thing as the jumbled words intend.",
        },
        {
          title: "Not in a negative command",
          body: "'Do not' stays together at the start of a negative command; 'not' never sits after the main verb in such a sentence.",
        },
      ],
    },
  ],
};
