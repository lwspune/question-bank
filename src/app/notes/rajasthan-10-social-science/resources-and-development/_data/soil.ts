import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_RD_SOIL_NOTE: SubtopicNote = {
  subtopicName: "Soil as a Resource",
  title: "Soil as a Resource",
  oneLineDefinition:
    "Soil is the most important renewable natural resource; it forms very slowly from rock, and India's soils are grouped by how they formed and what they hold.",
  whyItMatters:
    "4 questions. The 2024 paper asked, for 2 marks, how soil forms. The 2025 paper asked, for 2 marks, the components and chemical features of alluvial soil. The 2026 paper asked in one mark what bangar is, and filled a blank with the soil called regur.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxrd-soil-formation",
      name: "How soil forms",
      intuition:
        "Leave a stone out in sun, rain and frost for a very long time and it cracks into grit. Add rotting leaves and the work of tiny organisms, and the grit turns into living soil. Nature needs millions of years to make just a few centimetres.",
      definition:
        "- Soil is the medium in which plants grow, and it supports many living organisms. It is a **living system**.\n" +
        "- It takes **millions of years** to form soil only a few centimetres deep.\n" +
        "- **Factors of formation:** relief, parent rock (bed rock), climate, vegetation and other forms of life, and time.\n" +
        "- **Forces of nature:** change in temperature, running water, wind, glaciers and the work of decomposers break rock and enrich it.\n" +
        "- Chemical and organic changes in the soil matter as much. Soil holds organic matter (humus) and inorganic materials.",
      formula: {
        label: "Soil formation",
        latex: "\\text{parent rock} \\xrightarrow{\\text{weathering + humus + time}} \\text{soil}",
      },
      authoredExample: {
        prompt: "Name the factors that decide what kind of soil forms in a place.",
        steps: [
          "Relief: the height and slope of the land.",
          "Parent rock: the bed rock the soil comes from.",
          "Climate: heat and rain.",
          "Vegetation and other forms of life.",
          "Time: how long the processes have worked.",
        ],
        answer: "Relief, parent rock, climate, vegetation and other forms of life, and time.",
      },
      selfCheckExample: {
        prompt: "Name three forces of nature that break rock and help soil to form.",
        steps: ["The book names change in temperature, running water, wind, glaciers and decomposers."],
        answer: "Change in temperature, running water and wind (also glaciers, decomposers).",
      },
      practiceSet: [
        { prompt: "What is the organic part of soil called?", answer: "Humus" },
        { prompt: "Why is soil called a living system?", answer: "It supports many living organisms and their activity keeps changing it." },
        { prompt: "Which renewable natural resource does the book call the most important?", answer: "Soil" },
      ],
      pyqExampleId: "31246c25-fdf4-482f-a6ca-49a2c3b9b2cd",
      traps: [
        {
          title: "Soil forms in a few years",
          body: "A few centimetres of soil take millions of years. That is why losing topsoil to erosion is so serious.",
        },
        {
          title: "Leaving out the living part",
          body: "A full answer on soil formation names both the physical forces (heat, water, wind, ice) and the decomposers that add humus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxrd-alluvial",
      name: "Alluvial soil: bangar and khadar",
      intuition:
        "Rivers coming down from the Himalayas carry fine sand, silt and clay and spread it over the plains, like a thin blanket laid again and again. The older layers on higher ground are bangar; the fresh layers near the river are khadar.",
      definition:
        "- Alluvial soil is the **most widely spread and most important** soil of India. The whole northern plain is made of it.\n" +
        "- It was laid down by three Himalayan river systems: the **Indus, the Ganga and the Brahmaputra**. It reaches into **Rajasthan and Gujarat** through a narrow corridor, and is found in the deltas of the Mahanadi, Godavari, Krishna and Kaveri.\n" +
        "- **Components:** sand, silt and clay in different proportions. Near the break of slope the soil is coarse, as in the Duars, Chos and Terai.\n" +
        "- **Chemistry:** it usually has enough **potash, phosphoric acid and lime**, so it suits sugarcane, paddy, wheat and other cereals and pulses.\n" +
        "- Being very fertile, alluvial regions are intensively farmed and densely peopled. In drier areas the soil is more alkaline and needs treatment and irrigation.",
      table: {
        columns: ["Point", "Bangar", "Khadar"],
        rows: [
          { cells: ["Age", "Old alluvium", "New alluvium"] },
          {
            cells: ["Kankar nodules", "More of them", "Fewer of them"],
            noteAmber: "Board 2026 asked what bangar is: old alluvial soil.",
          },
          { cells: ["Particles", "Coarser", "More fine particles"] },
          { cells: ["Fertility", "Less fertile", "More fertile"] },
        ],
      },
      selfCheckExample: {
        prompt: "Through which narrow corridor does alluvial soil extend outside the northern plains?",
        steps: ["Alluvial soil reaches into Rajasthan and Gujarat through a narrow corridor."],
        answer: "Into Rajasthan and Gujarat",
      },
      practiceSet: [
        { prompt: "Name the three Himalayan river systems that laid down the northern alluvium.", answer: "The Indus, the Ganga and the Brahmaputra" },
        { prompt: "Why are alluvial regions densely populated?", answer: "The soil is very fertile, so the land is farmed intensively." },
        { prompt: "Name two deltas of the east coast with alluvial soil.", answer: "The Mahanadi and the Godavari (also the Krishna, the Kaveri)" },
      ],
      pyqExampleId: "9bd47463-1281-4edb-b986-74b02224bc53",
      traps: [
        {
          title: "Bangar as the fertile one",
          body: "Khadar, the new alluvium, has more fine particles and is more fertile. Bangar is old and has more kankar nodules.",
        },
        {
          title: "Alluvial soil rich in phosphorus only",
          body: "The book names three nutrients: potash, phosphoric acid and lime. Write all three for the chemical features.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxrd-other-soils",
      name: "Black, red and yellow, laterite, arid and forest soils",
      intuition:
        "Each soil carries the mark of where it was born: black soil from old lava, red soil from iron in old rocks, laterite from heavy rain washing it out, arid soil from a desert sun. Name the soil, and the colour, crop and region follow.",
      definition:
        "- **Black soil (regur):** clayey, holds moisture well, rich in calcium carbonate, magnesium, potash and lime but poor in phosphoric content. It cracks deeply in hot weather, which lets air in, and is sticky when wet. It is ideal for cotton, hence black cotton soil.\n" +
        "- **Red and yellow soil:** red from iron spread through crystalline and metamorphic rocks; yellow when the iron is hydrated.\n" +
        "- **Laterite:** from the Latin word later, meaning brick. It forms by intense leaching under heavy rain, is acidic and poor in nutrients, and with care grows tea, coffee and cashew nut.\n" +
        "- **Arid soil:** red to brown, sandy and saline, lacking humus and moisture. Kankar collects in its lower layers and stops water from soaking in. With irrigation it can be farmed, as in **western Rajasthan**.",
      table: {
        columns: ["Soil", "Where it is found", "Key fact"],
        rows: [
          {
            cells: ["Black (regur)", "Deccan trap: Maharashtra, Saurashtra, Malwa, Madhya Pradesh, Chhattisgarh; along the Godavari and Krishna valleys", "Ideal for cotton"],
            noteAmber: "Board 2026 asked the fill in the blank: regur is black soil.",
          },
          { cells: ["Red and yellow", "Eastern and southern Deccan, Odisha, Chhattisgarh, the southern middle Ganga plain, the foot of the Western Ghats", "Forms on crystalline igneous rocks in low rainfall areas"] },
          { cells: ["Laterite", "Southern states, the Western Ghats of Maharashtra, Odisha, parts of West Bengal, the north-east", "Tea and coffee in the hills of Karnataka, Kerala and Tamil Nadu; cashew nut"] },
          { cells: ["Arid", "Western Rajasthan and other dry areas", "Farmed only after irrigation"] },
          { cells: ["Forest", "Hilly and mountainous areas with enough rain forest", "Loamy and silty in valleys, coarse on upper slopes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does black soil not need much watering?",
        steps: ["Black soil is made of very fine, clayey material.", "Such soil holds moisture well for a long time."],
        answer: "It is clayey and holds moisture well.",
      },
      practiceSet: [
        { prompt: "What does the word laterite come from?", answer: "The Latin word later, meaning brick" },
        { prompt: "Why does arid soil hold so little water lower down?", answer: "Kankar in its lower layers stops water from soaking in." },
        { prompt: "Which nutrient is black soil poor in?", answer: "Phosphoric content" },
      ],
      pyqExampleId: "49be82c5-f273-4567-a0e8-fab38e804ee1",
      traps: [
        {
          title: "Regur as red soil",
          body: "Regur is the other name of black soil, also called black cotton soil. Red soil gets its colour from iron.",
        },
        {
          title: "Arid soil can never be farmed",
          body: "With proper irrigation arid soil becomes cultivable, as western Rajasthan shows.",
        },
      ],
    },
  ],
};
