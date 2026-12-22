import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_SR_POLLINATION_NOTE: SubtopicNote = {
  subtopicName: "Pollination",
  title: "Pollination: Its Kinds and Its Carriers",
  oneLineDefinition:
    "Pollination as the transfer of pollen from anther to stigma: autogamy, geitonogamy and xenogamy, flowers that open and flowers that never open, and how wind, water and animals carry the pollen.",
  whyItMatters:
    "5 questions, from 2023, 2025 and 2026. The 2026 paper gave pollination two long answers (chasmogamous and cleistogamous flowers; agents and wind pollination) and an MCQ on a freshwater water-pollinated plant. 2025 asked the pollinating agent of Hydrilla in one line, and 2023 asked to define xenogamy in a long answer that also wanted seed types and the pistil diagram.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbsr-pollen-routes",
      name: "Autogamy, geitonogamy, xenogamy and closed flowers",
      intuition:
        "Ask one question about every pollen grain: how far did it travel? To the stigma of its own flower is autogamy. To another flower on the same plant is geitonogamy, which needs a carrier but brings the same genes. To a flower on another plant is xenogamy, the only trip that brings new genes. A flower that never opens can only do the first.",
      definition:
        "- **Pollination** is the transfer of pollen grains from the **anther** to the **stigma** of a pistil.\n" +
        "- **Autogamy**: pollen goes to the stigma of the **same flower**. In an open flower this needs the anthers and stigma to mature at the same time and lie close together.\n" +
        "- **Geitonogamy**: pollen lands on a **different flower borne by the same plant**. A carrier is needed, so in action it is cross-pollination; in genes it equals autogamy, as both flowers belong to one plant.\n" +
        "- **Xenogamy**: pollen goes to the stigma of a flower on a **different plant**. It is the only kind that brings **genetically different pollen** to the stigma.\n" +
        "- **Chasmogamous** flowers open and expose their anthers and stigma, like other flowers.\n" +
        "- **Cleistogamous** flowers **never open**. Their anthers and stigma lie close together, and when the anthers burst in the bud the pollen falls on the stigma. They are always **autogamous** and give **assured seed-set** even with no pollinator.\n" +
        "- **Viola** (common pansy), **Oxalis** and **Commelina** bear both chasmogamous and cleistogamous flowers.",
      table: {
        columns: ["Kind", "Pollen travels to", "Genetic effect"],
        rows: [
          { cells: ["Autogamy", "Stigma of the same flower", "No new genes: self-pollination"] },
          { cells: ["Geitonogamy", "Stigma of another flower on the same plant", "No new genes, though an agent carries it"] },
          {
            cells: ["Xenogamy", "Stigma of a flower on a different plant", "Brings genetically different pollen"],
            noteAmber: "Board 2023 asked for the definition of xenogamy.",
          },
          {
            cells: ["Cleistogamous flower", "Its own stigma, inside the closed bud", "Always self-pollinated, but seed-set is assured"],
            noteAmber: "Board 2026 asked to define pollination and explain chasmogamous and cleistogamous flowers.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A bee carries pollen from one flower of a mustard plant to another flower on the same plant. Name the kind of pollination and say whether it adds genetic variety.",
        steps: [
          "The pollen moves between two flowers of one plant, so it is geitonogamy.",
          "All flowers of one plant carry the same genes, so the offspring are like those of self-pollination.",
        ],
        answer: "Geitonogamy; it adds no genetic variety",
      },
      practiceSet: [
        { prompt: "Name a plant that bears both chasmogamous and cleistogamous flowers.", answer: "Viola (common pansy), Oxalis or Commelina" },
        { prompt: "Can cross-pollination take place in a cleistogamous flower? Give the reason.", answer: "No. The flower never opens, so outside pollen cannot reach its stigma" },
        { prompt: "Give one advantage of cleistogamous flowers to the plant.", answer: "Seed-set is assured even when no pollinator is present" },
      ],
      pyqExampleId: "65611a5d-268c-4d60-aae8-c6f2660e8462",
      traps: [
        {
          title: "Taking geitonogamy as cross-pollination",
          body: "Geitonogamy needs an agent, so it looks like cross-pollination, but the pollen is from the same plant. Genetically it is self-pollination. Only xenogamy brings new genes.",
        },
        {
          title: "Defining pollination without its two ends",
          body: "A full definition names both ends: the anther that releases the pollen and the stigma that receives it. \"Movement of pollen\" alone is not enough.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbsr-carriers",
      name: "Agents of pollination: wind, water and animals",
      intuition:
        "A flower is built for its courier. Wind cannot see or smell, so a wind flower spends nothing on colour or nectar; it gives light dry pollen, hangs its stamens out in the breeze and spreads a feathery stigma to catch it. Animals can be bribed, so their flowers are bright, scented and full of nectar.",
      definition:
        "- Pollinating agents are **abiotic** (wind and water) or **biotic** (animals). Most plants use biotic agents.\n" +
        "- **Wind pollination** is the commonest abiotic kind. Its pollen grains are **light and non-sticky**; the stamens are **well exposed**; the stigma is **large and often feathery** to trap airborne pollen.\n" +
        "- Wind-pollinated flowers often have **one ovule in each ovary** and many flowers packed into an **inflorescence**. In the corn cob, the long threads that wave in the wind are the stigma and style. Wind pollination is common in **grasses**.\n" +
        "- **Water pollination** is rare and mostly in monocots. **Vallisneria** and **Hydrilla** grow in **fresh water**; **Zostera** is a **marine** sea-grass. In most water-pollinated species a **mucilaginous covering** keeps the pollen from wetting.\n" +
        "- Not every water plant uses water: **water hyacinth** and **water lily** lift their flowers clear of the surface, where insects or wind pollinate them.\n" +
        "- Wind and water pollinated flowers are **not colourful** and give **no nectar**. Insect-pollinated flowers are large, colourful, fragrant and rich in nectar; **bees** are the commonest animal pollinators.",
      table: {
        columns: ["Agent", "Features of the flower or pollen", "Examples"],
        rows: [
          {
            cells: ["Wind", "Light, non-sticky pollen; exposed stamens; large feathery stigma; one ovule per ovary; many flowers in an inflorescence", "Grasses, maize (corn cob)"],
            noteAmber: "Board 2026 asked to define agents of pollination and explain wind pollination.",
          },
          {
            cells: ["Water", "Pollen protected from wetting by a mucilaginous covering; flowers not colourful, no nectar", "Vallisneria and Hydrilla (fresh water), Zostera (sea)"],
            noteAmber: "Board 2025 asked the agent for Hydrilla; Board 2026 asked which listed plant is water pollinated in fresh water.",
          },
          { cells: ["Insects (bees and others)", "Large, colourful, fragrant flowers rich in nectar", "Most flowering plants"] },
        ],
      },
      selfCheckExample: {
        prompt: "A water lily grows in a pond. Is it pollinated by water? Give the reason.",
        steps: [
          "In water lily the flowers rise above the water surface.",
          "There they are visited by insects or reached by wind, like land plants.",
        ],
        answer: "No. Its flowers stand above the water and are pollinated by insects or wind",
      },
      practiceSet: [
        { prompt: "Name a water-pollinated plant of the sea.", answer: "Zostera (a sea-grass)" },
        { prompt: "Why do wind-pollinated flowers have no nectar or bright colour?", answer: "Wind needs no reward or signal, so the plant does not spend food on attracting animals" },
        { prompt: "Why is the stigma of a wind-pollinated flower large and feathery?", answer: "To trap the pollen grains carried in the air" },
      ],
      pyqExampleId: "ab5104a7-3191-4e82-970b-c9a9a3bcdecf",
      traps: [
        {
          title: "Every water plant is water pollinated",
          body: "Most aquatic plants, such as water hyacinth and water lily, hold their flowers above water and use insects or wind. Water pollination is limited to a few plants like Vallisneria, Hydrilla and Zostera.",
        },
        {
          title: "Placing Zostera in fresh water",
          body: "Zostera (eelgrass) is a marine sea-grass. The freshwater water-pollinated plants are Vallisneria and Hydrilla.",
        },
        {
          title: "Listing only the pollen in a wind pollination answer",
          body: "A full answer gives the pollen (light, non-sticky), the stamens (well exposed), the stigma (large, feathery) and the flowers (one ovule each, packed in an inflorescence), with one example.",
        },
      ],
    },
  ],
};
