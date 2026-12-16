import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_RC_FACTS_NOTE: SubtopicNote = {
  subtopicName: "Facts and Statements",
  title: "Facts and Statements",
  oneLineDefinition:
    "Most passage questions ask for a fact the passage states, or ask which statement is true or untrue according to the passage; both are answered by finding the right line.",
  whyItMatters:
    "Thirteen questions are here, all EASY, from four passages (King Midas, the Seven Wonders, pashmina shawls and Dr. A. P. J. Abdul Kalam). Ten ask for a fact the passage states, such as who, why, how many or what name, and three ask which statement is true or untrue according to the passage.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6rcfa-facts",
      name: "Finding a stated fact",
      intuition:
        "A fact question borrows words from the passage. Find those words, read that whole sentence and the one after it, and the answer is there. You need nothing from outside the passage.",
      definition:
        "- **Read the questions first**, so you know what to look for.\n" +
        "- Pick a **key word** from the question (a name, a place, a number) and find it in the passage.\n" +
        "- Read the **whole sentence** around it before you choose.\n" +
        "- The right option may use **different words** for the same idea; a wrong option often copies passage words but changes one detail.",
      table: {
        columns: ["Question begins", "Look for"],
        rows: [
          { cells: ["Who", "a person, an animal or a god"] },
          { cells: ["Where", "a place word"] },
          { cells: ["When", "a time word, a season or a year"] },
          { cells: ["Why", "because, so, in return, as"] },
          { cells: ["How many, how long", "a number"] },
          { cells: ["What kind of", "a describing word about the person"] },
        ],
        caption: "Example: 'Rohan carried an umbrella because the sky was cloudy.' Why did Rohan carry an umbrella? Because the sky was cloudy.",
      },
      selfCheckExample: {
        prompt: "Passage: 'The fair was held in the village square for three days in March.' How long was the fair held?",
        steps: ["A 'how long' question looks for a number of days or hours."],
        answer: "For three days",
      },
      practiceSet: [
        { prompt: "Passage: 'Asha waters her plants every morning before school.' When does Asha water her plants?", answer: "Every morning before school" },
        { prompt: "Passage: 'The owl hunts at night and sleeps during the day.' When does the owl sleep?", answer: "During the day" },
        { prompt: "Passage: 'Sam missed the bus because he woke up late.' Why did Sam miss the bus?", answer: "Because he woke up late" },
        { prompt: "Passage: 'The old bridge over the river took four years to build.' How long did the bridge take to build?", answer: "Four years" },
      ],
      pyqExampleId: "982c7109-a946-4739-8d4b-a7aef2261a9d",
      traps: [
        {
          title: "An option that is true in real life",
          body: "An option can be true in the world and still be wrong, because the passage does not say it. Answer from the passage only.",
        },
        {
          title: "Passage words, one detail changed",
          body: "A wrong option often repeats the passage's words but changes a number, a name or a reason. Check every detail against the line.",
        },
        {
          title: "Answering from the first line you find",
          body: "A key word can appear more than once. Read the sentence that actually answers the question, not just the first place the word shows up.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6rcfa-statements",
      name: "True or untrue statements",
      intuition:
        "Some questions give four statements and ask which one is correct, or which one is NOT true. Test each statement against the passage, one at a time: the passage says it, the passage says the opposite, or the passage does not say it at all.",
      definition:
        "- **Correct statement**: the one the passage says, in the same or other words.\n" +
        "- **NOT true / incorrect statement**: the one the passage says the opposite of, or does not say at all.\n" +
        "- Untrue statements usually change **one detail**: a season, a number, a place or a name.\n" +
        "- 'According to the passage' means you judge by the passage, not by what you know.",
      table: {
        columns: ["Statement", "Verdict"],
        rows: [
          { cells: ["Meena planted a mango tree.", "true: the passage says it"] },
          { cells: ["Meena planted the tree in 2020.", "untrue: the passage says 2019"] },
          { cells: ["The tree has given fruit.", "true: said in other words"] },
          { cells: ["The mangoes were very sweet.", "untrue here: the passage does not say it"] },
        ],
        caption: "Passage: 'Meena planted a mango tree in 2019. It gave its first fruit last summer.'",
      },
      selfCheckExample: {
        prompt: "Passage: 'The library opens at nine and closes at five. It is shut on Sundays.' Which statement is NOT true: (a) The library opens at nine. (b) The library is open on Sundays. (c) The library closes at five.",
        steps: ["The passage says it is shut on Sundays, so (b) says the opposite."],
        answer: "(b)",
      },
      practiceSet: [
        { prompt: "Passage: 'Tigers live alone, but lions live in groups called prides.' Which is correct: (a) Lions live alone. (b) Tigers live in prides. (c) Lions live in groups.", answer: "(c)" },
        { prompt: "Passage: 'The school trip was to Mysore in December. The students saw the palace and the zoo.' Which statement is incorrect: (a) The trip was in December. (b) The students saw a palace. (c) The trip was to Ooty.", answer: "(c)" },
        { prompt: "Passage: 'Ants carry food to their nest and store it for the rainy season.' True, untrue or not said: 'Ants store food for the rainy season.'", answer: "True" },
        { prompt: "Passage: 'Seema won the drawing prize this year.' True, untrue or not said: 'Seema also won the singing prize.'", answer: "Not said, so it is not true according to the passage" },
      ],
      pyqExampleId: "3e78ef3b-2a10-4266-ba41-d3468f279791",
      traps: [
        {
          title: "Missing the word NOT",
          body: "A question asking which statement is NOT true wants the wrong one. Three options will match the passage; they are the ones to leave.",
        },
        {
          title: "One small detail changed",
          body: "'Birds fly south in winter' and 'Birds fly south in summer' differ in one word. Compare season, number and name with the passage, word by word.",
        },
        {
          title: "A real-life fact the passage does not give",
          body: "If a statement is true in real life but the passage never says it, it is still incorrect according to the passage.",
        },
      ],
    },
  ],
};
