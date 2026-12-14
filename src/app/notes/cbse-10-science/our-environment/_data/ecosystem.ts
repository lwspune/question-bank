import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_OE_ECOSYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem and its Components",
  title: "The Ecosystem and Decomposers",
  oneLineDefinition:
    "An ecosystem is all the living things of an area together with the non-living parts of their surroundings, interacting with each other; it can be natural, like a pond or forest, or made by people, like a garden or aquarium, and its decomposers recycle dead matter back into the soil.",
  whyItMatters:
    "18 questions, seventeen of them from the board papers. Natural against artificial ecosystems, and why an aquarium needs cleaning while a pond does not, were asked from 2022 to 2025; the decomposers came every year from 2023 to 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsoe-ecosystem",
      name: "Components of an ecosystem: natural and artificial",
      intuition:
        "A pond is a small working world: water, sunlight and minerals on one side, plants, fish and microbes on the other, each depending on the rest. Nobody cleans it, because the living parts keep it running.",
      definition:
        "- An **ecosystem** consists of the **biotic** components (all living organisms) and the **abiotic** components (physical factors such as temperature, rainfall, wind, soil and minerals) of an area. The two **interact**; they do not work independently.\n" +
        "- **Natural ecosystems**: forests, ponds, lakes, grasslands, deserts. **Artificial (human-made)** ecosystems: gardens, crop fields, parks, aquariums.\n" +
        "- A garden is an ecosystem, though made by people, because its plants, animals and microbes interact with each other and with soil, water and air.\n" +
        "- Organisms are grouped by how they get food: **producers** (green plants and blue-green algae that make food by photosynthesis), **consumers** (herbivores, carnivores, omnivores, parasites that eat producers or other consumers), and **decomposers**.\n" +
        "- **Pond against aquarium**: a pond has decomposers that break down dead remains and wastes, so it cleans itself. An aquarium has few or no decomposers, so waste builds up and it must be cleaned regularly.\n" +
        "- A self-sustaining aquarium needs **aquatic plants** (producers), **aquatic animals** (consumers) and **decomposers**, along with water, light and air.",
      table: {
        columns: ["Natural ecosystem", "Artificial ecosystem"],
        rows: [
          { cells: ["Forest", "Garden"] },
          { cells: ["Pond, lake", "Aquarium"] },
          { cells: ["Grassland", "Crop field"] },
          { cells: ["Keeps itself in balance", "Needs human care and cleaning"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the two kinds of components of an ecosystem.", answer: "Biotic (living) and abiotic (non-living, physical factors)" },
        { prompt: "Give two examples of artificial ecosystems.", answer: "Garden, crop field (also aquarium, park)" },
        { prompt: "Why does a pond not need cleaning while an aquarium does?", answer: "A pond has decomposers that break down its wastes; an aquarium lacks them, so wastes build up" },
        { prompt: "Is a crop field a natural ecosystem?", answer: "No; it is made and maintained by people, so it is artificial" },
      ],
      pyqExampleId: "0e61251f-9d3f-49d2-87f9-1e90b58f5d47",
      traps: [
        {
          title: "Biotic and abiotic components work independently",
          body: "They interact, and that interaction sustains life. A reason claiming they work independently is false (board 2023 assertion-reason item).",
        },
        {
          title: "Crop field or garden called natural",
          body: "Crop fields and gardens are made and kept by people, so they are artificial; lakes, ponds, forests and grasslands are natural (board 2024 and 2025 MCQs).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsoe-decomposers",
      name: "Decomposers",
      intuition:
        "Without the clean-up crew, dead leaves and bodies would pile up for ever and the soil would run out of minerals. Bacteria and fungi break the dead matter back into the raw materials plants need.",
      definition:
        "- **Decomposers** are micro-organisms, mainly **bacteria and fungi**, that break down the **complex organic substances** in dead remains and wastes of organisms into **simple inorganic substances**.\n" +
        "- These simple substances go into the **soil** and are used again by plants, so decomposers **replenish the soil** naturally.\n" +
        "- They **clean the environment** by removing dead bodies and wastes.\n" +
        "- They keep the **cycle of materials** going between the living and non-living parts of the ecosystem.\n" +
        "- **Without decomposers**: dead remains and wastes would pile up, and nutrients would not return to the soil, so plants would not get the minerals they need.",
      table: {
        columns: ["Role", "Result"],
        rows: [
          { cells: ["Break down dead remains and wastes", "Environment kept clean"] },
          { cells: ["Return minerals to the soil", "Soil replenished for plants"] },
          { cells: ["Recycle materials", "Nutrients reused in the ecosystem"] },
        ],
      },
      practiceSet: [
        { prompt: "What are decomposers? Give two examples.", answer: "Micro-organisms that break down dead organic matter into simple inorganic substances; bacteria and fungi" },
        { prompt: "What would happen in an ecosystem without decomposers?", answer: "Dead remains and wastes would pile up and nutrients would not return to the soil" },
        { prompt: "Into what do decomposers break down complex organic substances?", answer: "Simple inorganic substances" },
        { prompt: "How do decomposers help plants?", answer: "They return minerals to the soil, which plants take up again" },
      ],
      pyqExampleId: "4e88cfc0-3093-49bb-ac1c-5cb84539c32e",
      traps: [
        {
          title: "Organic and inorganic reversed",
          body: "Decomposers turn complex organic substances into simple inorganic ones, not inorganic into organic (board 2026 MCQ).",
        },
        {
          title: "Two roles that are really one",
          body: "When two roles are asked, give two different ones: breaking down dead matter (cleaning) and returning nutrients to the soil (recycling).",
        },
      ],
    },
  ],
};
