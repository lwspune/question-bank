import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_OE_FOOD_CHAINS_NOTE: SubtopicNote = {
  subtopicName: "Food Chains and Webs",
  title: "Food Chains, Food Webs and the Flow of Energy",
  oneLineDefinition:
    "Food and energy pass from producers to herbivores to carnivores along a food chain; only about 10% of the energy reaches each next level, and it never flows back.",
  whyItMatters:
    "19 questions, the biggest page in the chapter. Five long answers ask for the flow of energy with a diagram, and four short notes ask for trophic levels or a food chain. The MCQs ask for the top carnivore, the first and second trophic levels, a grassland food chain and the 1% of sunlight that plants capture.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsoe-trophic",
      name: "Food chains, trophic levels and food webs",
      intuition:
        "Who eats whom, in a line: grass is eaten by a grasshopper, which a frog eats, which a snake eats, which an eagle eats. Each step up the line is one trophic level. Real animals eat more than one thing, so the lines cross and knit into a web.",
      definition:
        "- **Food chain:** a series of organisms in which each one feeds on the one before it, so food and energy pass along.\n" +
        "- **Trophic level:** each step of a food chain. **First:** producers. **Second:** herbivores (primary consumers). **Third:** small carnivores (secondary consumers). **Fourth:** large carnivores (tertiary consumers).\n" +
        "- A **top carnivore** (lion, tiger, eagle) eats others and is eaten by none.\n" +
        "- **Food chains by ecosystem:** grassland: grass, grasshopper, frog, snake, eagle; forest: trees, deer, tiger; pond: phytoplankton, insects, fish, crane.\n" +
        "- **Food web:** the network of interlinked food chains in an ecosystem. It makes the ecosystem **stable**: if one food runs short, a consumer can eat another.",
      formula: {
        label: "Trophic levels in order",
        latex: "\\text{Producer} \\rightarrow \\text{Herbivore} \\rightarrow \\text{Small carnivore} \\rightarrow \\text{Large carnivore}",
      },
      authoredExample: {
        prompt: "In the chain Trees → Deer → Tiger, name the trophic level of each and say which is the top carnivore.",
        steps: [
          "Trees make food: producers, first trophic level.",
          "The deer eats plants: herbivore, second trophic level.",
          "The tiger eats the deer and nothing eats it: carnivore, third level, the top carnivore.",
        ],
        answer: "Trees first, deer second, tiger third; the tiger is the top carnivore",
      },
      practiceSet: [
        { prompt: "Which organisms form the first trophic level?", answer: "Producers (green plants)" },
        { prompt: "What is a food web?", answer: "A network of interconnected food chains" },
        { prompt: "Name the primary consumer in Grass → Rabbit → Fox.", answer: "Rabbit" },
      ],
      pyqExampleId: "3cf16219-bfb4-4bcc-9b85-f598b3462bb2",
      traps: [
        {
          title: "Omnivores as the second level",
          body: "The second trophic level is the herbivores, the primary consumers. Omnivores can feed at several levels.",
        },
        {
          title: "Arrows pointing the wrong way",
          body: "Arrows show where the food goes: from the eaten to the eater. Grass → Grasshopper, not the other way.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsoe-energy-flow",
      name: "Flow of energy and the 10 percent law",
      intuition:
        "Energy in a food chain is like money passed down a line where everyone spends nine tenths on their own living and hands on only a tenth. After a few people there is almost nothing left, which is why chains are short.",
      definition:
        "- The **Sun** is the source of all energy. Green plants capture only about **1%** of the sunlight falling on their leaves and store it as food by photosynthesis.\n" +
        "- Energy passes from one trophic level to the next when food is eaten.\n" +
        "- At each level most of the energy is used in life processes and lost as **heat**. Only about **10%** passes to the next level: the **10 percent law**.\n" +
        "- So food chains usually have only **three or four** trophic levels.\n" +
        "- The flow of energy is **unidirectional**: it goes from the Sun to producers to consumers and never comes back.\n" +
        "- **Diagram:** Sun → producers → herbivores → carnivores → top carnivores, with energy lost as heat at each step and the amount shrinking (for example 1000 J → 100 J → 10 J → 1 J).",
      formula: {
        label: "10 percent law",
        latex: "E_{n+1} \\approx \\frac{E_n}{10} \\qquad 1000\\ \\text{J} \\rightarrow 100\\ \\text{J} \\rightarrow 10\\ \\text{J} \\rightarrow 1\\ \\text{J}",
      },
      authoredExample: {
        prompt: "Plants in a field store 20,000 J of energy. How much reaches a snake in Plants → Rat → Snake?",
        steps: [
          "Rat (second level): about 10% of 20,000 J = 2000 J.",
          "Snake (third level): about 10% of 2000 J = 200 J.",
        ],
        answer: "About 200 J",
      },
      practiceSet: [
        { prompt: "What fraction of sunlight falling on leaves do green plants turn into food energy?", answer: "About 1%" },
        { prompt: "Why is the flow of energy called unidirectional?", answer: "It passes from the Sun to producers to consumers and never returns" },
        { prompt: "Why do food chains have only three or four levels?", answer: "Only about 10% of energy passes on at each step, so little is left after a few levels" },
      ],
      pyqExampleId: "46dcaf4e-6eb9-43ec-9ade-c3c780a6d588",
      traps: [
        {
          title: "10% captured from the Sun",
          body: "Plants capture about 1% of sunlight. The 10% is what passes from one trophic level to the next.",
        },
        {
          title: "Energy cycling like nutrients",
          body: "Nutrients are recycled by decomposers. Energy is not: it flows one way and is lost as heat.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsoe-biomagnification",
      name: "Biological magnification",
      intuition:
        "A pesticide that cannot be broken down sticks in every body it enters. A fish eats thousands of tiny animals and keeps all their pesticide; a bird eats many fish and keeps all theirs. So the top of the chain carries the most poison.",
      definition:
        "- **Biological magnification:** the increase in concentration of harmful **non-biodegradable chemicals** (such as **DDT**) at each higher trophic level.\n" +
        "- Pesticides sprayed on crops wash into soil and water, enter plants and aquatic organisms, and so enter the food chain.\n" +
        "- They are not broken down or excreted, so they **build up** in body tissues.\n" +
        "- Each animal eats many organisms of the level below, so the concentration rises step by step.\n" +
        "- **Humans** at the top of many food chains get the **highest** concentration; DDT has even been found in mothers' milk.",
      formula: {
        label: "Where the chemical collects most",
        latex: "\\text{concentration: producers} < \\text{herbivores} < \\text{carnivores} < \\text{top carnivore}",
      },
      authoredExample: {
        prompt: "In Water → Plankton → Small fish → Big fish → Fish-eating bird, which has the most DDT per kilogram, and why?",
        steps: [
          "DDT is not broken down, so it builds up at every step.",
          "Each level eats many of the level below.",
          "The bird, at the top, gathers the most.",
        ],
        answer: "The fish-eating bird, the top of the chain",
      },
      practiceSet: [
        { prompt: "Name a chemical that shows biological magnification.", answer: "DDT (a pesticide)" },
        { prompt: "Which level of a food chain has the most of such a chemical?", answer: "The top level" },
      ],
      pyqExampleId: "8ab65120-a7bf-4ceb-aee8-3fa2c081fd3e",
      traps: [
        {
          title: "Most at the bottom",
          body: "The chemical is most concentrated at the top, the reverse of energy, which is greatest at the bottom.",
        },
      ],
    },
  ],
};
