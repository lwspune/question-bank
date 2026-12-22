import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EE_PYRAMIDS_NOTE: SubtopicNote = {
  subtopicName: "Ecological Pyramids",
  title: "Ecological Pyramids: Number, Biomass, Energy and Their Limits",
  oneLineDefinition:
    "The pyramids of number, biomass and energy, which of them can turn upside down and where, why the energy pyramid never can, and the four limitations of ecological pyramids.",
  whyItMatters:
    "7 questions, all EASY: one from 2025 and six from the 2026 shifts. Four ask which pyramid can be inverted: energy never (21 April Shift II), biomass in the ocean (26 April Shift I), not all pyramids upright (23 April Shift II) and energy always falling up the levels (24 April Shift I). Three ask the limitations, always as a NOT, EXCEPT or pair of statements (2025, 22 April Shift I and 23 April Shift I).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeepy-types",
      name: "Pyramids of number, biomass and energy",
      intuition:
        "Stack the trophic levels like floors of a building, with the producers at the ground floor. Count heads, weigh the bodies or measure the energy on each floor. Heads and weight can sometimes be larger upstairs, so those pyramids can stand on their tip. Energy is lost at every floor, so its pyramid always stands on its base.",
      definition:
        "What a pyramid shows:\n" +
        "- An **ecological pyramid** is a graph of the relationship between organisms of successive trophic levels in terms of **number, biomass or energy**. It shows the trophic structure and function of an ecosystem. **C. Elton (1927)** developed the idea.\n" +
        "- The **base** is always the producers (first trophic level) and the **apex** the top consumer. Every organism of a level is counted in that level.\n" +
        "- In most balanced ecosystems all three pyramids are **upright**.\n\n" +
        "When a pyramid turns over:\n" +
        "- **Number:** inverted for insects living on **a single tree**, small birds eating the insects and parasites on those birds.\n" +
        "- **Biomass:** upright on land (the book's example: grasses 900 kg, mice 100 kg, snakes 50 kg, owls 10 kg) but **inverted in the ocean**, where a small mass of phytoplankton supports a larger mass of consumers.\n" +
        "- **Energy:** **always upright, never inverted**. Only about 10% passes to the next level and much is lost as heat at each step, so energy only falls going up: producers 100%, primary consumers 10%, secondary 1%, tertiary 0.1%.\n" +
        "- In shorter food chains more energy is available at the top than in longer ones.",
      table: {
        columns: ["Pyramid", "Measures per unit area", "Can it be inverted?"],
        rows: [
          {
            cells: ["Number", "Number of individuals at each level", "Yes: a single tree with insects, birds and their parasites"],
            noteAmber: "23 April Shift II asked for the incorrect statement: all pyramids are always upright.",
            pyqExampleId: "59a3f50b-1c78-4f33-8034-87ad6089771c",
          },
          {
            cells: ["Biomass", "Mass of living matter at each level", "Yes: in the ocean"],
            pyqExampleId: "c9b5024d-903f-4123-a19a-a3a7c9b98881",
          },
          {
            cells: ["Energy", "Energy accumulated at each level", "Never: always upright"],
            noteAmber: "24 April Shift I asked for the incorrect statement: energy increases from producers to consumers.",
            pyqExampleId: "96a46f75-dca7-418a-bced-6bc1ff613051",
          },
        ],
      },
      pyqExampleId: "77ebece7-7180-4858-98f7-14a32f69dc04",
      selfCheckExample: {
        prompt: "In a lake at one moment, the phytoplankton weigh 4 g per square metre and the zooplankton above them 21 g per square metre. What shape is the pyramid of biomass, and would the pyramid of energy have the same shape?",
        steps: [
          "The second level holds more biomass than the first, so the biomass pyramid narrows at the base.",
          "Energy always falls from one level to the next because much is lost as heat.",
        ],
        answer: "The biomass pyramid is inverted; the energy pyramid stays upright.",
      },
      practiceSet: [
        { prompt: "Who developed the concept of ecological pyramids, and when?", answer: "C. Elton, in 1927" },
        { prompt: "What does the base of every ecological pyramid represent?", answer: "The producers, the first trophic level" },
        { prompt: "What share of the producers' energy is held by the tertiary consumers?", answer: "0.1%" },
        { prompt: "Which pyramid is inverted when insects on one tree feed small birds that carry parasites?", answer: "The pyramid of numbers" },
      ],
      traps: [
        {
          title: "Not every pyramid is upright",
          body: "Only the **energy** pyramid is always upright. Number and biomass pyramids **can** be inverted, so \"all pyramids are always upright\" is the false statement.",
        },
        {
          title: "Ocean inverts biomass, not energy",
          body: "In the sea it is the pyramid of **biomass** that turns over. The pyramid of energy is never inverted, in water or on land.",
        },
        {
          title: "Energy only decreases",
          body: "Energy passing from producers to consumers **decreases** at every step. A statement that it increases is the one to mark incorrect.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeepy-limitations",
      name: "Limitations of ecological pyramids",
      intuition:
        "A pyramid is a neat drawing of a messy world. It pretends every animal eats from one level only, in a single straight line. Real animals eat across levels, chains tangle into webs, and the decomposers that recycle everything are left out of the drawing altogether.",
      definition:
        "The four limitations:\n" +
        "- It assumes a **simple food chain**, something that almost never exists in nature.\n" +
        "- It does **not accommodate a food web**.\n" +
        "- **Saprophytes are given no place**, even though they play a **vital role** in the ecosystem.\n" +
        "- A species may occupy **more than one trophic level** in the same ecosystem at the same time, which a pyramid cannot show. A sparrow is a primary consumer when it eats seeds and a secondary consumer when it eats insects.\n\n" +
        "Not limitations:\n" +
        "- Showing the relationship between organisms of successive trophic levels is the **purpose** of a pyramid.\n" +
        "- The base standing for the first trophic level is a **feature** of every pyramid.",
      table: {
        columns: ["Statement about pyramids", "Limitation or feature?"],
        rows: [
          {
            cells: ["Assumes a simple food chain that almost never exists", "Limitation"],
            noteAmber: "23 April Shift I paired this with a false reason: saprophytes are left out although they DO play a vital role.",
            pyqExampleId: "60b0e2d1-fc11-4bc0-946b-162197375dc3",
          },
          { cells: ["Does not accommodate a food web", "Limitation"] },
          { cells: ["Gives saprophytes no place", "Limitation"] },
          { cells: ["Cannot place one species on two trophic levels", "Limitation"] },
          {
            cells: ["Shows the relationship between organisms of each trophic level", "Feature, its purpose"],
            pyqExampleId: "aa42ca0b-7cf7-41c0-9a7d-8238bca5aafb",
          },
          { cells: ["Base represents the first trophic level", "Feature"] },
        ],
      },
      pyqExampleId: "7f5af22d-1707-4597-9190-ab9bf907662d",
      selfCheckExample: {
        prompt: "A bear eats berries in one week and fish in the next. Which limitation of ecological pyramids does the bear show?",
        steps: [
          "Eating berries puts the bear among primary consumers.",
          "Eating fish puts it among higher consumers at the same time.",
        ],
        answer: "A species can occupy more than one trophic level at once, and a pyramid cannot show it.",
      },
      practiceSet: [
        { prompt: "Which organisms, though vital, have no place in ecological pyramids?", answer: "Saprophytes" },
        { prompt: "Name the feeding pattern that ecological pyramids cannot accommodate.", answer: "A food web" },
        { prompt: "A sparrow eats seeds and insects. Name its two trophic positions.", answer: "Primary consumer (seeds) and secondary consumer (insects)" },
        { prompt: "What kind of food chain do ecological pyramids assume?", answer: "A simple food chain" },
      ],
      traps: [
        {
          title: "A feature is not a limitation",
          body: "\"Shows the relationship between trophic levels\" and \"the base is the first trophic level\" are what a pyramid **does**. In a NOT or EXCEPT stem they are the answer.",
        },
        {
          title: "Saprophytes are vital, yet left out",
          body: "The limitation is that saprophytes get **no place despite their vital role**. A statement that they are left out because they play no vital role is false.",
        },
      ],
    },
  ],
};
