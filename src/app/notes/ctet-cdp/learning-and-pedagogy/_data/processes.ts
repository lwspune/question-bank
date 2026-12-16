import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_LP_PROCESSES_NOTE: SubtopicNote = {
  subtopicName: "Teaching-Learning Processes and Social Context",
  title: "Teaching-Learning Processes and Social Context",
  oneLineDefinition:
    "Learning is a social process, so the teacher knows each child's background and builds on it, supports children with help that she slowly withdraws, and runs a classroom of talk and collaboration.",
  whyItMatters:
    "25 questions: thirteen from Paper I and twelve from Paper II, from the August 2023 session to the February 2026 session. The papers ask why learning is social and situated, why a teacher should know children's homes and cultures, what scaffolding, reciprocal teaching and guided discovery look like, and how a teacher uses discussion and group work. Many are Assertion-Reason items, so learn which statements are false as well as which are true.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetlppr-social",
      name: "Learning in a social context",
      intuition:
        "A child picks up the language, games and stories of the people around her. School learning works the same way: through people, in a culture.",
      definition:
        "- **Social constructivism** (Vygotsky): learning is a **social process of meaning-making**. It happens through talk with others and within a culture, at home and in the community as well as in school.\n" +
        "- Learning is **situated**: what is learnt cannot be separated from how it is learnt and used.\n" +
        "- So an effective teacher **knows children's daily lives and socio-cultural backgrounds**, and keeps in touch with parents to understand children better.\n" +
        "- The curriculum should give space and value to children's **cultural knowledge**. Respecting a child's identity helps her learn.\n" +
        "- A teacher never **judges** a child's ability by caste, class, language or background.\n" +
        "- Children are engaged when activities **relate to their own context**.\n" +
        "- Meeting **different perspectives** and talking across differences builds critical and creative thinking.\n" +
        "- A **print-rich** classroom (children's books, labels, charts, children's own writing) supports reading, writing and learning.\n" +
        "- Parents and the community are **partners** in education. They do not direct what and how children learn.\n" +
        "- An **active middle-school classroom** rests on **social constructivism**, not on behaviourism or psychoanalysis.",
      table: {
        columns: ["Statement in the paper", "True or false, and why"],
        rows: [
          {
            cells: ["Learning is a social process of meaning-making", "True: the socio-constructivist view"],
            pyqExampleId: "b961f093-7401-4300-8977-1203d3acb478",
            noteAmber: "Paper I, July 2024.",
          },
          {
            cells: ["Teachers learn about children's lives because learning takes place in a social context", "True, and the reason explains the action"],
            pyqExampleId: "f47049f4-2e58-4c4a-814c-0bb405bcd82b",
            noteAmber: "Paper I, December 2024.",
          },
          {
            cells: ["The curriculum should value learners' cultural knowledge", "True: upholding cultural identity helps learning"],
            pyqExampleId: "b645d19e-e95f-4089-b895-9b8fe042b1d9",
            noteAmber: "Paper I, January 2024.",
          },
          {
            cells: ["Communities should direct how and what children learn", "False: communities are partners, not directors"],
            pyqExampleId: "a66a1c33-5133-4ba3-9b16-827c09d658e6",
            noteAmber: "Paper II, December 2024 (15 Dec): keeping in touch with parents is right; the Reason is false.",
          },
          {
            cells: ["Learning happens only in a classroom", "False: it happens at home, in the community and in daily life"],
          },
          {
            cells: ["A constructivist teacher sorts children by their background", "False: she avoids such judgements"],
            pyqExampleId: "7301e1b5-e615-4d73-8b9f-f3fcf286847f",
            noteAmber: "Paper I, 7 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher in a fishing village teaches 'weight' using the kilograms of fish the children see sold in the market every day. Which idea is she using?",
        steps: [
          "She takes her example from the children's daily lives.",
          "Learning is situated in a social and cultural context, so linking to that context makes the learning meaningful.",
        ],
        answer: "Learning is situated in children's social and cultural context",
      },
      practiceSet: [
        { prompt: "Which theory should an active, discussion-based middle-school classroom rest on?", answer: "Social constructivism" },
        { prompt: "Name three things you would find in a print-rich classroom.", answer: "Any three of: children's books, labels, charts, posters, children's own writing." },
        { prompt: "Should a teacher form an opinion of a child's ability from her family's caste or income?", answer: "No. That is discrimination; she judges learning, not background." },
        { prompt: "Do children learn only inside the school?", answer: "No. They learn at home, in the community and in daily life too." },
      ],
      pyqExampleId: "c8cb88ee-1156-461f-b739-f2fec27f9635",
      traps: [
        {
          title: "Partners, not directors",
          body: "Keeping in touch with parents is good practice, but a statement that communities should direct what children learn is false.",
        },
        {
          title: "Context engages; repetition does not",
          body: "Children engage when activities relate to their context. Options built on repetition, ignoring socio-emotional needs or discarding prior knowledge are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetlppr-support",
      name: "Scaffolding, reciprocal teaching and guided discovery",
      intuition:
        "The scaffolding around a new building comes down once the walls can stand on their own.",
      definition:
        "- **Scaffolding** is temporary support that lets a child do what she cannot yet do alone. It is **withdrawn gradually** as she becomes able. It fits Vygotsky's idea of the zone of proximal development.\n" +
        "- Forms of scaffolding: **thinking aloud** (modelling), **prompts and cues**, **guiding questions** and **half-solved examples**. Rote rehearsal is not scaffolding.\n" +
        "- **Reciprocal teaching** (Palincsar and Brown) builds reading comprehension through four strategies: **predicting, questioning, clarifying and summarising**. The teacher models them, then students **take turns as the teacher**. Her role moves from support and guide to a **gradual release of responsibility**. Memorising is not one of the four.\n" +
        "- **Guided discovery**: the teacher plans the activity and gives hints and questions, while learners explore and **construct the knowledge themselves**. It is not leaving children alone, and it needs careful planning.\n" +
        "- **Expository teaching** is the teacher explaining content directly to students.\n" +
        "- **Self-directed learners** are built by handing children responsibility for their own learning and developing **self-regulation**.",
      table: {
        columns: ["Method", "What happens", "Teacher's role"],
        rows: [
          {
            cells: ["Scaffolding", "Support through think-aloud, prompts, questions and half-solved examples", "Gives support, then withdraws it step by step"],
            pyqExampleId: "e085be48-030e-43bc-94c8-2de18c5bee1e",
            noteAmber: "Paper I, January 2024: think-aloud, prompts, questions and half-solved examples are scaffolds; rote rehearsal is not.",
          },
          {
            cells: ["Reciprocal teaching", "Students take turns leading predicting, questioning, clarifying and summarising", "Models first, then gradually hands over"],
            pyqExampleId: "97eb99ae-4fb8-473c-ac7d-f94f91d84f05",
            noteAmber: "Paper II, 1 March 2026: the teacher's role is a gradual release of responsibility.",
          },
          {
            cells: ["Guided discovery", "Learners explore and construct knowledge with the teacher's hints", "Plans, asks questions, steers"],
            pyqExampleId: "436a3d59-0fd1-4d2b-8f34-9f1dff74c03e",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["Expository teaching", "The teacher explains the content directly", "Gives the information; students receive it"],
          },
          {
            cells: ["Self-directed learning", "Students take responsibility for their own learning", "Builds self-regulation and hands over control"],
            pyqExampleId: "12a39398-ebf6-4e40-af24-dae8ed498d27",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher solves the first two steps of a sum on the board, thinking aloud, and leaves the last steps for the children. A week later she gives only a hint. What is she doing?",
        steps: [
          "Thinking aloud and a half-solved example are forms of support.",
          "She reduces the support as the children become able.",
          "Support that is slowly withdrawn is scaffolding.",
        ],
        answer: "Scaffolding, with the support withdrawn gradually",
      },
      practiceSet: [
        { prompt: "In which method do the teacher and the students exchange roles?", answer: "Reciprocal teaching" },
        { prompt: "In guided discovery, who constructs the knowledge?", answer: "The learners, with the teacher's hints and questions." },
        { prompt: "Is rote rehearsal a form of scaffolding?", answer: "No. It gives no guided support." },
        { prompt: "What happens to a scaffold as the child becomes able?", answer: "It is withdrawn gradually." },
      ],
      pyqExampleId: "73af1438-58d3-469f-bae0-bc73efb29da3",
      traps: [
        {
          title: "Guided is not unguided",
          body: "Guided discovery does not leave learners alone with no help, and it is never done without planning. The teacher plans and steers; the learners construct.",
        },
        {
          title: "Neither boss nor bystander",
          body: "In reciprocal teaching the teacher is not the sole authority, nor a passive observer. She models, then gradually hands over responsibility.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetlppr-classroom",
      name: "Running a collaborative classroom",
      intuition:
        "Children learn more by doing and talking together than by sitting still and listening.",
      definition:
        "- Teachers should **encourage debates, discussions and collaboration**. Building knowledge is **active**, and group work helps it.\n" +
        "- Learning goes best in a **democratic, supportive** classroom where the teacher stays close to children, not in an authoritarian one where she keeps her distance.\n" +
        "- For **distracted** students, small **cooperative groups** give every child an active role. Severe punishment and threats create fear (the RTE Act 2009 bans physical punishment and mental harassment), and material rewards for every class build dependence on rewards.\n" +
        "- Effective teaching presents information in an **organised** way and gives chances for **discussion**. Learning is not mainly memorising and reproducing.\n" +
        "- To link concepts with the real world in middle school, use **projects**: groups research a current issue and present their findings.\n" +
        "- New concepts are taught well with **examples, non-examples** and links between concepts, not by rote definitions.",
      authoredExample: {
        prompt:
          "In a Class 6 classroom, students never speak. They wait for the teacher to dictate notes and copy them. Which change will help them learn best?",
        options: [
          "Dictate the notes more slowly so that everyone can copy them correctly",
          "Pose a question, let small groups discuss it and compare answers, then have each group report back",
          "Give marks to the quietest students",
          "Seat the toppers in the front row so others can follow them",
        ],
        steps: [
          "Drop the options that keep children passive: slower dictation (A) and rewarding silence (C).",
          "Drop the option that ranks and labels children: seating by marks (D).",
          "Keep the option where every child talks, thinks and builds the answer with others (B).",
          "Check: group discussion and reporting back make learning active and social, which is what the class lacks.",
        ],
        answer: "(B) Group discussion with each group reporting back",
      },
      selfCheckExample: {
        prompt:
          "A teacher keeps a strict distance from her Class 8 students and lets nobody question her. What kind of classroom is this, and which kind helps learning?",
        steps: [
          "A teacher who keeps her distance and allows no questions runs an authoritarian classroom.",
          "Children learn better where they can ask, discuss and take part, with a teacher who supports them.",
        ],
        answer: "Authoritarian; a democratic, supportive classroom helps learning",
      },
      practiceSet: [
        { prompt: "Name two collaborative activities a middle-school teacher can use.", answer: "Any two of: debates, discussions, group projects, peer teaching." },
        { prompt: "Which Act bans physical punishment and mental harassment of children in school?", answer: "The Right of Children to Free and Compulsory Education Act, 2009 (RTE Act)." },
        { prompt: "Name three strategies that help children learn a new concept.", answer: "Examples, non-examples, and linking the concept with related concepts." },
        { prompt: "Why do small groups help children who are not paying attention?", answer: "Every child gets an active role and more interaction." },
      ],
      pyqExampleId: "b96933cc-48e3-4958-a4a3-ceef945dfb30",
      traps: [
        {
          title: "Punishment and bribes are both wrong",
          body: "For a distracted or passive class, options that punish, threaten or give material rewards are wrong. Cooperative group work is right.",
        },
        {
          title: "Group work does not hinder learning",
          body: "A Reason that calls knowledge-building an inactive process, or says group work hinders learning, is false.",
        },
      ],
    },
  ],
};
