import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_PL_DIFFICULTIES_NOTE: SubtopicNote = {
  subtopicName: "Language Difficulties, Errors and Disorders",
  title: "Language Difficulties, Errors and Disorders",
  oneLineDefinition:
    "Errors are a natural sign that a learner is working out the language and are studied through error analysis, while disorders such as dyslexia, dysgraphia and aphasia are specific difficulties with reading, writing or language itself.",
  whyItMatters:
    "4 questions, all from Paper II: two from July 2024 and two from the February 2026 papers (7 and 8 February). They ask whether errors help or hinder learning, what a teacher is doing when she collects and discusses error patterns, and which disorder affects reading, writing or language after brain damage.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2epldi-errors",
      name: "Errors as a part of learning",
      intuition:
        "An error is a window into the learner's mind: it shows the rule she is trying out.",
      definition:
        "- Errors are **natural and crucial** in language learning. They are **not always bad**, they **help learning**, and they show how second language acquisition is going. The claim that errors **hinder learning** is false.\n" +
        "- **Error analysis**: the teacher collects learners' errors, finds **patterns** in them, and discusses them with the class so learners become aware and **reflect**. Not naming who made each error keeps it free of fear.\n" +
        "- Respond to errors with sensitivity: model the correct form, discuss common patterns, give practice in context. Do not punish or ridicule.",
      authoredExample: {
        prompt:
          "In Class VI essays, many children write 'He don't like' and 'She go to school'. What should the teacher do?",
        options: [
          "Cut a mark for each such error so the children become careful",
          "Read out the essays with errors so the writers feel ashamed",
          "Note the common pattern, write a few such sentences on the board without names, and let the class work out the correct forms together",
          "Ignore all errors because errors do not matter",
        ],
        steps: [
          "Drop A and B: penalties and shame make children afraid to write.",
          "Drop D: errors are a natural part of learning, but they are information for teaching, not to be ignored.",
          "Keep C: collecting the pattern, discussing it without names and letting learners reflect is error analysis.",
        ],
        answer: "(C) Study the error pattern and discuss it with the class, without names",
      },
      selfCheckExample: {
        prompt:
          "A child says 'I runned fast' and 'two mouses'. What do these errors show about her learning?",
        steps: [
          "She is applying the regular rules for past tense (-ed) and plural (-s) to irregular words.",
          "Such errors show she has formed a rule and is testing it, so learning is taking place.",
        ],
        answer: "She is working out the rules, so learning is taking place.",
      },
      practiceSet: [
        { prompt: "Should a teacher simply ignore learners' errors?", answer: "No. Errors are information: study their pattern and teach from it." },
        { prompt: "What is the name for collecting learners' errors and studying their patterns?", answer: "Error analysis" },
        { prompt: "Why does a teacher avoid naming the child who made an error when discussing it?", answer: "To keep the discussion free of fear and shame." },
        { prompt: "What do errors help a teacher understand?", answer: "How the learner's acquisition of the language is progressing." },
      ],
      pyqExampleId: "0421bd8c-dc13-42aa-a56c-7aa03d90d16c",
      traps: [
        {
          title: "Errors are not failures",
          body: "Any option that calls errors harmful or something to be stamped out is wrong. Errors show learning in progress.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2epldi-disorders",
      name: "Language-related disorders",
      intuition:
        "Each 'dys' word names what is hard: reading, writing or numbers. Aphasia is language lost through brain damage.",
      definition:
        "- **Dyslexia**: a learning disability that affects **reading**.\n" +
        "- **Dysgraphia**: a learning disability that affects **writing** (handwriting, spelling, putting thoughts on paper).\n" +
        "- **Dyscalculia**: difficulty with **numbers** and calculation.\n" +
        "- **Aphasia**: an impairment of language caused by damage to particular areas of the brain, affecting understanding or producing language.\n" +
        "- **Dysarthria**: a motor speech disorder that affects the muscles of speech, so articulation suffers.",
      table: {
        columns: ["Disorder", "What is affected"],
        rows: [
          {
            cells: ["Dyslexia", "Reading"],
            pyqExampleId: "148bd261-3298-4d4d-b345-83158b12bb0b",
            noteAmber: "Paper II, July 2024: dyslexia is a reading disorder and dysgraphia a writing disorder.",
          },
          { cells: ["Dysgraphia", "Writing"] },
          { cells: ["Dyscalculia", "Numbers and calculation"] },
          { cells: ["Aphasia", "Understanding or producing language, after brain damage"] },
          { cells: ["Dysarthria", "Articulation of speech, through the speech muscles"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Rohan, a bright Class VII student, explains ideas well aloud, but his handwriting is very hard to read and he struggles to put his thoughts on paper. Which difficulty may he have?",
        steps: [
          "His speaking and understanding are fine.",
          "The trouble is with writing, which points to dysgraphia.",
        ],
        answer: "Dysgraphia",
      },
      practiceSet: [
        { prompt: "Which disorder affects reading?", answer: "Dyslexia" },
        { prompt: "Which difficulty affects calculation with numbers?", answer: "Dyscalculia" },
        { prompt: "Is dysgraphia a reading disorder?", answer: "No. It affects writing." },
        { prompt: "Does dysarthria affect language itself or the muscles used for speech?", answer: "The muscles used for speech, so articulation is affected." },
      ],
      pyqExampleId: "2068e1b7-0c90-496d-b0d7-7bcbac796df4",
      traps: [
        {
          title: "Do not swap the 'dys' words",
          body: "Statements that call dyslexia a writing disorder or dysgraphia a reading disorder are the wrong ones in such sets.",
        },
      ],
    },
  ],
};
