import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_ASSESSMENT_NOTE: SubtopicNote = {
  subtopicName: "Assessment for and of Learning, CCE",
  title: "Assessment for and of Learning, CCE",
  oneLineDefinition:
    "Assessment of learning judges what was learnt at the end; assessment for learning happens during teaching and uses feedback to improve learning; CCE and NEP 2020 push schools towards the second.",
  whyItMatters:
    "23 questions: nine from Paper I and fourteen from Paper II, eleven of them from 2024 and eleven from 2026, the biggest page of this chapter after the theorists. The papers ask you to tell formative from summative use, name norm-referenced and diagnostic assessment, spot good feedback (timely, specific, during and after the task), and pick the practices of CCE and NEP 2020: portfolios of progress, shared criteria, self-assessment and peer-assessment.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetcdas-kinds",
      name: "Kinds of assessment and what each is for",
      intuition:
        "Tasting the soup while cooking is assessment for learning: you can still fix it. Tasting it at the table is assessment of learning: it is done. The question is always what the result is used for.",
      definition:
        "- **Assessment for learning (formative):** during teaching. It finds out prior knowledge, gives ongoing feedback, spots misconceptions and gaps, and tells the teacher which activities are working.\n" +
        "- **Assessment of learning (summative):** at the end of a unit or term. It judges and reports what was learnt, for example with grades. It still has a purpose; it is not to be dropped.\n" +
        "- **Assessment as learning:** learners assess their own work and use what they find to set their next step.\n" +
        "- **Diagnostic assessment:** finds where a learner has difficulty and why, so the teacher can give extra support.\n" +
        "- What makes an assessment 'for' or 'of' learning is **how its results are used**. Teacher-made tasks matched to what was taught suit assessment for learning better than standardised tests built for comparison.\n" +
        "- **Norm-referenced** assessment compares a student with **other students**. **Criterion-referenced** assessment compares a student with a **set standard**. **Self-referenced** assessment compares a student with **her own earlier work**.",
      table: {
        columns: ["Kind", "When or how", "Purpose"],
        rows: [
          {
            cells: ["For learning (formative)", "During teaching", "Feedback to improve learning while it goes on"],
            pyqExampleId: "bfa43bc0-f1b5-46ad-bee5-c73a3ce3fab0",
            noteAmber: "Paper I, August 2023: the main goal of assessment for learning is feedback students can use to improve.",
          },
          {
            cells: ["Of learning (summative)", "End of a unit or term", "Judge, grade and report what was learnt"],
          },
          { cells: ["As learning", "Learner checks own work", "Learner sets the next step in her own learning"] },
          {
            cells: ["Diagnostic", "Before or during teaching", "Find the areas where a learner needs extra support"],
            pyqExampleId: "b52f2c44-f69f-43cf-8122-9b1c01fdc696",
          },
          {
            cells: ["Norm-referenced", "Score set against peers", "Rank a student within a group"],
            pyqExampleId: "d189e607-8c0a-4529-87a6-549bdac191a2",
            noteAmber: "Paper II, 7 February 2026: comparing a score with the average of other students is norm-referenced.",
          },
          {
            cells: ["Criterion-referenced", "Score set against a fixed standard", "Check whether the standard is met"],
            pyqExampleId: "7b6bb8b0-9750-4145-829e-9abb93fd5bf2",
          },
          { cells: ["Self-referenced", "Score set against one's own earlier work", "Show a learner's own progress"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 5 teacher gives a short sheet on fractions on Monday. She does not mark it out of ten; she reads the answers, sees that many children think 1/4 is bigger than 1/3, and re-teaches with paper strips on Tuesday. Which kind of assessment is this?",
        steps: [
          "The sheet comes during teaching, not at the end of the unit.",
          "Its result is used to find a misconception and change the next lesson, not to grade or rank.",
        ],
        answer: "Assessment for learning (formative), used diagnostically.",
      },
      practiceSet: [
        { prompt: "Is a final exam covering the whole term assessment for learning or assessment of learning?", answer: "Assessment of learning" },
        { prompt: "What kind of assessment compares a student's score with a set performance standard?", answer: "Criterion-referenced" },
        { prompt: "What is the purpose of diagnostic assessment?", answer: "To find where students need additional support or instruction" },
        { prompt: "Is assigning comparative marks to students a purpose of assessment for learning?", answer: "No: it ranks children and does not improve learning" },
      ],
      pyqExampleId: "299d201a-1505-4197-9847-f28c5c9563bf",
      traps: [
        {
          title: "Comparing and ranking is not formative",
          body: "Any option about ranking, comparing with peers or assigning grades describes assessment of learning. It is never the purpose of formative assessment.",
        },
        {
          title: "Checking prior knowledge is formative",
          body: "A task at the start of a topic to find what students already know is part of assessment for learning, not something outside it.",
        },
        {
          title: "Summative still has a place",
          body: "'Summative assessment serves no purpose and should not be done' is wrong. It has its use; it just should not be the whole of assessment.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetcdas-feedback",
      name: "Giving feedback that helps learning",
      intuition:
        "Feedback works when the child can still use it and knows exactly what to do next. A mark at the end of the year comes too late to help.",
      definition:
        "- Good feedback is **timely**: it comes **during as well as after** the task, while the child can still act on it.\n" +
        "- It is **specific**: it names what was done well and what exactly to improve, not 'good' or 'try harder'.\n" +
        "- It looks at the **method or process** as well as the final answer, because the process shows the child's thinking.\n" +
        "- It builds on what the child **can** do, not only on what the child cannot do.\n" +
        "- It does **not** rank children, create fear or wait for the year-end exam.",
      authoredExample: {
        prompt:
          "Class 4 student Imran writes a paragraph about his village. It has good details but every sentence starts with 'There is'. His teacher is choosing a comment. Which comment is best: (a) '6 out of 10', (b) 'Good work, keep it up', (c) 'Your details about the pond are lively. Try starting three sentences in a new way, for example with a time or a place', (d) 'Weaker than Priya's paragraph'?",
        steps: [
          "Check timing: the comment comes while Imran can still revise, which is good for every option.",
          "Check specificity: (a) and (b) do not tell him what to change.",
          "Check for comparison: (d) ranks him against a classmate and tells him nothing about his writing.",
          "Comment (c) names a strength and one exact next step.",
        ],
        answer: "(c): it is specific, names what went well and gives one clear way to improve.",
      },
      selfCheckExample: {
        prompt:
          "A teacher checks only the final answers of a Class 3 word-problem worksheet and marks them right or wrong. How can she make this assessment support learning?",
        steps: [
          "Answers alone hide how the child thought.",
          "Looking at the method shows where the reasoning went wrong and what to teach next.",
        ],
        answer: "Look at each child's method as well as the answer, and give feedback on the process.",
      },
      practiceSet: [
        { prompt: "When should feedback be given to be most effective?", answer: "During as well as after the learning activity" },
        { prompt: "Should feedback rank a child against classmates?", answer: "No: it should tell the child about her own work and the next step" },
        { prompt: "Should feedback focus mainly on what a child cannot do?", answer: "No: it should build on what the child can do and show the next step" },
        { prompt: "Does an assessment that supports learning look only at the final answer?", answer: "No: it considers the method as well as the outcome" },
      ],
      pyqExampleId: "361317c7-2fdf-4dee-899d-c3a63cbc1b2a",
      traps: [
        {
          title: "End-only feedback is too late",
          body: "'Given only at the end of the task' or 'centred on year-end exams' sounds tidy, but the child can no longer use it.",
        },
        {
          title: "Generic praise is not feedback",
          body: "Broad, generic remarks do not tell the child what to do next. Look for 'specific'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdas-cce-portfolios",
      name: "CCE, portfolios and dynamic assessment",
      intuition:
        "Instead of one big exam, collect the child's work across the year and across many areas, and watch the child grow.",
      definition:
        "- **Continuous and Comprehensive Evaluation (CCE)** is required by the **RTE Act 2009**. **Continuous** means assessment goes on through the year as part of teaching. **Comprehensive** means it covers all areas of the child's growth, scholastic and co-scholastic, not only marks in subjects.\n" +
        "- A **growth and learning progress** (work-in-progress) **portfolio** collects work at different points, so the teacher and child see progress. It involves students in assessment, gives insight into each child's progress, and offers concrete evidence of learning. A **best works** portfolio shows only finished pieces.\n" +
        "- In a progressive classroom assessment is **dynamic**: ongoing and responsive to each learner. Its tasks are **authentic**: close to real-life use of knowledge.\n" +
        "- **Invented spellings and free writing** give authentic evidence of a child's language level; given the linguistic diversity of classrooms, language assessment should be dynamic.",
      table: {
        columns: ["Tool or idea", "Supports CCE?", "Why"],
        rows: [
          {
            cells: ["Growth and learning progress portfolio", "Yes", "Shows each child's progress over time"],
            pyqExampleId: "cfd43520-5a66-4f1d-9c8c-26eeda57358c",
            noteAmber: "Paper II, January 2024: a work-in-progress portfolio involves students, shows progress and gives tangible evidence; it does not focus on the final product.",
          },
          { cells: ["Best works portfolio", "Weakly", "Shows only the finest final pieces"] },
          {
            cells: ["Standardised achievement or intelligence test", "No", "A one-time measure that compares children"],
          },
          {
            cells: ["Dynamic assessment with authentic tasks", "Yes", "Ongoing, responsive and close to real use"],
            pyqExampleId: "4b5e1c29-c9bc-473a-a105-61c42278b7ff",
          },
          {
            cells: ["Invented spellings and free writing", "Yes", "Authentic evidence of a child's language level"],
            pyqExampleId: "d01ecca7-a531-40fe-aeac-dedcbd91e539",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 1 teacher reads her children's free writing, full of spellings such as 'skool' and 'fone'. A colleague says this writing is useless for assessment until the spellings are correct. Is the colleague right?",
        steps: [
          "Invented spellings show how each child links sounds to letters right now.",
          "That is authentic evidence of the child's language level, which the teacher can use to plan the next step.",
        ],
        answer: "No. Invented spellings and free writing are authentic evidence of a child's language level.",
      },
      practiceSet: [
        { prompt: "Which Act requires continuous and comprehensive evaluation in elementary schools?", answer: "The RTE Act 2009" },
        { prompt: "In a progressive classroom, should assessment be dynamic or only summative?", answer: "Dynamic" },
        { prompt: "What does 'comprehensive' mean in CCE?", answer: "Covering all areas of the child's growth, scholastic and co-scholastic" },
        { prompt: "Does a work-in-progress portfolio focus mainly on the final product?", answer: "No: it focuses on the process and growth" },
      ],
      pyqExampleId: "20456b0c-59b4-45b7-9d40-6d4c7c1e2ef6",
      traps: [
        {
          title: "'Best works' is not 'progress'",
          body: "A portfolio of only the best final pieces hides the journey. For CCE, pick the growth and learning progress portfolio.",
        },
        {
          title: "Objective and standardised is the wrong pair",
          body: "For assessment that supports learning, the nature is dynamic and the tasks are authentic. 'Objective' and 'standardised' suit comparison, not learning.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdas-learners-in-assessment",
      name: "Learners inside assessment: criteria, self and peer assessment",
      intuition:
        "Children improve fastest when they know what good work looks like and can judge their own work against it.",
      definition:
        "- Formative assessment assumes **learners should be involved** in assessment, not only judged by it.\n" +
        "- **Clarifying the assessment criteria** to learners is essential: a rubric shared at the start of a project tells students what good work looks like.\n" +
        "- **Self-assessment** questions such as 'What is my learning goal and what do I need to do to get there?' help students guide their own progress.\n" +
        "- Assessment should shape how students think while they study and be a **learning experience in itself**. It should not create fear or stress.\n" +
        "- **NEP 2020** moves assessment away from summative, rote-based testing towards regular, formative, competency-based assessment, with a **holistic 360-degree progress card** that includes **self-assessment and peer-assessment**.",
      table: {
        columns: ["Practice", "What it gives the learner"],
        rows: [
          {
            cells: ["Sharing criteria or a rubric at the start", "A clear picture of good work"],
          },
          {
            cells: ["Self-assessment against a goal", "Control over the next step in learning"],
            pyqExampleId: "bf759f9b-afaa-4cc8-a09e-58c589a25a6e",
          },
          {
            cells: ["Peer-assessment", "Practice in judging work and learning from classmates"],
            pyqExampleId: "1fc370a8-cfa3-4fb1-913f-3f327bb910e7",
            noteAmber: "Paper II, 8 February 2026: NEP 2020 transforms assessment by including self-assessment and peer-assessment.",
          },
          {
            cells: ["Assessment as a learning experience", "Learning while being assessed, without fear"],
            pyqExampleId: "9fb6b85b-80b4-42e3-a60d-f73c77b82fa3",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Before a Class 6 poster project on water saving, the teacher hands out a sheet listing what a strong poster shows (a clear message, correct facts, a drawing that fits) and asks pairs to check each other's draft against it. Name the two practices she is using.",
        steps: [
          "Giving the list of what a strong poster shows shares the assessment criteria before the work begins.",
          "Pairs checking each other's drafts against the list is peer-assessment.",
        ],
        answer: "Sharing criteria with learners, and peer-assessment.",
      },
      practiceSet: [
        { prompt: "What does formative assessment assume about learners?", answer: "They should be involved in the process of assessment" },
        { prompt: "Which two kinds of assessment does NEP 2020 add to the progress card besides the teacher's?", answer: "Self-assessment and peer-assessment" },
        { prompt: "Should assessment create fear so that students study harder?", answer: "No: fear and stress hinder learning" },
        { prompt: "What question can a student ask to assess her own learning?", answer: "'What is my learning goal and what do I need to do to get there?'" },
      ],
      pyqExampleId: "be171f5e-cf81-43ee-9c32-ae37d1d241e1",
      traps: [
        {
          title: "Competition is not a principle of formative assessment",
          body: "Options saying competition is essential, or that only numbers give correct feedback, contradict formative assessment, which uses both qualitative and quantitative evidence.",
        },
        {
          title: "NEP 2020 is not more summative testing",
          body: "NEP 2020 shifts away from summative, rote-based exams. An option saying it emphasises summative assessment or a single notion of intelligence is wrong.",
        },
      ],
    },
  ],
};
