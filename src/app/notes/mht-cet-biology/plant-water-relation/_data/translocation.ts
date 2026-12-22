import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_TRANSLOCATION_NOTE: SubtopicNote = {
  subtopicName: "Translocation of Water",
  title: "Translocation of Water: Root Pressure, Capillarity and Cohesion-Tension",
  oneLineDefinition:
    "The ascent of sap through xylem and the three theories that try to explain it, with the value of root pressure and the objections to each theory.",
  whyItMatters:
    "5 questions: four from 2026 and one from 2025. The papers ask the value of root pressure (+1 to +2 bars, enough for 10 to 20 metres), the state of xylem sap under normal conditions, set twice as a pair of statements, what capillarity theory says causes the ascent, and which statement is NOT an objection to capillarity.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-root-pressure",
      name: "Root pressure theory and its objections",
      intuition:
        "Cut a potted plant's stem just above the soil and sap oozes from the stump: the root is pushing water up from below. That push is real but weak; it can lift water only as high as a small tree.",
      definition:
        "- **Ascent of sap:** the upward movement of water with dissolved minerals from root to stem and leaves, **against gravity**, through the lumen of **tracheids and vessels**. The **ringing experiment** proves that the path is the **xylem**.\n" +
        "- **Root pressure theory (vital theory, J. Priestley):** living root cells absorb water steadily, building a **hydrostatic pressure** in the cortex, named **root pressure** by **S. Hales**. Sap oozing from a cut stump is the proof.\n" +
        "- Root pressure is largely osmotic and actively developed. Its value is **+1 to +2 bars**, enough to raise water **10 to 20 metres**. Oxygen, soil moisture, soil temperature and salt content affect it.\n" +
        "- **Objections:** it cannot work in plants **taller than 20 metres**; sap rises even **without roots**; root pressure is nearly **zero in tall gymnosperms**; actively transpiring plants develop **no root pressure**; and under normal conditions **xylem sap is under tension**, showing a **negative hydrostatic pressure, or high osmotic pressure**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Proposed by", "J. Priestley (term root pressure: S. Hales)"] },
          { cells: ["Proof", "Exudation of sap from a cut stem"] },
          { cells: ["Value", "+1 to +2 bars, lifts water 10 to 20 metres"] },
          { cells: ["Normal xylem sap", "Under tension: negative hydrostatic pressure"], pyqExampleId: "c6fea99d-3120-4f68-8fb6-30f4a4118690" },
          { cells: ["Tall gymnosperms", "Root pressure almost zero"] },
          { cells: ["Plants transpiring fast", "No root pressure develops"] },
        ],
      },
      pyqExampleId: "873a4db0-56b6-4a66-839f-8d9394566242",
      selfCheckExample: {
        prompt: "A pine tree 45 metres tall moves water to its top every day. Give two reasons why root pressure cannot be the explanation.",
        steps: [
          "Root pressure theory does not apply to plants taller than about 20 metres, and this tree is more than twice that.",
          "In tall gymnosperms root pressure is almost zero.",
        ],
        answer: "Its height is beyond the reach of root pressure, and tall gymnosperms show almost no root pressure.",
      },
      practiceSet: [
        { prompt: "Which experiment proves that xylem is the path of ascent of sap?", answer: "The ringing experiment" },
        { prompt: "Who named the hydrostatic pressure of root cells 'root pressure'?", answer: "S. Hales" },
        { prompt: "Root pressure theory fails for plants taller than about how many metres?", answer: "20 metres" },
        { prompt: "Is root pressure a positive or a negative pressure?", answer: "Positive" },
      ],
      traps: [
        {
          title: "Root pressure is positive and small",
          body: "Negative values (−1 to −2 bars) and large ones (+10 to +20 bars) are the traps. Root pressure is a **positive** push of **+1 to +2 bars**.",
        },
        {
          title: "Xylem sap is under tension, not push",
          body: "Normal xylem sap shows a **negative** hydrostatic pressure. A statement that it shows a **very low** osmotic pressure is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-capillarity-theory",
      name: "Capillarity theory, its objections, and transpiration pull",
      intuition:
        "Oil climbs a lamp wick and water climbs a thin straw. Capillarity theory says xylem is just such a thin tube. It works for a few centimetres, but a tree is many metres tall, which is why the pull from the leaves had to be brought in.",
      definition:
        "- **Capillarity theory (physical force theory, Boehm, 1863):** **physical forces and dead cells alone** cause the ascent of sap. Xylem tracheids and vessels act like capillary tubes; surface tension, cohesion and adhesion hold and raise the water column.\n" +
        "- Capillarity can raise water only **a few centimetres**.\n" +
        "- **Objections:** a capillary must be hollow end to end, but **tracheids have closed end walls**; the lower end must dip in water, but **the root cortex separates xylem from soil water**; the narrower the tube the higher the rise, yet **tall trees have wide xylem vessels**. So capillarity cannot lift water to the top of a tall tree.\n" +
        "- **Cohesion-tension (transpiration pull) theory (Dixon and Jolly, 1894):** the widely accepted theory. Transpiration raises the DPD of mesophyll cells, which draw water from leaf xylem; the resulting **tension** is passed down an unbroken water column held by cohesion and adhesion, and water is pulled up passively.",
      table: {
        columns: ["Theory", "Proposed by", "Main idea"],
        rows: [
          { cells: ["Root pressure (vital)", "J. Priestley", "Living root cells push water up"] },
          { cells: ["Capillarity (physical force)", "Boehm", "Physical forces and dead cells alone"], pyqExampleId: "61952662-11d9-40e1-849b-ab4ad8ffbbf6" },
          { cells: ["Cohesion-tension (transpiration pull)", "Dixon and Jolly", "Leaves pull an unbroken water column"] },
        ],
      },
      pyqExampleId: "ee7edac3-2792-41c6-8c87-b7ec48d5d4a1",
      selfCheckExample: {
        prompt: "In a wide glass tube water rises only slightly. How does this fact count against capillarity theory in tall trees?",
        steps: [
          "Capillary rise is greater in narrower tubes.",
          "Tall trees would need very narrow vessels, but they have wide ones.",
        ],
        answer: "Tall trees have wide xylem vessels, which cannot raise water high by capillarity.",
      },
      practiceSet: [
        { prompt: "Which theory of ascent of sap is the widely accepted one today?", answer: "Cohesion-tension (transpiration pull) theory" },
        { prompt: "What separates the xylem from soil water, against capillarity theory?", answer: "The root cortex" },
        { prompt: "By capillarity, water in xylem can rise about how far?", answer: "A few centimetres only" },
        { prompt: "What kind of end walls do tracheids have?", answer: "Closed end walls" },
      ],
      traps: [
        {
          title: "The claim is not an objection",
          body: "In a 'NOT an objection' stem, the option 'capillarity can raise water to tall trees' is the theory's own claim, which the objections reject. The other three options are the objections.",
        },
        {
          title: "Living cells play no part in capillarity",
          body: "Capillarity theory credits **physical forces and dead cells alone**. Osmotic pressure and hydrostatic pressure belong to root pressure theory.",
        },
      ],
    },
  ],
};
