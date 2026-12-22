import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_OE_FOOD_CHAINS_NOTE: SubtopicNote = {
  subtopicName: "Food Chains and Webs",
  title: "Food Chains and Webs",
  oneLineDefinition:
    "A food chain is a series of organisms each eating the one before it; each step is a trophic level, energy moves one way along it with only about a tenth passing on, and harmful chemicals pile up at the top.",
  whyItMatters:
    "6 questions, the most of any page in this chapter. Written answers asked for the flow of energy (2023), the trophic levels of a food chain (2024) and why energy flow is unidirectional (2026). The one-mark items asked the name of branching food chains (2025), the role of microorganisms and the name for pesticide building up in a food chain (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsoe-levels",
      name: "Trophic levels and food webs",
      intuition:
        "Write down who eats whom in a field: grass is eaten by a rabbit, the rabbit by a fox. Each link of that chain is one step, a trophic level. In real life the rabbit is also eaten by an eagle and the grass also by a cow, so the chains branch and cross into a web.",
      definition:
        "- **Food chain:** a series of organisms feeding on one another.\n" +
        "- **Trophic level:** each step or level of the food chain.\n" +
        "- First level: producers (autotrophs). Second: herbivores (primary consumers). Third: small carnivores (secondary consumers). Fourth: larger carnivores (tertiary consumers).\n" +
        "- **Food web:** the network formed by many branching food chains, because one organism is eaten by more than one kind of animal.\n" +
        "- **Decomposers** (bacteria and fungi) break down the dead remains of organisms at every level and return simple substances to the soil.",
      table: {
        columns: ["Trophic level", "Who is there", "Example in Grass → Rabbit → Fox → Lion"],
        rows: [
          { cells: ["First", "Producers (green plants)", "Grass"] },
          { cells: ["Second", "Primary consumers (herbivores)", "Rabbit"] },
          { cells: ["Third", "Secondary consumers (small carnivores)", "Fox"] },
          { cells: ["Fourth", "Tertiary consumers (larger carnivores)", "Lion"] },
          {
            cells: ["Decomposers, at every level", "Bacteria and fungi", "Break down dead grass, rabbit, fox and lion"],
            pyqExampleId: "80ab241f-316b-4c58-9fed-2cc1272a9a57",
            noteAmber: "Board 2026 asked the role of microorganisms in the food chain: decomposers.",
          },
        ],
      },
      practiceSet: [
        { prompt: "In Algae → Water flea → Small fish → Heron, name the secondary consumer.", answer: "Small fish" },
        { prompt: "Which trophic level do green plants always occupy?", answer: "The first trophic level" },
        { prompt: "Why do food chains in nature join up into food webs?", answer: "Most organisms are eaten by more than one kind of animal, so chains branch and link" },
      ],
      pyqExampleId: "4acfee7b-6abc-47fe-8fe6-75b9d2d25050",
      traps: [
        {
          title: "Counting the Sun as a trophic level",
          body: "The Sun gives energy but is not a living member of the chain. The first trophic level is the producers.",
        },
        {
          title: "Putting decomposers at the end of the chain only",
          body: "Decomposers break down the dead remains of every level, not just the top one.",
        },
        {
          title: "A trophic level answer with no example",
          body: "A 'describe the trophic levels' answer earns full marks when each level is named with one organism from a food chain.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsoe-ten-percent",
      name: "Flow of energy and the 10 per cent rule",
      intuition:
        "Energy comes in from the Sun, passes from plant to animal to animal, and most of it is lost as heat at every step. It never comes back. So energy is like water poured down a staircase with a leak on every step: it only flows down, and less reaches each step.",
      definition:
        "- Green plants capture about **1%** of the energy of sunlight falling on their leaves and change it into food energy.\n" +
        "- At each step a great deal of energy is lost as heat, used in digestion and in doing work. On average only about **10%** of the food eaten becomes the eater's body and reaches the next level.\n" +
        "- **Unidirectional flow:** the energy captured by autotrophs does not go back to the Sun, and the energy passed to herbivores does not come back to the autotrophs. It moves forward only.\n" +
        "- Because so little energy is left after a few steps, food chains usually have only three or four trophic levels.",
      formula: {
        label: "Energy reaching the next trophic level",
        latex: "E_{\\text{next}} \\approx \\frac{10}{100} \\times E_{\\text{this level}}",
        symbols: [
          { symbol: "\\(E_{\\text{this level}}\\)", meaning: "food energy at one trophic level" },
          { symbol: "\\(E_{\\text{next}}\\)", meaning: "energy passed on to the level above" },
        ],
      },
      authoredExample: {
        prompt: "200,000 J of sunlight falls on the leaves of wheat plants. In Wheat → Rat → Snake → Hawk, about how much energy reaches the hawk?",
        steps: [
          "Wheat captures about 1%: \\(\\frac{1}{100} \\times 200000 = 2000\\) J.",
          "Rat: \\(\\frac{10}{100} \\times 2000 = 200\\) J.",
          "Snake: \\(\\frac{10}{100} \\times 200 = 20\\) J.",
          "Hawk: \\(\\frac{10}{100} \\times 20 = 2\\) J.",
        ],
        answer: "About 2 J reaches the hawk",
      },
      selfCheckExample: {
        prompt: "A frog gets 150 J of energy from the insects it eats. About how much of it can pass to a snake that eats the frog?",
        steps: [
          "Only about 10% passes on: \\(\\frac{10}{100} \\times 150 = 15\\) J.",
        ],
        answer: "About 15 J",
      },
      practiceSet: [
        { prompt: "The producers of a pond hold 8,000 kJ of food energy. About how much reaches the third trophic level?", answer: "About 80 kJ (8,000 to 800 to 80)" },
        { prompt: "About what share of the sunlight falling on leaves do green plants turn into food energy?", answer: "About 1%" },
        { prompt: "Name the form in which most of the energy is lost at each trophic level.", answer: "Heat" },
      ],
      pyqExampleId: "df995c43-f412-4cc1-938c-391af6b14a52",
      traps: [
        {
          title: "Applying 10% to the plants",
          body: "Plants capture about 1% of the sunlight. The 10% rule starts only when one organism eats another.",
        },
        {
          title: "Saying energy is recycled",
          body: "Nutrients are returned to the soil by decomposers, but energy is not. Energy flows one way and is lost as heat.",
        },
        {
          title: "Explaining 'unidirectional' without both halves",
          body: "Say that energy taken by plants does not go back to the Sun AND that energy passed to herbivores does not come back to plants.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsoe-magnify",
      name: "Biological magnification",
      intuition:
        "A pesticide sprayed on a crop is not broken down. A little of it sits in every plant. An insect eats many plants, a bird eats many insects, so at each step the chemical gets more concentrated. The animal at the top carries the most.",
      definition:
        "- Pesticides and other chemicals used on crops are washed into the soil and water bodies. Plants absorb them from the soil along with water and minerals, and water plants take them up from ponds and lakes.\n" +
        "- They are **not degradable**, so they build up step by step at each trophic level.\n" +
        "- **Biological magnification:** the increase in the concentration of such harmful chemicals at each trophic level of a food chain.\n" +
        "- Human beings are at the top of any food chain, so the most of these chemicals gets into our bodies. Wheat, rice, vegetables, fruits and even meat carry pesticide residues that washing cannot always remove.",
      formula: {
        label: "Where the chemical is highest",
        latex: "\\text{concentration: producer} < \\text{herbivore} < \\text{carnivore} < \\text{top consumer}",
      },
      authoredExample: {
        prompt: "A pesticide is sprayed on a mustard field. In Mustard → Aphid → Ladybird beetle → Sparrow, which organism will carry the highest concentration, and why?",
        steps: [
          "The pesticide is not broken down in the bodies that take it in.",
          "Each animal eats many of the organisms below it, so the chemical builds up at every level.",
          "The sparrow is at the top of this chain.",
        ],
        answer: "The sparrow, because the non-degradable pesticide gets more concentrated at each trophic level",
      },
      selfCheckExample: {
        prompt: "Why do human beings often carry more pesticide in their bodies than the crop plants they eat?",
        steps: [
          "Humans are at the top level of a food chain.",
          "The pesticide builds up at each level and is not broken down.",
        ],
        answer: "Humans are at the top of the food chain, so the chemical reaches them in the highest concentration",
      },
      practiceSet: [
        { prompt: "Why do pesticides build up in food chains instead of disappearing?", answer: "They are not degradable" },
        { prompt: "How do pesticides first enter a food chain?", answer: "They are washed into the soil and water and taken up by plants with water and minerals" },
        { prompt: "In a pond chain, will a big fish or a small water plant carry more of a non-degradable chemical?", answer: "The big fish, which is higher in the chain" },
      ],
      pyqExampleId: "4da8ffa6-4af8-4d76-bbad-156962182e11",
      traps: [
        {
          title: "Thinking the producer holds the most",
          body: "The chemical is sprayed on the plants, but it is most concentrated at the top of the chain, not at the bottom.",
        },
        {
          title: "Calling it a food web",
          body: "A food web is a network of chains. The rise in a chemical's concentration along the chain is biological magnification.",
        },
      ],
    },
  ],
};
