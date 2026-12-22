import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_TA_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors affecting teaching",
  title: "Factors affecting teaching",
  oneLineDefinition:
    "How well teaching works depends on the teacher, the learner, the support material and the institution, and on the teacher keeping to a proper professional role.",
  whyItMatters:
    "1 question, from 23 August 2024, Shift 2: which statements cannot be counted as a teacher's role. The syllabus also names the factors teaching depends on (teacher, learner, support material, institution), so they are set out here as one table to sort from.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugntafa-factors",
      name: "The four sets of factors and the teacher's role",
      intuition:
        "Good teaching needs a capable teacher, a ready learner, the right material and a workable setting. Remove any one and learning suffers.",
      definition:
        "- **Teacher factors**: knowledge of the subject, teaching skill and clear communication, personality and attitude, regularity, and professional ethics.\n" +
        "- **Learner factors**: motivation, readiness, prior knowledge, intelligence, attention, health and home background.\n" +
        "- **Support material**: textbooks, teaching aids, ICT, laboratory and library.\n" +
        "- **Institutional and environmental factors**: class size, the physical setting (light, seating, noise), the timetable, the climate of the school and its management.\n" +
        "- **The teacher's role**: strict and fair but not harsh, hard working, motivating and encouraging, explaining (not just reporting content), guiding, and setting an example. Humiliating learners or openly criticising colleagues in front of students is never part of it.",
      authoredExample: {
        prompt:
          "Which two of these cannot be counted as proper conduct for a teacher? (a) Explains a hard idea in more than one way. (b) Mocks a slow learner so that the others try harder. (c) Keeps class rules firmly and applies them to everyone. (d) Tells the class that a colleague teaches badly. (e) Praises effort as well as results.",
        steps: [
          "(a) is explaining, the core of teaching. Keep it as proper.",
          "(c) is being strict and fair; (e) is motivating and encouraging. Both proper.",
          "(b) humiliates a learner, and (d) criticises a colleague in front of students. Neither can be a teacher's role.",
        ],
        answer: "(b) and (d)",
      },
      selfCheckExample: {
        prompt:
          "Sort each into a teacher, learner or institutional factor: a student's poor eyesight; a teacher's unclear speech; ninety students crowded into one room.",
        steps: [
          "Poor eyesight belongs to the student's health: a learner factor.",
          "Unclear speech is a weakness in the teacher's communication: a teacher factor.",
          "A crowded room is about class size and setting: an institutional factor.",
        ],
        answer: "Learner, teacher, institutional",
      },
      practiceSet: [
        { prompt: "Is the size of a class a teacher, learner or institutional factor?", answer: "Institutional (the environment of teaching)" },
        { prompt: "Name two learner factors that affect teaching.", answer: "Any two of: motivation, readiness, prior knowledge, intelligence, attention, health, home background." },
        { prompt: "Should a teacher be harsh in order to keep discipline?", answer: "No. Strict and fair, but not harsh." },
        { prompt: "A teacher reads theories out of the book and avoids explaining them. Is this a proper teaching role?", answer: "No. Explaining is the heart of teaching." },
      ],
      traps: [
        {
          title: "Strict is not harsh",
          body: "Firm, fair discipline is a teacher's role. Harshness, humiliation and public criticism of colleagues never are, whatever result they promise.",
        },
        {
          title: "Check what the stem asks",
          body: "An item may ask for the roles a teacher should play or for those that cannot be a role. Mark each statement proper or improper first, then pick the option that matches the question as asked.",
        },
      ],
    },
  ],
};
