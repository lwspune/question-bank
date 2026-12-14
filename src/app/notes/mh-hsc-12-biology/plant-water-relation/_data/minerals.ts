import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_MINERALS_NOTE: SubtopicNote = {
  subtopicName: "Transport of Mineral Ions",
  title: "Transport of Mineral Ions: Absorption, Ascent and Remobilization",
  oneLineDefinition:
    "How plants absorb minerals as ions from soil, independently of water, carry them up with the xylem sap and remobilize them from old leaves to young ones.",
  whyItMatters:
    "One exercise question: explain the active absorption of minerals. Learn the independent uptake, the upward transport and remobilization.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-minerals",
      name: "Absorption and transport of minerals",
      intuition:
        "Minerals come in from the soil as ions, ride up with the water in the xylem, and are dropped off where the plant is growing. Before a leaf falls, the plant takes back what it can.",
      definition:
        "- Soil is the main source of minerals. Plants absorb them in **ionic (dissolved) form**, mainly through roots. About **36 to 40** elements are used by plants.\n" +
        "- **Macro elements** are needed in large amounts (C, H, O, N, P, S, Mg); **micro elements** in small amounts (Cu, Co, Mn, B, Zn).\n" +
        "- **Absorption of minerals is independent of absorption of water.** Some ions enter **passively** along a concentration gradient (facilitated by ion channels); **active** uptake against the gradient uses respiratory energy and carrier proteins.\n" +
        "- Absorbed ions are **pulled up with the xylem sap** by transpiration pull to apical regions, young leaves, flowers, fruits, seeds and storage organs, unloaded from fine veins by **diffusion**, and taken up by cells **actively**.\n" +
        "- **Remobilization:** older parts (leaves of deciduous plants before leaf fall) export ions to younger parts. **P, S, N and K** are readily remobilized; structural **calcium** is not.\n" +
        "- Much nitrogen travels in **organic** form (amino acids). Xylem and phloem also exchange materials, so it is not true that xylem carries only inorganic and phloem only organic matter.",
      table: {
        columns: ["Point", "Detail"],
        rows: [
          { cells: ["Form absorbed", "Ions (dissolved)"] },
          { cells: ["Link to water uptake", "Independent"] },
          { cells: ["Carried up by", "Xylem sap, transpiration pull"] },
          { cells: ["Readily remobilized", "P, S, N, K"] },
          { cells: ["Not remobilized", "Calcium"] },
        ],
      },
      pyqExampleId: "2c9ca174-80bd-4eba-9535-3d8e12ac702b",
      selfCheckExample: {
        prompt: "A calcium-deficient plant shows symptoms first in its young leaves, but a nitrogen-deficient plant shows them first in old leaves. Why?",
        steps: ["Nitrogen is remobilized from old leaves to young ones, so old leaves run short first.", "Calcium is structural and cannot be moved, so new growth runs short first."],
        answer: "N is remobilized and Ca is not.",
      },
      practiceSet: [
        { prompt: "In what form are minerals absorbed?", answer: "Ionic (dissolved) form" },
        { prompt: "Name a mineral that is not remobilized.", answer: "Calcium" },
      ],
      traps: [
        {
          title: "Minerals are not dragged in with water",
          body: "Mineral absorption is **independent** of water absorption, even though the ions are later carried up **with** the xylem sap.",
        },
      ],
    },
  ],
};
