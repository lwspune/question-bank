import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EE_ENERGY_FLOW_NOTE: SubtopicNote = {
  subtopicName: "Energy Flow",
  title: "Energy Flow: Food Chains, Solar Input and the 10% Law",
  oneLineDefinition:
    "Trophic levels and who sits on each, the grazing and detritus food chains, how little sunlight plants capture, the productivity of land and ocean, and Lindeman's 10% law worked on a food chain.",
  whyItMatters:
    "8 questions, all EASY: one from 2025 and the rest from the 2026 shifts. Four ask who eats what: the detritus food chain and its start (2025 and 25 April Shift I), omnivores (24 April Shift II) and the trophic level (22 April Shift II). Three ask about the energy coming in: NPP as GPP minus respiration (24 April Shift II), the land share of the biosphere's NPP (22 April Shift II) and a set of true statements on one way flow and PAR (10 May Shift I). One is a 10% law sum on grass, deer and leopard (21 April Shift I).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeeen-food-chains",
      name: "Trophic levels and food chains",
      intuition:
        "Follow a mouthful of food back to its start and you always reach a plant or something dead. The plant starts the grazing chain; the dead leaf or body starts the detritus chain. An animal's step count from the start is its trophic level, and an animal that eats from two steps at once is an omnivore.",
      definition:
        "Trophic levels:\n" +
        "- Every organism takes a place in the community by the **source and method of obtaining its food**. That place in the food chain is its **trophic level**.\n" +
        "- **First level:** producers (phytoplankton, grass, trees). **Second:** herbivores or primary consumers (zooplankton, grasshopper, cow). **Third:** carnivores or secondary consumers (birds, fish, wolf). **Fourth:** top carnivores (man, lion).\n\n" +
        "Food chains:\n" +
        "- A food chain is always **straight** and usually has **four or five** trophic levels. There are three types: **grazing, detritus and parasitic**.\n" +
        "- The **grazing food chain** starts with living producers: grass, deer, leopard.\n" +
        "- The **detritus food chain** starts with **dead organic matter**. Its decomposers, mainly **fungi and bacteria**, are **saprotrophs** (saprobes): they secrete enzymes, break dead matter into simple inorganic materials and absorb them.\n" +
        "- The death of an organism begins the detritus chain, and the detritus chain may join the grazing chain at some levels.\n" +
        "- **Omnivores** (cockroach, crow, bear, man) eat both producers and consumers. Such links join food chains into a **food web**, which keeps the ecosystem stable.",
      table: {
        columns: ["Group", "Feeds on", "Examples"],
        rows: [
          { cells: ["Herbivores (primary consumers)", "Producers", "Grasshopper, aphids, parrot, sheep, goat; molluscs in water"] },
          { cells: ["Carnivores (secondary consumers)", "Herbivores", "Birds, fish, wolf"] },
          { cells: ["Omnivores", "Producers as well as consumers", "Cockroach, crow, bear, man"] },
          {
            cells: ["Decomposers (saprotrophs)", "Dead organic matter, digested by their enzymes", "Fungi and bacteria"],
            noteAmber: "25 April Shift I asked in which food chain saprotrophs matter most: the detritus food chain.",
            pyqExampleId: "af40f442-47f1-48bf-b7ed-a0feae546717",
          },
          {
            cells: ["Detritivores", "Detritus, broken into fragments", "Earthworm"],
            pyqExampleId: "bc6066f8-4337-44e6-b010-c30939490883",
          },
        ],
      },
      pyqExampleId: "2b702762-147a-4b2e-abed-f2631772740f",
      selfCheckExample: {
        prompt: "In a pond, small fish eat zooplankton, and the zooplankton eat phytoplankton. A heron eats the small fish. Give the trophic level of the heron.",
        steps: [
          "Phytoplankton make food: first trophic level.",
          "Zooplankton eat them: second. Small fish eat zooplankton: third.",
          "The heron eats the small fish, one step higher.",
        ],
        answer: "Fourth trophic level.",
      },
      practiceSet: [
        { prompt: "Name the three types of food chain.", answer: "Grazing, detritus and parasitic" },
        { prompt: "Which event begins a detritus food chain?", answer: "The death of an organism" },
        { prompt: "To which trophic level does a grasshopper belong?", answer: "The second (primary consumer)" },
        { prompt: "What do saprotrophs do with dead organic matter?", answer: "Secrete enzymes that break it into simple inorganic materials, which they absorb" },
      ],
      traps: [
        {
          title: "Detritus means dead, not living",
          body: "The detritus food chain begins with **dead organic matter**. Living plants begin the grazing chain, and soil bacteria are decomposers inside the detritus chain, not its starting point.",
        },
        {
          title: "Detritivores are not omnivores",
          body: "An animal that eats **both producers and consumers** is an **omnivore**. A detritivore eats detritus, so it does not fit a stem about eating plants and animals.",
        },
        {
          title: "Trophic level, not niche or sere",
          body: "The place an organism takes by **how it gets its food** is its **trophic level**. Sere is a word from succession, so it never fits this stem.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeeen-solar-input",
      name: "Solar input, one way flow and the productivity figures",
      intuition:
        "Sunlight pours onto the earth, but plants catch only a sliver of the useful part. That small catch feeds every living thing. Energy enters once, moves upward through the eaters, and leaks away as heat at each step. It never comes back to be used again, unlike carbon or phosphorus.",
      definition:
        "Energy into the ecosystem:\n" +
        "- The **sun** is the only source of energy for all ecosystems except the **deep sea** ones.\n" +
        "- Less than half of the incident solar radiation is **photosynthetically active radiation (PAR)**, and plants capture only **2 to 10% of the PAR**.\n" +
        "- Autotrophs need a **constant supply** of solar energy to make the molecules they require. On land the main producers are **herbaceous and woody plants**; in water they are **phytoplankton and algae**.\n\n" +
        "One way flow:\n" +
        "- Energy goes from the sun to producers and then to consumers: it is **unidirectional**. The direction **cannot be reversed**, and energy can be **used only once**.\n\n" +
        "Productivity:\n" +
        "- **Net primary productivity** is **gross primary productivity minus respiratory losses**. Gross primary productivity alone is the rate of making organic matter in photosynthesis.\n" +
        "- The table gives the book's figures for the whole biosphere, in dry weight of organic matter each year.",
      table: {
        columns: ["Quantity", "Value"],
        rows: [
          { cells: ["Share of incident sunlight that is PAR", "Less than 50%"] },
          {
            cells: ["Share of PAR captured by plants", "2 to 10%"],
            noteAmber: "10 May Shift I set this with four other statements; the true ones were one use of energy, a constant solar supply and the 2 to 10% capture.",
            pyqExampleId: "f179b4cb-7e13-4f90-8998-cef15ef7e910",
          },
          { cells: ["Annual NPP of the whole biosphere", "About 170 billion tons"] },
          { cells: ["Annual NPP of the oceans", "Only about 55 billion tons"] },
          {
            cells: ["Annual NPP of land based ecosystems", "The rest, about 115 billion tons"],
            pyqExampleId: "79a786a1-b4c5-43cc-8a49-c672034db928",
          },
        ],
      },
      pyqExampleId: "d7c9c06d-221d-4a73-ba1f-f1f8707af16d",
      selfCheckExample: {
        prompt: "Phosphorus taken up by a plant can return to the soil and be taken up again. Can the energy fixed by the same plant be used again by it after the plant is eaten? Explain.",
        steps: [
          "Energy moves one way, from producers to consumers.",
          "At each step it is used and lost as heat, so the direction cannot be reversed.",
        ],
        answer: "No. Energy is used only once and flows one way, while nutrients like phosphorus cycle.",
      },
      practiceSet: [
        { prompt: "What share of incident solar radiation is photosynthetically active?", answer: "Less than 50%" },
        { prompt: "Which ecosystems do not depend on the sun for energy?", answer: "Deep sea ecosystems" },
        { prompt: "Name the main producers of an aquatic ecosystem.", answer: "Phytoplankton and algae" },
        { prompt: "Name the main producers of a terrestrial ecosystem.", answer: "Herbaceous and woody plants" },
      ],
      traps: [
        {
          title: "Woody plants are land producers",
          body: "Herbaceous and woody plants are the main producers **on land**. In water they are **phytoplankton and algae**, so a statement giving woody plants for an aquatic ecosystem is false.",
        },
        {
          title: "Energy flow is never reversed",
          body: "A statement that the direction of energy flow **can be reversed** is false. Nutrients cycle; energy does not.",
        },
        {
          title: "NPP is the net figure",
          body: "\"Rate of production of organic matter during photosynthesis\" defines **GPP**. NPP is **GPP minus respiratory losses**, and \"assimilation of food energy by consumers\" is secondary productivity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbeeen-ten-percent",
      name: "Lindeman's 10% law",
      intuition:
        "Each eater keeps only about a tenth of the energy in its food as body energy; the rest is used up and lost as heat. So every step up a food chain divides the energy by ten. Two steps leave a hundredth, three steps a thousandth. That is why chains rarely go beyond four or five levels.",
      definition:
        "The law:\n" +
        "- Stated by **R. Lindeman (1942)**: only **10% of the energy** is passed to each trophic level as net energy from the level before. The rest is lost to the environment, mostly as **heat**.\n" +
        "- The energy available therefore **falls** at every successive trophic level, which **limits the number of trophic levels**.\n" +
        "- Beyond the secondary carnivores so little energy is left that no tertiary carnivore lives on secondary carnivores alone, so chains interlink into food webs.\n\n" +
        "Counting the steps:\n" +
        "- Producers are level 1. Energy reaching level n has made **n minus 1** transfers.\n" +
        "- So level 2 gets 10%, level 3 gets 1% and level 4 gets 0.1% of what the producers fixed.",
      formula: {
        label: "Energy reaching trophic level n",
        latex: "E_n = E_1 \\times (0.1)^{\\,n-1}",
        symbols: [
          { symbol: "\\(E_1\\)", meaning: "energy fixed by the producers (first trophic level)" },
          { symbol: "\\(n\\)", meaning: "the trophic level being asked about" },
          { symbol: "\\(E_n\\)", meaning: "energy that reaches that level" },
        ],
      },
      authoredExample: {
        prompt: "In a field, grass fixes 50,000 J. Grasshoppers eat the grass, frogs eat the grasshoppers and snakes eat the frogs. How much energy reaches the snakes?",
        steps: [
          "Grass is level 1, grasshopper 2, frog 3, snake 4, so n = 4.",
          "\\(E_4 = 50000 \\times (0.1)^{3}\\)",
          "\\(E_4 = 50000 \\times 0.001 = 50\\) J",
        ],
        answer: "50 J reaches the snakes, 0.1% of what the grass fixed.",
      },
      pyqExampleId: "66592bba-9cbf-4169-a0c3-f4cfa9c559a7",
      selfCheckExample: {
        prompt: "A hawk at the fourth trophic level receives 6 J. How much energy did the producers of its food chain fix?",
        steps: [
          "\\(E_4 = E_1 \\times (0.1)^{3} = E_1 \\times 0.001\\)",
          "\\(E_1 = 6 \\div 0.001 = 6000\\) J",
        ],
        answer: "6000 J.",
      },
      practiceSet: [
        { prompt: "Producers in a pond fix 2000 J. How much reaches the herbivores?", answer: "200 J" },
        { prompt: "A secondary consumer receives 30 J. How much did the herbivores below it hold?", answer: "300 J" },
        { prompt: "Who gave the 10% law, and in which year?", answer: "R. Lindeman, in 1942" },
        { prompt: "In what form is most of the energy lost at each trophic level?", answer: "As heat" },
      ],
      traps: [
        {
          title: "Count the transfers, not the organisms",
          body: "A chain of three organisms has **two** transfers, so the top gets **1%** of the producers. Stopping after one step gives the herbivore's share, the option a hurried student picks.",
        },
        {
          title: "Shorter chains keep more energy",
          body: "Every extra level divides the energy by ten again, so **more energy** is available at the top of a **short** chain than of a long one.",
        },
      ],
    },
  ],
};
