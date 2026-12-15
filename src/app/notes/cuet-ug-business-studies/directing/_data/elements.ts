import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_DI_ELEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Directing, Leadership and Communication",
  title: "Directing, Leadership and Communication",
  oneLineDefinition:
    "What directing is, its four elements, leadership, and how communication works and where it breaks down.",
  whyItMatters:
    "This page has 6 questions from 2023, 2024 and 2025, 5 EASY and 1 MODERATE. Two are match-the-list questions: one on the elements of directing, one on barriers to communication.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsdi-elements",
      name: "Directing and its elements",
      intuition:
        "Planning, organising and staffing get everything ready; directing sets people to work. It is the function that turns plans into action through people.",
      definition:
        "- **Directing** means instructing, guiding, communicating and inspiring people in the organisation. It **initiates action**, takes place at **every level** of management, is a **continuous** process and **flows from top to bottom**.\n" +
        "- **Importance:** it initiates action; it **integrates employees' efforts**; it helps employees **realise their potential** and work up to their full capabilities; it **facilitates change**; and it brings **stability and balance**.\n" +
        "- **Elements:** directing has four elements: **supervision**, **motivation** (encouraging subordinates to work with zeal), **leadership** and **communication** (the exchange of ideas, views, facts and feelings).\n" +
        "- **Leadership** is the process of **influencing the behaviour of people** so that they **strive voluntarily** towards the achievement of organisational goals, guiding their work in the desired direction.\n" +
        "- **Leadership styles:** **autocratic** (the leader decides alone), **democratic** (the leader consults the group) and **laissez-faire** (the group decides for itself).",
      table: {
        columns: ["Element", "Key idea"],
        rows: [
          { cells: ["Supervision", "Overseeing subordinates at work"] },
          { cells: ["Motivation", "Stirring people to work with zeal"] },
          { cells: ["Leadership", "Influencing people to strive willingly"] },
          { cells: ["Communication", "Exchanging ideas and information"] },
        ],
      },
      selfCheckExample: {
        prompt: "A team leader lets her experienced team set their own targets and methods, stepping in only when asked. Which leadership style is this?",
        steps: ["The group decides for itself."],
        answer: "Laissez-faire",
      },
      practiceSet: [
        { prompt: "Name the four elements of directing.", answer: "Supervision, motivation, leadership and communication" },
        { prompt: "In which direction does directing flow?", answer: "From top to bottom" },
        { prompt: "Which leadership style consults the group before deciding?", answer: "Democratic" },
      ],
      pyqExampleId: "77591777-5f9a-471c-b939-eabfaf9a9a53",
      traps: [
        {
          title: "Coordination is not an element",
          body: "Coordination is the essence of management and runs through every function; it is not one of the four elements of directing.",
        },
        {
          title: "Every manager directs",
          body: "Directing happens at every level, from the chief executive to the first-line supervisor.",
        },
        {
          title: "Directing never ends",
          body: "Directing goes on as long as the organisation works; it is not a one-time instruction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsdi-communication",
      name: "Communication and its barriers",
      intuition:
        "A message passes from sender to receiver through several steps, and it can be lost or twisted at any of them. Barriers are the reasons it gets twisted.",
      definition:
        "- **Process:** the **sender** puts an idea into words or symbols (**encoding**), sends the **message** through a **media** or channel, the **receiver** converts the symbols into meaning (**decoding**), and the receiver's response shows whether the message was received and understood (**feedback**). Any disturbance on the way is **noise**.\n" +
        "- **Formal communication** follows the official chain of command; **informal communication**, called the **grapevine**, spreads without any set path.\n" +
        "- **Semantic barriers** (in the language): badly expressed messages, symbols with different meanings, faulty translations and **technical jargon**.\n" +
        "- **Psychological barriers** (in the mind): premature evaluation, lack of attention, loss by transmission and poor retention, and **distrust** between sender and receiver.\n" +
        "- **Organisational barriers** (in the structure): organisational policy, rules and regulations, **status**, complexity in the organisation and lack of facilities.\n" +
        "- **Personal barriers** (in the people): lack of confidence of the superior in subordinates, unwillingness to communicate and lack of proper incentives.",
      table: {
        columns: ["Barrier", "Where it lies"],
        rows: [
          { cells: ["Semantic", "In the words and symbols"] },
          { cells: ["Psychological", "In the state of mind"] },
          { cells: ["Organisational", "In the structure and rules"] },
          { cells: ["Personal", "In the sender or the receiver as a person"] },
        ],
      },
      selfCheckExample: {
        prompt: "An employee half-listens to his manager's instructions because he is thinking about something else. Which kind of barrier is this?",
        steps: ["Lack of attention lies in the receiver's state of mind."],
        answer: "A psychological barrier",
      },
      practiceSet: [
        { prompt: "What is converting the message into words or symbols called?", answer: "Encoding" },
        { prompt: "What is the informal network of communication called?", answer: "The grapevine" },
        { prompt: "Is a faulty translation a semantic or a personal barrier?", answer: "A semantic barrier" },
      ],
      pyqExampleId: "8ca24e67-2f54-487c-9f1f-0721231726f1",
      traps: [
        {
          title: "Decoding is not feedback",
          body: "Decoding is the receiver turning symbols into meaning; feedback is the receiver's response showing the message was understood.",
        },
        {
          title: "Noise is any disturbance",
          body: "Noise is not only sound: a poor telephone line, a careless receiver or an unclear symbol all count as noise.",
        },
        {
          title: "Encoding is done by the sender",
          body: "The sender encodes the message; the receiver decodes it.",
        },
      ],
    },
  ],
};
