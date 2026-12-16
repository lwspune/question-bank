import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_LP_ERRORS_NOTE: SubtopicNote = {
  subtopicName: "Children's Errors and Alternative Conceptions",
  title: "Children's Errors and Alternative Conceptions",
  oneLineDefinition:
    "A child's error or 'wrong' idea is a window into how she thinks, so the teacher acknowledges it, starts from it and helps the child test it against counter-examples.",
  whyItMatters:
    "4 questions: two from Paper I and two from Paper II, from the July 2024, December 2024 and February 2026 sessions. The papers ask what a child's own explanation of an event shows, how to treat misconceptions and intuitive guesses, how counter-examples help, and why error analysis is useful.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctetlper-misconceptions",
      name: "Working with errors and misconceptions",
      intuition:
        "A wrong answer is not an empty answer. It tells the teacher exactly what the child is thinking.",
      definition:
        "- Children build their **own explanations** of the world from what they see and hear, including the stories and beliefs of their culture. These are **naive theories** or **alternative conceptions**. They show reasoning, not a lack of it.\n" +
        "- Children's thinking differs from adults' in **kind**, not just in amount.\n" +
        "- **Errors are windows into thinking.** Misconceptions should be **acknowledged** and used as a starting point, never dismissed or ignored. **Intuitive guesses** should be **encouraged**.\n" +
        "- A misconception changes when the child meets a **counter-example**, something her idea cannot explain. **Experiments** and discussing **examples and non-examples** give such chances.\n" +
        "- **Error analysis** by students (finding where and why they went wrong) builds metacognition and helps them **retain** what they learn.",
      authoredExample: {
        prompt:
          "A Class 5 child says: 'Plants get their food from the soil, just as we get our food from a plate.' What is the best teacher response?",
        options: [
          "Mark it wrong and give the definition of photosynthesis to copy",
          "Ignore it, since the topic comes in a higher class",
          "Ask the class what they think, then keep one potted plant in light and an identical one in a dark cupboard, and discuss what happens",
          "Tell the child she is careless and must read the chapter again",
        ],
        steps: [
          "Read the error as a clue: the child is reasoning from her own experience of eating. It is an alternative conception, not carelessness.",
          "Drop the options that dismiss or ignore the idea (A, B) and the one that blames the child (D).",
          "Keep the option that acknowledges the idea and lets the children test it (C). The plant in the dark grows pale and weak although its soil is the same, which the 'food from soil' idea cannot explain.",
          "Discussing the result lets the child change her idea herself.",
        ],
        answer: "(C) Acknowledge the idea and let the children test it",
      },
      selfCheckExample: {
        prompt:
          "After a maths test, a teacher asks each student to find two of their own mistakes and write down why each one happened. What does this activity do for the students?",
        steps: [
          "Finding where and why one went wrong is error analysis.",
          "It makes students think about their own thinking (metacognition) and fix the faulty step.",
        ],
        answer: "It is error analysis: it builds metacognition and helps them retain the correct method",
      },
      practiceSet: [
        { prompt: "A child says the Moon follows her when she walks. Does this show a lack of reasoning?", answer: "No. It is her own explanation from what she sees, a naive idea to build on." },
        { prompt: "What helps a child give up a misconception: being told she is wrong, or meeting a counter-example?", answer: "Meeting a counter-example." },
        { prompt: "Does children's thinking differ from adults' only in amount?", answer: "No. It differs in kind." },
        { prompt: "Name two ways a teacher can give children counter-examples.", answer: "Experiments, and discussing examples and non-examples." },
      ],
      pyqExampleId: "2de00510-da9f-4e2b-99b0-4d8261fa01b8",
      traps: [
        {
          title: "A cultural explanation is reasoning",
          body: "When a child explains rain by a story from her culture, do not pick 'she cannot reason' or 'her thinking is less than an adult's'. It is a naive understanding rooted in her context.",
        },
        {
          title: "Never dismiss, never ignore",
          body: "Options that dismiss or ignore misconceptions, or call error analysis futile, are wrong. Errors are where teaching starts.",
        },
      ],
    },
  ],
};
