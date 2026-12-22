import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_PL_EVALUATION_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Language Proficiency",
  title: "Evaluating Language Proficiency",
  oneLineDefinition:
    "Language assessment measures how well learners can use the language; each kind of test has its own job (diagnostic, proficiency, formative, summative), a skill is assessed only by a task that makes learners use that skill, and learning outcomes state the competencies to be reached.",
  whyItMatters:
    "22 questions, all from Paper II, across the eight sittings from August 2023 to 1 March 2026: three from 2023, ten from the four 2024 papers and nine from the three 2026 papers. The papers ask you to name a kind of test or assessment from its purpose, to pick the task that really assesses listening, reading, narration or communication, and to say what learning outcomes, school-based assessment and the washback effect mean.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2eplev-kinds",
      name: "Kinds of tests and assessment",
      intuition:
        "A doctor's check-up finds what is wrong; a final certificate says how far you reached. Tests, too, differ by what they are for.",
      definition:
        "- **Diagnostic test**: finds an individual learner's **specific strengths and weaknesses**, deficiencies and difficulties, so that remedial teaching can follow.\n" +
        "- **Proficiency test**: measures the **level of language** a learner has reached, whatever course was followed. **Achievement test**: measures what was **taught** in a course.\n" +
        "- **Language assessment** aims at measuring learners' **language proficiency**: how well they can use the language.\n" +
        "- **Assessment for learning** (formative): done **during** teaching to monitor and **improve** progress. **Assessment of learning** (summative): at the **end** of a term or year, for reporting or promotion. **Assessment as learning**: learners checking their own learning.\n" +
        "- Formative tools: assignments, projects, class presentations. A **paper pencil test** is the least suited to formative assessment.\n" +
        "- **Portfolio**: a **continuous record** of a learner's work collected over time.\n" +
        "- Remarks written in notebooks are **feedback**.",
      table: {
        columns: ["Kind", "Its job"],
        rows: [
          {
            cells: ["Diagnostic test", "Finds a learner's specific strengths and weaknesses"],
            pyqExampleId: "556c8b26-ae90-4f55-b2de-9bb749ae50e7",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["Proficiency test", "Measures the level of language reached"],
            pyqExampleId: "02bf9137-1bcd-465c-a4a6-2acd785c5001",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Assessment for learning", "Monitors and improves progress during teaching"],
            pyqExampleId: "e3e4620d-e3e6-4e69-b6d9-4dfebe4c14f6",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Assessment of learning", "Judges achievement at the end of a term or year"],
          },
          {
            cells: ["Portfolio", "A continuous record of a learner's work"],
            pyqExampleId: "ff47a6ec-6604-4735-8175-a9fd3c20f507",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "At the end of the year, a school gives every Class VIII learner one written test, and its marks decide promotion to Class IX. Is this assessment for learning or assessment of learning?",
        steps: [
          "It comes at the end, not during teaching.",
          "It is used to report and decide promotion, not to improve learning on the way.",
          "So it is assessment of learning.",
        ],
        answer: "Assessment of learning",
      },
      practiceSet: [
        { prompt: "Which test measures the level of language a learner has reached, whatever she was taught?", answer: "A proficiency test" },
        { prompt: "What is a portfolio?", answer: "A continuous record of a learner's work collected over time." },
        { prompt: "Writing remarks in learners' notebooks is an example of what?", answer: "Feedback" },
        { prompt: "Is a paper pencil test well suited to formative assessment?", answer: "No. Assignments, projects and presentations suit it better." },
      ],
      pyqExampleId: "f93f88c1-aa72-4269-a904-f1c300102c13",
      traps: [
        {
          title: "Diagnosis is not ranking",
          body: "A diagnostic test locates each learner's difficulties. Ranking learners by achievement is not its purpose.",
        },
        {
          title: "During or after?",
          body: "Assessment done throughout teaching to improve learning is assessment for learning. End-of-term and end-of-year tests are assessment of learning.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2eplev-tasks",
      name: "Choosing the task that assesses a skill",
      intuition:
        "To test swimming, put the child in water. To test listening, make the language reach her through the ear.",
      definition:
        "- Assess a skill with a task that makes the learner **use that skill**. **Listening**: the learner hears language (a story told aloud) and answers on what was heard. **Reading**: the learner reads a text (reading aloud, questions on a text read). A story told by the teacher assesses no one's reading.\n" +
        "- **Narrative skill**: ask learners to **narrate** an event themselves (share an incident).\n" +
        "- **Communication skills**: a two-way task such as a **role play**.\n" +
        "- **Performance-based assessment** uses **contextualised communicative tasks**, not multiple-choice or decontextualised items.\n" +
        "- A **recall-type** test (fill in the blank, short answer) tests **memory**.\n" +
        "- **Receptive skills** (listening, reading) are often given too little weight in language assessment.\n" +
        "- An **extrapolative question** takes the reader beyond the text into a new piece of writing, such as a letter to a story's character.",
      authoredExample: {
        prompt:
          "A teacher wants to assess her Class VI learners' speaking skill. Which task should she choose?",
        options: [
          "A written test on the parts of speech",
          "Each learner describes her favourite place to a partner and answers the partner's questions about it",
          "The teacher reads a poem and learners answer questions in writing",
          "Learners read a passage silently and fill in blanks",
        ],
        steps: [
          "Ask which task makes the learner produce spoken language.",
          "A grammar test (A) checks knowledge, not speaking.",
          "Answering in writing after the teacher reads (C) checks listening and writing.",
          "Silent reading with blanks (D) checks reading.",
          "Describing a place and answering questions (B) makes each learner speak and interact.",
        ],
        answer: "(B) Describing a place to a partner and answering questions",
      },
      selfCheckExample: {
        prompt:
          "Which of these cannot assess learners' writing: writing a notice, writing a diary entry, or listening to a radio talk?",
        steps: [
          "A writing assessment needs learners to produce written text.",
          "Listening to a radio talk produces no writing from the learner.",
        ],
        answer: "Listening to a radio talk",
      },
      practiceSet: [
        { prompt: "To assess narrative skill, what should learners be asked to do?", answer: "Narrate an event themselves, such as sharing an incident." },
        { prompt: "Which task best assesses communication skills: a role play or writing a speech?", answer: "A role play" },
        { prompt: "What does a recall-type test test?", answer: "Memory" },
        { prompt: "Which are the receptive skills often neglected in language assessment?", answer: "Listening and reading" },
      ],
      pyqExampleId: "2f9dea76-1428-4ffd-a2a1-eaa7843654c1",
      traps: [
        {
          title: "The input decides the skill",
          body: "If children read the story, it assesses reading; if the teacher tells it, it assesses listening. Rating an oral presentation assesses speaking.",
        },
        {
          title: "Real tasks, not isolated items",
          body: "Performance-based assessment is contextualised and communicative. Multiple-choice and decontextualised items belong to traditional tests.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplev-outcomes",
      name: "Learning outcomes, school-based assessment and washback",
      intuition:
        "Learning outcomes say where the child should reach. Assessment checks the road, and the test itself bends the road it checks.",
      definition:
        "- **Learning outcomes** (NCERT, 2017) state the **competencies** a learner should reach at each stage, **in measurable terms**. They promote **competency-based** rather than content-focused learning, and help learners **use language for specific purposes**.\n" +
        "- **School-based assessment** gives **autonomy** to learners and teachers and lets each **school plan** assessment for its own learners. Learners take an active part, for example through self and peer assessment.\n" +
        "- **Washback effect**: the impact of tests and assessments on **teachers, learners and materials**.",
      table: {
        columns: ["Idea", "Meaning"],
        rows: [
          {
            cells: ["Learning outcomes", "Competencies to be attained, in measurable terms"],
            pyqExampleId: "7cdc3fd6-58fa-4326-a7b7-1e6bab99a699",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["School-based assessment", "Autonomy for learners and teachers; schools plan their own"],
            pyqExampleId: "ab9bc648-ab27-452b-8501-469329ea1823",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Washback effect", "The impact of tests on teachers, learners and materials"],
            pyqExampleId: "03508cc8-ead5-4afd-84ee-67490d689632",
            noteAmber: "Paper II, July 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Because the board exam has no speaking section, teachers in a district stop doing speaking activities in class. What is this an example of?",
        steps: [
          "The test is shaping what teachers teach.",
          "The impact of a test on teaching, learning and materials is the washback effect.",
        ],
        answer: "The washback effect",
      },
      practiceSet: [
        { prompt: "Are learning outcomes written only for the end of schooling, or for each stage?", answer: "For each stage, so that progress can be measured along the way." },
        { prompt: "Name one benefit of school-based assessment.", answer: "It gives learners and teachers autonomy (and lets the school plan its own assessment)." },
        { prompt: "Are learning outcomes about completing the syllabus?", answer: "No. They state competencies learners should attain." },
        { prompt: "Does school-based assessment keep learners out of planning assessment?", answer: "No. It involves them actively, for example through self and peer assessment." },
      ],
      pyqExampleId: "e209f8af-db8b-4cde-98e3-9baba9a5e1a8",
      traps: [
        {
          title: "Mastering content is the old view",
          body: "Options about mastering content to apply later describe content-focused learning, which learning outcomes move away from.",
        },
      ],
    },
  ],
};
