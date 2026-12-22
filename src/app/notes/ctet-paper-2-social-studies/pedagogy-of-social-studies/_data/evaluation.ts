import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_PS_EVALUATION_NOTE: SubtopicNote = {
  subtopicName: "Evaluation",
  title: "Evaluation",
  oneLineDefinition:
    "Evaluation in social science is continuous and part of teaching: it uses many tools, tests every level of thinking from recall to judgement, and is used to help each child learn, not to rank or label.",
  whyItMatters:
    "38 questions, from all eight Paper II sittings, August 2023 to 1 March 2026: the second biggest page of this chapter. The papers ask formative, summative and diagnostic assessment and CCE, which cognitive level a question tests (Bloom's levels, factual or conceptual knowledge), tools such as portfolios, rubrics and peer assessment, and what testing is and what the RTE Act 2009 says about evaluation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xpsev-types",
      name: "Formative, summative, diagnostic and CCE",
      intuition:
        "A cook tasting the dal while it cooks is formative assessment. The guests judging it at dinner is summative.",
      definition:
        "- **Assessment is continuous**: it is a process of many actions (observing, questioning, reviewing work, testing, giving feedback) carried out at different times.\n" +
        "- **Formative assessment** (assessment **for** learning) happens **during** teaching: unit tests, class tests, homework and questions asked in class. It checks progress frequently, is **diagnostic** in nature, and its feedback lets the teacher **change her strategies**. It is competency-based and promotes learning.\n" +
        "- **Summative assessment** (assessment **of** learning) checks learning outcomes **at the end** of a unit, term or grade and makes a **final judgement**. Term-end exams and report cards make it the most **visible** form in schools.\n" +
        "- **Diagnostic assessment** is done during teaching to find each learner's **characteristics, prior knowledge and specific difficulties**, and is usually **followed by remedial teaching**. It does not compare or classify children. For a child who keeps scoring low, use **diagnostic** and **formative** assessment.\n" +
        "- **Placement assessment** decides where a learner should begin.\n" +
        "- **Norm-referenced** assessment compares a student with **other students**; **criterion-referenced** assessment compares her with a **fixed standard**.\n" +
        "- **Continuous and Comprehensive Evaluation (CCE)** is an integral part of teaching-learning, aims at **all-round development**, covers **scholastic and co-scholastic** areas, and moves away from marks alone. Evaluation in social studies is continuous, part of classroom teaching, tied to the objectives of education, and uses many tools, not written tests only.\n" +
        "- **NEP 2020** asks for holistic, multidimensional, **360-degree** assessment.",
      table: {
        columns: ["Type", "When", "Purpose"],
        rows: [
          {
            cells: ["Formative", "During teaching", "Feedback to improve learning and teaching"],
            pyqExampleId: "72ca03a4-6492-42f1-abb7-157083cb297c",
            noteAmber: "Paper II, December 2024 (15 Dec): unit tests, class tests, homework and classroom questions.",
          },
          {
            cells: ["Summative", "End of a unit, term or grade", "Final judgement of learning outcomes"],
            pyqExampleId: "8aefb52c-3ce7-4cf5-bb52-12e514bb7179",
            noteAmber: "Paper II, 8 February 2026: it is the most visible form in school.",
          },
          {
            cells: ["Diagnostic", "During teaching", "Find each learner's difficulties, then remedial teaching"],
            pyqExampleId: "a6c23c48-1f76-4853-91a5-28c11b64254c",
            noteAmber: "Paper II, July 2024: its purpose is the learner's characteristics and prior knowledge, not classifying.",
          },
          { cells: ["Placement", "Before teaching", "Decide where a learner should begin"] },
          { cells: ["Norm-referenced", "Any time", "Compare a student with other students"] },
          { cells: ["Criterion-referenced", "Any time", "Compare a student with a fixed standard"] },
          {
            cells: ["CCE", "Throughout the year", "All-round development, scholastic and co-scholastic, not marks alone"],
            pyqExampleId: "072eb040-24dd-475a-beec-36e6f1ec07dc",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "At the end of each lesson a teacher asks five quick questions, notes which ones most children missed, and teaches those points again the next day. Which type of assessment is this?",
        steps: [
          "It happens while teaching is still going on.",
          "Its result is used to change the teaching.",
        ],
        answer: "Formative assessment (assessment for learning)",
      },
      practiceSet: [
        { prompt: "Which assessment checks learning outcomes at the end of a term?", answer: "Summative assessment" },
        { prompt: "Which assessment finds a learner's specific difficulties and is usually followed by remedial teaching?", answer: "Diagnostic assessment" },
        { prompt: "With whom does norm-referenced assessment compare a student?", answer: "With other students" },
        { prompt: "Does CCE judge children by marks alone?", answer: "No. It covers scholastic and co-scholastic areas and aims at all-round development." },
      ],
      pyqExampleId: "e1f78afb-fd60-4ab6-b6e3-a9fada2d79b4",
      traps: [
        {
          title: "Swapped definitions",
          body: "Papers swap the definitions on purpose: 'summative monitors progress throughout' and 'formative comes at the end' are both false. Check norm and criterion the same way.",
        },
        {
          title: "Diagnostic does not rank",
          body: "'Used to compare the achievement of all students in class' does not describe diagnostic evaluation. It finds each child's difficulties.",
        },
        {
          title: "Not marks only, not written tests only",
          body: "Options that tie CCE or evaluation in social studies to marks alone or written tests alone are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpsev-bloom",
      name: "What a question tests: Bloom's levels",
      intuition:
        "The verb in a question tells you the level of thinking it asks for: 'name' asks for memory, 'compare' for analysis, 'do you agree' for judgement.",
      definition:
        "- **Revised Bloom's taxonomy** has six levels of thinking, from lower to higher: **Remember, Understand, Apply, Analyse, Evaluate, Create** (see the table).\n" +
        "- It also sorts **knowledge** into four kinds: **factual** (terminology, specific details), **conceptual** (classifications, categories, principles, how ideas relate), **procedural** (subject-specific skills and methods) and **metacognitive** (strategic knowledge, knowledge of oneself).\n" +
        "- **Open-ended questions** have no single fixed answer, so they test **logical thinking, creativity, application and presentation**. To test **understanding and appreciation** (say, of federalism), ask an open 'what would happen if' question, not a definition or a list.\n" +
        "- Reading students' answers: a good answer addresses **exactly what was asked**. A comparison must set both things side by side on the **same point**. An answer to 'why does a democracy need X' must give reasons special to a democracy, not a general description. A comprehensive answer lists several distinct points briefly.",
      table: {
        columns: ["Category", "What it asks", "Example question"],
        rows: [
          { cells: ["Remember", "Recall a fact: name, list, define, fill in a blank", "List the countries that share a border with India."] },
          { cells: ["Understand", "Explain or describe in one's own words", "Explain in your own words what a weekly market is."] },
          { cells: ["Apply", "Use an idea in a new situation", "Use the map scale to find the distance between two towns."] },
          {
            cells: ["Analyse", "Break into parts, compare, relate", "Compare a weekly market with a shopping complex."],
            pyqExampleId: "677177c3-2cdf-401b-88bd-f30cb43b87d2",
            noteAmber: "Paper II, August 2023: the objective requires analysis.",
          },
          { cells: ["Evaluate", "Judge and justify: examine, do you agree, justify", "Do you agree that every village needs a library? Give reasons."] },
          { cells: ["Create", "Produce something new: design, plan, suggest", "Design a poster on saving water for your colony."] },
          {
            cells: ["Factual knowledge", "Terminology and specific details", "What do we call elected members who question the ruling party?"],
            pyqExampleId: "03817141-96cd-4413-94e0-b929a859b5f3",
            noteAmber: "Paper II, August 2023: knowledge of terminologies tests factual knowledge.",
          },
          {
            cells: ["Conceptual knowledge", "Purposes, differences, categories", "How is a press conference different from an Assembly debate?"],
            pyqExampleId: "03e0cbee-3536-46ad-8446-80e8e03e08c3",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which level of Bloom's taxonomy does this question test: 'Should your Panchayat spend its money on a new road or on repairing the school? Give reasons for your choice.'?",
        steps: [
          "The student must choose between two options.",
          "She must support her choice with reasons.",
          "Making and justifying a judgement is evaluation.",
        ],
        answer: "Evaluate",
      },
      practiceSet: [
        { prompt: "Knowledge of classifications and categories is which kind of knowledge?", answer: "Conceptual knowledge" },
        { prompt: "A question asks students to compare rural and urban livelihoods point by point. Which level does it test?", answer: "Analyse" },
        { prompt: "Why does a teacher give heavy weight to open-ended questions?", answer: "They test logical thinking, creativity, application and presentation." },
        { prompt: "What makes an answer a true comparison of two things?", answer: "Both halves deal with the same feature or point." },
      ],
      pyqExampleId: "6f599f87-c91f-4b85-a461-170ec9b115b0",
      traps: [
        {
          title: "One analysis item rules out an option",
          body: "In 'which questions test only remembering', any option holding an examine, compare or justify question is out. Use that to eliminate fast.",
        },
        {
          title: "Definitions do not test appreciation",
          body: "'Define federalism' or 'list the levels of government' test recall. Understanding and appreciation need an open question.",
        },
        {
          title: "Answer what was asked",
          body: "In 'which student answer shows understanding', reject answers that drift to another point, give only one way when many are asked, or describe in general instead of answering the 'why'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpsev-tools",
      name: "Portfolios, rubrics, peer assessment and indicators",
      intuition:
        "One exam is a single photograph. A portfolio is the whole album of a year.",
      definition:
        "- A **portfolio** is a **purposeful, systematic** collection of a student's **regular work** over a **long period**. It shows **growth** and can be shown to parents. Its focus is learning, not mainly the report card.\n" +
        "- A **report card** records achievement across the year and is shared with parents. With a portfolio, it shows **progress and achievement** to parents. Term-end marks alone show one point in time.\n" +
        "- **Rubrics** set out clear criteria for judging work, including each student's own part in a group task.\n" +
        "- **Peer assessment** teaches students to **assess and give constructive feedback** to one another. Lightening the teacher's load is not its aim.\n" +
        "- An **open-book exam** shifts the focus from rote learning to real engagement with the textbook. Students still prepare, by understanding the material well.\n" +
        "- **Indicators of assessment** name what to watch for: **discussion** (listening, expressing opinions, finding out from others), **observation** (reporting, narrating, picture reading, drawing), **explanation** (making logical connections), **normative concerns** (sensitivity towards the differently abled, concern for the environment).",
      table: {
        columns: ["Tool or indicator", "What it does or shows"],
        rows: [
          {
            cells: ["Portfolio", "Purposeful, systematic record of regular work over a long time"],
            pyqExampleId: "b0db6380-4f63-4c21-a7a7-0daf3aa9f1a2",
            noteAmber: "Paper II, July 2024: a focus mainly on the report card is the statement left out.",
          },
          {
            cells: ["Report card and portfolio", "Show progress and achievement, and serve as evidence for parents"],
            pyqExampleId: "912f00ab-6bfb-4107-b826-9bfea5bece5c",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
          { cells: ["Rubrics", "Clear criteria for judging each student's work"] },
          {
            cells: ["Open-book exam", "Moves the focus from rote to engagement; still needs preparation"],
            pyqExampleId: "b79bda67-cf7f-43bb-bc02-157083cb81e9",
            noteAmber: "Paper II, January 2024: the Assertion is true, the Reason false.",
          },
          {
            cells: ["Discussion", "Listening, expressing opinions, finding out from others"],
            pyqExampleId: "f439d786-b184-4f80-a70a-8ac2c9f6f368",
            noteAmber: "Paper II, July 2024: matching indicators with skills.",
          },
          { cells: ["Observation", "Reporting, narrating, picture reading, drawing"] },
          { cells: ["Explanation", "Making logical connections"] },
          { cells: ["Normative concerns", "Sensitivity towards the differently abled, concern for the environment"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher keeps each child's maps, survey sheets and written reflections from June to March in a folder, and shows it to parents at the meeting. What tool is she using?",
        steps: [
          "It collects the child's regular work over a long period.",
          "It shows growth and can be shown to parents.",
        ],
        answer: "A portfolio",
      },
      practiceSet: [
        { prompt: "Which tool sets out clear criteria for judging each student's work?", answer: "Rubrics" },
        { prompt: "Do students need to prepare for an open-book exam?", answer: "Yes, by understanding the material well." },
        { prompt: "Which two records can show a child's progress and achievement to parents?", answer: "The report card and the portfolio." },
        { prompt: "Which indicator of assessment is shown by making logical connections?", answer: "Explanation" },
      ],
      pyqExampleId: "9f5fa104-45b8-43cd-bee4-fb8cd7494606",
      traps: [
        {
          title: "A portfolio is not for the report card",
          body: "'Focus mainly on the preparation of the report card' is the wrong feature of a portfolio. It is about learning and growth.",
        },
        {
          title: "Open book still needs study",
          body: "'Students need not prepare beforehand' is false. Open-book questions test understanding, which takes preparation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpsev-testing",
      name: "Testing, the RTE Act and the assessment framework",
      intuition:
        "A test is one careful look at learning. It is useful, but it is only one of many ways of looking.",
      definition:
        "- A **test** is a **form of assessment**: a **systematic** procedure that poses a set of questions or problems **in a uniform manner**, on the skills of a subject. It assigns **marks or values** to show how the learner has performed, compared with others or with a domain of tasks.\n" +
        "- Testing has a **diagnostic function**: it can show the presence or absence of a characteristic, skill or understanding.\n" +
        "- **Paper-pencil tests are not the only way**: observation, oral work, projects, portfolios and activities assess learners too.\n" +
        "- **RTE Act 2009, Section 29(2)**: the curriculum and evaluation procedure must **conform with the values of the Constitution**, aim at all-round development, develop the child's **physical and mental abilities to the fullest extent**, use activity, discovery and exploration, make the child **free of fear, trauma and anxiety** and help the child **express views freely**, and use **comprehensive and continuous evaluation**.\n" +
        "- **Involving teachers** in building a social science assessment framework brings **contemporary events and changes** in society into it.\n" +
        "- To see a syllabus's **objectives**, ask which **skills** it emphasises and what **level of competence** it demands in each skill. Its sources and the detail of its outline describe its content, not its objectives.",
      table: {
        columns: ["Statement", "True or false"],
        rows: [
          {
            cells: ["Paper-pencil tests are the only way of testing learners", "False: many tools assess learning"],
            pyqExampleId: "7bfb9104-278a-42d1-b9d4-4c8131552afc",
            noteAmber: "Paper II, 7 February 2026: the second statement, that testing assigns values to performance, is true.",
          },
          {
            cells: ["Testing can show the presence or absence of a characteristic", "True: its diagnostic function"],
            pyqExampleId: "a29bbdbc-ee80-4906-8472-15a3a84d9571",
            noteAmber: "Paper II, 7 February 2026: the Reason explains the Assertion.",
          },
          {
            cells: ["Under the RTE Act, evaluation develops physical abilities to the fullest", "True, along with conformity to constitutional values"],
            pyqExampleId: "8c561a0c-ca99-4206-b269-d302c8612289",
            noteAmber: "Paper II, December 2024 (14 Dec): 'mainly summative examination' is not in the Act.",
          },
          {
            cells: ["Under the RTE Act, evaluation helps the child express views freely", "True"],
            pyqExampleId: "e30f298b-6777-494e-897d-8a148ece5381",
            noteAmber: "Paper II, December 2024 (15 Dec): attending all exams and checking homework are not in the Act.",
          },
          {
            cells: ["Teachers help an assessment framework take in contemporary events", "True"],
            pyqExampleId: "a7d14581-4a1e-4171-be57-8ba84e06092b",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["A syllabus's objectives show in its skills and the competence it demands", "True; its sources and outline do not show them"],
            pyqExampleId: "bb34192a-76fe-484d-bc1f-a63131a7356a",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A school decides to judge Class 7 social science only by one written exam in March. Which two ideas about evaluation does this ignore?",
        steps: [
          "Evaluation should be continuous, not one event at the end of the year.",
          "Paper-pencil tests are not the only way to assess; projects, oral work and observation count too.",
        ],
        answer: "That evaluation is continuous, and that written tests are not the only tool",
      },
      practiceSet: [
        { prompt: "Is a test a form of assessment?", answer: "Yes. It is one structured way of assessing learning." },
        { prompt: "Name the kind of evaluation that Section 29(2) of the RTE Act asks for.", answer: "Comprehensive and continuous evaluation" },
        { prompt: "Does the RTE Act ask for examinations to be mainly summative?", answer: "No." },
        { prompt: "Which two questions reveal a social science syllabus's objectives?", answer: "Which skills it emphasises, and what level of competence it demands in each skill." },
      ],
      pyqExampleId: "bfb357d3-dc5c-4082-b57c-58c2907fad65",
      traps: [
        {
          title: "Testing is systematic",
          body: "A statement calling testing an 'unsystematic procedure' is false. It is systematic and uniform.",
        },
        {
          title: "Not in the Act",
          body: "Mainly summative exams, making students attend all exams, checking homework regularly and where exams are held are not part of the RTE Act's evaluation procedure.",
        },
      ],
    },
  ],
};
