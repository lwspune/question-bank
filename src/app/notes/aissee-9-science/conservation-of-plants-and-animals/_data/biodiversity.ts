import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CO_BIODIVERSITY_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity and Its Protection",
  title: "Biodiversity and Its Protection",
  oneLineDefinition:
    "Biodiversity is the variety of living things and their links with each other and the environment; it is protected in national parks, sanctuaries and biosphere reserves, and endangered species are listed in the Red Data Book.",
  whyItMatters:
    "All seven questions of the chapter are on this page: 3 EASY and 4 MODERATE. Five are on biodiversity and its protection (the meaning of biodiversity, the Red Data Book, Gir and its lions, the first Reserve Forest, and the endemic plants of Pachmarhi), and two on resources and how organisms interact (abiotic resources, and parasitism, commensalism and mutualism).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9cobi-protection",
      name: "Biodiversity and protected areas",
      intuition:
        "When a forest is cut down, it is not only trees that go. The birds that nested in them, the insects on their leaves and the animals that ate those insects all lose their home. Setting aside protected forests keeps the whole web of life safe together.",
      definition:
        "- **Biodiversity** is the **variety of organisms** on the earth, their relationships with each other and with the environment.\n" +
        "- **Flora** means the **plants** of an area; **fauna** means its **animals**.\n" +
        "- **Endemic** species are found only in one particular area. In the **Pachmarhi Biosphere Reserve** (Madhya Pradesh), **sal and wild mango** are endemic flora; **bison, the Indian giant squirrel and the flying squirrel** are endemic fauna.\n" +
        "- **Protected areas:** **national parks**, **wildlife sanctuaries** and **biosphere reserves**.\n" +
        "- **Satpura National Park** in Madhya Pradesh is the **first Reserve Forest of India**. **Project Tiger** began in **1973** to protect tigers.\n" +
        "- The **Red Data Book** keeps a record of all **endangered** animals and plants. A species that no longer exists anywhere is **extinct**.",
      table: {
        columns: ["Protected area", "State", "Known for"],
        rows: [
          { cells: ["Gir National Park", "Gujarat", "Asiatic lion"] },
          { cells: ["Kaziranga National Park", "Assam", "one-horned rhinoceros"] },
          { cells: ["Sunderbans", "West Bengal", "Royal Bengal tiger"] },
          { cells: ["Jim Corbett National Park", "Uttarakhand", "tiger"] },
          { cells: ["Satpura National Park", "Madhya Pradesh", "first Reserve Forest of India"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which national park does the Asiatic lion live?",
        steps: ["The Asiatic lion survives in the wild only in Gir, Gujarat."],
        answer: "Gir National Park (Gujarat)",
      },
      practiceSet: [
        { prompt: "What is the word for the variety of organisms on the earth and their relationships?", answer: "Biodiversity" },
        { prompt: "What is the first Reserve Forest of India?", answer: "Satpura National Park" },
        { prompt: "Which national park is famous for the one-horned rhinoceros?", answer: "Kaziranga (Assam)" },
        { prompt: "What does the word flora mean?", answer: "The plants of an area" },
      ],
      pyqExampleId: "aab0a6a7-81c1-47d6-88dd-fb89df72fe62",
      traps: [
        {
          title: "Flora are plants, fauna are animals",
          body: "Sal and wild mango are flora. Bison and the flying squirrel are fauna. An answer naming animals as flora is wrong.",
        },
        {
          title: "Lions in Gir, rhinos in Kaziranga",
          body: "Gir is the home of the Asiatic lion and Kaziranga of the one-horned rhino. Sunderbans and Ranthambore are known for tigers.",
        },
        {
          title: "Biodiversity and biosphere",
          body: "Biodiversity is the variety of living things. The biosphere is the part of the earth where life exists. They are different words.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cobi-interactions",
      name: "Resources and how organisms interact",
      intuition:
        "A tick on a dog drinks its blood and harms it. An orchid growing on a tall tree just uses the tree for support. A lichen is an alga and a fungus living together, each helping the other. Living things can harm, ignore or help each other.",
      definition:
        "- **Biotic resources** come from **living things** (forests, animals). **Abiotic resources** are **non-living** (soil, water, air, minerals).\n" +
        "- **Exhaustible** resources can run out (coal, petroleum); **inexhaustible** ones cannot (sunlight, air).\n" +
        "- **Parasitism:** one organism **benefits** and the other is **harmed** (a tick or louse on an animal, Cuscuta on a host plant).\n" +
        "- **Commensalism:** one organism **benefits** and the other is **not affected** (an orchid growing on a tree).\n" +
        "- **Mutualism:** **both** organisms **benefit** (an alga and a fungus in a lichen; Rhizobium and pulse plants).",
      table: {
        columns: ["Interaction", "Effect", "Example"],
        rows: [
          { cells: ["Parasitism", "one benefits, the other is harmed", "louse on a human, Cuscuta on a plant"] },
          { cells: ["Commensalism", "one benefits, the other is not affected", "orchid on a tree"] },
          { cells: ["Mutualism", "both benefit", "lichen (alga and fungus)"] },
        ],
      },
      selfCheckExample: {
        prompt: "An alga and a fungus live together in a lichen, and each gains from the other. What is this interaction called?",
        steps: ["Both partners benefit, so it is mutualism."],
        answer: "Mutualism",
      },
      practiceSet: [
        { prompt: "Are soil and water biotic or abiotic resources?", answer: "Abiotic" },
        { prompt: "Name an inexhaustible resource.", answer: "Sunlight (or air)" },
        { prompt: "Cuscuta takes food from the plant it grows on and harms it. What is this interaction?", answer: "Parasitism" },
        { prompt: "Is a forest a biotic or an abiotic resource?", answer: "Biotic" },
      ],
      pyqExampleId: "ef60a47a-28d6-4c99-a3ab-f7c815959bc6",
      traps: [
        {
          title: "Commensalism harms no one",
          body: "In commensalism one partner gains and the other is not affected. If the other is harmed, it is parasitism.",
        },
        {
          title: "Abiotic means non-living",
          body: "A means not and bio means life. Abiotic resources are the non-living ones such as soil, air and water.",
        },
      ],
    },
  ],
};
