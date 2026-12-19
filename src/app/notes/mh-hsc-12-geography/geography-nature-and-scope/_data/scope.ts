import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_NS_SCOPE_NOTE: SubtopicNote = {
  subtopicName: "Scope of Geography and Its Links with Other Subjects",
  title: "Scope of Geography and Its Links with Other Subjects",
  oneLineDefinition:
    "How every branch of geography meets a natural or social science, why geography is an integrating, interdisciplinary subject, and how it helps in daily life.",
  whyItMatters:
    "Seven questions, one from a board paper: a diagram of geography's relationship with other subjects (2025), which the textbook exercise also asks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgns-links",
      name: "Geography and other subjects",
      intuition:
        "Geography borrows from geology for rocks, from economics for trade, from mathematics for maps, and gives back the question of where.",
      definition:
        "Almost every discipline in the **natural** and **social sciences** is linked with geography.\n\n" +
        "- **Physical geography** meets the sciences: **geology** with geomorphology, **meteorology** with climatology, **hydrology** with oceanography, **pedology** with the geography of soils, **biology** with biogeography.\n" +
        "- **Mathematics** is essential for **cartography**, and **statistics** for data analysis.\n" +
        "- **Human geography** meets the social sciences because of their spatial attributes: **sociology** with social geography, **political science** with political geography, **economics** with economic geography, **demography** with population geography, **history** with historical geography, **psychology** with behavioural geography.\n" +
        "- **Computer science** gives **GIS**.\n\n" +
        "So geography is an **integrating and interdisciplinary** subject, and human geography is **multidisciplinary**. It helps in daily life and is needed for **sustainable development**: the UN's **Sustainable Development Goals** relate to many parts of geography.",
      table: {
        columns: ["Branch of geography", "Linked subject"],
        rows: [
          { cells: ["Geomorphology", "Geology"], pyqExampleId: "8121a27b-0cc5-42c7-b8ac-816cbb43c8f5" },
          { cells: ["Climatology", "Meteorology"] },
          { cells: ["Geography of soils", "Pedology"] },
          { cells: ["Population geography", "Demography"], pyqExampleId: "4d8299b2-c3bd-40e6-aa75-e707ee3b8a80" },
          { cells: ["Economic geography", "Economics"], pyqExampleId: "803e26b4-d3a0-464a-9424-b150fcd50fec" },
        ],
      },
      pyqExampleId: "1056f760-b104-4cf7-b75b-a2b8a8f9ae2e",
      selfCheckExample: {
        prompt: "Which subject is essential for drawing maps and map projections?",
        steps: ["Projections involve calculations and shapes."],
        answer: "Mathematics.",
      },
      practiceSet: [
        { prompt: "Which science is linked with climatology?", answer: "Meteorology" },
        { prompt: "Why is human geography multidisciplinary?", answer: "What it studies is also the subject matter of several social sciences" },
        { prompt: "Which subject gives geography its GIS?", answer: "Computer science" },
      ],
      traps: [
        {
          title: "Pair the right partners",
          body: "**Pedology** goes with the geography of **soils**, **hydrology** with **oceanography**, **demography** with **population** geography. Mixing the pairs costs marks in a diagram.",
        },
      ],
    },
  ],
};
