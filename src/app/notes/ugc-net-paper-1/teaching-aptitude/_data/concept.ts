import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_TA_CONCEPT_NOTE: SubtopicNote = {
  subtopicName: "Concept, objectives and levels of teaching",
  title: "Concept, objectives and levels of teaching",
  oneLineDefinition:
    "Teaching is a purposeful, interactive process of guiding learners, planned through objectives (Bloom's three domains) and pitched at the memory, understanding or reflective level.",
  whyItMatters:
    "4 questions, all from the two shifts of 22 August 2024. Two give a famous line on education or teaching and ask who said it (Swami Vivekananda, Albert Einstein), one asks which statements describe teaching, and one asks which steps make up critical and logical thinking.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugntaco-meaning",
      name: "What teaching is, and who said what",
      intuition:
        "Teaching is judged by the learning it causes, not by the talking it involves. The famous lines on education all say this in different words.",
      definition:
        "- Teaching is a purposeful process of **guiding and training** learners so that learning takes place.\n" +
        "- It happens through both **formal** education (school, college) and **informal** education (home, community, everyday life).\n" +
        "- It is both an **art** (passing on knowledge with skill and imagination) and a **science** (it can be observed, analysed and improved).\n" +
        "- It is **interactive**: it links the teacher, the learner and the content. Today the teacher is seen as a **facilitator** who arranges the conditions for learning.\n" +
        "- Work such as dealings between authorities or framing policy for companies is administration, not teaching.\n" +
        "- The paper asks for the author of a well-known line. Learn the exact words with the name, because several thinkers say related things.",
      table: {
        columns: ["Thinker", "Line on education or teaching"],
        rows: [
          { cells: ["Swami Vivekananda", "Education is the manifestation of the perfection already in man."] },
          {
            cells: ["Albert Einstein", "I never teach my pupils; I only attempt to provide the conditions in which they can learn."],
            pyqExampleId: "4c2ba0da-e39f-493c-8a70-3501a8c88e1c",
            noteAmber: "22 August 2024, Shift 1: the options were Vivekananda, Einstein, Sri Aurobindo and Aristotle.",
          },
          { cells: ["M.K. Gandhi", "By education I mean an all-round drawing out of the best in child and man: body, mind and spirit."] },
          { cells: ["Rabindranath Tagore", "The highest education is that which does not merely give us information but makes our life in harmony with all existence."] },
          { cells: ["Sri Aurobindo", "The first principle of true teaching is that nothing can be taught."] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which two of these describe teaching? (a) It takes place only inside a classroom. (b) It is both an art and a science. (c) It is a one-way flow from teacher to pupil. (d) It guides and trains learners.",
        steps: [
          "(a) is false: teaching also happens informally, at home and in the community.",
          "(c) is false: teaching is interactive, linking the teacher, the learner and the content.",
          "(b) and (d) both describe teaching.",
        ],
        answer: "(b) and (d)",
      },
      practiceSet: [
        { prompt: "Who said 'The first principle of true teaching is that nothing can be taught'?", answer: "Sri Aurobindo" },
        { prompt: "Is teaching an art, a science, or both?", answer: "Both" },
        { prompt: "Name the three things that teaching links.", answer: "The teacher, the learner and the content." },
        { prompt: "Which thinker called education an all-round drawing out of the best in child and man: body, mind and spirit?", answer: "M.K. Gandhi" },
      ],
      pyqExampleId: "e976a3fa-ed25-4082-aeb0-9c76e90ef348",
      traps: [
        {
          title: "Vivekananda or Aurobindo",
          body: "Both hold that knowledge lies within the learner, so the two are offered side by side. 'Manifestation of the perfection already in man' is Vivekananda; 'nothing can be taught' is Sri Aurobindo.",
        },
        {
          title: "Administration is not teaching",
          body: "In a choose-the-statements item, drop anything about interaction between authorities or preparing policy for companies. Keep guidance, training, formal and informal education, and imparting knowledge.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugntaco-levels",
      name: "Objectives and levels of teaching",
      intuition:
        "Objectives say what the learner should be able to do; the level says how deep the teaching goes. Facts first, then understanding, then thinking for oneself.",
      definition:
        "- Teaching objectives are usually written with **Bloom's taxonomy** (1956), which has three domains: **cognitive** (knowing and thinking), **affective** (feelings, attitudes and values) and **psychomotor** (physical skills).\n" +
        "- The cognitive domain has six levels, lowest to highest: **knowledge, comprehension, application, analysis, synthesis, evaluation**. The 2001 revision (Anderson and Krathwohl) uses verbs: **remember, understand, apply, analyse, evaluate, create**.\n" +
        "- There are three **levels of teaching**: the memory level (Herbart), the understanding level (Morrison) and the reflective level (Hunt), the highest.\n" +
        "- Teaching at the reflective level builds **critical and logical thinking**: identify the problem, analyse it, select the relevant facts and principles, then draw inferences and conclusions.\n" +
        "- Critical thinking seeks conclusions that rest on evidence and reasoning. Establishing **subjective** truths is not part of it.",
      table: {
        columns: ["Level of teaching", "Linked with", "What happens"],
        rows: [
          { cells: ["Memory level", "Herbart", "Facts are learnt and recalled by rote; the teacher dominates"] },
          { cells: ["Understanding level", "Morrison", "Memory plus insight: the learner sees how facts relate and can use them"] },
          { cells: ["Reflective level", "Hunt", "Problem centred: the learner thinks critically and is most active"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Put these four objectives in the order of Bloom's original cognitive domain, lowest first: analysis, knowledge, evaluation, application.",
        steps: [
          "The original order is knowledge, comprehension, application, analysis, synthesis, evaluation.",
          "Keep only the four given, in that order.",
        ],
        answer: "Knowledge, application, analysis, evaluation",
      },
      practiceSet: [
        { prompt: "Which level of teaching is linked with Herbart?", answer: "The memory level" },
        { prompt: "Which of Bloom's domains covers attitudes and values?", answer: "The affective domain" },
        { prompt: "In the 2001 revision of Bloom's taxonomy, what is the highest cognitive level?", answer: "Create" },
        { prompt: "A teacher gives the class a real local problem and lets them frame and test their own solutions. Which level of teaching is this?", answer: "The reflective level" },
      ],
      pyqExampleId: "c5b039ca-aabe-4588-abcd-caa973dd8949",
      traps: [
        {
          title: "Subjective truth is the odd one out",
          body: "Identifying and analysing a problem, selecting facts and principles, and drawing conclusions are all steps of critical thinking. 'Establishing subjective truths' is the planted wrong statement.",
        },
        {
          title: "Morrison or Hunt",
          body: "Morrison is the understanding level and Hunt the reflective level. Herbart, the oldest, is the memory level.",
        },
      ],
    },
  ],
};
