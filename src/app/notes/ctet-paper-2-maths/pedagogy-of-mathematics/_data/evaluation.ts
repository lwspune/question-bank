import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_PM_EVALUATION_NOTE: SubtopicNote = {
  subtopicName: "Evaluation",
  title: "Evaluation",
  oneLineDefinition:
    "Assessment in mathematics is part of teaching: it gathers evidence of how each child thinks, so the teacher can give feedback and plan the next step, never to label or rank.",
  whyItMatters:
    "18 questions, from every Paper II sitting: one from August 2023, two from January 2024, three from July 2024, five from December 2024 and seven from the three 2026 papers. The papers ask what CCE is, why we assess at the upper primary stage, formative and summative assessment, norm and criterion referenced tests, what mathematics assessment should and should not check, and tools such as rubrics, anecdotal records, projects and questioning.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2mpmev-cce",
      name: "CCE and why we assess",
      intuition:
        "A doctor takes your temperature to treat you, not to give you a rank. Assessment in school works the same way.",
      definition:
        "- **Assessment** means gathering information about a child's performance, judging it and **using** it: to find each child's needs, to give feedback and to improve teaching. It never exists to **label** children.\n" +
        "- **Continuous and Comprehensive Evaluation (CCE)** is **continuous** (part of daily teaching, not only at the end) and **comprehensive** (it covers all of the child's learning, not only test marks). It looks at the child's **previous knowledge**, **level of understanding** and **learning process**. The RTE Act 2009 asks for continuous and comprehensive evaluation of every child.\n" +
        "- CCE does not mean more tests, daily homework for marks, or simply turning marks into grades. It should reduce test pressure.\n" +
        "- At the upper primary stage, assessment shows the **individual needs** of each learner and **how far the aims and objectives** of the curriculum are being met, so teaching can be adjusted. Selecting students for competitions is not its purpose.",
      table: {
        columns: ["Statement", "True or false"],
        rows: [
          {
            cells: ["CCE assesses previous knowledge, understanding and the learning process", "True"],
            pyqExampleId: "f4e9ce01-86b7-4360-840b-0dad0500d090",
            noteAmber: "August 2023: the true statement about CCE.",
          },
          { cells: ["CCE is all about converting marks into grades", "False"] },
          { cells: ["CCE means more testing and less teaching", "False"] },
          {
            cells: ["Assessment helps to label students", "False"],
            pyqExampleId: "d07e6275-3536-4805-85a1-da730a0e8dc2",
            noteAmber: "July 2024: what assessment does not mean.",
          },
          {
            cells: ["Assessment finds each learner's needs and how far curriculum aims are met", "True"],
            pyqExampleId: "108446ef-2bd4-403e-bca7-e0c25d117268",
            noteAmber: "15 December 2024: the reasons for assessment at the upper primary stage.",
          },
          { cells: ["Classroom assessment exists to select students for competitive exams", "False"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A school gives a test every day 'to do CCE' and pins each child's marks on the notice board. Name two ways this misreads CCE.",
        steps: [
          "CCE is not more testing: it is assessment woven into daily teaching, with feedback.",
          "Assessment is not for labelling or ranking children in public: it is for finding each child's needs.",
        ],
        answer: "CCE is not more testing, and assessment is not for labelling or ranking",
      },
      practiceSet: [
        { prompt: "What do the two Cs in CCE stand for?", answer: "Continuous and Comprehensive." },
        { prompt: "Is labelling students a purpose of assessment?", answer: "No." },
        { prompt: "Name two things CCE looks at besides test marks.", answer: "Previous knowledge and the learning process (and the level of understanding)." },
        { prompt: "Which Act asks for continuous and comprehensive evaluation of every child?", answer: "The RTE Act 2009." },
      ],
      pyqExampleId: "108446ef-2bd4-403e-bca7-e0c25d117268",
      traps: [
        {
          title: "Grades are not CCE",
          body: "'CCE is about converting marks into grades' is a common wrong option. Grading is a way of reporting; CCE is about assessing all of learning, all the time.",
        },
        {
          title: "No label, no rank, no selection",
          body: "Options about labelling children or selecting them for competitive exams are never the purpose of classroom assessment.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2mpmev-types",
      name: "Kinds of assessment",
      intuition:
        "Formative assessment is the cook tasting the dal while it cooks. Summative assessment is the guest tasting it at the table.",
      definition:
        "- **Formative assessment** (assessment **for** learning) happens **during** teaching, as part of teaching, and gives the child **feedback**. Its tools: observation, questioning, class work, short quizzes, discussion.\n" +
        "- **Summative assessment** (assessment **of** learning) comes at the **end** of a unit or term, to sum up learning and grade it. Its tools: paper-pencil tests, term-end examinations, performance tests.\n" +
        "- **Assessment as learning**: children assess **themselves and each other** (self and peer assessment), and so learn to watch over their own learning.\n" +
        "- A **norm-referenced** test compares a child with a **group** (her relative position). A **criterion-referenced** test compares her with a **fixed standard** (has she reached the learning outcome?).\n" +
        "- A **diagnostic** test finds the exact cause of a difficulty. An **achievement** test measures what has been learnt.",
      table: {
        columns: ["Kind", "When, or compared with what", "Purpose"],
        rows: [
          {
            cells: ["Formative (for learning)", "During teaching", "Feedback to improve learning"],
            pyqExampleId: "1127a8ee-c02f-422c-b61d-94e640d98981",
            noteAmber: "8 February 2026: the purposes of formative assessment.",
          },
          {
            cells: ["Summative (of learning)", "End of a unit or term", "Sum up learning and grade it"],
            pyqExampleId: "cd63305b-5aab-409c-8c32-c802144d438a",
            noteAmber: "1 March 2026: the strategy not usually used in summative assessment (observation).",
          },
          {
            cells: ["Assessment as learning", "Throughout, by the learners themselves", "Self and peer assessment"],
            pyqExampleId: "d2524379-c57e-45da-917b-090f50e524cb",
            noteAmber: "14 December 2024: the correct statement about assessment.",
          },
          {
            cells: ["Norm-referenced", "Against a group", "The relative position of each child"],
            pyqExampleId: "2988dac3-5f14-4a52-894b-f7d91332af0f",
            noteAmber: "8 February 2026: tests that show relative performance within a group.",
          },
          { cells: ["Criterion-referenced", "Against a fixed standard", "Whether the child has reached it"] },
          { cells: ["Diagnostic", "After a difficulty shows", "Find the exact cause of the difficulty"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Meena scores 62 out of 100 in a Class 8 test. Report A says: 'Meena did better than 80 of the 120 students.' Report B says: 'Meena has reached the required level in 5 of the 6 learning outcomes.' Which report is norm-referenced and which is criterion-referenced?",
        steps: [
          "Report A places Meena against the other students: that is norm-referenced.",
          "Report B checks her against fixed learning outcomes: that is criterion-referenced.",
        ],
        answer: "A is norm-referenced; B is criterion-referenced",
      },
      practiceSet: [
        { prompt: "Is observation during daily class work mainly formative or summative?", answer: "Formative." },
        { prompt: "Students mark each other's work against a checklist. Which kind of assessment is this?", answer: "Assessment as learning (peer assessment)." },
        { prompt: "Is ranking children a purpose of formative assessment?", answer: "No." },
        { prompt: "What is a test that finds the exact step where a child goes wrong called?", answer: "A diagnostic test." },
      ],
      pyqExampleId: "1127a8ee-c02f-422c-b61d-94e640d98981",
      traps: [
        {
          title: "Feedback is the heart of assessment for learning",
          body: "'Assessment for learning has no scope for feedback' is false. Feedback is what makes it formative.",
        },
        {
          title: "Formative is during, summative is after",
          body: "An option that places formative assessment after the course, to give grades, has swapped the two. Ranking and placement belong to summative or selection tests.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mpmev-what",
      name: "What to assess in mathematics",
      intuition:
        "Test what a child can do with mathematics, not what she can repeat.",
      definition:
        "- NCF 2005 asks mathematics assessment to check the ability to **apply** concepts to daily-life problems, to **reason**, and to **use abstractions to perceive relationships**. Recalling definitions, memorising every formula or scoring full marks is not the goal.\n" +
        "- **Problem-solving ability** shows only in a **new** situation. Recalling an old solution tests memory; a familiar situation tests routine application.\n" +
        "- A child who can **recite** a definition but cannot **use** it (to pick out the prime numbers in a list) has memorised it without **conceptual understanding**.\n" +
        "- **Closed-ended** questions (one fixed answer) train **convergent** thinking. They do little for **divergent** thinking, **creativity** and **higher-order thinking**; open-ended questions build these.\n" +
        "- Assessment of mathematics learning looks at concepts and procedures, reasoning, problem solving and communication.\n" +
        "- Bloom's three **domains**: **cognitive** (knowledge and thinking), **affective** (feelings, interests, attitudes and values) and **psychomotor** (physical skills).",
      authoredExample: {
        prompt:
          "After teaching the area of a rectangle, a teacher wants to assess problem-solving ability. Which task is best?",
        options: [
          "Write the formula for the area of a rectangle",
          "Find the area of a rectangle 9 cm by 4 cm",
          "A room is 4 m by 3 m and the tiles are squares of side 50 cm. How many tiles cover the floor?",
          "Redo the sums from yesterday's class work",
        ],
        steps: [
          "(A) tests recall, (B) is a routine sum in a familiar form, and (D) repeats solved work. None is a new situation.",
          "(C) is new: the child must see that 50 cm = 0.5 m, so 4 m takes 8 tiles and 3 m takes 6 tiles.",
          "8 × 6 = 48 tiles. Check by area: 12 m² ÷ 0.25 m² = 48.",
        ],
        answer: "(C) The new situation; the floor needs 48 tiles",
      },
      selfCheckExample: {
        prompt:
          "Ravi can say 'a multiple of 6 is 6 multiplied by 1, 2, 3 and so on', but given 12, 18, 25 and 30 he cannot pick out the multiples of 6. What does this show?",
        steps: [
          "The multiples of 6 in the list are 12, 18 and 30. Ravi cannot find them.",
          "He can repeat the definition but cannot use it, so he has memorised it without understanding the concept.",
        ],
        answer: "Good memory, but no conceptual understanding yet",
      },
      practiceSet: [
        { prompt: "Which thinking do closed-ended questions mainly train?", answer: "Convergent thinking." },
        { prompt: "Is recalling the definitions of terms the main thing to assess in mathematics?", answer: "No. Applying concepts, reasoning and seeing relationships are." },
        { prompt: "In Bloom's scheme, which domain covers attitudes and values?", answer: "The affective domain." },
        { prompt: "Does solving a problem exactly like one done in class show problem-solving ability?", answer: "No. Problem solving needs a new situation." },
      ],
      pyqExampleId: "3d257979-98c3-4ab2-b8bb-61b722c7264a",
      traps: [
        {
          title: "Familiar is not new",
          body: "'Use knowledge in a familiar situation' sounds close to problem solving but is routine application. Pick the option with a new situation.",
        },
        {
          title: "Memory is not understanding",
          body: "Reciting definitions or memorising every formula is rote. Options built on them are the ones assessment should not reward.",
        },
        {
          title: "Closed questions do not build creativity",
          body: "A closed-ended question does promote convergent thinking. It is divergent thinking, creativity and higher-order thinking that it does not promote.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2mpmev-tools",
      name: "Tools of assessment",
      intuition:
        "Each tool records a different kind of evidence: a score against criteria, a note of what you saw, a long task, a file of work.",
      definition:
        "- A **rubric** has a **fixed scale** and, for each point on it, a **description** of the performance. It gives students a clear target and makes marking **more objective**.\n" +
        "- An **anecdotal record** is the teacher's short note of a specific incident she observed, such as how a child solved a problem, measured or experimented.\n" +
        "- A **project** is an extended task on a theme, done over a **period of time**, with **collection and analysis of data**.\n" +
        "- A **portfolio** is a collection of a child's work over time that shows growth. A **checklist** lists skills or behaviours to tick as present or absent.\n" +
        "- A **cumulative record** carries a child's overall progress from year to year; a **report card** reports results.\n" +
        "- **Questioning** as assessment: ask questions that reveal **errors and misconceptions**, give thinking time, ask all children (not only low achievers), and never answer your own question.",
      table: {
        columns: ["Tool", "What it is", "Best used for"],
        rows: [
          {
            cells: ["Rubric", "A fixed scale with a description for each level", "Objective scoring against clear criteria"],
            pyqExampleId: "92dd2c0e-23dd-4ed9-82b6-52904af9a1d3",
            noteAmber: "July 2024: the statement about rubrics that is not correct.",
          },
          {
            cells: ["Anecdotal record", "Short notes of incidents the teacher observed", "Problem-solving, measuring and experimenting abilities"],
            pyqExampleId: "9ae32e08-efb9-4e3d-8a2e-2253432566ee",
            noteAmber: "14 December 2024: the record of problem-solving, measurement and experimentation ability.",
          },
          {
            cells: ["Project", "An extended task on a theme over a period of time", "Collecting and analysing data"],
            pyqExampleId: "73081eba-2094-42b5-8177-975651640993",
            noteAmber: "1 March 2026: the method of assessment for theme-based learning.",
          },
          { cells: ["Portfolio", "A collection of a child's work over time", "Showing growth"] },
          { cells: ["Checklist", "A list of skills to tick", "A quick record of present or absent"] },
          {
            cells: ["Questioning", "Questions asked during teaching", "Finding errors and misconceptions"],
            pyqExampleId: "1fc83c5c-b21e-4431-ad89-e7c7b88a6ee1",
            noteAmber: "15 December 2024: how to use questioning as a tool of assessment.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Over a term, a teacher keeps each child's best three pieces of maths work, with the child's own note on why each was chosen. Which tool is this?",
        steps: [
          "It is a collection of the child's work gathered over time.",
          "A collection of work over time, showing growth, is a portfolio.",
        ],
        answer: "A portfolio",
      },
      practiceSet: [
        { prompt: "Do rubrics make evaluation more subjective or more objective?", answer: "More objective." },
        { prompt: "A teacher writes: 'Asha found the area of the leaf by counting full and half squares on her own.' Which tool is this?", answer: "An anecdotal record." },
        { prompt: "Should a teacher ask questions only of the low achievers?", answer: "No. She asks all children and gives thinking time." },
        { prompt: "Which tool lists skills to tick as present or absent?", answer: "A checklist." },
      ],
      pyqExampleId: "73081eba-2094-42b5-8177-975651640993",
      traps: [
        {
          title: "Rubrics are objective",
          body: "Because every assessor marks against the same written levels, a rubric makes evaluation more objective. 'Rubrics make evaluation more subjective' is the false statement.",
        },
        {
          title: "Project, not portfolio",
          body: "Both run over time. The one built on collecting and analysing data about a theme is the project; the portfolio collects finished work.",
        },
      ],
    },
  ],
};
