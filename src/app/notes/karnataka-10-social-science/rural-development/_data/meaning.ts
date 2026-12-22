import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_RD_MEANING_NOTE: SubtopicNote = {
  subtopicName: "Meaning and Importance of Rural Development",
  title: "Rural Development: Meaning, Importance and Government Schemes",
  oneLineDefinition:
    "Rural development means raising the income and the quality of life of people in villages: more work, better farming, and basic facilities such as roads, drinking water, houses, schools and health care.",
  whyItMatters:
    "3 questions, all written answers. Twice the paper asked a 2-mark answer: how the migration of village people to cities can be stopped (2024) and which housing programmes the Government runs for shelterless people (2025). A 1-mark answer in 2026 asked why the Suvarna Gramodaya Yojana is implemented.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxrd-importance",
      name: "Why rural development matters",
      intuition:
        "Most Indians still live in villages. If the village has no work, no good school and no hospital, young people pack their bags for the city. Build those things in the village and the country grows from its roots.",
      definition:
        "- **Meaning.** Rural development is the all-round improvement of village life: higher income and employment, better agriculture and basic facilities for rural people.\n" +
        "- **Why it matters.** About two-thirds of India's people live in villages (Census 2011). Mahatma Gandhi held that India lives in its villages, so the nation cannot progress while its villages stay poor.\n" +
        "- **Problems of villages:** poverty, unemployment and underemployment, dependence on rain-fed farming, lack of roads, drinking water, housing, schools and hospitals.\n" +
        "- **Migration.** When villages lack work and facilities, people move to cities. Cities then get crowded slums, and villages lose their young workers.\n" +
        "- **How migration can be checked:** jobs in the village (cottage and rural industries, employment schemes), basic facilities (schools, hospitals, roads, electricity, drinking water) and better farming (irrigation, loans, fair prices and markets).",
      authoredExample: {
        prompt: "Explain the importance of rural development for India. (2 marks)",
        steps: [
          "Point 1: about two-thirds of India's people live in villages, so the country can grow only when its villages grow.",
          "Point 2: rural development removes poverty and unemployment and gives villages roads, water, schools and health care.",
          "Point 3: it also stops people from leaving villages for crowded cities.",
        ],
        answer: "Most Indians live in villages, so removing rural poverty and giving villages basic facilities is the base of national progress",
      },
      selfCheckExample: {
        prompt: "Give two reasons why young people leave villages for cities.",
        steps: [
          "There is not enough work in the village, and farming alone does not give enough income.",
          "Villages lack good schools, hospitals and other facilities that cities have.",
        ],
        answer: "Lack of jobs and lack of basic facilities in villages",
      },
      practiceSet: [
        { prompt: "What is meant by rural development?", answer: "The all-round improvement of village life: more income and work, better farming and basic facilities for rural people" },
        { prompt: "Name two problems that crowded cities face when villagers keep moving in.", answer: "Slums and pressure on housing (also on water, transport and jobs)" },
        { prompt: "Name two basic facilities that rural development tries to give every village.", answer: "Drinking water and roads (also houses, electricity, schools, health centres)" },
      ],
      pyqExampleId: "2d6f3f66-1af6-48e0-a828-4d7b7a337abc",
      traps: [
        {
          title: "Rural development means only better farming",
          body: "Farming is one part. Rural development also means jobs outside farming, houses, roads, drinking water, schools and health care. An answer that names only crops is incomplete.",
        },
        {
          title: "One long point for a 2-mark answer",
          body: "A 2-mark answer wants at least two separate points, each one idea. Write them as (i) and (ii), for example jobs in villages and facilities in villages.",
        },
        {
          title: "Stopping migration by force",
          body: "The answer is never to forbid people to move. Migration is checked by giving the village what the city offers: work, income and facilities.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxrd-schemes",
      name: "Government schemes for villages",
      intuition:
        "A poor family in a village may have no house, no steady work and no proper road. The Government runs schemes that target each of these needs one by one.",
      definition:
        "- **Housing for the shelterless.** The Government builds houses for rural families who have no shelter. The **Indira Awas Yojana**, now the **Pradhan Mantri Awas Yojana**, is the central scheme; Karnataka also runs housing programmes such as **Ashraya Yojana**.\n" +
        "- **Suvarna Gramodaya Yojana** is a Karnataka scheme to improve the basic facilities of villages, such as roads, drinking water, housing and sanitation, for the all-round development of rural areas.\n" +
        "- **Employment.** The **Mahatma Gandhi National Rural Employment Guarantee Act** (MGNREGA, 2005) promises 100 days of wage work in a year to a rural household whose adult members are ready to do unskilled manual work.\n" +
        "- Write the full, correct name of each scheme. A wrong or half name loses the mark.",
      table: {
        columns: ["Scheme", "Need it meets", "What it gives"],
        rows: [
          { cells: ["Indira Awas Yojana (now Pradhan Mantri Awas Yojana)", "Housing", "Houses for shelterless rural families"] },
          { cells: ["Ashraya Yojana", "Housing", "Houses for the shelterless poor in Karnataka"] },
          {
            cells: ["Suvarna Gramodaya Yojana", "Village facilities", "Roads, drinking water, housing and sanitation for all-round village development"],
            pyqExampleId: "ee2e657e-e313-458c-90b3-7b8ad2456db8",
            noteAmber: "Board 2026 asked why this scheme is implemented.",
          },
          { cells: ["MGNREGA (2005)", "Employment", "100 days of wage work a year for a rural household"] },
        ],
        caption: "Board 2025 asked for the housing programmes for shelterless people.",
      },
      selfCheckExample: {
        prompt: "A village has houses and work schemes, but its roads are broken and its drains overflow. Which Karnataka scheme in the table fits this need best?",
        steps: [
          "Housing and jobs are already there, so the need is for village facilities.",
          "The Suvarna Gramodaya Yojana improves roads, drinking water, housing and sanitation in villages.",
        ],
        answer: "Suvarna Gramodaya Yojana",
      },
      practiceSet: [
        { prompt: "What is the new name of the Indira Awas Yojana?", answer: "Pradhan Mantri Awas Yojana" },
        { prompt: "How many days of wage work in a year does MGNREGA promise to a rural household?", answer: "100 days" },
        { prompt: "Name the need that the Ashraya Yojana meets.", answer: "Housing for the shelterless poor" },
      ],
      pyqExampleId: "3b3e3500-6381-4893-a639-69dfd3ecd776",
      traps: [
        {
          title: "A work scheme named for a housing question",
          body: "MGNREGA gives wage work, not houses. For shelterless people name the housing programmes: Indira Awas Yojana (now Pradhan Mantri Awas Yojana) and Ashraya Yojana.",
        },
        {
          title: "Suvarna Gramodaya as a housing scheme only",
          body: "It covers roads, drinking water, sanitation and housing together, for the all-round development of the village. Name more than one facility.",
        },
        {
          title: "Half names of schemes",
          body: "Write Pradhan Mantri Awas Yojana, not just Awas. A scheme named in full is what wins the mark.",
        },
      ],
    },
  ],
};
