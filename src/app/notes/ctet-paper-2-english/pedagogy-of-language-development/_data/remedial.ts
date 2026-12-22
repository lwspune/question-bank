import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_PL_REMEDIAL_NOTE: SubtopicNote = {
  subtopicName: "Remedial Teaching",
  title: "Remedial Teaching",
  oneLineDefinition:
    "Remedial teaching follows diagnosis: the teacher finds what a learner has not properly learnt, teaches it again in a better way with temporary support (scaffolding), and adjusts her own strategies too.",
  whyItMatters:
    "4 questions, all from Paper II: one each from August 2023, January 2024, 7 February 2026 and 1 March 2026. They ask what remedial teaching is, whom it serves, what it re-teaches, and what to call the simpler texts and shared reading a teacher gives a child who struggles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2eplre-purpose",
      name: "What remedial teaching does",
      intuition:
        "A doctor first finds the illness and then gives the medicine. Remedial teaching first finds the gap and then fills it.",
      definition:
        "- Remedial teaching **follows diagnosis**. It **teaches again the items not properly learnt**, usually in a different way. It does not introduce new items, test recent ones or repeat what is already well learnt.\n" +
        "- It means **providing support to improve performance**. It is not sympathy for 'backward' students, extra marks, or enrichment for gifted children.\n" +
        "- It serves **both learners and teachers**: learners improve the way they learn, and the teacher learns which strategies did not work and **modifies the teaching**.",
      authoredExample: {
        prompt:
          "A diagnostic test shows that half of Class VII cannot use 'has' and 'have' correctly, though they have already finished the next two units. What should the teacher do?",
        options: [
          "Move on to the next unit so that the syllabus is completed",
          "Give the whole class extra marks so their report looks better",
          "Re-teach 'has' and 'have' to that group in a new way, with pictures and talk about their families, and change the method that did not work",
          "Ask the group to sit separately as slow learners",
        ],
        steps: [
          "Diagnosis has found an item not properly learnt.",
          "Drop A: moving on leaves the gap open.",
          "Drop B and D: extra marks hide the problem and labelling children harms them.",
          "Keep C: re-teaching the missing item in a new way, and adjusting her own strategy, is remedial teaching.",
        ],
        answer: "(C) Re-teach the item in a new way and adjust the method",
      },
      selfCheckExample: {
        prompt:
          "Is this a remedial step: 'The teacher gives the two best readers extra novels to read'?",
        steps: [
          "Remedial teaching re-teaches items a learner has not properly learnt.",
          "Extra work for the strongest learners is enrichment, not remedy.",
        ],
        answer: "No. It is enrichment, not remedial teaching.",
      },
      practiceSet: [
        { prompt: "What comes before remedial teaching?", answer: "Diagnosis of what the learner has not properly learnt." },
        { prompt: "Is giving extra marks a form of remedial teaching?", answer: "No. Remedial teaching gives support to improve performance." },
        { prompt: "Whom does remedial teaching help besides the learner?", answer: "The teacher, who learns which strategies to change." },
        { prompt: "Should remedial teaching repeat exactly the method that did not work the first time?", answer: "No. The item is taught again, usually in a different way." },
      ],
      pyqExampleId: "644da008-b091-4155-9c65-6237070c2986",
      traps: [
        {
          title: "Pity and labels are not remedy",
          body: "'Sympathy for backward students' and separating 'slow learners' are wrong. Remedial teaching is targeted support without labels.",
        },
        {
          title: "Not only for the learner",
          body: "Remedial teaching also helps the teacher modify her strategies. An option limited to the learner, or to raising exam scores, is incomplete.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2eplre-support",
      name: "Scaffolding a struggling reader",
      intuition:
        "Scaffolding holds up a building while it grows, and comes down once the walls stand on their own.",
      definition:
        "- **Scaffolding** is **temporary, adjusted support** that helps a learner do what she cannot yet do alone. It is withdrawn as she improves (Vygotsky's zone of proximal development).\n" +
        "- For a struggling reader: **simpler texts** first, **shared reading** with the teacher, hints and questions, then step-by-step harder texts as support is reduced.\n" +
        "- **Reading readiness** is the stage before formal reading; **ice breaking** and **brainstorming** are warm-up and idea-gathering activities, not support for one learner.",
      authoredExample: {
        prompt:
          "Tara of Class VII cannot yet write a paragraph on her own. Her teacher first gives her a frame with sentence starters ('My favourite place is... I go there with... I like it because...'), and later removes the starters one by one. What is the teacher doing?",
        options: [
          "Ice breaking",
          "Scaffolding",
          "Brainstorming",
          "Reading readiness",
        ],
        steps: [
          "The sentence starters are support that helps Tara write what she cannot write alone.",
          "The support is reduced as she gains control.",
          "Temporary support withdrawn step by step is scaffolding.",
        ],
        answer: "(B) Scaffolding",
      },
      selfCheckExample: {
        prompt:
          "Once a child can read a level of text on her own, what should happen to the teacher's support?",
        steps: [
          "Scaffolding is temporary.",
          "As the child manages alone, the support is reduced and harder texts are offered.",
        ],
        answer: "The support is withdrawn step by step.",
      },
      practiceSet: [
        { prompt: "Is scaffolding permanent support?", answer: "No. It is temporary and withdrawn as the learner improves." },
        { prompt: "Which theorist's idea is scaffolding linked to?", answer: "Vygotsky's zone of proximal development" },
        { prompt: "Name two ways to scaffold a weak reader.", answer: "Simpler texts and shared reading (also hints and questions)." },
        { prompt: "Is ice breaking a form of scaffolding for a struggling reader?", answer: "No. It is a warm-up activity for a group." },
      ],
      pyqExampleId: "f266c6ac-0840-47be-9822-400ff9484b16",
      traps: [
        {
          title: "Support, not the answer",
          body: "Scaffolding helps the learner do the task. Reading the whole text for her, or doing her work, takes the learning away.",
        },
      ],
    },
  ],
};
