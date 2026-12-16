import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SC_ERRORS_NOTE: SubtopicNote = {
  subtopicName: "Errors and Improvement",
  title: "Errors and Improvement",
  oneLineDefinition:
    "An error question splits a sentence into parts and asks which part is wrong, or whether none is; an improvement question asks for the better way to write a part or the whole sentence.",
  whyItMatters:
    "8 questions are here: 2 EASY and 6 MODERATE. Four ask you to spot the wrong part (or 'no error'), and four ask for the improved or equal form of a sentence: comparisons with 'any other' and 'that of', and the 'too ... to' pattern.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9scer-errors",
      name: "Spotting the error",
      intuition:
        "Read the whole sentence aloud in your head first; the wrong part often sounds wrong at once. Then check the parts one by one against the rules you know: agreement, the right pronoun, reported speech, a word split or joined wrongly. If every part passes, choose 'no error'.",
      definition:
        "- Read the **whole sentence** first, then check **each part**.\n" +
        "- **Neither** is for two; **none** is for three or more.\n" +
        "- A reported question with a question word takes **no 'that'**: She asked me where I lived.\n" +
        "- **Hard work** is two words; 'I am working hard' is more natural than 'doing hard work'.\n" +
        "- **Who** is for people, **which** for things.\n" +
        "- **No error** is a real answer: choose it only after every part has passed.\n" +
        "- Check which **letter** each option points to; the option letters and the part letters may not match.",
      table: {
        columns: ["Wrong", "Right", "Rule"],
        rows: [
          { cells: ["Neither of the five girls came.", "None of the five girls came.", "none for more than two"] },
          { cells: ["He asked me that where I lived.", "He asked me where I lived.", "no that before a question word"] },
          { cells: ["This is the boy which won.", "This is the boy who won.", "who for people"] },
          { cells: ["Each of the boys have a bag.", "Each of the boys has a bag.", "each takes a singular verb"] },
          { cells: ["She did a hardwork.", "She worked hard.", "hard work is two words, used without a"] },
        ],
      },
      selfCheckExample: {
        prompt: "Find the wrong part: 'The teacher asked us (A) / that why (B) / we were (C) / late. (D)'",
        steps: ["A reported question with 'why' takes no 'that'."],
        answer: "(B)",
      },
      practiceSet: [
        { prompt: "Find the error: 'Neither of the ten players scored a goal.'", answer: "Neither should be None (there are more than two)." },
        { prompt: "Find the error: 'The dog who barked all night is ours.'", answer: "who should be which (or that), for an animal or thing" },
        { prompt: "Find the error or write no error: 'She is the doctor who treated my father.'", answer: "No error" },
        { prompt: "Find the error: 'He asked me that how old I was.'", answer: "Remove that: He asked me how old I was." },
      ],
      pyqExampleId: "c85dead2-6eb0-462e-96a0-cf29e55a0b0a",
      traps: [
        {
          title: "Avoiding 'no error'",
          body: "Some sentences are correct. If every part passes your checks, 'no error' is the answer, not a part that only looks unusual.",
        },
        {
          title: "Marking the part letter, not the option letter",
          body: "When options list part letters in a jumbled order, find the option that names the wrong part, then mark that option.",
        },
        {
          title: "That with a question word",
          body: "'Asked me that what' uses two joining words. A reported question with what, why or where drops that.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9scer-improve",
      name: "Improving a sentence",
      intuition:
        "An improvement question gives a sentence that is wrong or awkward, or a sentence to rewrite with the same meaning. Ask what exactly is being compared or said, and pick the option that says it correctly without changing the meaning.",
      definition:
        "- Compare **one member with the rest** of its group using **any other + singular noun**: Ravi is taller than any other boy in the class.\n" +
        "- Compare **like with like**: the climate of Shimla is cooler than **that of** Delhi (a climate with a climate).\n" +
        "- **too + adjective + to + verb** = **so + adjective + that + ... cannot**: He is too weak to walk = He is so weak that he cannot walk.\n" +
        "- **too + adjective + not to** = so ... that he will surely: She is too kind not to forgive = she is so kind that she will forgive.\n" +
        "- The improved form keeps the **meaning**; an option that changes it is wrong even if its grammar is fine.",
      table: {
        columns: ["Original", "Improved or equal"],
        rows: [
          { cells: ["Ravi is taller than all boys in the class.", "Ravi is taller than any other boy in the class."] },
          { cells: ["The climate of Shimla is cooler than Delhi.", "The climate of Shimla is cooler than that of Delhi."] },
          { cells: ["He is too weak to walk.", "He is so weak that he cannot walk."] },
          { cells: ["The box is too heavy to lift.", "The box is so heavy that it cannot be lifted."] },
          { cells: ["She is too kind not to forgive him.", "She is so kind that she will forgive him."] },
        ],
      },
      selfCheckExample: {
        prompt: "Rewrite with 'so ... that': 'The tea is too hot to drink.'",
        steps: ["Too ... to means so ... that ... cannot."],
        answer: "The tea is so hot that it cannot be drunk (that I cannot drink it).",
      },
      practiceSet: [
        { prompt: "Improve: 'Mumbai is bigger than all cities in Maharashtra.'", answer: "Mumbai is bigger than any other city in Maharashtra." },
        { prompt: "Improve: 'The population of Delhi is larger than Pune.'", answer: "The population of Delhi is larger than that of Pune." },
        { prompt: "Rewrite with 'so ... that': 'He is too short to reach the shelf.'", answer: "He is so short that he cannot reach the shelf." },
        { prompt: "What does 'He is too honest not to return the money' mean?", answer: "He is so honest that he will surely return the money." },
      ],
      pyqExampleId: "af43736d-6e45-43df-b4a6-075f163b81f8",
      traps: [
        {
          title: "All instead of any other",
          body: "A member cannot be compared with a group that includes itself. Use any other with a singular noun: than any other girl.",
        },
        {
          title: "Comparing unlike things",
          body: "A price is compared with a price, a climate with a climate. Add that of (or those of) so the two sides match.",
        },
        {
          title: "Too ... to without cannot",
          body: "'Too ... to' has a negative meaning. Rewritten with so ... that, it needs cannot (or could not).",
        },
      ],
    },
  ],
};
