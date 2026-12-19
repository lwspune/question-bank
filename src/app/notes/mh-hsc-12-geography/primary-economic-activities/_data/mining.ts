import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_PE_MINING_NOTE: SubtopicNote = {
  subtopicName: "Mining",
  title: "Mining: Why It Ignores Latitude",
  oneLineDefinition:
    "Why mining depends only on where minerals occur, the factors that decide whether a deposit is worked, and the mining areas asked on the map.",
  whyItMatters:
    "Nineteen questions, eight from board papers: a passage on the use of minerals with four questions, the odd one out on latitude and mining against fishing (all 2024), the Chota Nagpur plateau (2025) and Venezuela on the map (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgpe-mining-nature",
      name: "Minerals and the nature of mining",
      intuition:
        "Crops follow the climate, but a mineral is wherever the rocks put it. That is why mining stars sit at every latitude except under the Antarctic ice.",
      definition:
        "Man has used minerals **since ancient times** for **weapons, tools, jewellery, medicines and utensils**. The stages of cultural evolution are named after them: the **Copper Age, Bronze Age, Iron Age, Atomic Age**. Man now also takes **mineral oil and natural gas** from **sea and ocean beds**.\n\n" +
        "- Man **cannot manufacture** the minerals found in the earth's crust, and their distribution is **highly uneven**.\n" +
        "- Mining depends **solely on the presence of minerals** and is **not related to latitude directly**.\n" +
        "- Whether a deposit is mined depends on the **geology** of the region, the **value** of the mineral, **climate**, **capital**, **technology** and **skilled labour**.\n" +
        "- Because of **mechanisation**, mining has developed on a large scale.\n" +
        "- Industries locate near mines, and good **transport** is essential. This leads to the **economic development** of the country.\n\n" +
        "Mining causes **air, water, land and noise pollution** on a large scale.",
      table: {
        columns: ["Basis", "Mining", "Fishing"],
        rows: [
          { cells: ["What is obtained", "Minerals from the earth's crust and sea beds", "Fish from seas and oceans"], pyqExampleId: "c8ed4d8f-4322-439e-b835-5f5e6d6d697e" },
          { cells: ["Depends on", "Presence of minerals only", "Shelf, currents, plankton, cold climate"] },
          { cells: ["Link with latitude", "Not direct", "Strong"], pyqExampleId: "d53e10fb-129b-46e8-981d-0057c72f9dc0" },
        ],
      },
      pyqExampleId: "7a60ce16-0394-4e82-80d9-300dcfb49a42",
      selfCheckExample: {
        prompt: "How does mining lead to the economic development of a country?",
        steps: ["Follow what grows up around a mine."],
        answer: "Industries locate near the mines and transport improves, which leads to economic development.",
      },
      practiceSet: [
        { prompt: "What do the mining symbols in the seas show?", answer: "Offshore mineral oil and natural gas production" },
        { prompt: "In which continent is mining not found?", answer: "Antarctica" },
        { prompt: "Name four ages named after the use of minerals.", answer: "The Copper Age, Bronze Age, Iron Age and Atomic Age" },
      ],
      traps: [
        {
          title: "Presence is not enough",
          body: "Minerals must be present, but a deposit is mined only when its **value, capital, technology, labour and transport** make it worth working.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgpe-mining-regions",
      name: "Mining areas",
      intuition:
        "The map questions on mining ask for a few named places: an Indian plateau, an offshore field and an oil country.",
      definition:
        "- **Chota Nagpur plateau** (India): mining is developed because the plateau is rich in minerals.\n" +
        "- **Bombay High**: an offshore field of mineral oil and natural gas in the **Arabian Sea**, off the west coast of India.\n" +
        "- **Venezuela**: an oil-producing country on the northern coast of **South America**.\n" +
        "- In **South America**, mining lies mostly along the **western (Pacific) side**; in **North America** it is scattered over most of the continent.",
      table: {
        columns: ["Area", "What is mined", "Where"],
        rows: [
          { cells: ["Chota Nagpur plateau", "Minerals", "Eastern India"], pyqExampleId: "7adcd469-6e0b-4797-b0ff-ba8e22c4bf83" },
          { cells: ["Bombay High", "Mineral oil, natural gas", "Arabian Sea"], pyqExampleId: "c82f85b2-834e-4da4-a60b-05c77d0d48e7" },
          { cells: ["Venezuela", "Mineral oil", "Northern South America"], pyqExampleId: "4d3fcf1f-6f72-4dc8-9808-75cd54526dff" },
        ],
      },
      pyqExampleId: "51c3969e-65cd-4aea-9752-3dff6d1f3f0a",
      selfCheckExample: {
        prompt: "Along which side of South America is mining mostly found?",
        steps: ["Look at the coast that faces the Pacific Ocean."],
        answer: "The western side.",
      },
      practiceSet: [
        { prompt: "In which sea is Bombay High?", answer: "The Arabian Sea" },
        { prompt: "Name an oil-producing country of South America.", answer: "Venezuela" },
        { prompt: "What is produced at Bombay High?", answer: "Mineral oil and natural gas" },
      ],
      traps: [
        {
          title: "Bombay High is offshore",
          body: "Mark **Bombay High** in the **sea** off Mumbai, not on land. It is the mining area the exercise means by \"mining in the Arabian Sea\".",
        },
      ],
    },
  ],
};
