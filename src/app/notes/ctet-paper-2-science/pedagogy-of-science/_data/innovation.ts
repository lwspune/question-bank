import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_PS_INNOVATION_NOTE: SubtopicNote = {
  subtopicName: "Innovation",
  title: "Innovation",
  oneLineDefinition:
    "A science teacher innovates by teaching with colleagues of different strengths, by studying and improving her own classroom through action research, and by giving children room to be creative without fear.",
  whyItMatters:
    "3 questions, all from Paper II: one each from August 2023, 15 December 2024 and 1 March 2026. The papers ask the main reason for team teaching, what a teacher should stress to nurture creativity, and what action research is and is not.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2spsin-practices",
      name: "Team teaching, action research and creativity",
      intuition:
        "A good teacher keeps learning: from colleagues, from her own classroom and from her students' ideas.",
      definition:
        "- **Team teaching**: two or more teachers with **different expertise** plan and teach together, so students gain from a range of knowledge and views. That is its main reason; it is not chiefly a way to handle large classes or to make assessment easier.\n" +
        "- **Action research**: research done by **teachers themselves** on a problem in **their own classroom**. It is a planned cycle: identify the problem, plan, act, observe and reflect. Its purpose is to **improve practice**, and its results fit that setting and **may not be generalisable**. Building a new educational theory is the aim of fundamental research, not action research. NCF 2005 asks teachers to take it up.\n" +
        "- **Nurturing creativity**: engage students in **inquiry and discovery** tasks and let them work **without fear of evaluation**. Stressing right or wrong responses, or one right answer to every textbook question, pushes children to play safe.",
      table: {
        columns: ["Practice", "What it is", "Its main point"],
        rows: [
          {
            cells: ["Team teaching", "Teachers with different strengths teach together", "Students benefit from diverse expertise"],
            pyqExampleId: "dd03988c-c999-469e-98e3-6fd3cd0dbecc",
            noteAmber: "Paper II, August 2023.",
          },
          { cells: ["Action research", "A teacher studies a problem in her own class", "To improve her own practice"] },
          {
            cells: ["Nurturing creativity", "Inquiry and discovery tasks, no fear of evaluation", "Children try new ideas freely"],
            pyqExampleId: "6d99f2dc-8df3-40c1-b516-92b7cef05d48",
            noteAmber: "Paper II, 15 December 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Ms Rao finds that many children in her Class 7 cannot read a thermometer. She plans a hands-on practice, uses it for two weeks, notes how the children do, and thinks about what to change. What is she doing?",
        steps: [
          "She, the practitioner, has picked a problem from her own class.",
          "She plans, acts, observes and reflects to improve her teaching.",
        ],
        answer: "Action research",
      },
      practiceSet: [
        { prompt: "Who carries out action research?", answer: "Teachers (practitioners) themselves, not professional researchers." },
        { prompt: "Must the results of one teacher's action research hold for every school?", answer: "No. They fit her own setting and may not be generalisable." },
        { prompt: "What is the main reason for team teaching?", answer: "Students benefit from the diverse expertise of several teachers." },
        { prompt: "Name two things a teacher can do to nurture creativity.", answer: "Give inquiry and discovery tasks, and let students work without fear of evaluation." },
      ],
      pyqExampleId: "96ea45d4-9a10-4f28-9644-4f874bab0c96",
      traps: [
        {
          title: "Action research improves practice, not theory",
          body: "An option saying its purpose is to develop a new educational theory is the one that does not belong. Action research solves a problem in the teacher's own classroom.",
        },
        {
          title: "Right-or-wrong marking does not nurture creativity",
          body: "Highlighting right and wrong answers and insisting on the textbook answer push children to play safe. Choose inquiry tasks and freedom from fear of evaluation.",
        },
        {
          title: "Team teaching is about expertise",
          body: "Large classes, easier assessment and more participation may be side effects. The rationale is that students gain from teachers with different expertise.",
        },
      ],
    },
  ],
};
