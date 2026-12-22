import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_PS_AIMS_NOTE: SubtopicNote = {
  subtopicName: "Aims and Objectives of Science",
  title: "Aims and Objectives of Science",
  oneLineDefinition:
    "Good science education is true to the child, true to life and true to science, which NCF 2005 turns into six validities for a curriculum, and it aims to build scientific temper and an understanding of science, technology and society.",
  whyItMatters:
    "6 questions, all from Paper II: two from August 2023, one from 15 December 2024 and three from the February 2026 papers. The papers ask what 'true to the child, true to life and true to the discipline' means, which validity of NCF 2005 a task meets or misses (content, process, historical), what a debate or a textbook story is for, and what scientific temper includes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2spsai-validity",
      name: "The six validities of NCF 2005",
      intuition:
        "Before you serve food, you check that it suits the child's age, is fresh and is healthy. NCF 2005 checks a science curriculum the same way, with six tests called validities.",
      definition:
        "- NCF 2005: **good science education is true to the child, true to life and true to science**. True to the child: it suits the child's stage. True to life: it links science to her surroundings. True to science: it gives her the content and the processes of the subject. 'Discipline' in this line means the **subject**, not classroom behaviour.\n" +
        "- From this NCF 2005 draws **six validities** a science curriculum must have: **cognitive, content, process, historical, environmental and ethical**.\n" +
        "- **Process validity** is the one the papers test most with tasks: learners must **investigate, predict, hypothesise and test**, not just copy or list.\n" +
        "- **Historical validity** asks for stories of how ideas grew and spread, which show science as part of society and culture. Such stories are part of learning, **not a way to cut the syllabus**.",
      table: {
        columns: ["Validity", "The curriculum must", "Example"],
        rows: [
          {
            cells: ["Cognitive", "Suit the learner's age and level of thinking", "Class 7 ideas taught through Class 7 experiences"],
            pyqExampleId: "647a4c0d-2c27-4428-8477-66cbc69f9dea",
            noteAmber: "Paper II, August 2023: 'true to the discipline' does not mean training students to stay disciplined.",
          },
          { cells: ["Content", "Give significant, correct science, simplified for the age but never trivialised", "No simplification that makes the science wrong"] },
          { cells: ["Process", "Engage learners in the ways scientific knowledge is made and tested", "Testing household items for acids and bases"] },
          {
            cells: ["Historical", "Show how ideas of science grew over time and how society shaped them", "The story of silk and the Silk Route"],
            pyqExampleId: "bd3453cf-8b27-4c49-b4a3-67a9621575b2",
            noteAmber: "Paper II, 7 February 2026: the silk story builds the nature of science, a historical view and science as socially and culturally embedded.",
          },
          { cells: ["Environmental", "Place science in the learner's surroundings, local and global", "Studying the village pond"] },
          { cells: ["Ethical", "Promote honesty, objectivity, cooperation, freedom from fear and prejudice, and care for life and the environment", "Recording readings honestly"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 7 chapter explains how we hear using ideas from Class 11 physics that the children cannot follow. Which validity is missing?",
        steps: [
          "The science may be correct, so content is not the problem.",
          "It does not suit the children's level of thinking.",
        ],
        answer: "Cognitive validity",
      },
      practiceSet: [
        { prompt: "A chapter tells how ideas about the atom changed from Dalton to Bohr. Which validity does it serve?", answer: "Historical validity" },
        { prompt: "Students study the quality of the water in their village pond. Which validity does this serve?", answer: "Environmental validity" },
        { prompt: "A teacher asks students to record their own readings honestly, even when they differ from the expected value. Which validity is she building?", answer: "Ethical validity" },
        { prompt: "A textbook simplifies a concept so much that what it says becomes wrong. Which validity is missing?", answer: "Content validity" },
      ],
      pyqExampleId: "cceccb0b-f9f5-4e87-ac4d-e66336ef314d",
      traps: [
        {
          title: "Discipline means the subject",
          body: "In 'true to the discipline', the discipline is science itself. An option about keeping students disciplined in school is not implied.",
        },
        {
          title: "Listing is not a process",
          body: "Copying or memorising a list (the elements of the periodic table, the parts of a flower) has no process of science in it, so it fails process validity.",
        },
        {
          title: "Stories are not fillers",
          body: "Anecdotes from the history of science are there to build a historical view and the nature of science. An option saying they reduce the burden of content is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2spsai-temper",
      name: "Scientific temper and science, technology and society",
      intuition:
        "Scientific temper is a habit of mind: ask for evidence, keep at a problem, and think of new ways into it.",
      definition:
        "- **Scientific temper** is a way of thinking. It includes **perseverance** in investigation, **creativity** in framing big problems and breaking them into solvable parts, and **scepticism** towards beliefs that have no evidence.\n" +
        "- Under **Article 51A(h)** of the Constitution, it is a fundamental duty of every citizen to develop the scientific temper, humanism and the spirit of inquiry and reform.\n" +
        "- Science teaching also aims to show the links between **science, technology and society**: issues of **global concern** and the **responsible use of science** for the good of society.\n" +
        "- A **debate** suits these aims, because learners weigh benefits and risks. It is not the way to build the technical understanding of how a machine works; that needs explanation, models and study.",
      table: {
        columns: ["Activity or attribute", "What it builds"],
        rows: [
          {
            cells: ["A class debate on nuclear energy", "Links of science, technology and society; global issues; responsible use of science"],
            pyqExampleId: "1203cbf2-2962-4bed-b1c4-f2b6ceee2749",
            noteAmber: "Paper II, 15 December 2024: the debate does not build understanding of how a nuclear reactor works.",
          },
          { cells: ["Perseverance in an investigation", "Scientific temper"] },
          { cells: ["Breaking a big problem into smaller solvable parts", "Scientific temper (creativity)"] },
          { cells: ["Asking for evidence before believing a claim", "Scientific temper (scepticism)"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A rumour in the village says a comet in the sky brings bad luck. Meena asks, 'What is the evidence?' and reads what astronomers have observed about comets. Which quality is she showing?",
        steps: [
          "She does not accept the claim until she sees evidence.",
          "Questioning a belief that has no evidence is scepticism, part of scientific temper.",
        ],
        answer: "Scientific temper (scepticism towards a belief without evidence)",
      },
      practiceSet: [
        { prompt: "Which Article of the Constitution makes developing the scientific temper a fundamental duty?", answer: "Article 51A(h)" },
        { prompt: "Name three attributes of scientific temper.", answer: "Any three of: perseverance, creativity in framing problems, scepticism, asking for evidence." },
        { prompt: "Is a debate the best way to teach how a nuclear reactor works?", answer: "No. A debate builds links of science with society; how a reactor works needs explanation and models." },
        { prompt: "A class debates whether a dam should be built on their river. Name one aim of science teaching this serves.", answer: "Any one of: linking science, technology and society; seeing many views; the responsible use of science." },
      ],
      pyqExampleId: "d8134098-2a71-4f4a-9895-256df58e38cf",
      traps: [
        {
          title: "A good value is not always scientific temper",
          body: "Values such as preserving culture may be worthy, but they are not attributes of scientific temper. Keep to perseverance, creativity, scepticism and the demand for evidence.",
        },
        {
          title: "Match the activity to its aim",
          body: "A debate serves social and ethical aims, not technical understanding. When an option set adds 'conceptual understanding of the machine' to a debate, drop it.",
        },
      ],
    },
  ],
};
