import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_OE_FOOD_NOTE: SubtopicNote = {
  subtopicName: "Food Chains and Webs",
  title: "Food Chains and Webs",
  oneLineDefinition:
    "A food chain is a series of organisms each eating the one before it; every step is a trophic level, only about a tenth of the energy passes up each step, and chemicals such as DDT become more concentrated at each higher level.",
  whyItMatters:
    "3 questions, all MCQs: the chemical that shows biomagnification (2025), what primary consumers are called (2025) and the trophic level of the tiger (2026). Learn the trophic levels with one food chain, the ten per cent rule and biological magnification.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsoe-levels",
      name: "Trophic levels in a food chain",
      intuition:
        "Climb a food chain like a ladder: plants stand on the first rung, the animals that eat plants on the second, and the hunters of those animals higher up.",
      definition:
        "- **Food chain:** a series of organisms in which each one eats the one before it, for example grass → grasshopper → frog → snake → hawk.\n" +
        "- Each step is a **trophic level**.\n" +
        "- **First:** producers (autotrophs). **Second:** herbivores, the **primary consumers**, which eat only plants (vegetarian). **Third:** small carnivores, the **secondary consumers**. **Fourth:** large carnivores, the **tertiary consumers**.\n" +
        "- Many food chains joined together, where one animal eats several kinds of food, make a **food web**.\n" +
        "- Energy flows **one way**: from the sun to producers and then up the chain. It never comes back to the level below.",
      table: {
        columns: ["Trophic level", "Who is there", "Example in grass → goat → lion"],
        rows: [
          { cells: ["First", "Producers", "Grass"] },
          { cells: ["Second", "Herbivores (primary consumers)", "Goat"] },
          { cells: ["Third", "Carnivores (secondary consumers)", "Lion"] },
        ],
      },
      practiceSet: [
        { prompt: "In grass → grasshopper → frog → snake, at which trophic level is the frog?", answer: "The third trophic level (secondary consumer)" },
        { prompt: "What is a network of joined food chains called?", answer: "A food web" },
        { prompt: "Why is the flow of energy in a food chain called one-way?", answer: "Energy passed up to a higher level never returns to the level below" },
      ],
      pyqExampleId: "9d638f02-3ed6-4525-8ee9-96baf8e501e8",
      traps: [
        {
          title: "Primary consumers as carnivores",
          body: "Primary consumers eat PLANTS: they are herbivores (vegetarian). Carnivores come at the third level and above.",
        },
        {
          title: "Counting the first consumer as level one",
          body: "Level one is the PRODUCER. A herbivore is level two, and an animal that eats herbivores is level three.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsoe-tenth",
      name: "The ten per cent rule of energy",
      intuition:
        "Each animal uses most of the energy in its food just to stay alive, to move, breathe and keep warm. Only a small part is stored in its body for the next eater.",
      definition:
        "- Green plants capture only about **1%** of the sunlight that falls on their leaves.\n" +
        "- At each step up a food chain, on average only about **10%** of the energy passes to the next level. The rest is used up or lost, much of it as heat.\n" +
        "- So a food chain usually has only **three or four** trophic levels: little usable energy is left after that.\n" +
        "- The lower levels have the **most individuals**, and the producers the most of all.",
      formula: {
        label: "Energy passed to the next level",
        latex: "E_{\\text{next}} = \\dfrac{10}{100} \\times E_{\\text{level}}",
      },
      authoredExample: {
        prompt: "The plants in a field store 25,000 J of energy. How much energy reaches the herbivores, and how much the carnivores that eat them?",
        steps: [
          "Herbivores get 10% of 25,000 J: \\(\\dfrac{10}{100} \\times 25000 = 2500\\) J.",
          "Carnivores get 10% of 2,500 J: \\(\\dfrac{10}{100} \\times 2500 = 250\\) J.",
        ],
        answer: "2,500 J to the herbivores and 250 J to the carnivores",
      },
      selfCheckExample: {
        prompt: "A snake in a food chain receives 60 J of energy. How much energy did the level just below it hold?",
        steps: [
          "The snake gets 10% of the level below.",
          "So that level held \\(60 \\times 10 = 600\\) J.",
        ],
        answer: "600 J",
      },
      practiceSet: [
        { prompt: "About what share of the sunlight falling on leaves do plants capture?", answer: "About 1%" },
        { prompt: "Why are food chains usually only three or four steps long?", answer: "So much energy is lost at each step that little is left for a fifth level" },
        { prompt: "If grasshoppers hold 400 J, how much reaches the frogs that eat them?", answer: "40 J (10% of 400 J)" },
      ],
      traps: [
        {
          title: "Half the energy passes on",
          body: "Only about 10% passes to the next level, not half. Most is used for life processes or lost as heat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsoe-magnify",
      name: "Biological magnification",
      intuition:
        "A pesticide sprayed on a crop is a tiny amount in each plant. But a fish eats many small animals, and a bird eats many fish, so the poison piles up and is strongest at the top.",
      definition:
        "- Pesticides and other chemicals used on crops are washed into the soil and water, and are taken up by plants and animals.\n" +
        "- They are **not degradable**, so they are not broken down in the body and get **more concentrated at each higher trophic level**.\n" +
        "- This build-up is **biological magnification**. **DDT** is the usual example.\n" +
        "- Human beings are at the top of most food chains, so the **largest amount** collects in our bodies. That is why food grains, vegetables, fruits and meat may carry pesticide traces.",
      table: {
        columns: ["Level in the chain", "DDT concentration"],
        rows: [
          { cells: ["Water and plants", "Lowest"] },
          { cells: ["Small fish", "Higher"] },
          { cells: ["Fish-eating birds and humans", "Highest"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does DDT build up in organisms instead of being removed?", answer: "It is not degradable, so the body cannot break it down" },
        { prompt: "Which member of a food chain gets the largest dose of a pesticide?", answer: "The one at the top level, often human beings" },
        { prompt: "How does a pesticide sprayed on a field reach a pond's fish?", answer: "It is washed into the water, taken up by plants and small animals, and passes up the chain" },
      ],
      pyqExampleId: "49c04ee9-0b5e-429e-b314-b75ecf49a131",
      traps: [
        {
          title: "CFC for biomagnification",
          body: "CFCs harm the OZONE layer. The chemical that collects up a food chain is the pesticide DDT.",
        },
        {
          title: "Highest at the bottom",
          body: "The concentration is LOWEST in producers and HIGHEST at the top of the chain.",
        },
      ],
    },
  ],
};
