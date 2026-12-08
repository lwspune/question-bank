import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_RD_LAND_NOTE: SubtopicNote = {
  subtopicName: "Resources, Land and Farming",
  title: "Resources, Land and Farming",
  oneLineDefinition:
    "Resources are renewable or non-renewable and must be used sustainably; soil forms in layers and is saved by methods like terracing, forests and farms differ with climate, and farming is subsistence or commercial.",
  whyItMatters:
    "Eight of the chapter's 18 questions are on this page: five on resources, soil and forests (non-renewable fuels, sustainable development, terraces, the soil profile, India's main forest type) and three on kinds of farming.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9rdla-resources",
      name: "Resources, soil and forests",
      intuition:
        "A resource is anything we can use. Sunlight and wind come back every day; coal and oil took millions of years to form and will not come back in our lifetime. Sustainable development means using today what we need without leaving the next generation with nothing.",
      definition:
        "- **Renewable** resources are replaced quickly (sunlight, wind, water, forests). **Non-renewable** ones take **millions of years** to form (coal, petroleum, natural gas, minerals).\n" +
        "- **Sustainable development**: meeting today's needs without harming the future. Its principles: respect all life, improve the quality of human life, **conserve the earth's vitality**, keep resource depletion low.\n" +
        "- **Soil profile** (top to bottom): **topsoil** (humus, darkest), **subsoil**, **weathered rock**, **parent rock**.\n" +
        "- Saving soil: **terrace farming** (steps on hill slopes slow running water), contour ploughing, shelter belts of trees, mulching.\n" +
        "- India's forests: **tropical deciduous (monsoon) forests** cover the largest area; evergreen forests grow in heavy rain, thorny forests in dry lands, mangroves (tidal) on coasts.",
      table: {
        columns: ["Method", "How it saves soil"],
        rows: [
          { cells: ["Contour ploughing", "Furrows across the slope hold rain water"] },
          { cells: ["Shelter belts", "Rows of trees break the wind"] },
          { cells: ["Mulching", "A cover of straw keeps the soil moist"] },
          { cells: ["Rock dams", "Stones slow water in gullies"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is a forest a renewable resource?",
        steps: ["Trees can be replanted and grow again, if they are not cut faster than they grow."],
        answer: "Yes, if it is used sustainably",
      },
      practiceSet: [
        { prompt: "Which soil layer is richest in humus?", answer: "Topsoil" },
        { prompt: "Name two non-renewable resources.", answer: "Coal and petroleum" },
        { prompt: "Which forests grow in the Sundarbans?", answer: "Mangrove (tidal) forests" },
        { prompt: "Why do rows of trees on farm edges help in dry, windy areas?", answer: "They break the wind and stop soil blowing away" },
      ],
      pyqExampleId: "8f0dd69c-e2de-4cdd-8946-c7b731f3b737",
      traps: [
        {
          title: "Harmful is not non-renewable",
          body: "A resource can pollute and still be renewable, or be clean and still run out. Renewability is about how fast it forms again, nothing else.",
        },
        {
          title: "Order of soil layers",
          body: "The rock that the soil came from lies at the bottom, and the broken pieces of it just above. Build the profile from the bottom up if you lose track.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9rdla-farming",
      name: "Kinds of farming and crops",
      intuition:
        "A farmer growing food for the family works a small plot with simple tools; a company growing tea for export works a huge estate with machines and hired labour. Climate decides the rest: some crops need heat and floods of water, others cool weather and sun.",
      definition:
        "- **Subsistence farming**: for the family's own needs; **small holdings, traditional methods**, simple tools. Includes **nomadic herding**, practised in **dry (arid and semi-arid) lands** where herders move with animals for grass and water.\n" +
        "- **Commercial farming**: for sale; large areas, machines, high input. Plantations (tea, coffee, rubber) are one kind.\n" +
        "- Crop seasons: **Kharif** (sown with the monsoon, June to July: rice, maize, cotton), **Rabi** (sown in winter, October to December: **wheat**, mustard, gram), **Zaid** (short summer season: watermelon, fodder).\n" +
        "- **Wheat**: moderate temperature and rain while growing, **bright sunshine at harvest**, well-drained loamy soil. **Rice**: high temperature, heavy rain or irrigation.",
      table: {
        columns: ["Crop", "Season", "Needs"],
        rows: [
          { cells: ["Rice", "Kharif", "Hot, very wet; clayey soil"] },
          { cells: ["Cotton", "Kharif", "Hot, dry harvest; black soil"] },
          { cells: ["Tea", "Plantation", "Warm, wet hill slopes with good drainage"] },
          { cells: ["Mustard", "Rabi", "Cool, dry winter"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer in Punjab sows a crop in November and harvests it in April. Which season is it?",
        steps: ["Sown in winter, harvested in spring."],
        answer: "Rabi",
      },
      practiceSet: [
        { prompt: "Name a Kharif crop.", answer: "Rice (or maize, cotton)" },
        { prompt: "Which kind of farming uses machines and sells its crop?", answer: "Commercial farming" },
        { prompt: "Which soil suits cotton best?", answer: "Black soil" },
        { prompt: "Name a plantation crop of Assam.", answer: "Tea" },
      ],
      pyqExampleId: "af1101c6-960a-4b3b-b79c-46796fc2954d",
      traps: [
        {
          title: "Kharif and Rabi swapped",
          body: "Kharif is tied to the monsoon and Rabi to winter. Fix one crop for each (rice, wheat) and the rest follow.",
        },
        {
          title: "Herding is not a wet-land activity",
          body: "Herders keep moving because grass is scarce. Where grass is plentiful all year, people settle and farm instead.",
        },
      ],
    },
  ],
};
