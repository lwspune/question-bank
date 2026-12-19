import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_NS_TRENDS_NOTE: SubtopicNote = {
  subtopicName: "Latest Trends and Careers in Geography",
  title: "Latest Trends and Careers in Geography",
  oneLineDefinition:
    "How GPS, GIS, computers and models have changed geography from description to prediction, and the careers open to a geographer.",
  whyItMatters:
    "Seven questions, five from board papers: a note on latest trends twice and a true or false on GIS mapping and an assertion on computer skills (all 2024), and a chain on GPS (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgns-trends-careers",
      name: "Latest trends and careers",
      intuition:
        "Geography once described the world; now, with satellites and computers, it measures, models and predicts it.",
      definition:
        "A geographer explains phenomena by **cause and effect**, and now also **predicts** the future through data collection and **modelling**.\n\n" +
        "- Audio-visual media and **information technology** have enriched the database.\n" +
        "- Use of **GPS and GIS** is now a mandatory part of geographical study; **mapping is mostly done with GIS software**.\n" +
        "- **Knowledge of computers** is an added skill a geographer requires; **apps** extend geography into daily life.\n" +
        "- **Mathematical and computer models** in applied geography predict population growth, land use, migration, urbanisation, slums, weather, climate change, sea level, pollution, soil erosion and forest depletion.\n\n" +
        "**Careers**: cartographer, climatologist, demographer or census officer, **geospatial analyst** (GIS), journalist, surveyor, **urban planner**, researcher, disaster management specialist, tour operator, data scientist, consultant, blogger and teacher. Geographers also work in environmental conservation, water management, sustainability and transport planning.",
      table: {
        columns: ["Career", "Branch or skill"],
        rows: [
          { cells: ["Cartographer", "Cartography, GIS"] },
          { cells: ["Demographer, census officer", "Population geography"] },
          { cells: ["Urban planner", "Urban geography"], pyqExampleId: "e748a246-7e23-4fc4-9662-6bc002524e27" },
          { cells: ["Geospatial analyst", "GIS"], pyqExampleId: "68a35b26-08f3-4b9a-84bc-fc19ca5569a8" },
        ],
      },
      pyqExampleId: "d1e27bbb-12ab-410f-9c67-fc45a2278424",
      selfCheckExample: {
        prompt: "Name two things that computer models in applied geography are used to predict.",
        steps: ["The book lists both human and physical changes."],
        answer: "Any two of population growth, land use, urbanisation, weather, climate change, sea level, pollution and soil erosion.",
      },
      practiceSet: [
        { prompt: "How is mapping mostly done today?", answer: "With GIS software" },
        { prompt: "Which branch suits a career as an urban planner?", answer: "Urban geography" },
        { prompt: "What added skill does a geographer now need?", answer: "Knowledge of computers" },
      ],
      traps: [
        {
          title: "Computer apps are used",
          body: "In the assertion on computer skills, the reason \"computer apps are **not** used in geography\" is **false**: apps have enhanced geography's applications.",
        },
      ],
    },
  ],
};
