import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_NS_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature of Geography as a Discipline",
  title: "Nature of Geography: Space, Time, Dualism and Skills",
  oneLineDefinition:
    "Why geography studies space and time, cause and effect, why it is dynamic and dualistic, the early geographers, and the skills of a geographer.",
  whyItMatters:
    "Twenty-five questions, sixteen from board papers, the most in this chapter: a note on the nature of geography (2025, 2026), determinism against possibilism (2025), skills of a geographer as odd-one-out items, a chain and a diagram, and the early scholars and Strabo's Geographica (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgns-nature",
      name: "Space, time and cause and effect",
      intuition:
        "A geographer asks four questions of anything on the earth: where is it, when, what is it, and why is it there.",
      definition:
        "Geography is the **study of the earth** and its phenomena. The earth is **dynamic**, with variations in its physical and cultural environments.\n\n" +
        "- Geographers study **distributions, patterns and variations**, and the **cause and effect** behind them. Crops differ between regions because of climate, soils, market demand and technology.\n" +
        "- Geography studies **space** (area, location) and **time**: weather over about **30 years** gives climate; population, landforms and the age of the earth change over time.\n" +
        "- Physical and human phenomena are **not static but highly dynamic**, so geography is **dynamic** in nature.\n" +
        "- A geographer answers **where, when, what and why**.\n" +
        "- Its skills and methods make it **empirical and practical**: it rests on data, observation and analysis, not theory alone.\n\n" +
        "Its scope is **widening** as new problems, tools and branches are added.",
      table: {
        columns: ["Feature", "Meaning"],
        rows: [
          { cells: ["Study of space and time", "Where phenomena are and how they change"] },
          { cells: ["Dynamic", "Its phenomena change over time"], pyqExampleId: "74bb78fe-7f3d-4b95-a6d2-ba186ac51365" },
          { cells: ["Cause and effect", "Explains why distributions occur"], pyqExampleId: "f7718946-c42a-4fc8-b99d-2a9034d10e51" },
          { cells: ["Empirical and practical", "Based on data and observation"] },
        ],
      },
      pyqExampleId: "4f0abfbe-26c1-4686-b65a-8d636e7fe31c",
      selfCheckExample: {
        prompt: "How long must weather be studied to decide the climate of a place?",
        steps: ["Climate is weather averaged over a long period."],
        answer: "About 30 years.",
      },
      practiceSet: [
        { prompt: "Which four questions does a geographer try to answer?", answer: "Where, when, what and why" },
        { prompt: "Why is geography called dynamic?", answer: "The phenomena it studies change over time" },
        { prompt: "What makes geography empirical and practical?", answer: "Its skills, methods and use of data and observation" },
      ],
      traps: [
        {
          title: "Geography studies both factors",
          body: "A statement that **only human factors** are studied in geography is **wrong**: geography studies physical and human factors together.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgns-dualism",
      name: "Dualism: determinism and possibilism",
      intuition:
        "Does nature rule people, or do people rule nature? Geographers have argued both, and the argument itself is part of the subject.",
      definition:
        "**Dualism** is the existence of **two contrasting approaches** in geography, which makes it **dualistic** in nature.\n\n" +
        "- **Environmental determinism**: **nature is more dominant** than man; the environment decides what people can do.\n" +
        "- **Possibilism**: **man dominates nature**; nature offers possibilities and man chooses among them.\n" +
        "- Another dualism: study the **regions** in which one sector is spread, or study **all sectors** in one region (a complete study of India against a study of only its agriculture).",
      table: {
        columns: ["Basis", "Determinism", "Possibilism"],
        rows: [
          { cells: ["Who dominates", "Nature", "Man"], pyqExampleId: "487fe236-c19f-4067-ae6f-92df5196cd35" },
          { cells: ["Role of man", "Adapts to what nature allows", "Chooses among nature's possibilities"] },
          { cells: ["Example", "Desert life shaped by scarce water", "Irrigation turning dry land green"] },
        ],
      },
      pyqExampleId: "a1af34b1-e00c-417c-89ad-8017b64410d9",
      selfCheckExample: {
        prompt: "A geographer says farmers in a hot desert can only herd animals. Which approach is this?",
        steps: ["The environment is said to decide the activity."],
        answer: "Environmental determinism.",
      },
      practiceSet: [
        { prompt: "What is dualism in geography?", answer: "The existence of two contrasting approaches in geography" },
        { prompt: "Which approach holds that man dominates nature?", answer: "Possibilism" },
        { prompt: "Give the dualism about how a study is organised.", answer: "Studying one sector across regions against studying all sectors in one region" },
      ],
      traps: [
        {
          title: "Name both approaches",
          body: "A reason why geography is dualistic must name **both** contrasting approaches, such as determinism **and** possibilism, not just one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgns-skills-scholars",
      name: "Skills of a geographer and early scholars",
      intuition:
        "A geographer observes, measures, maps and explains. The first geographers did the same by describing the world they knew.",
      definition:
        "**Skills of a geographer** (Fig. 8.1): **observation**; **data collection** using surveys, photographs and satellite images; data organisation; **making maps**; data interpretation; data representation with graphs and maps; analysis with **statistical techniques**; land surveying with instruments; **writing reports** and presenting findings.\n\n" +
        "**Early scholars** described the earth:\n" +
        "- **Hecataeus** (Greek): **Ges Periodus**, the first systematic description of the world, probably before the end of the 6th century BC.\n" +
        "- **Ptolemy**: **Geography**, a general description with an atlas.\n" +
        "- **Strabo**: **Geographica**, an encyclopaedia of geographical knowledge in **17 volumes**.",
      table: {
        columns: ["Scholar", "Work"],
        rows: [
          { cells: ["Hecataeus", "Ges Periodus"], pyqExampleId: "90c05ff9-1024-4366-9755-012a83ff2547" },
          { cells: ["Ptolemy", "Geography, with an atlas"] },
          { cells: ["Strabo", "Geographica, 17 volumes"], pyqExampleId: "6f3dc13d-80c8-48f3-8160-9d041f4dd757" },
        ],
      },
      pyqExampleId: "df3af897-6c0b-454d-8ef1-14be0f2a5fa1",
      selfCheckExample: {
        prompt: "Whose book is described as the first systematic description of the world?",
        steps: ["He was a Greek scholar of the 6th century BC."],
        answer: "Hecataeus, in Ges Periodus.",
      },
      practiceSet: [
        { prompt: "Name three skills of a geographer.", answer: "Any three of observation, data collection, making maps, data interpretation, statistical analysis, surveying and report writing" },
        { prompt: "Which early book included an atlas?", answer: "Ptolemy's Geography" },
        { prompt: "Is forest conservation a skill of a geographer?", answer: "No; it is a field of work, not a working skill" },
      ],
      traps: [
        {
          title: "Skills, not causes",
          body: "Observation, data collection, map making and report writing are **skills**. Forest conservation is a **cause** a geographer may work for, so it is the odd one out.",
        },
      ],
    },
  ],
};
