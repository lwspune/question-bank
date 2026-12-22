import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_RD_SOIL_NOTE: SubtopicNote = {
  subtopicName: "Soil as a Resource",
  title: "Soil as a Resource: Profile, Types and Erosion",
  oneLineDefinition:
    "Soil is the most important renewable natural resource and the medium of plant growth; it forms in layers over millions of years, India has six main soil types, and erosion by water, wind and careless farming can wash it away.",
  whyItMatters:
    "5 questions, all written answers: soil erosion (2023) and sheet erosion (2024), two features of alluvial soil (2023), three soils with their regions (2025), and a soil profile to draw and describe (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxrd-soil-profile",
      name: "How soil forms and the soil profile",
      intuition:
        "Dig a deep pit and look at its wall. Near the top the soil is soft and dark; lower down it gets stony; at the bottom is solid rock. The soil above was made from that rock, very slowly, by heat, cold, water, wind and tiny living things.",
      definition:
        "- **Soil** is the most important **renewable** natural resource. It is the medium of plant growth and a **living system** that supports many organisms.\n" +
        "- It takes **millions of years** to form soil up to a few centimetres deep.\n" +
        "- **Factors of soil formation:** relief, parent rock or bed rock, climate, vegetation and other forms of life, and time.\n" +
        "- **Forces that help form it:** change in temperature, running water, wind, glaciers and the activity of decomposers. Chemical and organic changes matter too.\n" +
        "- Soil has **organic** (humus) and **inorganic** materials.\n" +
        "- **To answer \"draw and describe\":** draw a box divided into four layers, top soil at the top and unweathered bed rock at the bottom, label each layer, then write one line on each.",
      table: {
        columns: ["Layer (top to bottom)", "What it is made of"],
        rows: [
          { cells: ["Top soil", "The upper soil layer, where plants grow"] },
          { cells: ["Subsoil", "Weathered rocks with sand, silt and clay"] },
          { cells: ["Substratum", "Weathered parent rock material"] },
          {
            cells: ["Unweathered parent bed rock", "Solid rock at the bottom from which the soil is made"],
            pyqExampleId: "0b1d9b38-219a-4e0c-bdc7-ef1ebba62f4e",
            noteAmber: "Board 2025 asked for the soil profile: label all four layers in order.",
          },
        ],
        caption: "A soil profile is a vertical section from the surface down to the bed rock.",
      },
      selfCheckExample: {
        prompt: "Name four factors that are important in the formation of soil.",
        steps: [
          "Relief and the parent rock (bed rock) decide what the soil is made from and where it collects.",
          "Climate, vegetation and other forms of life break and change the rock.",
          "Time is needed, as soil forms very slowly.",
        ],
        answer: "Relief, parent rock, climate, vegetation (and time)",
      },
      practiceSet: [
        { prompt: "Which layer of the soil profile lies directly above the bed rock?", answer: "The substratum (weathered parent rock material)" },
        { prompt: "How long does it take to form soil a few centimetres deep?", answer: "Millions of years" },
        { prompt: "Name the organic material in soil.", answer: "Humus" },
      ],
      pyqExampleId: "0b1d9b38-219a-4e0c-bdc7-ef1ebba62f4e",
      traps: [
        {
          title: "Layers in the wrong order",
          body: "Top soil is at the surface and the unweathered bed rock at the bottom. Drawing subsoil on top, or leaving out the substratum, loses marks.",
        },
        {
          title: "A diagram with no labels",
          body: "The marks are for the named layers. Label each layer on the drawing and write a line about each below it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxrd-soil-types",
      name: "Soil types of India: where found and their features",
      intuition:
        "India's soils change with its rocks, rain and relief. River mud makes the fertile northern plains, old lava makes the black cotton soil of the Deccan, and heavy rain washes the tropical soils into brick-red laterite.",
      definition:
        "- Soils are classified by the factors that form them, and by colour, thickness, texture, age and chemical and physical properties.\n" +
        "- **Alluvial soil** is old (**bangar**, with more kankar nodules) or new (**khadar**, finer and more fertile). Near the break of slope, in piedmont plains like the Duars, Chos and Terai, it is coarse.\n" +
        "- **Black soil** develops deep cracks in hot weather, which let air into the soil; it is sticky when wet and is hard to work unless tilled soon after the first shower.\n" +
        "- **Arid soil** has a **kankar** layer in its lower horizons, because calcium content rises downwards; this layer stops water soaking in.",
      table: {
        columns: ["Soil", "Where found", "Main features"],
        rows: [
          {
            cells: ["Alluvial", "Entire northern plains (Indus, Ganga, Brahmaputra); deltas of the Mahanadi, Godavari, Krishna and Kaveri", "Most widespread; sand, silt and clay; rich in potash, phosphoric acid and lime; good for sugarcane, paddy, wheat, cereals and pulses"],
            pyqExampleId: "bac4bdb0-dcbd-4267-9725-d5dcefb8f9b3",
            noteAmber: "Board 2023 asked two features of alluvial soil.",
          },
          { cells: ["Black (regur)", "Deccan trap (basalt): plateaus of Maharashtra, Saurashtra, Malwa, Madhya Pradesh, Chhattisgarh; Godavari and Krishna valleys", "Made of lava; clayey; holds moisture; rich in calcium carbonate, magnesium, potash and lime; poor in phosphoric content; ideal for cotton"] },
          { cells: ["Red and yellow", "Low rainfall areas of the eastern and southern Deccan; parts of Odisha, Chhattisgarh, the southern middle Ganga plain, piedmont of the Western Ghats", "Forms on crystalline igneous rocks; red from iron spread through the rocks; yellow when hydrated"] },
          { cells: ["Laterite", "Southern states, Western Ghats of Maharashtra, Odisha, parts of West Bengal, north-east", "Name from the Latin word later, brick; intense leaching by heavy rain; acidic, poor in nutrients; tea and coffee in hilly Karnataka, Kerala, Tamil Nadu; cashew nut"] },
          { cells: ["Arid", "Dry areas such as western Rajasthan", "Red to brown; sandy and saline; lacks humus and moisture; cultivable after irrigation"] },
          { cells: ["Forest", "Hilly and mountainous areas with enough rain forests", "Loamy and silty on valley sides, coarse on upper slopes; acidic with low humus in the snowy Himalayas"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two features of laterite soil and one crop grown on it.",
        steps: [
          "Laterite forms under heavy rain with alternate wet and dry seasons, by intense leaching.",
          "It is acidic and generally poor in plant nutrients.",
          "With soil conservation, the hilly areas of Karnataka, Kerala and Tamil Nadu grow tea and coffee on it.",
        ],
        answer: "Formed by intense leaching; acidic and poor in nutrients; tea or coffee (or cashew nut)",
      },
      practiceSet: [
        { prompt: "Which soil is also called black cotton soil?", answer: "Black soil (regur)" },
        { prompt: "Why does red soil look red?", answer: "Because of the diffusion of iron in crystalline and metamorphic rocks" },
        { prompt: "What is new alluvial soil called?", answer: "Khadar" },
      ],
      pyqExampleId: "9d6c8ed0-47b8-4891-a06a-ac1e31bd9079",
      traps: [
        {
          title: "Bangar and khadar swapped",
          body: "Bangar is the old alluvium with more kankar nodules; khadar is the new alluvium, finer and more fertile.",
        },
        {
          title: "Black soil is rich in everything",
          body: "Black soil is rich in calcium carbonate, magnesium, potash and lime, but it is poor in phosphoric content.",
        },
        {
          title: "A soil with no region",
          body: "When a question asks for regions, name the states or plains for each soil. A feature alone earns only part of the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxrd-erosion",
      name: "Soil erosion and soil conservation",
      intuition:
        "Soil is forming and wearing away at the same time, and usually the two balance out. Cut the trees, let goats strip the grass, or plough straight down a slope, and the wearing away wins.",
      definition:
        "- **Soil erosion:** the denudation of the soil cover and its subsequent washing down.\n" +
        "- Soil formation and erosion go on together and usually balance. **Human activities** (deforestation, over-grazing, construction, mining) and **natural forces** (wind, glacier, water) upset the balance.\n" +
        "- **Defective farming:** ploughing up and down the slope makes channels for water to rush down.\n" +
        "- **Shelter belts** of trees have helped stabilise sand dunes and the desert in western India.",
      table: {
        columns: ["Term", "What happens", "Remedy or example"],
        rows: [
          {
            cells: ["Soil erosion", "The soil cover is stripped and washed down", "Caused by deforestation, over-grazing, construction, mining, and by wind, glaciers and water"],
            pyqExampleId: "0db80bbf-d555-437e-a9e0-ffa49c94dfa5",
            noteAmber: "Board 2023 asked the meaning of soil erosion: define it, then name its causes.",
          },
          { cells: ["Gully erosion", "Running water cuts deep channels (gullies) in clayey soil; the land becomes unfit for cultivation, called bad land", "Such land in the Chambal basin is called ravines"] },
          { cells: ["Sheet erosion", "Water flows as a sheet over large areas down a slope and washes away the top soil", "The top soil goes from a wide area at once"] },
          { cells: ["Wind erosion", "Wind blows loose soil off flat or sloping land", "Strip cropping and shelter belts break the force of the wind"] },
          { cells: ["Contour ploughing", "Ploughing along the contour lines slows water flowing down the slope", "Used on sloping fields"] },
          { cells: ["Terrace cultivation", "Steps cut on slopes restrict erosion", "Well developed in the western and central Himalayas"] },
          { cells: ["Strip cropping", "Strips of grass are grown between crops in large fields", "Breaks the force of the wind"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is bad land, and what are such lands called in the Chambal basin?",
        steps: [
          "Running water cuts through clayey soil and makes deep channels called gullies.",
          "The land becomes unfit for cultivation: this is bad land.",
          "In the Chambal basin such lands are called ravines.",
        ],
        answer: "Land cut by gullies and unfit for farming; ravines in the Chambal basin",
      },
      practiceSet: [
        { prompt: "What is the method of growing strips of grass between crops called?", answer: "Strip cropping" },
        { prompt: "Where in India is terrace farming well developed?", answer: "In the western and central Himalayas" },
        { prompt: "Which farming mistake makes channels for water to flow down a slope?", answer: "Ploughing up and down the slope" },
      ],
      pyqExampleId: "aad0dc88-a9b8-49d0-8fd2-9c35f47a4e5d",
      traps: [
        {
          title: "Sheet and gully mixed up",
          body: "Sheet erosion removes the top soil evenly over a large area. Gully erosion cuts deep channels. Do not swap the two.",
        },
        {
          title: "Ploughing along the slope",
          body: "Ploughing up and down the slope causes erosion. The remedy is contour ploughing, along the contour lines.",
        },
        {
          title: "Only human causes",
          body: "Soil erosion has natural causes too: wind, glaciers and running water. A full answer names both kinds.",
        },
      ],
    },
  ],
};
