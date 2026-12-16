import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_EM_ECOSYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem and Ecological Balance",
  title: "Ecosystem, Food Chain and Ecological Balance",
  oneLineDefinition:
    "An ecosystem is made of biotic and abiotic factors and their interactions; food passes along a food chain from producers to consumers, decomposers clean up, and when one link falls the whole chain is upset.",
  whyItMatters:
    "11 questions, nine of them from board papers. The board asked the level of green plants in a food chain (2019), the apex consumer (2023), the factors affecting the environment (2023), a biotic component to match (2024), a food chain to complete (2025), and in 2026 the paddy-field passage: reorganise its food chain, what happens when the frogs decline, and the natural and manmade factors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2em-foodchain",
      name: "Food chain: producers, consumers and decomposers",
      intuition:
        "Every food chain starts with a green plant that makes its own food. Each animal after it eats the one before it, and when living things die, the decomposers clean up what is left.",
      definition:
        "- An **ecosystem** is formed by **biotic and abiotic factors** and their interactions with each other. Each factor plays a very important role.\n" +
        "- **Producers** are plants. They are **autotrophic**: they make their own food, so they stand at the **first level** of every food chain.\n" +
        "- **Herbivores** such as deer, goats, sheep, cattle, horses and camels feed on the producers.\n" +
        "- **Predators** such as the lion and the tiger prevent the **overpopulation of herbivores**.\n" +
        "- Organisms of filthy places, **termites** and **insects present in dung** look dirty, but they are important: they are **responsible for cleaning the environment**.\n" +
        "- In a food chain the arrow points from the food to the one that eats it. The last consumer, eaten by no other, is the **top (apex) consumer**.",
      table: {
        columns: ["Level", "Who sits there", "Example in a grassland"],
        rows: [
          {
            cells: ["Producer", "Green plants, which make their own food (autotrophic)", "Grass"],
            pyqExampleId: "0d3fa4d3-ea85-4e1b-85da-aedb54ad8fe4",
          },
          { cells: ["Primary consumer", "Herbivore that eats the producer", "Grasshopper"] },
          { cells: ["Secondary consumer", "Eats the herbivore", "Frog"] },
          { cells: ["Tertiary consumer", "Eats the secondary consumer", "Snake"] },
          {
            cells: ["Top (apex) consumer", "Eaten by no other consumer", "Eagle"],
            pyqExampleId: "05fce538-24d8-441d-89c4-e6cb1ed7e0bd",
          },
          {
            cells: ["Decomposers", "Break down dead bodies and waste, cleaning the environment", "Organisms of filthy places, termites, insects in dung"],
            pyqExampleId: "dd035986-bf05-4507-97e8-d8b5a29c8de2",
            noteAmber: "Board 2025 left a box after the eagle: it is the decomposers.",
          },
        ],
        caption: "Read an arrow as 'is eaten by': Grass \\(\\rightarrow\\) Grasshopper means the grasshopper eats the grass.",
      },
      selfCheckExample: {
        prompt: "In the chain Grass \\(\\rightarrow\\) Deer \\(\\rightarrow\\) Lion, name the producer, the herbivore and the predator, and say why the predator matters.",
        steps: [
          "Grass makes its own food, so it is the producer.",
          "The deer eats grass, so it is the herbivore (primary consumer).",
          "The lion eats the deer, so it is the predator.",
          "Predators such as the lion prevent the overpopulation of herbivores.",
        ],
        answer: "Grass is the producer, the deer the herbivore and the lion the predator; the lion keeps the number of deer in check",
      },
      practiceSet: [
        { prompt: "Green plants make their own food. What is this kind of nutrition called?", answer: "Autotrophic" },
        { prompt: "Name two organisms that look dirty but clean the environment.", answer: "Termites and insects present in dung" },
        { prompt: "In Grass \\(\\rightarrow\\) Goat \\(\\rightarrow\\) Tiger, which is the top consumer?", answer: "Tiger" },
        { prompt: "Name three herbivores that feed on producers.", answer: "Any three of deer, goats, sheep, cattle, horses and camels" },
      ],
      pyqExampleId: "b775e062-9ca2-4dbd-9c4f-b192928e5403",
      traps: [
        {
          title: "Starting with an animal",
          body: "A food chain always begins with the producer (a plant or a crop field), never with a grasshopper or any other animal.",
        },
        {
          title: "Arrows pointing backwards",
          body: "The arrow goes from the food to the eater: Frog \\(\\rightarrow\\) Snake, because the snake eats the frog.",
        },
        {
          title: "Leaving out the decomposers",
          body: "When a box is left after the top consumer, it is the decomposers, which break down dead bodies.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2em-balance",
      name: "Ecological balance: when one link breaks",
      intuition:
        "Each member of a food chain keeps the next one in check. Take one link away and the animal it used to eat multiplies, while the animal that used to eat it goes hungry.",
      definition:
        "- **Environmental balance** is maintained by the continuous working of natural cycles: the **water cycle, carbon cycle, nitrogen cycle and oxygen cycle**.\n" +
        "- It is also maintained by the various **food chains** of the ecosystem.\n" +
        "- **The book's paddy field:** paddy fields are attacked by grasshoppers, frogs in the mud feed on the grasshoppers, and snakes feed on their favourite food, the frogs.\n" +
        "- If one consumer suddenly declines, its **prey increases** (nothing eats it) and its **predator decreases** (less food). The plants then suffer from the extra prey.\n" +
        "- Answer such a passage as a chain: the change in each member, then the final effect on the crop or the ecosystem.",
      table: {
        columns: ["If this happens", "What follows"],
        rows: [
          {
            cells: ["Frogs decline suddenly", "Grasshoppers increase (no frogs to eat them); snakes decrease (less food)"],
            pyqExampleId: "ac1c9023-df12-4451-8f58-9c2566426a64",
          },
          { cells: ["Grasshoppers increase", "They eat more paddy plants, so the crop is damaged and its yield falls"] },
          { cells: ["Predators such as the lion and tiger disappear", "Herbivores overpopulate and overuse the plants"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a paddy field all the snakes are killed. What happens to the frogs, the grasshoppers and the paddy crop?",
        steps: [
          "Snakes eat frogs, so with no snakes the frogs increase.",
          "More frogs eat more grasshoppers, so the grasshoppers decrease.",
          "Fewer grasshoppers attack the paddy, so the crop is attacked less.",
        ],
        answer: "Frogs increase, grasshoppers decrease and the paddy crop is attacked less",
      },
      practiceSet: [
        { prompt: "Name two natural cycles that keep the environment in balance.", answer: "Any two of the water, carbon, nitrogen and oxygen cycles" },
        { prompt: "What do predators such as the lion and tiger prevent?", answer: "Overpopulation of herbivores" },
        { prompt: "In Grass \\(\\rightarrow\\) Deer \\(\\rightarrow\\) Tiger, all the tigers are hunted. What happens to the grass?", answer: "The deer increase and eat more grass, so the grass decreases" },
      ],
      pyqExampleId: "9a63346e-9a2d-4153-ab7e-df427a373b1d",
      traps: [
        {
          title: "Stopping at one step",
          body: "In a 'what will be the effect' question write the whole chain: which animal increases, which decreases, and then the final effect on the crop.",
        },
        {
          title: "Forgetting the predator above",
          body: "When frogs fall, snakes also fall because they lose their food. 'Which will decline and which will increase' wants both sides.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2em-factors",
      name: "Environment, ecosystem and the factors affecting the environment",
      intuition:
        "Everything around a living thing, living or not, makes up its environment. An ecosystem is one working part of it, as small as a pond or as large as the Earth.",
      definition:
        "- **Environment:** the physical, chemical and biological factors that affect living organisms in any possible way. In short, it is the condition in the surroundings.\n" +
        "- It has two main types: the **natural environment** (air, atmosphere, water, land, living organisms) and the **artificial environment**, which also affects the natural one directly or indirectly.\n" +
        "- Environment has two basic factors: **biotic** (living) and **abiotic** (non-living). Their interactions are very important.\n" +
        "- **Ecology** is the science of the interactions between biotic and abiotic factors. Its basic functional unit is the **ecosystem**.\n" +
        "- **Ecosystem:** the biotic and abiotic factors occupying a definite geographical area, together with their interactions. A small pond is an ecosystem; the **Earth is the largest ecosystem**.\n" +
        "- **Factors affecting the environment** are **natural** (earthquakes, floods) and **manmade** (deforestation, population explosion, fast industrialisation, unplanned urbanisation, indiscriminate use of natural resources).",
      table: {
        columns: ["Group", "Kind", "Examples from the book"],
        rows: [
          {
            cells: ["Biotic factors", "Living", "Producers (plants), herbivores, predators, decomposers"],
            pyqExampleId: "ba7bf9e3-49b4-40dc-930b-bb6ee2da4169",
          },
          { cells: ["Abiotic: physical factors", "Non-living", "Air, water, vapour, minerals, soil, sunlight"] },
          { cells: ["Abiotic: inorganic substances", "Non-living", "Hydrogen, oxygen, nitrogen, calcium, iron, sodium, potassium"] },
          { cells: ["Abiotic: organic substances", "Non-living", "Proteins, carbohydrates, fats"] },
          { cells: ["Natural factors affecting the environment", "Natural events", "Earthquakes, floods"] },
          {
            cells: ["Manmade factors affecting the environment", "Human activities", "Deforestation, population explosion, fast industrialisation, unplanned urbanisation"],
            pyqExampleId: "f9cd285a-881a-4edf-a43d-41c10a101381",
            noteAmber: "Board 2023 asked the factors affecting the environment: give the natural and manmade factors, and the biotic and abiotic ones.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Define an ecosystem and give the smallest and the largest example the book names.",
        steps: [
          "An ecosystem is the biotic and abiotic factors of a definite geographical area together with their interactions.",
          "The book calls a small pond an ecosystem.",
          "The book calls the Earth the largest ecosystem.",
        ],
        answer: "Biotic and abiotic factors of a definite area with their interactions; a small pond, and the Earth",
      },
      practiceSet: [
        { prompt: "Which science studies the interactions between biotic and abiotic factors?", answer: "Ecology" },
        { prompt: "Name the two main types of environment.", answer: "Natural environment and artificial environment" },
        { prompt: "Sort into biotic and abiotic: frog, sunlight, grass, soil.", answer: "Biotic: frog, grass. Abiotic: sunlight, soil" },
      ],
      pyqExampleId: "decc7c59-3133-4bba-b9e4-d2a88e03f576",
      traps: [
        {
          title: "Calling sunlight or soil biotic",
          body: "Biotic means living. Soil, water and sunlight are abiotic, however much life depends on them.",
        },
        {
          title: "Mixing natural and manmade factors",
          body: "Earthquakes and floods are natural; deforestation and unplanned urbanisation are manmade. Keep each example under its own head.",
        },
      ],
    },
  ],
};
