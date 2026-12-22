import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EC_DECOMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Decomposition",
  title: "Decomposition",
  oneLineDefinition:
    "Decomposition breaks dead organic matter (detritus) into carbon dioxide, water and nutrients through fragmentation, leaching, catabolism, humification and mineralisation, and returns elements such as phosphorus to the soil.",
  whyItMatters:
    "6 questions, three from Bihar Board papers of 2024 and three from 2026, the most of any page in this chapter. MCQs asked the raw material of decomposition, the name of leaching, the decomposers and the organisms that feed on detritus; short answers asked what humus is and a note on the phosphorus cycle.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbec-detritus",
      name: "Detritus, detritivores and decomposers",
      intuition:
        "Fallen leaves on a forest floor are worked on by two teams. The earthworm team chews the leaves into small bits. The fungus and bacteria team then pours out enzymes, digests the bits outside its cells and soaks up the simple substances that result.",
      definition:
        "- **Detritus** is dead plant remains (leaves, bark, flowers) and dead remains of animals, including faecal matter. It is the starting material of decomposition.\n" +
        "- **Detritivores**, such as the **earthworm**, break detritus into smaller particles. This step is **fragmentation**. The earthworm is called the farmer's friend because it also loosens the soil.\n" +
        "- **Decomposers** are heterotrophs, mainly **fungi and bacteria**. They meet their energy and nutrient needs by degrading dead organic matter, so they are also called **saprotrophs**. They secrete digestive enzymes that break the dead matter into simple inorganic materials, which they then absorb.\n" +
        "- Decomposition turns complex organic matter into inorganic substances such as **carbon dioxide, water and nutrients**.",
      table: {
        columns: ["Group", "What it does", "Examples"],
        rows: [
          { cells: ["Detritivores", "Break detritus into small particles (fragmentation)", "Earthworm"] },
          { cells: ["Decomposers (saprotrophs)", "Secrete enzymes, digest dead matter into inorganic substances and absorb them", "Fungi and bacteria"] },
          { cells: ["Not decomposers", "Algae make their own food; viruses are not free living", "Algae, viruses"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mould grows on a fallen guava and slowly rots it, absorbing the simple substances its enzymes release. Is the mould a detritivore or a decomposer, and what is its other name?",
        steps: [
          "It does not chew the fruit into pieces, so it is not a detritivore.",
          "It secretes enzymes and absorbs the products of the dead matter: it is a decomposer, also called a saprotroph.",
        ],
        answer: "A decomposer, also called a saprotroph",
      },
      practiceSet: [
        { prompt: "Name the detritivore that NCERT calls the farmer's friend.", answer: "The earthworm" },
        { prompt: "Which two groups of organisms are the main decomposers?", answer: "Fungi and bacteria" },
        { prompt: "Name the inorganic substances decomposition releases.", answer: "Carbon dioxide, water and nutrients" },
      ],
      pyqExampleId: "57ff4d37-daa4-4de6-ac6e-aa5737708214",
      traps: [
        {
          title: "Detritus goes in, humus comes out",
          body: "Detritus is the dead matter that decomposition starts with. Humus is made during decomposition, so it is a product, not the raw material.",
        },
        {
          title: "Algae and viruses are not decomposers",
          body: "Algae are producers and viruses cannot live on their own. When an MCQ offers fungi with algae or with viruses, the decomposer pair is fungi and bacteria.",
        },
        {
          title: "Chewing is not digesting",
          body: "Detritivores such as the earthworm only cut detritus into smaller bits. The organisms that digest dead matter with their enzymes and live on it are the decomposers, the saprotrophs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbec-steps",
      name: "The five steps of decomposition and humus",
      intuition:
        "Think of a compost pit. The leaves are first torn up, rain washes the dissolved salts down, microbes digest what remains, a dark crumbly layer builds up, and over months that layer slowly gives its nutrients back to the soil.",
      definition:
        "- The steps are **fragmentation, leaching, catabolism, humification and mineralisation**. The first three act on the detritus **at the same time**; humification and mineralisation happen in the soil.\n" +
        "- **Leaching**: water-soluble inorganic nutrients go down into the soil horizon and are precipitated as **unavailable salts**.\n" +
        "- **Catabolism**: bacterial and fungal enzymes degrade detritus into simpler inorganic substances.\n" +
        "- **Humification** builds up **humus**, a **dark coloured, amorphous** substance that is **highly resistant to microbial action** and decomposes extremely slowly. Being **colloidal**, it serves as a **reservoir of nutrients**.\n" +
        "- **Mineralisation**: some microbes degrade humus further and release inorganic nutrients.\n" +
        "- Decomposition largely **needs oxygen**. It is **slower** when detritus is rich in **lignin and chitin**, and **quicker** when it is rich in nitrogen and water-soluble substances such as sugars. **Warm and moist** conditions favour it; **low temperature** and **anaerobiosis** (lack of oxygen) slow it down.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Fragmentation", "Detritivores break detritus into smaller particles"] },
          { cells: ["Leaching", "Soluble inorganic nutrients sink into the soil as unavailable salts"] },
          { cells: ["Catabolism", "Bacterial and fungal enzymes turn detritus into simpler inorganic substances"] },
          { cells: ["Humification", "Humus, dark and colloidal, builds up"] },
          { cells: ["Mineralisation", "Microbes break down humus and release inorganic nutrients"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pine needles, rich in lignin, lie on the cold floor of a Himalayan forest, while moist rice straw lies in a warm field in Bihar. Which will decompose faster, and why?",
        steps: [
          "Lignin slows decomposition, and low temperature also slows it.",
          "The rice straw is in warm, moist conditions that favour microbes.",
        ],
        answer: "The rice straw; warmth and moisture speed decomposition, while lignin and cold slow it",
      },
      practiceSet: [
        { prompt: "List the five steps of decomposition in order.", answer: "Fragmentation, leaching, catabolism, humification and mineralisation" },
        { prompt: "Which step releases inorganic nutrients from humus?", answer: "Mineralisation" },
        { prompt: "Name two substances whose presence in detritus slows decomposition.", answer: "Lignin and chitin" },
      ],
      pyqExampleId: "a16d7f06-6e06-4835-b8b1-3ce2dd7b8245",
      traps: [
        {
          title: "Leaching makes nutrients unavailable",
          body: "Leaching carries dissolved nutrients down into the soil, where they are precipitated as salts plants cannot use. It is not the step that feeds plants.",
        },
        {
          title: "Catabolism acts on detritus, mineralisation on humus",
          body: "In catabolism enzymes digest the detritus itself. Mineralisation comes last and releases nutrients from humus.",
        },
        {
          title: "The decomposition cycle diagram carries marks",
          body: "A long answer on decomposition often asks for a diagram. Draw the cycle with detritus at the top, arrows through fragmentation, leaching and catabolism to humus, and mineralisation back to inorganic nutrients in the soil, each arrow labelled.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbec-phosphorus",
      name: "The phosphorus cycle: a sedimentary cycle",
      intuition:
        "Phosphorus never floats about in the air. It sits locked in rock, trickles into the soil as the rock wears away, passes from plant to animal, and goes back to the soil when bacteria break down dung and dead bodies.",
      definition:
        "- Phosphorus is part of **biological membranes, nucleic acids** and the cell's energy carrier **ATP**. Many animals also need it in large amounts for **shells, bones and teeth**.\n" +
        "- Its natural **reservoir is rock**, which holds phosphorus as **phosphates**.\n" +
        "- When rocks are **weathered**, minute amounts of phosphate dissolve in the soil solution and are **absorbed by plant roots**.\n" +
        "- **Herbivores** and other animals get phosphorus from plants.\n" +
        "- Waste products and dead organisms are decomposed by **phosphate-solubilising bacteria**, which release phosphorus back to the soil.\n" +
        "- Unlike carbon, there is **no respiratory release** of phosphorus into the atmosphere. The reservoir of the carbon cycle is the atmosphere or the hydrosphere (a **gaseous** cycle); the reservoir of the phosphorus cycle is the earth's crust (a **sedimentary** cycle).\n" +
        "- Nutrient cycling is not a separate section of the present NCERT chapter (only its summary names the two types), but Bihar Board asked the phosphorus cycle as a short note in 2024.",
      table: {
        columns: ["Feature", "Carbon cycle", "Phosphorus cycle"],
        rows: [
          { cells: ["Type", "Gaseous", "Sedimentary"] },
          { cells: ["Reservoir", "Atmosphere or hydrosphere", "Rock in the earth's crust"] },
          { cells: ["Release by respiration", "Yes, as carbon dioxide", "None"] },
          { cells: ["How plants take it in", "As carbon dioxide from the air", "As dissolved phosphate through the roots"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the phosphorus cycle called a sedimentary cycle?",
        steps: [
          "Its reservoir is rock in the earth's crust, not the air.",
          "Phosphorus has no gaseous form released by respiration, so it moves only through rock, soil, water and organisms.",
        ],
        answer: "Because its reservoir is rock in the earth's crust and it has no gaseous exchange with the atmosphere",
      },
      practiceSet: [
        { prompt: "Name the bacteria that return phosphorus from dead organisms to the soil.", answer: "Phosphate-solubilising bacteria" },
        { prompt: "In what form is phosphorus stored in rock?", answer: "As phosphates" },
        { prompt: "Name two body parts of animals that need large amounts of phosphorus.", answer: "Bones and teeth (also shells)" },
      ],
      pyqExampleId: "53ee73ef-7682-4743-984f-8613dd5957ab",
      traps: [
        {
          title: "Phosphorus has no air stage",
          body: "Do not draw an arrow from organisms to the atmosphere in the phosphorus cycle. There is no respiratory release of phosphorus; that arrow belongs to the carbon cycle.",
        },
        {
          title: "Primary immunity is from another chapter",
          body: "The 2024 note paired the phosphorus cycle with primary immunity, from Human Health and Disease. The first meeting with a pathogen gives a slow, weak primary response; memory cells then give a fast, strong secondary response on the next meeting.",
        },
      ],
    },
  ],
};
