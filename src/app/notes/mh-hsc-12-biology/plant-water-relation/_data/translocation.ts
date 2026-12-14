import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_TRANSLOCATION_NOTE: SubtopicNote = {
  subtopicName: "Translocation of Water",
  title: "Translocation of Water: Root Pressure, Capillarity and Cohesion-Tension",
  oneLineDefinition:
    "Ascent of sap through the xylem and the three theories that explain it, root pressure, capillarity and the cohesion-tension (transpiration pull) theory, with their limitations.",
  whyItMatters:
    "Nine questions, two from the 2024 board paper: the height root pressure can lift water (10 to 20 m) and the limitations of the root pressure theory.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-root-pressure",
      name: "Root pressure theory",
      intuition:
        "Cut a potted plant's stem and sap oozes from the stump: the root is pushing. But that push can lift water only 10 to 20 metres, and trees are taller.",
      definition:
        "**Ascent of sap** is the upward transport of water with dissolved minerals from root to aerial parts against gravity, through the **xylem** (tracheids and vessels). The **ringing experiment** proves xylem is the path.\n\n" +
        "**Root pressure theory (vital theory)**, proposed by **J. Priestley**; the term root pressure is from **S. Hales**:\n" +
        "- Continuous absorption builds a **hydrostatic pressure** in the living cortical cells of the root, which forces water into the xylem and up.\n" +
        "- Proof: sap **exudes** from the cut stump of a potted plant (measured with a manometer).\n" +
        "- Value **+1 to +2 bars**, enough to raise water **10 to 20 metres**.\n\n" +
        "**Limitations:**\n" +
        "- Not applicable to plants **taller than 20 m**.\n" +
        "- Ascent of sap occurs even **without roots**.\n" +
        "- Root pressure is nearly **zero in tall gymnosperms**.\n" +
        "- **No root pressure** develops in **actively transpiring** plants; their xylem sap is under **tension** (negative pressure).",
      table: {
        columns: ["Point", "Detail"],
        rows: [
          { cells: ["Value", "+1 to +2 bars"] },
          { cells: ["Height reached", "10 to 20 m"] },
          { cells: ["Fails in", "Plants taller than 20 m"], pyqExampleId: "cc102193-ede4-48d1-9fa0-47299725bdb7" },
          { cells: ["Negative (no) root pressure", "Actively transpiring plants"], pyqExampleId: "d2a7160c-04f4-49d8-a720-940a9b6c5ed3" },
          { cells: ["Significance of transpiration", "Drives passive absorption and ascent of sap"], pyqExampleId: "fbd348b3-8beb-477c-b799-12a6f30fdce6" },
        ],
      },
      pyqExampleId: "10f958e3-55ae-4db5-862a-1c2579e66881",
      selfCheckExample: {
        prompt: "A 60 m tall tree lifts water to its top. Can root pressure explain this?",
        steps: ["Root pressure of +1 to +2 bars lifts water only 10 to 20 m.", "60 m is far beyond that."],
        answer: "No. Root pressure cannot explain ascent of sap in tall trees.",
      },
      practiceSet: [
        { prompt: "What experiment proves that xylem conducts water?", answer: "The ringing experiment" },
        { prompt: "Who proposed the root pressure theory?", answer: "J. Priestley" },
        { prompt: "Give two limitations of the root pressure theory.", answer: "Any two: fails above 20 m, ascent occurs without roots, nearly zero in gymnosperms, absent in transpiring plants" },
      ],
      traps: [
        {
          title: "Root pressure is active, transpiration pull is passive",
          body: "Root pressure comes from **living root cells** using energy. Transpiration pull is a **physical** pull from the leaves.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpw-capillarity",
      name: "Capillarity theory",
      intuition:
        "A wick lifts oil in a lamp; a thin straw lifts water. The xylem is a thin tube, so perhaps it lifts water the same way. It does, but only a few centimetres.",
      definition:
        "**Capillarity theory (physical force theory)**, by **Boehm (1863)**: physical forces and dead cells cause ascent of sap. Capillarity results from **surface tension, cohesion and adhesion**; the xylem lumen is compared to a straw.\n\n" +
        "Capillarity can raise water **only a few centimetres**.\n\n" +
        "**Objections:**\n" +
        "- A capillary tube must be open end to end, but **tracheids have closed end walls**.\n" +
        "- The xylem should touch soil water directly, but the **root cortex** lies between them.\n" +
        "- Narrower tubes lift water higher, so tall trees should have narrow vessels, but tall trees actually have **wider** vessels.",
      table: {
        columns: ["Expectation of the theory", "What is actually found"],
        rows: [
          { cells: ["Open tubes", "Tracheids have closed end walls"] },
          { cells: ["Xylem in contact with soil water", "Root cortex in between"] },
          { cells: ["Narrow vessels in tall trees", "Wider vessels in tall trees"] },
        ],
      },
      pyqExampleId: "8335d59b-fee2-470b-9be6-9db2db3af396",
      selfCheckExample: {
        prompt: "Why do the wide vessels of tall trees argue against capillarity?",
        steps: ["Capillary rise is greater in narrower tubes.", "Tall trees should then have the narrowest vessels, but they have wide ones."],
        answer: "Wide vessels would lift water less, not more, so capillarity cannot explain tall trees.",
      },
      practiceSet: [
        { prompt: "Who proposed the capillarity theory?", answer: "Boehm (1863)" },
        { prompt: "How high can capillarity raise water in xylem?", answer: "A few centimetres only" },
      ],
      traps: [
        {
          title: "Capillarity is real but small",
          body: "Capillarity does act in the xylem, but it explains a rise of only **centimetres**, not metres.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpw-cohesion-tension",
      name: "Cohesion-tension (transpiration pull) theory",
      intuition:
        "Water in the xylem is one unbroken thread from root to leaf, held together by cohesion and stuck to the walls by adhesion. Evaporation at the top pulls the whole thread up.",
      definition:
        "The **most widely accepted** theory, by **Dixon and Jolly (1894)**. It rests on two principles:\n" +
        "- **Cohesion and adhesion:** strong attraction between water molecules (cohesion) and between water and the lignified xylem wall (adhesion) keeps a **continuous water column** from root to the topmost leaf.\n" +
        "- **Transpiration pull:** water lost as vapour through stomata raises the DPD of mesophyll cells, which draw water from leaf xylem. This creates a **tension (negative pull)** in the xylem that is transmitted down to the root, and the water column is pulled up **passively**.\n\n" +
        "**Limitations:**\n" +
        "- The column must be unbroken, but **gas bubbles** from day-night temperature changes can break it.\n" +
        "- It implies tracheids are more efficient than vessels, though **vessels** are more evolved and efficient.\n" +
        "- Ascent of sap continues even when leaves are smeared with **vaseline**, and in **deciduous** plants without leaves.",
      table: {
        columns: ["Principle", "Role"],
        rows: [
          { cells: ["Cohesion", "Holds water molecules in one column"], pyqExampleId: "62d62b82-fbce-4017-9193-5061fc128435" },
          { cells: ["Adhesion", "Holds the column to the xylem wall"] },
          { cells: ["Transpiration pull", "Tension that lifts the column"], pyqExampleId: "552cf1d2-2cbf-484b-b5c3-65b274438c28" },
          { cells: ["All three theories", "Root pressure, capillarity, cohesion-tension"], pyqExampleId: "fb0cda0a-743f-457a-b77e-f22851f2b3a3" },
        ],
      },
      pyqExampleId: "8f391580-7ae2-46ae-8223-69994d1b265a",
      selfCheckExample: {
        prompt: "On a humid, still night the stomata close. What happens to transpiration pull?",
        steps: ["Transpiration stops when stomata close.", "No water loss, no rise in DPD of mesophyll, no tension."],
        answer: "Transpiration pull is not developed.",
      },
      practiceSet: [
        { prompt: "The most widely accepted theory for ascent of sap is ...", answer: "Transpiration pull (cohesion-tension) theory" },
        { prompt: "Who proposed the cohesion-tension theory?", answer: "Dixon and Jolly (1894)" },
        { prompt: "What can break the water column in the xylem?", answer: "Gas bubbles formed by day-night temperature changes" },
      ],
      traps: [
        {
          title: "The pull is passive",
          body: "Under this theory water rises **passively**: the energy comes from **evaporation at the leaf**, not from living cells pumping.",
        },
      ],
    },
  ],
};
