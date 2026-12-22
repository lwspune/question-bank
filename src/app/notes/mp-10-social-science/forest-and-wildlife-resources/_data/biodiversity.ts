import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_FW_BIODIVERSITY_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity and its Depletion",
  title: "Biodiversity, Ecosystems and What Forests Give Us",
  oneLineDefinition:
    "Biodiversity is the huge variety of plants, animals and micro-organisms on the earth, all linked to one another; forests are the primary producers that keep this web of life going.",
  whyItMatters:
    "4 questions, all written answers. The 2024 paper asked what biodiversity is and why it matters to human lives (3 marks), and 2026 asked what biodiversity is (2 marks). 2025 asked for two direct uses of forests, and 2026 asked what an ecosystem is.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxfw-biodiversity",
      name: "Biodiversity and why it matters to us",
      intuition:
        "Think of a tiny bacterium, a lichen on a rock, a banyan tree, an elephant and a blue whale. They look nothing alike, yet each one depends on others. Humans are only one strand in this web, and we cannot live without the rest of it.",
      definition:
        "- **Biodiversity** (biological diversity) is the rich variety of wildlife and cultivated species on the earth. They differ in **form and function** but are closely joined through many **links of interdependence**.\n" +
        "- Humans and all other living beings form one **ecological system**. We are only a part of it and depend on it for our own existence.\n" +
        "- Plants, animals and micro-organisms keep the **air** we breathe, the **water** we drink and the **soil** that grows our food fit for life.\n" +
        "- **Forests** are the **primary producers**: all other living beings depend on them.\n" +
        "- India is one of the world's **richest countries** in biological diversity.\n" +
        "- **Why conserve it:** it keeps our life support systems (water, air and soil) and the **genetic diversity** of plants and animals for better growth and breeding. Farming still depends on traditional crop varieties, and fisheries depend on aquatic biodiversity.",
      authoredExample: {
        prompt: "Explain in points how the food on our plate depends on biodiversity.",
        steps: [
          "The soil that grows our crops is kept fertile by plants, animals and micro-organisms.",
          "Farmers still depend on traditional crop varieties, so the genetic variety of crop plants must be kept.",
          "Fish come from rivers and seas, and fisheries depend on the variety of life in the water.",
        ],
        answer: "Soil, crop varieties and fish all come from a rich variety of living things, so losing biodiversity puts our food at risk",
      },
      selfCheckExample: {
        prompt: "Give two ways in which plants, animals and micro-organisms keep human beings alive.",
        steps: [
          "They keep the air we breathe and the water we drink fit for use.",
          "They keep the soil fit to grow our food.",
        ],
        answer: "They keep air and water clean and the soil fertile",
      },
      practiceSet: [
        { prompt: "What is the full form of the word biodiversity?", answer: "Biological diversity" },
        { prompt: "Why are forests called the primary producers of the ecological system?", answer: "All other living beings depend on them for food and life" },
        { prompt: "Name two things in farming and fishing that depend on biodiversity.", answer: "Traditional crop varieties and fish (aquatic biodiversity)" },
      ],
      pyqExampleId: "d0ad966e-8e02-4a20-81f5-c4e24ae8e7fe",
      traps: [
        {
          title: "Biodiversity as animals only",
          body: "Biodiversity counts plants and micro-organisms too, and cultivated crops as well as wild species. Name all of them in the definition.",
        },
        {
          title: "Leaving out the links",
          body: "A full definition says that living things differ in form and function but depend on one another. A bare list of animals and plants loses that mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxfw-ecosystem",
      name: "What an ecosystem is",
      intuition:
        "A forest is not just trees. It is the trees, the deer, the insects, the fungi on fallen logs, and also the soil, rain, air and sunlight around them, all acting on one another. That whole working unit is an ecosystem.",
      definition:
        "- An **ecosystem** is all the interacting organisms of an area together with the **non-living** parts of their environment.\n" +
        "- **Biotic components:** the living things: plants, animals and micro-organisms.\n" +
        "- **Abiotic components:** the non-living things: air, water, soil, temperature, light, rainfall.\n" +
        "- **Natural ecosystems:** forests, ponds, lakes. **Human-made (artificial) ecosystems:** gardens and crop fields.",
      formula: {
        label: "An ecosystem",
        latex: "\\text{Ecosystem} = \\text{biotic (living) components} + \\text{abiotic (non-living) components}",
      },
      authoredExample: {
        prompt: "Is a garden an ecosystem? Give a reason.",
        steps: [
          "A garden has living things: grass, flowering plants, insects, birds and earthworms.",
          "It also has non-living parts: soil, water, air and sunlight.",
          "The living things act on one another and on these non-living parts.",
        ],
        answer: "Yes. A garden is a human-made ecosystem",
      },
      selfCheckExample: {
        prompt: "Name two biotic and two abiotic components of a forest ecosystem.",
        steps: [
          "Biotic means living: trees and deer (or insects, fungi).",
          "Abiotic means non-living: soil and rainfall (or air, sunlight).",
        ],
        answer: "Biotic: trees, deer. Abiotic: soil, rainfall",
      },
      practiceSet: [
        { prompt: "What are the non-living parts of an ecosystem called?", answer: "Abiotic components" },
        { prompt: "Is a crop field a natural or a human-made ecosystem?", answer: "Human-made (artificial)" },
        { prompt: "Give one example of a natural ecosystem.", answer: "A forest (or a pond, a lake)" },
      ],
      pyqExampleId: "d8dd6123-3dea-4065-840f-65cd0b395661",
      traps: [
        {
          title: "Only the living part",
          body: "An ecosystem is the living things AND their non-living surroundings. A definition that names only plants and animals is half an answer.",
        },
        {
          title: "Calling a crop field natural",
          body: "A crop field is planted and kept by people, so it is human-made, like a garden. Forests, ponds and lakes are natural.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxfw-forest-uses",
      name: "What forests give us: direct and indirect uses",
      intuition:
        "Some gifts of a forest you can carry home: wood, fruit, gum. Others you cannot hold in your hand: clean air, fertile soil, a home for animals. The first kind are direct uses, the second kind indirect.",
      definition:
        "- A **direct use** is something people take out of the forest and use: timber, fuelwood and minor forest produce such as fruits, leaves and gum.\n" +
        "- Forest dwellers and tribal people earn their **livelihood** by collecting and selling minor forest produce.\n" +
        "- An **indirect use** is a service the forest gives: food for all living beings as primary producers, a home for wildlife, and air, water and soil kept fit for life.",
      table: {
        columns: ["Use", "Direct or indirect", "What it means"],
        rows: [
          { cells: ["Timber", "Direct", "Wood for houses and furniture"] },
          { cells: ["Fuelwood", "Direct", "Firewood for cooking in villages"] },
          { cells: ["Minor forest produce", "Direct", "Fruits, leaves and gum that tribal people collect and sell for a living"] },
          { cells: ["Primary producers", "Indirect", "Other living beings depend on forests for food"] },
          { cells: ["Home for wildlife", "Indirect", "Animals and birds live and breed in forests"] },
          { cells: ["Life support", "Indirect", "Plants keep the air, water and soil fit for life"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sort these into direct and indirect uses of forests: firewood, shelter for animals, gum, clean air.",
        steps: [
          "Direct uses are taken out of the forest: firewood and gum.",
          "Indirect uses are services: shelter for animals and clean air.",
        ],
        answer: "Direct: firewood, gum. Indirect: shelter for animals, clean air",
      },
      practiceSet: [
        { prompt: "What is minor forest produce?", answer: "Forest products other than timber, such as fruits, leaves and gum" },
        { prompt: "Give one indirect use of forests.", answer: "They keep the soil, air and water fit for life (or give a home to wildlife)" },
      ],
      pyqExampleId: "3e37411f-c477-4c19-892d-9ea54c564581",
      traps: [
        {
          title: "Indirect uses for a direct question",
          body: "When the paper asks for direct uses, write things taken from the forest (timber, fuelwood, fruits, gum). Clean air and soil are indirect uses.",
        },
      ],
    },
  ],
};
