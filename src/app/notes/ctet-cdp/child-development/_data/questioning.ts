import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_QUESTIONING_NOTE: SubtopicNote = {
  subtopicName: "Questioning for Readiness, Learning and Achievement",
  title: "Questioning for Readiness, Learning and Achievement",
  oneLineDefinition:
    "A teacher's question decides the thinking it asks for: recall of a fact, or higher-order thinking such as analysing, evaluating, creating and reflecting on one's own thinking.",
  whyItMatters:
    "13 questions: five from Paper I and eight from Paper II, eight of them from the 2024 sittings. Most give four questions and ask which promotes analytical, critical, creative or reflective thinking; the fact-recall options are always wrong. The 1 March 2026 paper of Paper II also asked about wait time after a question.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetcdqu-kinds-of-questions",
      name: "Which question asks for which thinking",
      intuition:
        "'When did the war end?' needs memory. 'Why did the war start?' needs thinking. The papers give you three memory questions and one thinking question and ask you to find the thinking one.",
      definition:
        "- **Recall (lower-order) questions** ask for a name, a date, a number, a definition, a list or a plot summary. They have one right answer that can be remembered or looked up.\n" +
        "- **Analytical questions** ask for **causes, factors, relationships or how parts work**: 'Which factors led to...?', 'How have mammals adapted...?', 'How does the author use symbolism...?'\n" +
        "- **Evaluative (critical) questions** ask the learner to **judge and give reasons**: a personal opinion that must be defended, the best way and why, the assumptions behind two reports of one event.\n" +
        "- **Creative questions** have **no single right answer** and ask the learner to produce something new: rewrite a story from an object's point of view.\n" +
        "- **Reflective (metacognitive) questions** ask learners to think about **their own thinking**: 'How has your idea of verbs changed since the start of the class?'",
      table: {
        columns: ["Kind of question", "Signal words", "Example"],
        rows: [
          { cells: ["Recall", "Who, when, how many, define, name, list", "In which year did the war end?"] },
          {
            cells: ["Analytical", "Why, causes, factors, how does it work", "What are the causes of population growth in India?"],
            pyqExampleId: "bc5da286-565a-4086-940c-584ff4e3c78d",
            noteAmber: "Paper II, 14 December 2024: 'Which factors contributed to the outbreak of World War II?' is the analytical question.",
          },
          {
            cells: ["Evaluative or critical", "Which is best and why, your opinion, what is assumed", "Which is the best way to save water, and why?"],
            pyqExampleId: "54688582-34e3-4a2a-bf8b-389dc9341f6f",
            noteAmber: "Paper I, January 2024: asking for the student's own opinion assesses critical evaluation.",
          },
          {
            cells: ["Creative", "Imagine, invent, rewrite, what if", "Rewrite the story as the river would tell it"],
          },
          {
            cells: ["Reflective", "How has your thinking changed, how did you work it out", "How did your idea of a verb change during the class?"],
            pyqExampleId: "8feb0e3e-940e-4f9e-a689-2d143e99954c",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "After a lesson on the water cycle, a teacher has four questions: (a) What is evaporation? (b) Name the stages of the water cycle. (c) Why does a wet cloth dry faster on a windy day? (d) Draw the water cycle from the textbook. Which one asks for analysis?",
        steps: [
          "(a) asks for a definition and (b) for a list: recall.",
          "(d) asks the child to copy a known diagram: recall.",
          "(c) asks the child to link wind with evaporation and explain a cause: analysis.",
        ],
        answer: "(c): it asks for a cause and a relationship.",
      },
      practiceSet: [
        { prompt: "Does 'What is the capital city of India?' promote analytical thinking?", answer: "No: it asks for recall of one fact" },
        { prompt: "Which kind of question has no single right answer and asks learners to produce something new?", answer: "A creative question" },
        { prompt: "What kind of thinking does 'Which factors led to the fall of the empire?' ask for?", answer: "Analytical thinking" },
        { prompt: "What is a question that asks students to think about their own thinking called?", answer: "A reflective or metacognitive question" },
      ],
      pyqExampleId: "ce484b76-e5a8-46d3-85fd-2fd847869376",
      traps: [
        {
          title: "Definitions, lists and summaries are recall",
          body: "'What is the definition of...', 'Name the types of...', 'What is the plot of...' sound academic but test memory. They are never the higher-order option.",
        },
        {
          title: "Look for causes and relationships",
          body: "Between 'Explain the key features of mammals' and 'How have mammals adapted to their environments?', the second asks how features connect to habitats, so it is the analytical one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetcdqu-asking-well",
      name: "Asking critical thinking questions well",
      intuition:
        "A good thinking question is open, needs reasons, and is followed by a pause so every child has time to think.",
      definition:
        "- The main purpose of critical thinking questions is to promote **higher-level thinking and problem-solving**, not memorising.\n" +
        "- A well-formed critical thinking question is **open-ended**, allows **more than one answer**, and needs **analysis and evaluation**. It is **not based mainly on facts**.\n" +
        "- To build critical thinking, give questions that need **inferences and explanations**, and welcome students' own doubts and questions.\n" +
        "- After asking, give enough **wait time**: a pause before taking an answer, so more students think and their answers are fuller.",
      authoredExample: {
        prompt:
          "A Class 7 teacher is planning one question for a lesson on the local market. Her options: (a) How many shops are in the market? (b) Name three vegetables sold there. (c) Why do vegetable prices rise in summer, and what could a family do about it? (d) Copy the list of market items from the board. Which question builds critical thinking, and what should she do right after asking it?",
        steps: [
          "Remove recall questions: (a), (b) and (d) ask for facts or copying.",
          "Option (c) asks for a cause (why prices rise) and a judgement (what a family could do): it needs inference and explanation and has more than one good answer.",
          "After asking (c), she should wait before calling on anyone, so every student has time to think.",
        ],
        answer: "Question (c), followed by enough wait time before taking answers.",
      },
      selfCheckExample: {
        prompt:
          "A Class 4 teacher asks 'Why do you think the crow in the story dropped stones into the pot?' and calls on the first child who raises a hand, one second later. What should she change?",
        steps: [
          "The question itself is good: it asks for an inference.",
          "Taking the first hand at once gives the rest of the class no time to think.",
        ],
        answer: "Pause and give wait time before taking an answer, so more children can think it through.",
      },
      practiceSet: [
        { prompt: "What is the primary purpose of asking critical thinking questions?", answer: "To promote higher-level thinking and problem-solving" },
        { prompt: "Should a teacher welcome students' own doubts and questions when building critical thinking?", answer: "Yes: discouraging doubts shuts thinking down" },
        { prompt: "What is 'wait time'?", answer: "The pause a teacher gives after asking a question before taking answers" },
        { prompt: "Should a teacher ask only questions with a single answer to build critical thinking?", answer: "No: open questions needing inference and explanation build it" },
      ],
      pyqExampleId: "769321a9-ec6e-4306-ae9e-bca0e08f18c3",
      traps: [
        {
          title: "Factual is the odd one out",
          body: "Open-ended, needing analysis and promoting higher-level thinking all describe a critical thinking question. 'Based primarily on factual information' does not.",
        },
        {
          title: "Discouraging doubts shuts thinking down",
          body: "Options that discourage students' questions, or avoid questions needing inference, are always wrong.",
        },
        {
          title: "Wait time is about thinking time",
          body: "The reason for wait time is to give students time to think. In an Assertion and Reason item, a Reason about something else (such as the value of diversity) may be true but does not explain it.",
        },
      ],
    },
  ],
};
