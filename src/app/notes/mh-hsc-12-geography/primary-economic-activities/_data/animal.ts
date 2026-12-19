import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_PE_ANIMAL_NOTE: SubtopicNote = {
  subtopicName: "Animal Husbandry",
  title: "Animal Husbandry and the Grasslands",
  oneLineDefinition:
    "The latitudes where animal husbandry is found, why it is commercial in the Americas and Australia and absent near the equator, and the grasslands it depends on.",
  whyItMatters:
    "Twenty questions, eleven from board papers: a passage on its distribution with four questions (2025), grasslands in the USA, Australia and South America on the map (2024 to 2026), two chains on the Pampas (2025, 2026) and a diagram of the world's grasslands (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgpe-husbandry-distribution",
      name: "Where animal husbandry is found",
      intuition:
        "Herds need grass, and grass grows best in the drier middle latitudes. Where there are large estates, markets and machines as well, herding becomes a business.",
      definition:
        "Animal husbandry is found between **30°N and 60°N** and between **30°S and 55°S**.\n\n" +
        "- **Climate** is one of the most influencing factors.\n" +
        "- It is **more developed in the Northern Hemisphere**.\n" +
        "- The presence of **grasslands** in all the continents spreads it; **advanced technology, markets and large estates** also shape it.\n" +
        "- It is **commercial** in **North America, South America and Australia**; in North and South America it uses **advanced technology**.\n" +
        "- In the **equatorial region**, dense forests, an inhospitable climate and **low-quality fodder** have discouraged it.\n\n" +
        "Agriculture and animal husbandry are done together in many areas, so they are **allied activities**.",
      table: {
        columns: ["Region", "Animal husbandry", "Reason"],
        rows: [
          { cells: ["North and South America", "Commercial, mechanised", "Grasslands, technology, markets, large estates"], pyqExampleId: "68f4da8b-9979-478e-9471-8d7b3687983b" },
          { cells: ["Eastern Australia", "Concentrated", "Grassland"], pyqExampleId: "0430e635-2b1b-4be1-9468-ed01f828de1b" },
          { cells: ["Equatorial zone", "Not on a large scale", "Dense forest, hostile climate, poor fodder"], pyqExampleId: "b62708d3-f100-460f-b30d-18ca7d08741f" },
        ],
      },
      pyqExampleId: "7ef4c397-e5ed-442d-b9cd-1bffa0ef2c9a",
      selfCheckExample: {
        prompt: "Why are agriculture and animal husbandry called allied activities?",
        steps: ["Compare where the two appear on the world map."],
        answer: "They are carried on together in many of the same areas.",
      },
      practiceSet: [
        { prompt: "Which hemisphere has the most developed animal husbandry?", answer: "The Northern Hemisphere" },
        { prompt: "Name the continents where animal husbandry is commercial.", answer: "North America, South America and Australia" },
        { prompt: "Give one reason animal husbandry is weak in equatorial regions.", answer: "Any one of dense forests, an inhospitable climate and low-quality fodder" },
      ],
      traps: [
        {
          title: "Two different southern limits",
          body: "The belt is **30°N to 60°N** in the north but **30°S to 55°S** in the south. Writing 60°S for the south is a common slip.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgpe-grasslands",
      name: "Grasslands of the world",
      intuition:
        "Each continent's temperate grassland has its own name, and each is a home of commercial herding and grain farming.",
      definition:
        "The **temperate grasslands** carry commercial animal husbandry, often together with extensive grain farming.\n\n" +
        "- **Prairies**: North America (the USA and Canada).\n" +
        "- **Pampas**: South America, mainly **Argentina**; commercial cattle rearing.\n" +
        "- **Downs**: Australia, in the south-east.\n" +
        "- **Steppes**: Eurasia.\n" +
        "- **Velds**: South Africa.",
      table: {
        columns: ["Grassland", "Continent", "Country"],
        rows: [
          { cells: ["Prairies", "North America", "USA, Canada"], pyqExampleId: "ae1abe79-af4e-4e37-8287-cdefaf0b4f0a" },
          { cells: ["Pampas", "South America", "Argentina"], pyqExampleId: "ed5c8e0e-5f05-478d-adcd-4692b538cca6" },
          { cells: ["Downs", "Australia", "Australia"], pyqExampleId: "508b2062-604c-44e3-9aca-44dfc6f17a74" },
          { cells: ["Steppes", "Europe and Asia", "Eurasia"] },
          { cells: ["Velds", "Africa", "South Africa"] },
        ],
      },
      pyqExampleId: "748d4705-1276-4806-81cf-ad744c51856b",
      selfCheckExample: {
        prompt: "Name the grassland of Australia and the part of the continent it lies in.",
        steps: ["Australia's grassland is concentrated on one side."],
        answer: "The Downs, in the south-east.",
      },
      practiceSet: [
        { prompt: "What is the grassland of North America called?", answer: "The Prairies" },
        { prompt: "In which continent are the Velds?", answer: "Africa" },
        { prompt: "Name the grassland of Europe and Asia.", answer: "The Steppes" },
      ],
      traps: [
        {
          title: "Pampas goes with Argentina",
          body: "In a chain, **Pampas** links to **Argentina** or **South America** and to **commercial cattle rearing**. The Prairies, not the Pampas, are in the USA.",
        },
      ],
    },
  ],
};
