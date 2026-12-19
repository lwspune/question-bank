import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_NS_BRANCHES_NOTE: SubtopicNote = {
  subtopicName: "Branches of Geography",
  title: "Physical and Human Geography and Their Branches",
  oneLineDefinition:
    "The two themes of geography, physical and human factors, what each branch studies, and the sub-branches asked in chains, odd-one-out items and diagrams.",
  whyItMatters:
    "Fifteen questions, eleven from board papers: physical against human geography three times (2024, 2026), odd-one-out items on branches (2024, 2025), chains (2024, 2026), a diagram of human geography's branches and a true or false on economic geography (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgns-physical-human",
      name: "Physical and human geography",
      intuition:
        "Geography looks at the land, water, air and life of the earth, and at what people do on it. The first is physical geography, the second human geography.",
      definition:
        "The subject matter of geography has two major themes, **physical factors** and **human factors**, giving two branches.\n\n" +
        "- **Physical geography** studies the natural environment: landforms, drainage, relief, slope (**lithosphere**); weather, climate, winds, precipitation (**atmosphere**); oceans, seas, lakes, rivers (**hydrosphere**); life forms, ecosystems, the **food chain** and **ecological balance** (**biosphere**).\n" +
        "- **Human geography** studies the **relationship between man and his environment** and the distribution of human, social and environmental phenomena: settlements, transport, ports, markets.\n\n" +
        "Physical aspects affect people and bring variations in social and cultural features from place to place and time to time.",
      table: {
        columns: ["Basis", "Physical geography", "Human geography"],
        rows: [
          { cells: ["Studies", "The natural environment", "Man and his environment"], pyqExampleId: "c38db65b-8049-4cd4-b081-25b20f5d055d" },
          { cells: ["Spheres or themes", "Lithosphere, atmosphere, hydrosphere, biosphere", "Population, settlements, economic activities"] },
          { cells: ["Examples of topics", "Relief, climate, lakes, food chain", "Transport, markets, ports"], pyqExampleId: "55de8d61-0c73-486c-b533-af35197db5d8" },
        ],
      },
      pyqExampleId: "8be15799-9dae-4f80-841c-529a958fc007",
      selfCheckExample: {
        prompt: "To which sphere of physical geography does the study of winds and precipitation belong?",
        steps: ["Winds and rain happen in the air."],
        answer: "The atmosphere.",
      },
      practiceSet: [
        { prompt: "Name the two major themes of geography.", answer: "Physical factors and human factors" },
        { prompt: "Which sphere includes the food chain and ecological balance?", answer: "The biosphere" },
        { prompt: "Is transport studied in physical or human geography?", answer: "Human geography" },
      ],
      traps: [
        {
          title: "Transport is human",
          body: "Atmosphere, relief and lakes are natural and belong to physical geography. **Transport** is made by people, so it is the odd one out in a list of physical factors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgns-sub-branches",
      name: "Sub-branches of geography",
      intuition:
        "Each part of the natural world and each kind of human activity has its own branch of geography, usually named after what it studies.",
      definition:
        "**Physical geography**: **geomorphology** (landforms), **climatology** (climate), **oceanography** (oceans), **geography of soils** (soils), **biogeography** (life).\n\n" +
        "**Human geography**: **population, settlement, economic, social, political, historical** and **behavioural** geography.\n\n" +
        "**Techniques** used by geographers: **cartography**, survey, data collection, **remote sensing**, **GIS and GPS**, statistical methods.",
      table: {
        columns: ["Physical geography", "Human geography"],
        rows: [
          { cells: ["Geomorphology", "Population geography"], pyqExampleId: "0a5d1872-09b0-4a59-82d6-3654508b38f0" },
          { cells: ["Climatology", "Economic geography"], pyqExampleId: "79408d41-f601-4764-ad84-8dda96ddf682" },
          { cells: ["Oceanography", "Social geography"] },
          { cells: ["Geography of soils", "Political geography"], pyqExampleId: "7670ede4-8d53-42ad-9972-3c81b3994538" },
          { cells: ["Biogeography", "Historical geography"] },
        ],
      },
      pyqExampleId: "77688f27-9067-4fd3-a155-8a51aab05f7e",
      selfCheckExample: {
        prompt: "Which group has all four members of one kind: geomorphology, climatology, biogeography, historical geography; or cartography, survey, data collection, GIS?",
        steps: ["Historical geography is a human branch; the second list is all techniques."],
        answer: "Cartography, survey, data collection, GIS: all techniques.",
      },
      practiceSet: [
        { prompt: "Which branch of physical geography studies landforms?", answer: "Geomorphology" },
        { prompt: "Is population geography a branch of physical or human geography?", answer: "Human geography" },
        { prompt: "Name two techniques a geographer uses.", answer: "Any two of cartography, survey, data collection, remote sensing, GIS and GPS" },
      ],
      traps: [
        {
          title: "Population geography is not physical",
          body: "Geology, pedology and climatology relate to physical geography. **Population geography** is human, so it is the odd one out among physical branches.",
        },
      ],
    },
  ],
};
