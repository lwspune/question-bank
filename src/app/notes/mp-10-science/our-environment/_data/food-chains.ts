import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_OE_FOOD_CHAINS_NOTE: SubtopicNote = {
  subtopicName: "Food Chains and Webs",
  title: "Food Chains, Trophic Levels and Energy Flow",
  oneLineDefinition:
    "A food chain is a line of who eats whom, each step of it is a trophic level, and energy enters through the producers and thins out at every step up.",
  whyItMatters:
    "6 questions, set in 2023, 2025 and 2026. The 2023 paper asked for a food chain with every level named, what omnivores are, and an MCQ on what kind of consumer a human is. The 2025 paper asked what happens if every organism of the first trophic level is killed, with a true or false on biological magnification. The 2026 paper asked a blank: all living beings depend on the producers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsoe-levels",
      name: "Food chains, trophic levels and kinds of consumers",
      intuition:
        "Think of a pond. Algae grow in the sunlight, tiny animals graze on the algae, small fish swallow the tiny animals and a kingfisher dives for the fish. Each link in that line is one step, and the step decides what the animal is called.",
      definition:
        "- **Food chain:** a series of organisms where each one eats the one before it, so food passes from one to the next.\n" +
        "- **Trophic level:** each step of a food chain.\n" +
        "- **First level:** producers (green plants and some bacteria), which make food by photosynthesis.\n" +
        "- **Second level:** herbivores, the primary consumers.\n" +
        "- **Third level:** small carnivores, the secondary consumers. **Fourth level:** larger carnivores, the tertiary consumers.\n" +
        "- **Kinds of consumers:** herbivores eat plants (cow, deer); carnivores eat animals (lion, kingfisher); **omnivores** eat both plants and animals (human, crow, bear); parasites live on or in another organism and feed on it (lice, tapeworm).\n" +
        "- **Decomposers** (bacteria and fungi) break down the dead remains of every level into simple substances for the soil.\n" +
        "- **Food web:** most organisms are eaten by two or more kinds of organisms, so chains branch and link into a web.",
      formula: {
        label: "The four trophic levels",
        latex:
          "\\text{Producer} \\rightarrow \\text{Primary consumer} \\rightarrow \\text{Secondary consumer} \\rightarrow \\text{Tertiary consumer}",
      },
      authoredExample: {
        prompt:
          "In a field, grass is eaten by rabbits and by grasshoppers. Frogs eat the grasshoppers. Snakes eat both the frogs and the rabbits. Write two food chains from this web and give the snake's trophic level in each.",
        steps: [
          "Chain 1: Grass → Rabbit → Snake. Grass is first, the rabbit second, so the snake is at the third level.",
          "Chain 2: Grass → Grasshopper → Frog → Snake. Grass first, grasshopper second, frog third, so the snake is at the fourth level.",
          "One animal can sit at different levels in different chains. That is why a web shows the real picture better than one chain.",
        ],
        answer: "Third level in Grass → Rabbit → Snake; fourth level in Grass → Grasshopper → Frog → Snake",
      },
      selfCheckExample: {
        prompt: "A crow eats grain from the fields and also eats earthworms and insects. Is the crow a herbivore, a carnivore or an omnivore?",
        steps: [
          "Grain is plant food; earthworms and insects are animals.",
          "An animal that eats both plants and animals is an omnivore.",
        ],
        answer: "An omnivore",
      },
      practiceSet: [
        { prompt: "Which organisms always form the first trophic level?", answer: "Producers (green plants)" },
        { prompt: "In Grain → Sparrow → Hawk, which organism is the secondary consumer?", answer: "The hawk" },
        { prompt: "What is a food web?", answer: "A network of many food chains linked together, because most organisms are eaten by more than one kind of organism" },
      ],
      pyqExampleId: "2ac683c0-e446-49aa-86e0-6316c8a60a55",
      traps: [
        {
          title: "Calling a human a vegetarian consumer",
          body: "In an ecosystem a human is an omnivore, since people eat both plant and animal food. A choice like vegetarian or carnivorous describes only some people's diet, not the human as a consumer.",
        },
        {
          title: "Arrows drawn from eater to eaten",
          body: "An arrow in a food chain shows where the food goes: from the plant to the herbivore, from the herbivore to the carnivore. Grass → Grasshopper is right; Grasshopper → Grass is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsoe-energy",
      name: "Energy flow and dependence on producers",
      intuition:
        "Energy enters the living world through one door only: the green leaf. Everything else eats its way back to that door. Close it and nobody downstream gets fed, however strong they are.",
      definition:
        "- Green plants capture about **1%** of the sunlight falling on their leaves and turn it into food energy.\n" +
        "- Every consumer depends on the **producers** for its food, **directly** (a herbivore) or **indirectly** (a carnivore eating the herbivore).\n" +
        "- At each step much energy is lost as **heat**, some goes into digestion and work, and only about **10%** reaches the next level.\n" +
        "- So food chains usually have only **three or four** steps, and the lower levels hold the most organisms, the producers most of all.\n" +
        "- The flow of energy is **unidirectional**: energy that reaches the herbivores never goes back to the plants.\n" +
        "- **If every producer were killed:** the herbivores would starve first, then the carnivores that eat them, and energy would stop entering the ecosystem.",
      formula: {
        label: "About 10% passes to each next level",
        latex: "E_{\\text{next level}} \\approx \\frac{10}{100} \\times E_{\\text{this level}}",
      },
      authoredExample: {
        prompt: "The maize plants of a field hold 30,000 kJ of food energy. How much of it reaches an owl in Maize → Mouse → Owl?",
        steps: [
          "Mouse (second level): 10% of 30,000 kJ = 3,000 kJ.",
          "Owl (third level): 10% of 3,000 kJ = 300 kJ.",
        ],
        answer: "About 300 kJ",
      },
      selfCheckExample: {
        prompt: "100,000 J of sunlight falls on the leaves of grass. A goat eats the grass. About how much energy does the goat get?",
        steps: [
          "The grass captures about 1%: 1% of 100,000 J = 1,000 J.",
          "The goat, one step up, gets about 10% of that: 10% of 1,000 J = 100 J.",
        ],
        answer: "About 100 J",
      },
      practiceSet: [
        { prompt: "Which organisms bring the Sun's energy into an ecosystem?", answer: "The producers (green plants)" },
        { prompt: "Why is the flow of energy in an ecosystem called unidirectional?", answer: "Energy passes from producers to consumers and never comes back to the level it left" },
        { prompt: "Why are food chains rarely longer than four steps?", answer: "Only about 10% of the energy passes on at each step, so very little is left after four levels" },
      ],
      pyqExampleId: "6c213a98-44f2-45cd-ba77-facee5a41352",
      traps: [
        {
          title: "Mixing up 1% and 10%",
          body: "Plants capture about 1% of the sunlight on their leaves. The 10% is the share that passes from one trophic level to the next.",
        },
        {
          title: "Saying only the herbivores die",
          body: "Without producers the herbivores die first, but the carnivores die next and the whole ecosystem fails. A full answer follows the loss all the way up the chain.",
        },
        {
          title: "Energy going round like nutrients",
          body: "Decomposers return nutrients to the soil for plants to use again. Energy does not come back: it flows one way and is lost as heat at each step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsoe-magnification",
      name: "Biological magnification",
      intuition:
        "A frog eats hundreds of grasshoppers in its life, and a snake eats many frogs. If every grasshopper carries a speck of a chemical that the body cannot break down or throw out, the specks pile up at every step. The animal at the top ends up carrying the most.",
      definition:
        "- Pesticides and other chemicals sprayed on crops are washed into the soil and water. Plants and water animals take them up, so they **enter the food chain**.\n" +
        "- These chemicals are **not degradable**, so they **build up step by step** at each trophic level.\n" +
        "- Humans are at the top of most food chains, so the **maximum concentration** collects in **our bodies**. This is **biological magnification**.\n" +
        "- That is why wheat, rice, vegetables, fruits and even meat carry pesticide residues, which washing cannot always remove.",
      formula: {
        label: "Where the chemical is most concentrated",
        latex: "\\text{producers} < \\text{herbivores} < \\text{carnivores} < \\text{top of the chain}",
      },
      authoredExample: {
        prompt: "A pesticide is sprayed on a rice field. In Rice plants → Grasshopper → Frog → Snake, which organism carries the highest concentration of it, and why?",
        steps: [
          "The pesticide is not broken down, so it stays in each body that takes it in.",
          "Each animal eats many of the level below and keeps all their pesticide.",
          "So the concentration rises at every step and is highest at the top.",
        ],
        answer: "The snake, at the top of this chain",
      },
      selfCheckExample: {
        prompt: "In Phytoplankton → Zooplankton → Small fish → Big fish, the zooplankton carry 0.04 ppm of DDT. Will the big fish carry more or less DDT than 0.04 ppm?",
        steps: [
          "DDT is not degradable, so it builds up at each higher trophic level.",
          "The big fish is two levels above the zooplankton.",
        ],
        answer: "More than 0.04 ppm",
      },
      practiceSet: [
        { prompt: "Why do pesticides build up in bodies instead of being broken down?", answer: "They are not degradable" },
        { prompt: "Which living being holds the highest concentration of such chemicals in most food chains?", answer: "Human beings, at the top of the chain" },
      ],
      pyqExampleId: "f850e8b3-0f89-4b63-a3af-177a36545e70",
      traps: [
        {
          title: "Most chemical at the bottom",
          body: "Energy is greatest at the producer level, but a non-degradable chemical is the reverse: it is most concentrated at the top of the chain.",
        },
        {
          title: "Marking the book's sentence false",
          body: "The NCERT line is that the maximum concentration of these chemicals collects in our bodies, and this is called biological magnification. A true or false built on that line is true.",
        },
      ],
    },
  ],
};
