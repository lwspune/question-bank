import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_PS_EVALUATION_NOTE: SubtopicNote = {
  subtopicName: "Evaluation: Cognitive, Psychomotor and Affective",
  title: "Evaluation: Cognitive, Psychomotor and Affective",
  oneLineDefinition:
    "Evaluation in science looks at thinking, hands-on skills and attitudes, uses open questions to see how children think, and uses each tool for its real purpose, not for marks alone.",
  whyItMatters:
    "8 questions, all from Paper II: two from August 2023, one from January 2024, two from July 2024, two from 14 December 2024 and one from 1 March 2026. The papers ask which question is open-ended or divergent and what such questions are for, which task needs analytical thinking, how to assess a practical fairly, what an open book test is for, what makes a matching item poor, and how to find and use children's prior ideas.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2spsev-questions",
      name: "Open-ended, divergent and higher-order questions",
      intuition:
        "A closed question has one door. An open question has many, and the door each child picks shows how she thinks.",
      definition:
        "- A **closed (convergent)** question has **one expected answer**: a fact, a reason, a list, a value that can be worked out.\n" +
        "- An **open-ended (divergent)** question has **many acceptable answers** and invites children to imagine and reason: 'What would happen if ...?' with no single result.\n" +
        "- Divergent questions **promote critical and creative thinking**. The range of answers lets the teacher **tell children's thinking apart**, **spot gifted and creative learners** and **bring out alternative conceptions**.\n" +
        "- **Analytical thinking** means breaking a problem into parts and using what one knows about each part. Separating a given mixture asks for it; stating, illustrating or following a set test mostly does not.",
      table: {
        columns: ["Question or task", "Type", "Why"],
        rows: [
          {
            cells: ["What would happen if humans could digest cellulose?", "Open-ended", "It has many thoughtful answers"],
            pyqExampleId: "d7a6f9fc-7b2a-4974-a49e-7d81e0555b12",
            noteAmber: "Paper II, August 2023.",
          },
          { cells: ["What is cellulose made of?", "Closed", "It has one fixed answer"] },
          { cells: ["Why does an iron nail sink in water?", "Closed", "One expected scientific answer"] },
          {
            cells: ["Separate a mixture of sulphur and iron given to you", "Analytical", "Learners use the property of each part"],
            pyqExampleId: "3104b0dd-1564-447b-90f8-4addef1c0537",
            noteAmber: "Paper II, 1 March 2026.",
          },
          { cells: ["State one situation where a lens forms a virtual image", "Recall", "It asks for a remembered fact"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which of these is a divergent question: 'At what temperature does water boil at sea level?' or 'How would our daily life change if water boiled at 50 °C?'",
        steps: [
          "The first has one expected value: it is convergent.",
          "The second lets children think of cooking, weather, bathing and much more, with no single answer: it is divergent.",
        ],
        answer: "'How would our daily life change if water boiled at 50 °C?'",
      },
      practiceSet: [
        { prompt: "Does a divergent question have one correct answer?", answer: "No. It has many acceptable answers." },
        { prompt: "Name two purposes of divergent questions in a science class.", answer: "Any two of: promote critical thinking, tell children's thinking apart, spot gifted learners, bring out alternative conceptions." },
        { prompt: "'List the parts of a flower.' Open-ended or closed?", answer: "Closed" },
        { prompt: "Which task needs analytical thinking: 'Name two methods of separation' or 'Work out how to separate the salt and sand in this mixture'?", answer: "Working out how to separate the salt and sand." },
      ],
      pyqExampleId: "88419d92-a337-41ad-aa13-3c545aadff53",
      traps: [
        {
          title: "Not every 'what if' is divergent",
          body: "'What would happen to gravity if the earth's size were halved?' starts like an open question, but the change can be worked out, so it has one answer. Divergent questions have no single answer.",
        },
        {
          title: "Recall verbs mark closed tasks",
          body: "State, list, name and define ask for remembered answers. Pick the task where learners must break a problem into parts or imagine many outcomes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2spsev-tools",
      name: "Using assessment tools for their real purpose",
      intuition:
        "A thermometer measures temperature, not weight. Each assessment tool also has one job, and the papers ask you to match tool to job.",
      definition:
        "- Evaluation covers three **domains**: **cognitive** (knowing, understanding, applying, analysing), **psychomotor** (skills of the hands, such as handling apparatus) and **affective** (attitudes, interests and values, such as curiosity and honesty).\n" +
        "- In a practical, assess the **process**: reading the least count, keeping the thermometer off the beaker wall, using a stand. Do not reward a student for writing the **expected** number: tap water need not boil at exactly 100 °C, because of dissolved salts and air pressure.\n" +
        "- An **open book test** checks **understanding and application**, lets learners explore the book and lowers the fear of tests. It is not a way to score more marks.\n" +
        "- A good **matching item** keeps each column to **one kind** of entry and gives **more responses than premises**, so the last pair cannot be found by elimination. Mixed entries and easy guessing are flaws; unequal columns are not.\n" +
        "- To find children's **alternative conceptions**, use tools that reveal thinking: a **diagnostic questionnaire**, an **interview** and children's **drawings**.\n" +
        "- A discussion **before** formal teaching is for finding children's **preconceptions** and planning how to teach, not for grading them.",
      table: {
        columns: ["Tool or practice", "Use it to", "Not for"],
        rows: [
          {
            cells: ["Process indicators in a practical", "Assess how students handle instruments", "Rewarding the expected reading"],
            pyqExampleId: "94fe6c47-8e68-4ea3-b1f0-6321871f4e1b",
            noteAmber: "Paper II, August 2023: measuring the boiling point of tap water as exactly 100 °C is not a suitable indicator.",
          },
          {
            cells: ["Open book test", "Check understanding; reduce fear of tests", "Helping students score more marks"],
            pyqExampleId: "1d1c4d09-4211-428e-a4e6-025e0b962cbd",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["Matching item", "Test links among entries of one kind", "Mixing units, symbols and formulas in one item"],
            pyqExampleId: "2f8797bd-ed19-43d6-b767-261b89f50794",
            noteAmber: "Paper II, January 2024: unequal entries in the two columns is not a flaw.",
          },
          { cells: ["Diagnostic questionnaire, interview, drawings", "Bring out alternative conceptions", "Ranking students"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a practical on measuring temperature, which indicator assesses a psychomotor skill: (a) the student recalls the freezing point of water, or (b) the student holds the thermometer so that its bulb does not touch the beaker?",
        steps: [
          "Recalling a fact is cognitive.",
          "Handling the thermometer correctly is a skill of the hands: psychomotor.",
        ],
        answer: "(b) Holding the thermometer correctly",
      },
      practiceSet: [
        { prompt: "Is the purpose of an open book test to help students score more marks?", answer: "No. It checks understanding and application and lowers the fear of tests." },
        { prompt: "In a good matching item, should column B have more entries than column A?", answer: "Yes, so that the last pair cannot be found by elimination." },
        { prompt: "Name three tools that bring out children's alternative conceptions.", answer: "A diagnostic questionnaire, an interview and children's drawings." },
        { prompt: "To which domain does a child's curiosity about science belong?", answer: "The affective domain" },
      ],
      traps: [
        {
          title: "Do not reward the expected answer",
          body: "An indicator that checks whether students got the 'textbook' value rewards copying an expected number. Assess the process and the honest reading.",
        },
        {
          title: "Unequal columns are a strength",
          body: "In 'which is not a reason the item is poor', unequal numbers of entries is the answer: it is good practice. Mixed kinds of entries and easy guessing are the real flaws.",
        },
        {
          title: "A pre-teaching talk is not a test",
          body: "Children's answers in a discussion before a chapter show their preconceptions and guide the teacher's plan. Options about grading them, or making them define the term, are wrong.",
        },
      ],
    },
  ],
};
