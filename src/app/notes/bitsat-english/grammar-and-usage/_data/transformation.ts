import type { SubtopicNote } from "@/app/notes/_types";

export const BITE_GR_TRANSFORMATION_NOTE: SubtopicNote = {
  subtopicName: "Sentence Transformation",
  title: "Sentence Transformation",
  oneLineDefinition:
    "Saying the same thing with a different sentence pattern.",
  whyItMatters:
    "3 questions, 2 of them EASY. Check that the new sentence keeps both the facts and the link between them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitegr-patterns",
      name: "Same meaning, new pattern",
      intuition:
        "Learn the fixed pairs of patterns. Then the right option is the one that keeps the same result or purpose and adds nothing.",
      definition:
        "- **lest ... should**: in order that ... may not. It already carries a negative.\n" +
        "- **too ... to**: so ... that ... cannot (or could not).\n" +
        "- **enough to**: so ... that ... can (or could).\n" +
        "- **unless**: if ... not.\n" +
        "- **No sooner ... than**: as soon as.",
      table: {
        columns: ["One pattern","Same meaning"],
        rows: [
          { cells: ["The box is too heavy to lift.","The box is so heavy that it cannot be lifted."] },
          { cells: ["Walk carefully lest you should slip.","Walk carefully so that you may not slip."] },
          { cells: ["Unless you hurry, you will miss it.","If you do not hurry, you will miss it."] },
          { cells: ["He is rich enough to buy a car.","He is so rich that he can buy a car."] },
          { cells: ["As soon as he came, it rained.","No sooner did he come than it rained."] },
        ],
      },
      selfCheckExample: {
        prompt: "Rewrite with \"so ... that\": \"The tea was too hot to drink.\"",
        steps: [
          "Past tense, so use could not.",
        ],
        answer: "The tea was so hot that nobody could drink it.",
      },
      practiceSet: [
        { prompt: "Unless you study, you will fail. Use if.", answer: "If you do not study, you will fail." },
        { prompt: "He is too tired to walk. Use so.", answer: "He is so tired that he cannot walk." },
        { prompt: "She spoke softly lest the baby should wake. Use so that.", answer: "She spoke softly so that the baby might not wake." },
        { prompt: "He is tall enough to touch the roof. Use so.", answer: "He is so tall that he can touch the roof." },
      ],
      pyqExampleId: "1e0c63e6-ca0f-4ca6-b595-871c2c597692",
      traps: [
        {
          title: "Reason swapped with result",
          body: "An option with \"because\" often turns the cause into the effect. Say which thing led to which before you choose.",
        },
        {
          title: "Purpose turned into failure",
          body: "A sentence about acting to avoid trouble does not say that the trouble happened. Reject options that claim it did.",
        },
        {
          title: "So with as",
          body: "\"So\" pairs with \"that\" for a result. \"So ... as he could not\" and \"as ... as he could not\" are not correct patterns.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitegr-condition",
      name: "Commands that carry a condition",
      intuition:
        "\"Do this and that will follow\" is really \"if you do this, that follows\". The complex sentence puts the condition in an if clause.",
      definition:
        "- **Imperative + and**: first action is the condition, second is the result.\n" +
        "- **Imperative + or**: \"Run or you will be late\" means \"If you do not run, you will be late\".\n" +
        "- **Simple**: one clause. **Compound**: two main clauses. **Complex**: a main clause with a subordinate clause.\n" +
        "- **if** shows condition; **when** shows time.",
      table: {
        columns: ["Given sentence","Complex form"],
        rows: [
          { cells: ["Work hard and you will succeed.","If you work hard, you will succeed."] },
          { cells: ["Hurry up or you will be late.","If you do not hurry up, you will be late."] },
          { cells: ["Touch the wire and you will get a shock.","If you touch the wire, you will get a shock."] },
          { cells: ["Save money or you will suffer.","If you do not save money, you will suffer."] },
        ],
      },
      selfCheckExample: {
        prompt: "Make complex: \"Sow good seeds and reap a good harvest.\"",
        steps: [
          "The first command is the condition.",
        ],
        answer: "If you sow good seeds, you will reap a good harvest.",
      },
      practiceSet: [
        { prompt: "Read daily and you will improve. Use if.", answer: "If you read daily, you will improve." },
        { prompt: "Stop talking or leave. Use if.", answer: "If you do not stop talking, you must leave." },
        { prompt: "Is this complex or compound: I came and he left?", answer: "compound" },
        { prompt: "Is this complex or compound: I left when he came?", answer: "complex" },
      ],
      pyqExampleId: "9c53a041-8edd-4da5-b7bd-dc0d8514634f",
      traps: [
        {
          title: "Time word for a condition",
          body: "\"When\" and \"whenever\" tell when something happens. A saying about cause needs \"if\".",
        },
        {
          title: "And kept",
          body: "A sentence joined by \"and\" or \"or\" is compound. A complex sentence needs a word such as if, though or because.",
        },
      ],
    },
  ],
};
