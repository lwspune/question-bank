import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_PS_INTEGRATED_NOTE: SubtopicNote = {
  subtopicName: "Integrated Approach",
  title: "Integrated Approach",
  oneLineDefinition:
    "Science is taught joined with other subjects in the early classes and split into separate disciplines only later, and art can be woven into science learning through projects and portfolios.",
  whyItMatters:
    "2 questions, both from Paper II: one from August 2023 and one from 14 December 2024. The papers ask how science is offered at each stage of school (EVS, Science, separate subjects) and which tasks give the most room for art integrated learning.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2spsin-subjects",
      name: "Integration across stages and with art",
      intuition:
        "A young child does not see the world in subjects. A river is water, fish, farmers and festivals all at once, so early teaching keeps them together.",
      definition:
        "- **Classes 1 and 2**: environmental studies is not a separate subject; its ideas come through language and mathematics.\n" +
        "- **Classes 3 to 5**: science and social science are taught together as **Environmental Studies (EVS)**.\n" +
        "- **Classes 6 to 8** (upper primary): **Science** is one subject. Mathematics is a separate subject, not merged with it.\n" +
        "- **Classes 9 and 10**: physics, chemistry and biology are taught together as one subject, **Science**.\n" +
        "- **Classes 11 and 12**: physics, chemistry and biology become **separate disciplines**.\n" +
        "- **Art integrated learning** uses drawing, model making, posters, drama and songs to learn a concept. **Projects** and **portfolios** give it the most room, because the learner makes and collects creative work. NEP 2020 asks for art-integrated education in classroom teaching.",
      table: {
        columns: ["Classes", "How science is offered"],
        rows: [
          {
            cells: ["3 to 5", "Within EVS, together with social science"],
            pyqExampleId: "9cacd0a0-8877-4c09-be5b-303b929e017e",
            noteAmber: "Paper II, August 2023: EVS at the primary stage and one Science subject at the secondary stage are both true.",
          },
          { cells: ["6 to 8", "Science as one subject; Mathematics separate"] },
          { cells: ["9 and 10", "Science: physics, chemistry and biology taught together"] },
          { cells: ["11 and 12", "Physics, chemistry and biology as separate subjects"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 8 teacher asks each group to act out the water cycle as a short play with a song. What kind of learning is this?",
        steps: [
          "The concept is science: the water cycle.",
          "The children learn it through drama and music, which are art forms.",
        ],
        answer: "Art integrated learning",
      },
      practiceSet: [
        { prompt: "In which classes are science and social science taught together as EVS?", answer: "Classes 3 to 5" },
        { prompt: "Is Mathematics merged with Science in Classes 6 to 8?", answer: "No. It is a separate subject." },
        { prompt: "In Classes 9 and 10, are physics, chemistry and biology separate subjects?", answer: "No. They are taught together as Science." },
        { prompt: "Name two art forms a science teacher can use in a lesson.", answer: "Any two of: drawing, model making, posters, drama, songs." },
      ],
      pyqExampleId: "1b697287-0ce3-4064-95e1-618bb02d6f64",
      traps: [
        {
          title: "No 'Science and Technology' merger in middle school",
          body: "A statement that Science and Mathematics are taught together as 'Science and Technology' in the elementary classes is false. Upper primary has Science, with Mathematics apart.",
        },
        {
          title: "Art integration needs the learner's own art",
          body: "Anecdotal records are a teacher's notes about a child, and journals and field trips mainly record and observe. Pick the tasks where the learner creates: projects and portfolios.",
        },
      ],
    },
  ],
};
