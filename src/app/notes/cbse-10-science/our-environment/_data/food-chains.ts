import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_OE_FOOD_CHAINS_NOTE: SubtopicNote = {
  subtopicName: "Food Chains and Webs",
  title: "Food Chains, Energy Flow and Biological Magnification",
  oneLineDefinition:
    "A food chain is a series of organisms each eating the one before it, starting from a producer; only about 10% of the energy at one trophic level reaches the next, so energy flows one way and chains stay short, while non-biodegradable chemicals build up at each step.",
  whyItMatters:
    "56 questions, fifty-one of them from the board papers. Food chains, the 10 per cent law and biological magnification were each asked every year from 2022 to 2026: build a chain, work energy back to the producers, and say why humans carry the most pesticide.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsoe-food-chain",
      name: "Food chains, trophic levels and food webs",
      intuition:
        "Follow a meal backwards: the snake ate a frog, the frog ate a grasshopper, the grasshopper ate grass. Every chain bottoms out in a green plant, because only plants can turn sunlight into food.",
      definition:
        "- A **food chain** is a series of organisms in which each feeds on the one before it: grass \\(\\rightarrow\\) grasshopper \\(\\rightarrow\\) frog \\(\\rightarrow\\) snake \\(\\rightarrow\\) eagle. The arrow points from the eaten to the eater.\n" +
        "- Each step is a **trophic level**. The **first** is always the **producers** (autotrophs), because only they can make food from sunlight by photosynthesis. Then come **primary consumers** (herbivores), **secondary consumers** (small carnivores), **tertiary consumers** (large carnivores).\n" +
        "- Organisms feeding on the same kind of food are at the same level: grass and a tree are both producers; a deer and an elephant are both herbivores.\n" +
        "- A **food web** is a network of interconnected food chains: an organism at a higher level feeds on several kinds of organisms at lower levels.\n" +
        "- A food web is **more stable** than a single chain: if one food source fails, the eater has others.\n" +
        "- **Removing a trophic level** upsets the others. Remove the herbivores and the plants grow unchecked while the carnivores starve; remove the carnivores and the herbivores multiply and overgraze.",
      table: {
        columns: ["Trophic level", "Organisms", "Example"],
        rows: [
          { cells: ["First", "Producers", "Grass, trees, phytoplankton"] },
          { cells: ["Second", "Primary consumers (herbivores)", "Grasshopper, deer, zooplankton"] },
          { cells: ["Third", "Secondary consumers", "Frog, small fish, snake"] },
          { cells: ["Fourth", "Tertiary consumers", "Snake, hawk, lion"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are producers always at the first trophic level?", answer: "Only they can make food from sunlight by photosynthesis; every other organism depends on them" },
        { prompt: "Arrange into a food chain: snake, plants, hawk, rat.", answer: "Plants → rat → snake → hawk" },
        { prompt: "Why is a food web more stable than a food chain?", answer: "Each organism has several food sources, so the loss of one does not starve it" },
        { prompt: "In grass → deer → tiger, what happens if the deer are removed?", answer: "Grass increases; tigers lose their food and decrease" },
      ],
      pyqExampleId: "e3eda295-3766-40a2-8357-25e00cfe481c",
      traps: [
        {
          title: "Chain written out of feeding order",
          body: "Board MCQs list the organisms jumbled. Rearrange from the producer, and check each one really eats the one before it; a group with a missing herbivore or an animal that does not eat the previous one is not a food chain (board 2024 and 2025).",
        },
        {
          title: "Food web lowers stability",
          body: "A food web increases the stability of an ecosystem, because each organism has more than one food source (board 2025 assertion-reason item).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsoe-energy-flow",
      name: "Energy flow and the 10 per cent law",
      intuition:
        "Each animal spends most of the energy it eats on staying alive: moving, breathing, keeping warm. Only about a tenth is stored in its body for the next eater, so after a few steps there is almost nothing left to pass on.",
      definition:
        "- Green plants capture only about **1%** of the sunlight falling on their leaves and convert it into food energy; about **99%** is not converted.\n" +
        "- **10 per cent law**: only about **10%** of the energy at one trophic level is passed to the next. The rest is used in life processes or lost as **heat**.\n" +
        "- **Energy flow is unidirectional**: energy captured by plants does not go back to the sun, and energy passed to herbivores does not come back to plants.\n" +
        "- Because so little reaches the higher levels, food chains generally have only **three or four steps**; the **decrease in energy** at higher levels limits their length.\n" +
        "- The **shorter** the chain, the **more** energy reaches the last consumer: plants \\(\\rightarrow\\) man is more efficient than a four-step chain.\n" +
        "- Each higher level supports **fewer** organisms, so **producers are the most numerous** and the pyramid has a broad base.\n" +
        "- **Calculating**: going **up** a level, divide by 10; going **back down** towards the producers, multiply by 10 for each step.",
      formula: {
        label: "10 per cent law",
        latex: "E_{n+1} = \\dfrac{10}{100} \\times E_{n}",
      },
      authoredExample: {
        prompt: "In the chain plants → insects → frog → snake, the snake receives 8 J. How much energy was present at the producer level?",
        steps: [
          "The snake is at the fourth level, so energy passed three times from the plants.",
          "Going back, multiply by 10 at each step: frog 80 J, insects 800 J, plants 8000 J.",
        ],
        answer: "8000 J",
      },
      selfCheckExample: {
        prompt: "Producers in a chain store 40,000 J. How much energy reaches the secondary consumers?",
        steps: [
          "Primary consumers get 10% of 40,000 J = 4000 J.",
          "Secondary consumers get 10% of 4000 J = 400 J.",
        ],
        answer: "400 J",
      },
      practiceSet: [
        { prompt: "What percentage of the sunlight falling on leaves do plants convert into food energy?", answer: "About 1%" },
        { prompt: "State the 10 per cent law.", answer: "Only about 10% of the energy at one trophic level is passed on to the next" },
        { prompt: "Why do food chains generally have only three or four steps?", answer: "So little energy remains after a few transfers that further levels cannot be supported" },
        { prompt: "Which is more efficient in energy: plants → goat → man, or plants → man?", answer: "Plants → man, because it has fewer steps" },
      ],
      pyqExampleId: "846bc2fd-f7dd-414c-83ee-011e35f8bb0a",
      traps: [
        {
          title: "Counting levels instead of steps",
          body: "From the first level to the third there are two transfers, not three. Count the arrows between the two levels and multiply or divide by 10 that many times.",
        },
        {
          title: "Saying 'energy is lost' for unidirectional flow",
          body: "Unidirectional means energy does not come back to an earlier level. Give the reason in those words: energy passed to herbivores does not return to plants (board 2023 assertion-reason item).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsoe-biomagnification",
      name: "Biological magnification",
      intuition:
        "A pesticide that nothing can break down stays in each animal's body. A frog eats hundreds of insects and keeps all their pesticide; a snake eats many frogs and keeps all of theirs, so the dose grows at every step.",
      definition:
        "- **Biological magnification** is the progressive **accumulation** of harmful **non-biodegradable** chemicals, such as pesticides like **DDT**, at each higher trophic level of a food chain.\n" +
        "- Pesticides and chemical fertilisers sprayed on crops are washed into the **soil and water**, taken up by **plants**, and passed to the animals that eat them.\n" +
        "- They cannot be broken down or excreted, so they stay in the body and their **concentration increases** at each level.\n" +
        "- The **top level** carries the most. **Human beings** occupy the top level in most food chains, so they are affected the most.\n" +
        "- Ordinary **washing** of fruits and vegetables does not remove the chemicals, because they have been absorbed **into** the plant from soil and water.\n" +
        "- CFCs, carbon monoxide and manure are not biomagnified; DDT is.",
      table: {
        columns: ["Trophic level", "Pesticide concentration"],
        rows: [
          { cells: ["Producers", "Lowest"] },
          { cells: ["Herbivores", "Higher"] },
          { cells: ["Carnivores", "Higher still"] },
          { cells: ["Top consumer (often humans)", "Highest"] },
        ],
      },
      practiceSet: [
        { prompt: "What is biological magnification?", answer: "The increase in concentration of non-biodegradable chemicals at each higher trophic level of a food chain" },
        { prompt: "Why are human beings most affected by biological magnification?", answer: "They are at the top of most food chains, where the chemicals are most concentrated" },
        { prompt: "Why does washing vegetables not remove pesticides?", answer: "The pesticides are absorbed into the plants from the soil and water" },
        { prompt: "In plants → rats → snakes → peacock, which has the highest pesticide concentration?", answer: "The peacock, at the top level" },
      ],
      pyqExampleId: "43456a0b-b0ed-44f6-b03b-c1c27602c4db",
      traps: [
        {
          title: "Spraying given as the reason for build-up",
          body: "Spraying explains how the chemicals enter the chain; they build up because they are non-biodegradable. In the 2024 assertion-reason item both statements are true but the reason does not explain.",
        },
        {
          title: "Highest concentration in the producers",
          body: "The producers take the chemicals in first but hold the least; the top consumer holds the most.",
        },
      ],
    },
  ],
};
