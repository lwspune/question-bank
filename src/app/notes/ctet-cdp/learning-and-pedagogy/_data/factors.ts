import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_LP_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Personal and Environmental Factors in Learning",
  title: "Personal and Environmental Factors in Learning",
  oneLineDefinition:
    "How well a child learns depends on personal factors inside her (health, interest, emotions, prior knowledge) and on environmental factors around her (classroom climate, teacher, peers, home), and a fear-free, cooperative classroom helps most.",
  whyItMatters:
    "2 questions: one from Paper I (the 1 March 2026 paper) and one from Paper II (the August 2023 session). The papers ask what kind of classroom climate suits learning (cooperative learning, not fear, competition or conditioning) and why learning should not be tied to strict, fearful discipline.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetlpfa-climate",
      name: "Personal and environmental factors",
      intuition:
        "The same seed grows well or badly depending on the seed and the soil. A child's learning depends on the child and on her surroundings.",
      definition:
        "- **Personal factors** lie in the child: **health and nutrition**, **interest and motivation**, **emotions** such as anxiety or confidence, **prior knowledge**, **maturity and readiness**, and **attention**.\n" +
        "- **Environmental factors** lie around the child: the **classroom climate**, the **teacher's attitude and methods**, **peers**, **home and family**, and **physical conditions** such as light, space and noise.\n" +
        "- A **conducive classroom** for middle-school children centres on **cooperative learning**. Fear of punishment and embarrassment, a competitive ethos, and conditioning with reinforcement do not make a good climate.\n" +
        "- Learning should not be tied to **strict discipline**: children do not learn well in **fear and stress**.\n" +
        "- **Early childhood** is a **sensitive period for language development**.",
      table: {
        columns: ["Factor", "Personal or environmental", "How it helps or hurts"],
        rows: [
          { cells: ["Health and nutrition", "Personal", "A hungry or sick child cannot pay attention"] },
          { cells: ["Interest and motivation", "Personal", "An interested child attends and keeps trying"] },
          { cells: ["Anxiety", "Personal", "High anxiety blocks thinking and memory"] },
          {
            cells: ["Classroom climate", "Environmental", "Cooperative and fear-free helps; fear and rivalry hurt"],
            pyqExampleId: "6819f1d5-d33d-4a10-9bd4-11b6c7199de7",
            noteAmber: "Paper II, August 2023: a conducive classroom centres around co-operative learning.",
          },
          { cells: ["Teacher's discipline style", "Environmental", "Warm and firm helps; strict, fearful discipline hurts"] },
          { cells: ["Peers", "Environmental", "Working together helps; ridicule hurts"] },
          { cells: ["Physical setting", "Environmental", "Light, space and quiet help; crowding and noise hurt"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Sonu is bright but comes to school without breakfast and dozes in class. Which kind of factor is hurting his learning, and what can the school do?",
        steps: [
          "Hunger is about his own body: a personal factor (nutrition).",
          "The school can make sure he gets a meal at school and talk to his family.",
        ],
        answer: "A personal factor (nutrition); see that he is fed and involve his family",
      },
      practiceSet: [
        { prompt: "Is the classroom climate a personal or an environmental factor?", answer: "Environmental" },
        { prompt: "Which climate suits a middle-school class: competitive, fearful or cooperative?", answer: "Cooperative" },
        { prompt: "Name two personal factors that affect learning.", answer: "Any two of: health, nutrition, interest, emotions, prior knowledge, attention." },
        { prompt: "Is noise in the classroom a personal or an environmental factor?", answer: "Environmental" },
      ],
      pyqExampleId: "c8229ee6-1aef-42bd-9d04-433d7bdfa2be",
      traps: [
        {
          title: "A true Reason may not be the explanation",
          body: "In Assertion-Reason items both statements can be true while the Reason has nothing to do with the Assertion. Ask: does R give the cause of A?",
        },
        {
          title: "Reinforcement is not a classroom climate",
          body: "Conditioning and reinforcement shape single behaviours; they are not what a conducive classroom centres on. Choose cooperative learning, where children work and talk together.",
        },
      ],
    },
  ],
};
