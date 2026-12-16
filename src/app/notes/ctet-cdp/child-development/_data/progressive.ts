import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_PROGRESSIVE_NOTE: SubtopicNote = {
  subtopicName: "Child-Centred and Progressive Education",
  title: "Child-Centred and Progressive Education",
  oneLineDefinition:
    "Child-centred, progressive education puts the child's experience, questions and activity at the centre, with the teacher as a facilitator in a constructivist classroom.",
  whyItMatters:
    "15 questions: six from Paper I and nine from Paper II, from all five exam sessions: two in August 2023, two in January 2024, four in July 2024, three in December 2024 and four in the February 2026 session. The papers ask what progressive education stands for, how it sees the child and childhood, the teacher's role as a facilitator, and what a constructivist classroom looks like.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetcdpr-beliefs",
      name: "What progressive education believes",
      intuition:
        "Traditional school pours facts into a passive child. Progressive education starts from the child: her experience, her questions, her doing.",
      definition:
        "- **Progressive education**, linked with **John Dewey**, is **child-centred**: children learn **by doing**, through **experience, inquiry and active participation**.\n" +
        "- The child is an **active meaning-maker** who brings knowledge and experience from home and community. She is not an empty vessel or a passive receiver of knowledge.\n" +
        "- Learning rests on **authentic, real-life tasks** linked to the child's life, and it values **understanding** over rote memorisation.\n" +
        "- Every child grows up in a **social, cultural and economic context** that shapes her development. **Childhood is a social construct**, not one universal experience: many children get little time to play, experiment and explore.\n" +
        "- Childhood matters **in itself**, not only for the adult the child will become.\n" +
        "- **Assessment** looks at the **process** of learning, all through the year, not only the finished product. Learning is not one tight, fixed sequence: children learn in different ways and at different paces.\n" +
        "- Moving from traditional to progressive teaching shifts children from **performance goals** (marks, beating others) to **mastery goals** (understanding and improving).\n" +
        "- NCF 2005 carries these ideas: connecting knowledge to life outside the school, and moving learning away from rote methods.",
      table: {
        columns: ["Question", "Traditional view", "Progressive view"],
        rows: [
          {
            cells: ["Who is the child?", "A passive receiver of knowledge", "An active learner and meaning-maker"],
            pyqExampleId: "e5dfee82-5b9f-4026-a860-a006f3b9a133",
            noteAmber: "Paper II, July 2024: progressive education sees children as knowledgeable meaning-makers.",
          },
          {
            cells: ["How does learning happen?", "Rote memorisation and drill", "Learning by doing, through authentic tasks"],
            pyqExampleId: "f754bef0-2d88-40bc-8995-760eaa54d5e6",
            noteAmber: "Paper I, January 2024: learning should be based on authentic tasks.",
          },
          {
            cells: ["Does the child's background matter?", "No: one way for every child", "Yes: social, cultural and economic context shapes development"],
            pyqExampleId: "e885ba9c-a345-4856-9582-d2584b8ae5ac",
            noteAmber: "Paper II, 14 December 2024: the child's background influences her development.",
          },
          {
            cells: ["What is assessed?", "The finished product, by standard tests", "The process of learning, all through the year"],
            pyqExampleId: "936c6016-10f8-47d5-96e5-c05d0e35f932",
            noteAmber: "Paper II, July 2024: 'assess only the finished product' and 'learning is tightly sequential' are both false.",
          },
          {
            cells: ["What goals?", "Performance and competition", "Mastery and understanding"],
            pyqExampleId: "6117f3fe-40ff-45ea-af6f-7ca8a7a62475",
            noteAmber: "Paper II, 8 February 2026: the shift is from performance goals to mastery goals.",
          },
          { cells: ["What curriculum?", "Fixed, uniform, followed 'as it is'", "Flexible and linked to children's lives"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A head teacher wants to make her school more progressive. Which change fits?",
        options: [
          "Publishing a rank list after every monthly test",
          "A school garden where children measure and record how their plants grow",
          "Two extra periods a week for memorising answers",
          "One textbook read aloud by the teacher in every class",
        ],
        steps: [
          "Rank lists build competition and performance goals, which is the traditional view.",
          "Memorising answers and reading the textbook aloud keep the child passive.",
          "The garden is an authentic, hands-on task in which children learn by doing.",
        ],
        answer: "(B) A school garden where children measure and record how their plants grow",
      },
      practiceSet: [
        { prompt: "Which thinker is most closely linked with progressive education?", answer: "John Dewey" },
        { prompt: "In progressive education, is the child a passive receiver or an active meaning-maker?", answer: "An active meaning-maker" },
        { prompt: "Which national curriculum document asks schools to connect knowledge to life outside the school and move away from rote learning?", answer: "The National Curriculum Framework 2005 (NCF 2005)" },
        { prompt: "Which kind of goal does progressive education encourage in place of performance goals?", answer: "Mastery goals" },
      ],
      pyqExampleId: "da36e793-676f-438e-ba80-1c47f79a2bbf",
      traps: [
        {
          title: "Tests, rote and competition are the traditional side",
          body: "Options that call standardised testing the best measure, or stress rote memorisation, a strict uniform curriculum or competition, describe traditional education. Progressive education stands for student-centred learning and active participation.",
        },
        {
          title: "Learning is not one tight sequence",
          body: "A statement that learning is tightly sequential, so every child must climb the same fixed steps in the same order, is false. Children learn in different ways and at different paces.",
        },
        {
          title: "Neither 'uncivilised' nor valued only as future adults",
          body: "Progressive thinkers reject the views that children are born uncivilised and must be moulded, and that childhood matters only for the adult to come. They see the child in her context, valuable now.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetcdpr-classroom",
      name: "The progressive, constructivist classroom and the teacher's role",
      intuition:
        "In a progressive classroom the teacher sets up the experience and asks good questions; the children do the thinking.",
      definition:
        "- The teacher is a **facilitator**: she plans experiences, provides **varied materials**, asks questions and gives **scaffolding** when a child needs it. She is not the only source of knowledge, and she does not leave children entirely on their own.\n" +
        "- **Questions flow in every direction:** children ask the teacher, ask **each other** and ask **themselves**. Child-centred pedagogy gives children's **voices** space and ensures their **participation**, so asking questions matters more than giving instructions.\n" +
        "- In a **constructivist** classroom, children **build knowledge** through activity and talk, and **interact and collaborate** with peers. The teacher uses **multiple strategies** (projects, discussion, inquiry, group work, hands-on work) to suit different learners.\n" +
        "- Children's **prior and cultural knowledge** is the base for new learning, never something to throw away. A problem can have more than one way to solve it.",
      authoredExample: {
        prompt:
          "A Class 5 teacher is starting a lesson on floating and sinking. Which plan fits a progressive classroom?",
        steps: [
          "Start from the children: ask what they think will float, and why. Their ideas are the starting point.",
          "Give materials: a tub of water, a stone, a leaf, a steel spoon, a plastic lid and a lump of clay.",
          "Let groups predict, test and record, and ask one another why something floated.",
          "Move between groups as a facilitator. When a group is stuck, ask a question such as 'What if you shape the clay like a boat?'",
          "Bring the class together to compare results. Reject a plan in which she reads out the rule and the children copy it.",
        ],
        answer: "Groups predict and test with real materials while the teacher asks questions and helps only where needed.",
      },
      selfCheckExample: {
        prompt: "Which teacher is acting as a facilitator?",
        options: [
          "Mr Dev dictates notes and the children copy them",
          "Ms Asha gives each group a map, asks them to plan a route to the market, and helps a group when it gets stuck",
          "Mr Paul hands out a worksheet and leaves the room",
          "Ms Rita reads the textbook aloud to the class",
        ],
        steps: [
          "Dictating notes and reading the textbook aloud make the teacher the only source of knowledge.",
          "Leaving the room gives children no guidance at all.",
          "Ms Asha sets up a real task and steps in with support only when it is needed.",
        ],
        answer: "(B) Ms Asha",
      },
      practiceSet: [
        { prompt: "In a progressive classroom, whom do children ask questions?", answer: "The teacher, each other and themselves" },
        { prompt: "What does child-centred pedagogy give space to?", answer: "Children's voices and their participation" },
        { prompt: "Name two things a teacher does as a facilitator in a progressive classroom.", answer: "Any two: plans experiences, provides varied materials, asks questions, gives scaffolding when a child needs it" },
        { prompt: "What should a teacher do with the knowledge children bring from home?", answer: "Build on it: it is the base for new learning" },
      ],
      pyqExampleId: "8bc585b2-e92c-4103-ac11-f2141f9f2b46",
      traps: [
        {
          title: "A facilitator is not absent",
          body: "Letting children learn completely on their own, with no guidance, is not facilitation. The teacher still provides materials, asks questions and scaffolds.",
        },
        {
          title: "Children's questions are welcome",
          body: "A classroom where children do not ask many questions is a traditional one. In a progressive classroom they question the teacher, each other and themselves.",
        },
        {
          title: "Constructivism rejects rote and one right method",
          body: "Options about rote memorising, a single way of solving a problem, viewing learning as passive or setting aside children's cultural understanding go against a constructivist classroom.",
        },
      ],
    },
  ],
};
