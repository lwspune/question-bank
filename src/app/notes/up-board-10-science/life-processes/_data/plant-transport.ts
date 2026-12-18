import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LP_PLANT_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Plants",
  title: "Transportation in Plants",
  oneLineDefinition:
    "Xylem carries water and minerals up from the roots, pushed by root pressure and pulled by transpiration; phloem carries food from the leaves to every part, using energy.",
  whyItMatters:
    "7 questions. Four MCQs ask what xylem carries or where water is lost (2025, 2026). The written ones are transport in plants with its importance (2025), and notes on water transport and on phloem (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utslp-xylem",
      name: "Water transport: xylem and transpiration",
      intuition:
        "Water climbs a tall tree with no pump. At night the roots push it up a little; by day the leaves pull it up, because every drop that evaporates from a leaf drags the water column behind it upward.",
      definition:
        "- **Xylem** carries water and minerals from the roots to the leaves. Its vessels and tracheids in root, stem and leaves are joined into one continuous set of channels.\n" +
        "- **Root pressure:** root cells take up ions from the soil, so water follows into the root. This pushes a column of water up. It matters most at **night**.\n" +
        "- **Transpiration:** loss of water as vapour from the aerial parts, mainly through the **stomata** of leaves. The water lost is replaced from the xylem, which creates a **suction (transpiration pull)** that draws water up. It matters most by **day**, when the stomata are open.\n" +
        "- **Importance of transpiration:** it helps absorb and lift water and minerals, and it cools the plant.",
      table: {
        columns: ["Force", "How it works", "Main time"],
        rows: [
          { cells: ["Root pressure", "Ions taken up by roots draw water in and push it up", "Night"] },
          { cells: ["Transpiration pull", "Evaporation from leaves sucks water up the xylem", "Day"] },
        ],
      },
      practiceSet: [
        { prompt: "Which tissue carries water in plants?", answer: "Xylem" },
        { prompt: "Through which openings do plants lose most of their water?", answer: "Stomata" },
        { prompt: "Which force moves water up at night?", answer: "Root pressure" },
      ],
      pyqExampleId: "7e308acd-915c-4c1f-b397-5fc832026d2f",
      traps: [
        {
          title: "Xylem and phloem swapped",
          body: "XYLEM carries WATER and minerals, upward. PHLOEM carries FOOD, both ways. The MCQs offer \"transport of food\" as a trap for xylem.",
        },
        {
          title: "Transpiration as a loss only",
          body: "Transpiration loses water, but its pull is what lifts water to the leaves. Give its importance, not just its definition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-phloem",
      name: "Food transport: phloem",
      intuition:
        "Leaves make sugar, but roots, fruits and buds need it too. Phloem is a two-way delivery service that pushes the sugar to wherever it is wanted, and unlike xylem it spends energy to do it.",
      definition:
        "- **Phloem** is made of sieve tubes, companion cells, phloem parenchyma and phloem fibres.\n" +
        "- **Translocation:** phloem carries the soluble products of photosynthesis (mainly **sucrose**), amino acids and other substances from the leaves to all other parts, **upward and downward**, through the sieve tubes with the help of companion cells.\n" +
        "- It is an **active process**: sucrose is loaded into the phloem using energy from ATP. This raises the osmotic pressure, water enters, and the pressure moves the food to parts with lower pressure.\n" +
        "- So food goes where it is needed: in spring, sugar stored in roots or stems is sent to the buds.",
      table: {
        columns: ["Feature", "Xylem", "Phloem"],
        rows: [
          { cells: ["Carries", "Water and minerals", "Food (sucrose), amino acids"] },
          { cells: ["Direction", "Upward only", "Upward and downward"] },
          { cells: ["Energy", "No energy from ATP needed", "Uses energy from ATP"] },
        ],
      },
      practiceSet: [
        { prompt: "What is translocation?", answer: "The transport of soluble food made in the leaves to other parts through phloem" },
        { prompt: "In which form is food mainly carried in phloem?", answer: "Sucrose" },
        { prompt: "Name the two main kinds of cells in phloem that carry food.", answer: "Sieve tubes and companion cells" },
      ],
      pyqExampleId: "e3fb5ed4-5997-432b-9d20-1e7cc202b0d8",
      traps: [
        {
          title: "Phloem moving one way",
          body: "Food in phloem moves both up and down, to wherever it is needed. Only xylem is one-way.",
        },
        {
          title: "Forgetting the energy",
          body: "Translocation uses energy from ATP. Saying it happens by evaporation, like water transport, is wrong.",
        },
      ],
    },
  ],
};
