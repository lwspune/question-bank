import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EE_SUCCESSION_NOTE: SubtopicNote = {
  subtopicName: "Ecological Succession",
  title: "Ecological Succession: Seres, Primary and Secondary, Hydrarch and Xerarch",
  oneLineDefinition:
    "The terms of succession (pioneer, seral, sere, climax), what rises through the seral stages, primary against secondary succession, and the stages of hydrarch and xerarch succession ending in a mesic climax.",
  whyItMatters:
    "13 questions, all EASY, the most of any page in this chapter: three from the 2025 shifts and ten from 2026. Six test the terms and trends: seral communities and the sere (both 25 April), species diversity, number and biomass rising (2025, 25 April Shift I, 10 May Shift I) and the orderly nature of the change (26 April Shift I). Five are on hydrarch and xerarch: what decides the pattern, the pioneers in water, the tree climax and the mesic end point. Two compare primary with secondary succession.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeesu-terms",
      name: "Terms and trends of succession",
      intuition:
        "Leave a patch of ground alone and it never stays the same. Tough first settlers arrive, change the soil and the shade, and make room for others who then crowd them out. Community after community takes over, each a little richer, until one settles that stays as long as the climate stays. The CET asks you to name each part of that story.",
      definition:
        "What succession is:\n" +
        "- **Ecological succession** is the gradual and predictable change in the **species composition** of an area. The change is **orderly, sequential and runs parallel with changes in the physical environment**; time is a crucial factor.\n" +
        "- Some species colonise and grow more numerous while others decline and even disappear.\n" +
        "- Its steps run **nudation, invasion, ecesis, aggregation, competition and co-action, reaction, stabilisation**.\n\n" +
        "Trends through the seral stages:\n" +
        "- **Species diversity increases** as time passes, giving way to more complex organisms.\n" +
        "- The **number of species and organisms** and the **total biomass** increase.\n" +
        "- As the vegetation changes, the food and shelter it offers change, so the animals and decomposers change too.\n" +
        "- A natural or human disturbance (fire, deforestation) can send a seral stage **back to an earlier stage**.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Pioneer species", "The species that first invade a bare area"] },
          {
            cells: ["Seral community", "Each individual transitional community of a succession"],
          },
          {
            cells: ["Sere", "The entire sequence of communities that successively change in an area, from pioneer to climax"],
            pyqExampleId: "6f1e2c8e-ae37-4409-b6a0-a6a9368d532d",
          },
          { cells: ["Climax community", "The final stable community, which does not evolve further while the environment stays the same"] },
          {
            cells: ["Nature of the change", "Orderly, sequential and parallel with the changes in the physical environment"],
            pyqExampleId: "27ff7584-8e4b-443c-ba5f-4420000d6d24",
          },
        ],
      },
      pyqExampleId: "775c1df7-8838-400f-8a78-36c5ccdc5dfc",
      selfCheckExample: {
        prompt: "A fire sweeps through a scrub stage that was on its way to becoming a forest. What happens to the succession?",
        steps: [
          "A disturbance such as fire can undo part of a succession.",
          "The new conditions favour some species and remove others.",
        ],
        answer: "The scrub is sent back to an earlier seral stage, and succession starts again from there.",
      },
      practiceSet: [
        { prompt: "Name the first two steps in the process of succession.", answer: "Nudation and invasion" },
        { prompt: "Which community does not evolve further?", answer: "The climax community" },
        { prompt: "What happens to the total biomass through the seral stages?", answer: "It increases" },
        { prompt: "What are pioneer species?", answer: "The species that first invade a bare area" },
      ],
      traps: [
        {
          title: "Everything goes up",
          body: "Through the seral stages, diversity, the number of species and organisms, and the **total biomass** all **increase**. \"Decrease in total biomass\" is the EXCEPT answer.",
        },
        {
          title: "Sere is the series, seral is one stage",
          body: "The **sere** is the whole sequence of changing communities. One transitional community in it is **seral**. Pioneer and climax are only its first and last.",
        },
        {
          title: "The change follows the environment",
          body: "Succession runs **parallel with** the physical environment. Options calling it independent of the environment, or constant whatever the environment does, are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeesu-primary-secondary",
      name: "Primary and secondary succession",
      intuition:
        "A new volcanic island is a blank page: there is not even soil, so life must make soil first, and that takes ages. An abandoned farm is a page that was rubbed out: the soil is still there, seeds lie waiting, so the green comes back fast.",
      definition:
        "Primary succession:\n" +
        "- Starts where **no living organisms were present before**: a newly formed volcanic island, newly cooled lava, bare rock, a newly created pond or reservoir.\n" +
        "- There must be **soil** before a diverse community can settle. Making fertile soil on bare rock can take **several hundred to several thousand years**, so primary succession is very slow.\n\n" +
        "Secondary succession:\n" +
        "- Starts where natural communities were **destroyed**: abandoned farm land, burned or cut forests, flooded land.\n" +
        "- Some soil or sediment is already present, so it is **much faster**, and the climax comes sooner.\n" +
        "- The species that invade depend on the **condition of the soil**, the **availability of water**, the environment and the **seeds or other propagules** present. Soil does not have to be formed first.",
      table: {
        columns: ["Point", "Primary", "Secondary"],
        rows: [
          { cells: ["Where it starts", "No life before: new volcanic island, cooled lava, bare rock, new pond", "Life destroyed: abandoned farm land, burned or cut forest, flooded land"] },
          { cells: ["Soil at the start", "Absent, must be formed", "Already present"] },
          { cells: ["Speed", "Very slow, maybe thousands of years", "Faster, climax reached sooner"] },
          {
            cells: ["What decides the invaders", "Species able to colonise a bare area", "Soil condition, water, environment, seeds and propagules"],
            noteAmber: "22 April Shift II asked for the EXCEPT: development of soil, because the soil is already there.",
            pyqExampleId: "5aa77b96-4d17-45db-86f1-f3916069c530",
          },
        ],
      },
      pyqExampleId: "1b079471-b256-45c5-8390-5d459d5abbe2",
      selfCheckExample: {
        prompt: "A forest is cut down and the land left alone, while elsewhere a new rocky island rises from the sea. On which will a climax community appear sooner, and why?",
        steps: [
          "The cut forest keeps its soil: secondary succession.",
          "The new island has bare rock with no soil: primary succession, which must first build soil.",
        ],
        answer: "On the cut forest land, because soil is already present and secondary succession is faster.",
      },
      practiceSet: [
        { prompt: "How long can natural processes take to make fertile soil on bare rock?", answer: "Several hundred to several thousand years" },
        { prompt: "Name two places where secondary succession begins, other than farm land.", answer: "Burned or cut forests and flooded land" },
        { prompt: "Why is primary succession so slow?", answer: "Soil must first be formed before a diverse community can settle" },
        { prompt: "In secondary succession, what besides soil and water decides which species invade?", answer: "The environment and the seeds or other propagules present" },
      ],
      traps: [
        {
          title: "Soil is the dividing line",
          body: "If the place **has soil** (abandoned farm, burnt forest), it is **secondary**. Lava, bare rock and a new pond have none, so they start **primary** succession.",
        },
        {
          title: "Development of soil is the odd one out",
          body: "In secondary succession the soil is already there, so its **formation** plays no part. Water, seeds and propagules do decide the invaders.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeesu-hydrarch-xerarch",
      name: "Hydrarch and xerarch succession",
      intuition:
        "Start in a pond and life slowly fills it in until it becomes dry land. Start on bare rock and life slowly makes soil and holds water. One begins too wet, the other too dry, but both walk toward the same middle: ground that is neither soaked nor parched, under a forest.",
      definition:
        "Which one:\n" +
        "- The nature of the habitat, its **amount of water**, decides the pattern. Succession in water or very wet areas is **hydrarch** (hydrosere); on very dry areas it is **xerarch** (xerosere).\n" +
        "- Hydrarch goes from **hydric to mesic**; xerarch goes from **xeric to mesic**. Both end in **mesic** conditions, neither too wet nor too dry, and in a **climax forest**.\n\n" +
        "Xerarch on bare rock:\n" +
        "- Pioneers are **crustose lichens**: they secrete acids that dissolve rock, helping weathering and soil formation.\n" +
        "- Then **bryophytes (mosses)** take hold in the thin soil, followed by **herbaceous plants**, then shrubs, and finally a stable **forest of trees**.\n\n" +
        "Hydrarch in water:\n" +
        "- Pioneers are **small phytoplankton**.\n" +
        "- Then rooted submerged plants (**Hydrilla**), rooted floating angiosperms (**Lotus**), free floating plants (**Pistia**), reed swamp (**Typha**), marsh meadow (**Cyperus**), scrub (**Alnus**) and trees (**Quercus**).\n" +
        "- In time the water body is turned into land.",
      table: {
        columns: ["Point", "Hydrarch (hydrosere)", "Xerarch (xerosere)"],
        rows: [
          {
            cells: ["Starts in", "Water or very wet areas (hydric)", "Very dry areas such as bare rock (xeric)"],
            noteAmber: "2025 (9 April Shift I) asked what decides the pattern of succession: the amount of water.",
            pyqExampleId: "0cce2b56-785b-4ca2-acfe-8a55763269d0",
          },
          { cells: ["Pioneers", "Small phytoplankton", "Crustose lichens"] },
          { cells: ["Middle stages", "Hydrilla, Lotus, Pistia, Typha, Cyperus, Alnus", "Mosses, herbs and grasses, shrubs"] },
          {
            cells: ["Last stage", "Trees such as Quercus", "Trees: a climax forest"],
            pyqExampleId: "f7f8c0ac-7bb4-4f31-adfe-09ab7dfca94d",
          },
          {
            cells: ["Ends in", "Mesic conditions", "Mesic conditions"],
            pyqExampleId: "40e8f1cf-530a-4225-af77-2b4d60fb41f1",
          },
        ],
      },
      pyqExampleId: "e1c06ee2-7a70-4679-8bf7-b490a22cc6e9",
      selfCheckExample: {
        prompt: "Put these plants of a hydrosere in the order they appear: Typha, Hydrilla, Quercus, Pistia.",
        steps: [
          "Rooted submerged plants come first after the plankton: Hydrilla.",
          "Free floating plants follow: Pistia. Then the reed swamp: Typha.",
          "Trees form the climax: Quercus.",
        ],
        answer: "Hydrilla, Pistia, Typha, Quercus.",
      },
      practiceSet: [
        { prompt: "How do crustose lichens help soil to form on bare rock?", answer: "They secrete acids that dissolve the rock and help weathering" },
        { prompt: "Which plants follow lichens on bare rock?", answer: "Bryophytes (mosses)" },
        { prompt: "Name the plant of the reed swamp stage of a hydrosere.", answer: "Typha" },
        { prompt: "What does the water body finally become at the end of a hydrosere?", answer: "Land, with a climax forest" },
      ],
      traps: [
        {
          title: "Lichens on rock, plankton in water",
          body: "**Crustose lichens** pioneer bare rock. In water the pioneers are **small phytoplankton**, not zooplankton and not mosses.",
        },
        {
          title: "Both end mesic",
          body: "Succession in water does **not** end hydric, and on rock it does not end xeric. Both reach **mesic**: neither too wet nor too dry.",
        },
        {
          title: "Trees are the end, not lichens",
          body: "Lichens and mosses are the **first** stages of xerarch succession. Its terminal stage is a **forest of trees**.",
        },
      ],
    },
  ],
};
