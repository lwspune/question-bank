import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_OE_FOOD_NOTE: SubtopicNote = {
  subtopicName: "Food Chains and Webs",
  title: "Food Chains, the Ten Percent Law and Biomagnification",
  oneLineDefinition:
    "A food chain is a series of organisms in which each eats the one before it; each step is a trophic level, only about a tenth of the energy reaches the next level, and harmful chemicals that cannot break down pile up towards the top.",
  whyItMatters:
    "4 questions, one written answer in every paper from 2023 to 2026. The board asked for a grassland food chain and the effect of more organisms at the second level (2023), why numbers fall at higher trophic levels (2024), a chain built from four named organisms with the one holding the most harmful chemicals (2025), and the definitions of food chain and biomagnification (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsoe-chain",
      name: "Trophic levels and a disturbed food chain",
      intuition:
        "A food chain is like a row of dominoes. Push one in the middle, by adding or removing animals at one level, and the levels on both sides feel it.",
      definition:
        "- **Food chain:** a series of organisms, each feeding on the one before it, through which food and energy pass. The arrow points from the one eaten to the eater.\n" +
        "- **Trophic level:** each step of the chain. Producers (green plants) are the first level, herbivores (primary consumers) the second, small carnivores (secondary consumers) the third and large carnivores (tertiary consumers) the fourth.\n" +
        "- Food chains usually have only **three or four steps**, because so little energy is left after that.\n" +
        "- **Food web:** many food chains joined together, because most animals eat more than one kind of food.\n" +
        "- **If one level grows too large**, it eats more of the level below, which falls; the level above has more food and grows for a while; later food runs short and the large level falls too. The balance of the chain is upset.",
      table: {
        columns: ["Trophic level", "Who is there", "Pond example"],
        rows: [
          { cells: ["First", "Producers", "Algae"], pyqExampleId: "9bbdff9a-c967-4c43-9c11-ba36f807fc59", noteAmber: "Board 2023 asked: a grassland food chain and what happens when the second level grows" },
          { cells: ["Second", "Herbivores (primary consumers)", "Small water insects"] },
          { cells: ["Third", "Small carnivores (secondary consumers)", "Small fish"] },
          { cells: ["Fourth", "Large carnivores (tertiary consumers)", "Large fish or a kingfisher"] },
        ],
      },
      practiceSet: [
        { prompt: "Which trophic level do green plants occupy?", answer: "The first" },
        { prompt: "In the chain algae → water insect → small fish → kingfisher, name the secondary consumer.", answer: "The small fish" },
        { prompt: "In a forest chain, the deer are hunted away. What happens to the grass and to the tigers?", answer: "The grass grows more, and the tigers fall in number for want of food" },
      ],
      pyqExampleId: "9bbdff9a-c967-4c43-9c11-ba36f807fc59",
      traps: [
        {
          title: "Arrows pointing the wrong way",
          body: "The arrow shows where the food goes: from the one eaten to the eater, grass → deer, never deer → grass.",
        },
        {
          title: "Only one level named in the effect",
          body: "When a middle level grows, write what happens to the level below AND the level above, and that the chain's balance is upset.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsoe-tenpercent",
      name: "The ten percent law of energy",
      intuition:
        "Every animal spends most of the food it eats just staying alive: breathing, moving, keeping warm. Only a small part becomes its body, and only that part can feed the next animal.",
      definition:
        "- Green plants on land capture only about **1%** of the sunlight that falls on their leaves and turn it into food energy.\n" +
        "- At each step, much energy is **lost as heat** and used for life processes. On average only **10%** of the food eaten becomes the animal's body and reaches the next level.\n" +
        "- So **less and less energy** is left at each higher level, which can support **fewer organisms**.\n" +
        "- The flow of energy is **one way**: it does not return from herbivores to plants or from plants to the sun.",
      formula: {
        label: "Energy passed to the next level",
        latex: "E_{\\text{next}} = \\frac{10}{100} \\times E_{\\text{this level}}",
      },
      authoredExample: {
        prompt: "Sunlight carrying 500000 J falls on the leaves of some plants. How much energy reaches the secondary consumers of the chain?",
        steps: [
          "Plants capture about 1%: 500000 × 1/100 = 5000 J.",
          "Herbivores get 10% of that: 5000 × 10/100 = 500 J.",
          "Secondary consumers get 10% of 500 J: 500 × 10/100 = 50 J.",
        ],
        answer: "About 50 J",
      },
      selfCheckExample: {
        prompt: "The third trophic level of a chain gets 150 kJ of energy. About how much energy was in the producers?",
        steps: [
          "Each level gets a tenth of the one below, so the one below has ten times as much.",
          "Second level: 150 × 10 = 1500 kJ. First level: 1500 × 10 = 15000 kJ.",
        ],
        answer: "About 15000 kJ",
      },
      practiceSet: [
        { prompt: "About what share of the energy at one trophic level reaches the next?", answer: "About 10%" },
        { prompt: "Why are there fewer lions than deer in a forest?", answer: "Lions are at a higher trophic level, where much less energy is available" },
        { prompt: "Why does a food chain seldom have more than four steps?", answer: "Very little energy is left after three or four steps" },
      ],
      pyqExampleId: "277808fb-97c5-4e8a-8787-1308a61f7cd2",
      traps: [
        {
          title: "1% and 10% mixed up",
          body: "1% is what plants catch from sunlight. 10% is what passes from one trophic level to the next.",
        },
        {
          title: "Energy lost said to be destroyed",
          body: "The lost energy goes out as heat and in life processes. Say it is lost to the surroundings, not that it vanishes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsoe-magnify",
      name: "Biomagnification",
      intuition:
        "A frog eats hundreds of insects, and a snake eats many frogs. Each meal carries a little poison that the body cannot get rid of, so the poison adds up at every step.",
      definition:
        "- **Pesticides** and other chemicals sprayed on crops wash into soil and water. Plants take them up with water and minerals, and they enter the food chain.\n" +
        "- These chemicals are **not degradable**, so they are not broken down or passed out.\n" +
        "- **Biomagnification (biological magnification):** the build-up of such chemicals at each higher trophic level of a food chain.\n" +
        "- So the organism at the **top level** carries the **most**. Human beings are at the top of many chains, so we collect the most.",
      table: {
        columns: ["Point", "Lowest level", "Top level"],
        rows: [
          { cells: ["Amount of harmful chemical", "Least", "Most"], pyqExampleId: "953db1b3-3f87-4b56-a1bb-8cdd625bd426", noteAmber: "Board 2025 asked: which organism in a chain holds the most harmful chemicals" },
          { cells: ["Energy available", "Most", "Least"] },
          { cells: ["Number of organisms (usually)", "Most", "Fewest"], pyqExampleId: "3ac8912e-83c8-4600-8eed-4fd2fec32cd7", noteAmber: "Board 2026 asked: define food chain and biomagnification" },
        ],
      },
      practiceSet: [
        { prompt: "In the chain plankton → small fish → large fish → fish-eating bird, which has the highest amount of pesticide?", answer: "The fish-eating bird, at the top level" },
        { prompt: "Name the process by which harmful chemicals build up along a food chain.", answer: "Biomagnification (biological magnification)" },
        { prompt: "Why do pesticides build up in animals instead of being broken down?", answer: "They are non-degradable" },
      ],
      pyqExampleId: "953db1b3-3f87-4b56-a1bb-8cdd625bd426",
      traps: [
        {
          title: "Most poison in the plants",
          body: "The plants take in the chemical first, but they hold the least. The amount grows at each step, so the top consumer has the most.",
        },
        {
          title: "Biomagnification without non-degradable",
          body: "A full definition says the chemicals are non-degradable and that they build up at each higher trophic level. Leave either out and the mark is lost.",
        },
      ],
    },
  ],
};
