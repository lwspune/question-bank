import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RD_FARMING_NOTE: SubtopicNote = {
  subtopicName: "Agriculture",
  title: "Agriculture",
  oneLineDefinition:
    "Agriculture is growing crops and rearing animals; each special kind of farming has its own name ending in -culture, and each crop needs its own climate and soil.",
  whyItMatters:
    "Five questions are on this page. Three ask for the name of a kind of farming (pisciculture, viticulture, horticulture), and two are about jute (the golden fibre, and the state that grows the most).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rdfa-kinds",
      name: "The names of farming",
      intuition:
        "Most of these words join a Latin word to -culture, which means growing or rearing. Learn the first part and the word explains itself: pisci is fish, viti is the grape vine, seri is silk, horti is garden.",
      definition:
        "- **Agriculture** is the growing of crops, fruits and vegetables and the rearing of animals.\n" +
        "- **Sericulture**: rearing **silkworms** for silk.\n" +
        "- **Pisciculture**: breeding **fish** in specially built tanks and ponds.\n" +
        "- **Viticulture**: growing **grapes**.\n" +
        "- **Horticulture**: growing **vegetables, flowers, fruits** and decorative plants for **commercial use**.",
      table: {
        columns: ["Word", "What is grown or reared"],
        rows: [
          { cells: ["Sericulture", "Silkworms"] },
          { cells: ["Pisciculture", "Fish"] },
          { cells: ["Viticulture", "Grapes"] },
          { cells: ["Horticulture", "Vegetables, fruits, flowers and decorative plants"] },
          { cells: ["Apiculture", "Honey bees"] },
          { cells: ["Floriculture", "Flowers"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer keeps boxes of honey bees to sell honey. What is this kind of farming called?",
        steps: ["Rearing honey bees is apiculture."],
        answer: "Apiculture",
      },
      practiceSet: [
        { prompt: "What is the rearing of silkworms called?", answer: "Sericulture" },
        { prompt: "What is breeding fish in tanks and ponds called?", answer: "Pisciculture" },
        { prompt: "What does a person who practises viticulture grow?", answer: "Grapes" },
        { prompt: "Growing flowers for sale is called what?", answer: "Floriculture" },
      ],
      pyqExampleId: "8062496a-51a6-46f5-9539-051466d6864a",
      traps: [
        {
          title: "Seri and pisci are easy to swap",
          body: "Sericulture is silkworms (seri means silk). Pisciculture is fish (pisci means fish).",
        },
        {
          title: "Viticulture is grapes only",
          body: "Viticulture is growing grapes. Growing many fruits, vegetables and flowers for sale is horticulture.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rdfa-crops",
      name: "Crops and where they grow",
      intuition:
        "A crop grows best where its needs are met. Jute and rice love heat and water, so they grow in the wet, warm delta of the Ganga; cotton likes heat and light rain, so it grows on the black soil of the Deccan.",
      definition:
        "- **Jute** is called the **golden fibre** for its golden shine and value as a cash crop. It needs high temperature, heavy rainfall and alluvial soil. **West Bengal** grows the most jute in India.\n" +
        "- **Rice** needs high temperature, high humidity and plenty of rain.\n" +
        "- **Wheat** needs moderate temperature, rain while growing and bright sunshine at harvest.\n" +
        "- **Cotton** needs high temperature, light rainfall and bright sunshine; it grows well in black soil.\n" +
        "- **Tea** grows on gentle hill slopes with cool weather and rain spread through the year, as in Assam and Darjeeling.\n" +
        "- **Millets** such as jowar, bajra and ragi are coarse grains that grow in poor soil and little rain.",
      table: {
        columns: ["Crop", "Main need"],
        rows: [
          { cells: ["Jute", "Heat, heavy rain, alluvial soil"] },
          { cells: ["Rice", "Heat, humidity, plenty of rain"] },
          { cells: ["Wheat", "Moderate heat, sunshine at harvest"] },
          { cells: ["Cotton", "Heat, light rain, black soil"] },
          { cells: ["Tea", "Cool weather, rain all year, sloping land"] },
          { cells: ["Millets", "Little rain, poor soil"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which fibre crop grows well on black soil with high temperature and light rainfall?",
        steps: ["These are the needs of cotton."],
        answer: "Cotton",
      },
      practiceSet: [
        { prompt: "Which kind of soil does jute need?", answer: "Alluvial soil" },
        { prompt: "Name two millets.", answer: "Jowar and bajra (or ragi)" },
        { prompt: "Which crop grows on gentle hill slopes in Assam and Darjeeling?", answer: "Tea" },
        { prompt: "Which cereal needs bright sunshine at harvest time?", answer: "Wheat" },
      ],
      pyqExampleId: "bccd046b-5624-4ddb-9ff9-c98db7022eba",
      traps: [
        {
          title: "Golden fibre is jute, not cotton",
          body: "Cotton is also a fibre, but the name golden fibre belongs to jute.",
        },
        {
          title: "Jute is a West Bengal crop",
          body: "Assam and Bihar also grow jute, but West Bengal grows the most, in the wet Ganga delta.",
        },
      ],
    },
  ],
};
