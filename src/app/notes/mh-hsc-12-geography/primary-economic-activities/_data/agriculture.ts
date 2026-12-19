import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_PE_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Agriculture and Its Types",
  title: "Agriculture: Factors and the Six Types",
  oneLineDefinition:
    "The physical and human factors behind agriculture, where its workers and its area lie, and the six types of agriculture with their farms, crops and regions.",
  whyItMatters:
    "Twenty-seven questions, fifteen from board papers, the most in this chapter: every year asks a type of agriculture as a note, a difference, a chain or an essay, and the Nile basin is asked on the map (2025, 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgpe-agri-factors",
      name: "Factors and distribution of agriculture",
      intuition:
        "Nature decides what can grow; people decide how much is grown and sold. Both sets of factors are asked, often as a sorting exercise.",
      definition:
        "Agriculture is influenced by **physical** and **socio-economic** factors.\n\n" +
        "- **Physical factors**: **climate, topography, soils** and **biotic factors**.\n" +
        "- **Economic and social factors**: **labour, market, capital, transport, storage, government policies, population** and **ownership of land**.\n\n" +
        "The share of people engaged in agriculture is **highest in Africa**, then **Asia**. The **area** under agriculture is larger in **Europe, the Americas and Australia**, but a very small share of their people work in it.\n\n" +
        "**Greenhouses** and **polyhouses**, **high-yielding seeds**, **fertilizers** and **insecticides** are used to raise production.",
      table: {
        columns: ["Physical factors", "Economic and social factors"],
        rows: [
          { cells: ["Climate", "Labour, population"], pyqExampleId: "74dddaf2-8975-4daf-a594-d2b638730950" },
          { cells: ["Topography", "Market, transport, storage"] },
          { cells: ["Soils", "Capital, government policies"], pyqExampleId: "918c1f6f-9309-4f9c-b7aa-face50d9f053" },
          { cells: ["Biotic factors", "Ownership of land"] },
        ],
      },
      pyqExampleId: "eb8d7c3f-2b5e-40dc-8d6a-dbe07e78e432",
      selfCheckExample: {
        prompt: "Sort these into physical and human factors: soils, capital, climate, market.",
        steps: ["Physical factors come from nature; human ones from people and the economy."],
        answer: "Physical: soils and climate. Human: capital and market.",
      },
      practiceSet: [
        { prompt: "In which continent is the share of people in agriculture highest?", answer: "Africa" },
        { prompt: "Name two things used to raise farm production.", answer: "Any two of greenhouses, polyhouses, high-yielding seeds, fertilizers and insecticides" },
        { prompt: "Name a river basin in Africa asked as an area of agriculture.", answer: "The Nile river basin" },
      ],
      traps: [
        {
          title: "Government policy is a human factor",
          body: "Labour, market, capital, transport, storage, **government policies**, population and **land ownership** are all human factors. Only climate, topography, soils and biotic factors are physical.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgpe-farming-types",
      name: "Six types of agriculture",
      intuition:
        "Ask two questions of any farm: how big is it, and is the crop eaten at home or sold? The answers place it among the six types.",
      definition:
        "- **Shifting agriculture**: forest land is **burnt** and cultivated; **very small** farms; low production for only **2 to 3 years**, then the land is left fallow and the farmer moves on. Forests decline and **soil erosion** occurs. Forested tropical regions of Asia, South East Asia, South and Central America and Africa.\n" +
        "- **Intensive subsistence agriculture**: **small holdings**, maximum yield from small land, **food crops**, manual labour and animals. **Rice** is the major crop. China, India, Japan, Korea, Sri Lanka.\n" +
        "- **Extensive commercial agriculture**: **large farms**, capital intensive, **monoculture**, **machinery from sowing to harvesting**, with commercial animal husbandry. Yield per hectare is low but **per capita income is high**. Temperate grasslands: Steppes, Prairies, Downs, Pampas, Velds. **Wheat and maize**.\n" +
        "- **Plantation agriculture**: **large farms**, capital intensive, monoculture, **local labour**, crop managed for **quality and processing**; one planting yields for **10 to 15 years**. **Tea, coffee, rubber, cocoa**, spices in Kerala, cashew in Konkan. Malaysia, India, Sri Lanka, Brazil, Indonesia.\n" +
        "- **Market gardening**: modern farming in **fringe areas** of industrial, densely populated cities, within an **overnight truck journey**; high capital and science. **Vegetables, fruits, milk, eggs, meat, fish**: produce from Khedshivapur and Saswad reaches Pune.\n" +
        "- **Horticulture**: **fruits, flowers, medicinal and ornamental plants** for commercial use, with labour and machines, in tropical, Mediterranean and temperate regions.",
      table: {
        columns: ["Type", "Farm size", "Main produce", "Region"],
        rows: [
          { cells: ["Shifting", "Very small", "Food for 2 to 3 years", "Forested tropics"], pyqExampleId: "1e3370ef-2308-4d45-9814-6a12c4c97ab0" },
          { cells: ["Intensive subsistence", "Small", "Rice", "China, India, Japan"], pyqExampleId: "a13788f9-e82d-4c22-9f2f-0070b0d68450" },
          { cells: ["Extensive commercial", "Large", "Wheat, maize", "Temperate grasslands"], pyqExampleId: "de9c926a-4a69-4dcd-8687-dec1b8c9ba61" },
          { cells: ["Plantation", "Large", "Tea, coffee, rubber, cocoa", "Tropical countries"], pyqExampleId: "be48b2b7-d6a3-416f-967a-6c079c58c9dd" },
          { cells: ["Market gardening", "Limited", "Vegetables, fruits, milk, eggs", "City fringes"], pyqExampleId: "78ef790d-8fb1-4b68-ba0f-8a2d6cd828bb" },
          { cells: ["Horticulture", "Varies", "Fruits, flowers, ornamental plants", "Tropical, Mediterranean, temperate"] },
        ],
      },
      pyqExampleId: "fea07a25-7b57-410b-b8a2-5ffc62db32f2",
      selfCheckExample: {
        prompt: "A crop planted once gives produce for 10 to 15 years and is managed for quality and processing. Which type of agriculture is it?",
        steps: ["Long-lived, processed cash crops on large estates."],
        answer: "Plantation agriculture.",
      },
      practiceSet: [
        { prompt: "Why is shifting agriculture called harmful?", answer: "Forest is burnt, forest resources decline and soil erosion occurs" },
        { prompt: "Where does market gardening develop?", answer: "In the fringe areas of industrial, densely populated cities" },
        { prompt: "Is the yield per hectare high or low in extensive commercial agriculture?", answer: "Low per hectare, though per capita income is high" },
      ],
      traps: [
        {
          title: "Extensive means large farms",
          body: "**Extensive** commercial agriculture has **large** farms and a **low** yield per hectare. **Intensive** subsistence agriculture has **small** farms and a **high** yield per hectare.",
        },
        {
          title: "Market gardening against horticulture",
          body: "**Market gardening** feeds a nearby city daily (vegetables, milk, eggs). **Horticulture** grows fruits, flowers and ornamental plants wherever the climate suits.",
        },
      ],
    },
  ],
};
