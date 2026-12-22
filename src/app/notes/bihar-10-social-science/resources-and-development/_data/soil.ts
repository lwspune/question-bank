import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_RD_SOIL_NOTE: SubtopicNote = {
  subtopicName: "Soil as a Resource",
  title: "Soil as a Resource",
  oneLineDefinition:
    "Soil is the most important renewable natural resource; it forms from parent rock under climate, vegetation, relief and time, and India's main soils are alluvial, black, red, laterite, arid and forest soils.",
  whyItMatters:
    "6 questions, the most of any page. The 2024 paper asked four of them: the factors of soil formation, where black soil is found, which soil is new alluvium, and a short answer on delta soil. The 2025 paper asked the name of old alluvium and the 2026 paper which soil forms from basalt.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxrd-soil-forms",
      name: "How soil forms",
      intuition:
        "Soil is rock that has been slowly ground, rotted and mixed with dead plants. Heat and cold crack the rock, water and wind carry it, and tiny living things turn leaves into humus. It takes millions of years to make a few centimetres.",
      definition:
        "- Soil is the **most important renewable natural resource**: the medium of plant growth and home to many living things.\n" +
        "- It takes millions of years to form soil a few centimetres deep.\n" +
        "- **Factors of soil formation:** relief, parent rock (bed rock), climate, vegetation and other forms of life, and time.\n" +
        "- Forces of nature help: changes in temperature, running water, wind, glaciers and decomposers. Chemical and organic changes matter too.\n" +
        "- Soil has organic matter (humus) and inorganic matter.\n" +
        "- Soil profile from the top: top soil, subsoil, substratum of weathered parent rock, then unweathered bed rock.",
      formula: {
        label: "Factors of soil formation",
        latex: "\\text{parent rock} + \\text{climate} + \\text{vegetation} + \\text{relief} + \\text{time} \\Rightarrow \\text{soil}",
      },
      authoredExample: {
        prompt: "Name the layers of a soil profile from top to bottom.",
        steps: [
          "Top soil: the upper layer.",
          "Subsoil: weathered rock, sand, silt and clay.",
          "Substratum: weathered parent rock material.",
          "Unweathered parent bed rock at the bottom.",
        ],
        answer: "Top soil, subsoil, substratum (weathered parent rock) and unweathered bed rock.",
      },
      selfCheckExample: {
        prompt: "Why is soil called a renewable resource even though it forms so slowly?",
        steps: [
          "Soil keeps forming from rock through natural processes.",
          "If it is protected from erosion, it renews itself over time.",
        ],
        answer: "Because natural processes keep making new soil, though very slowly, so it must be protected.",
      },
      practiceSet: [
        { prompt: "What is the organic part of soil called?", answer: "Humus" },
        { prompt: "Name two forces of nature that help form soil.", answer: "Changes in temperature and running water (also wind, glaciers, decomposers)" },
      ],
      pyqExampleId: "cadf1296-c6a4-4a00-8b93-234777de2a4d",
      traps: [
        {
          title: "Picking only one factor",
          body: "Climate, vegetation and rocks all form soil, along with relief and time. When the options list several factors, \"all of these\" is right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxrd-alluvial",
      name: "Alluvial soil: Khadar, Bhangar and delta soil",
      intuition:
        "Rivers are delivery trucks for soil. They carry fine silt from the mountains and drop it on the plains and at their mouths. Fresh loads arrive with every flood (Khadar); older loads lie on higher ground that floods no longer reach (Bhangar).",
      definition:
        "- Alluvial soil is the **most widely spread and most important** soil of India. The whole northern plain is made of it, laid by the Indus, the Ganga and the Brahmaputra.\n" +
        "- It also runs into Rajasthan and Gujarat, and is found in the **deltas** of the Mahanadi, Godavari, Krishna and Kaveri on the east coast.\n" +
        "- It is a mix of sand, silt and clay; near the foot of the hills (Duars, Chos, Terai) it is coarse.\n" +
        "- It is very fertile, with enough potash, phosphoric acid and lime, and suits sugarcane, paddy, wheat, cereals and pulses. Alluvial areas are intensively farmed and densely populated.",
      table: {
        columns: ["Kind", "Age", "Features"],
        rows: [
          { cells: ["Khadar", "New alluvium, renewed by floods", "More fine particles; more fertile"] },
          {
            cells: ["Bhangar (Bangar)", "Old alluvium", "More kankar nodules; less fertile than Khadar"],
            noteAmber: "Board 2025 asked the name of the old alluvium of the Ganga plain: Bhangar.",
          },
          { cells: ["Delta soil", "Laid at river mouths on the east coast", "Fine, fertile alluvium; suits paddy and sugarcane"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are alluvial regions densely populated?",
        steps: [
          "Alluvial soil is very fertile and rich in potash, phosphoric acid and lime.",
          "So these regions are intensively cultivated and can feed many people.",
        ],
        answer: "Because their highly fertile soil supports intensive farming.",
      },
      practiceSet: [
        { prompt: "Which three Himalayan river systems laid the alluvium of the northern plains?", answer: "The Indus, the Ganga and the Brahmaputra" },
        { prompt: "What type of soil is found in the deltas of the east coast?", answer: "Alluvial soil" },
        { prompt: "Name the coarse alluvial piedmont plains near the hills.", answer: "Duars, Chos and Terai" },
      ],
      pyqExampleId: "b9c01fc5-3fc2-49ce-b2b5-b8760bf4caa1",
      traps: [
        {
          title: "Khadar and Bhangar swapped",
          body: "Khadar is the new alluvium and the more fertile one. Bhangar is old alluvium with more kankar.",
        },
        {
          title: "Regur as a kind of alluvium",
          body: "Regur is black soil, formed from lava rock. It is not alluvial at all.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxrd-other-soils",
      name: "Black, red and yellow, laterite, arid and forest soils",
      intuition:
        "Each soil carries a clue to its birth. Black soil is ground-up lava, red soil is rusty with iron, laterite is washed out by heavy rain like a brick, arid soil is dry and salty, and forest soil changes with the slope.",
      definition:
        "- **Black (regur) soil:** formed from the lava (basalt) rocks of the Deccan trap; climate and parent rock decide it. Ideal for cotton, so also called **black cotton soil**. Clayey, holds moisture, rich in calcium carbonate, magnesium, potash and lime, poor in phosphorus. Cracks deeply in hot weather; sticky when wet.\n" +
        "- **Red and yellow soil:** on crystalline igneous rocks in low-rainfall parts of the eastern and southern Deccan; red from iron, yellow when hydrated.\n" +
        "- **Laterite soil:** from the Latin \"later\" (brick); formed by intense leaching under heavy rain; acidic and poor in nutrients; with conservation it grows tea and coffee in Karnataka, Kerala and Tamil Nadu, and cashew nut.\n" +
        "- **Arid soil:** red to brown, sandy and saline, with kankar lower down; cultivable after irrigation, as in western Rajasthan.\n" +
        "- **Forest soil:** in hilly and mountainous areas; acidic with little humus in snowy parts, fertile on river terraces.",
      table: {
        columns: ["Soil", "Main areas", "Key point"],
        rows: [
          {
            cells: ["Black (regur)", "Maharashtra, Saurashtra, Malwa, Madhya Pradesh, Chhattisgarh; Godavari and Krishna valleys", "Best for cotton"],
            noteAmber: "Board 2024 asked where black soil is found (Maharashtra) and Board 2026 which soil forms from basalt (regur).",
          },
          { cells: ["Red and yellow", "Eastern and southern Deccan, Odisha, Chhattisgarh", "Reddish from iron in the rock"] },
          { cells: ["Laterite", "Southern states, Western Ghats of Maharashtra, Odisha, the north-east", "Tea, coffee, cashew nut"] },
          { cells: ["Arid", "Western Rajasthan", "Farmed after irrigation"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does black soil not need watering as often as sandy soil?",
        steps: [
          "Black soil is made of very fine clayey material.",
          "Such soil is known for its capacity to hold moisture.",
        ],
        answer: "Because its fine clay holds moisture for a long time.",
      },
      practiceSet: [
        { prompt: "Why does red soil look red?", answer: "Because of the diffusion of iron in crystalline and metamorphic rocks" },
        { prompt: "From which Latin word does laterite come, and what does it mean?", answer: "\"Later\", meaning brick" },
        { prompt: "Which soil is sandy and saline, with kankar in its lower layers?", answer: "Arid soil" },
      ],
      pyqExampleId: "a5d10a37-d231-4475-ad6a-09224e5a7ce0",
      traps: [
        {
          title: "Laterite from lava",
          body: "Laterite forms by heavy leaching in a wet and dry tropical climate. The soil formed from basalt is black soil (regur).",
        },
        {
          title: "Black soil rich in phosphorus",
          body: "Black soil is rich in calcium carbonate, magnesium, potash and lime, but generally poor in phosphoric content.",
        },
      ],
    },
  ],
};
