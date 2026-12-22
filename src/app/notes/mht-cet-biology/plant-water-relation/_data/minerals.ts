import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_MINERALS_NOTE: SubtopicNote = {
  subtopicName: "Transport of Mineral Ions",
  title: "Transport of Mineral Ions: Passive Uptake, Active Uptake and the Xylem Sap",
  oneLineDefinition:
    "How roots take in mineral ions passively (facilitated diffusion, Donnan equilibrium) and actively with ATP, where on the root they are absorbed, and in what form they travel up the xylem.",
  whyItMatters:
    "6 questions: four from 2026 and two from 2025. The shifts ask what facilitated diffusion needs (a concentration gradient), whether lipid-soluble particles need help to cross, the name for passive uptake of ions against the gradient (Donnan equilibrium), which uptake drops without oxygen (active), the root region of mineral absorption, and the forms in which nitrogen, phosphorus and sulphur are carried.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-passive-ions",
      name: "Passive uptake: facilitated diffusion and Donnan equilibrium",
      intuition:
        "Passive uptake is downhill and free, except for one odd case. When a cell holds charged particles that cannot leave, it pulls in extra ions of the opposite charge to balance them, even uphill, still without spending energy.",
      definition:
        "- Minerals are absorbed in the **ionic (dissolved) form**, mainly by roots. **Mineral absorption is independent of water absorption.**\n" +
        "- **Facilitated diffusion** is passive, **carrier mediated**, needs a **concentration gradient** and spends **no energy**.\n" +
        "- **Lipid-soluble** particles cross the membrane by themselves; only **hydrophilic** solutes need facilitation.\n" +
        "- Other passive modes are **ion exchange** and **mass flow**.\n" +
        "- **Donnan equilibrium:** **fixed (non-diffusible) ions** inside the cell draw in extra ions of the **opposite charge**, even **against their concentration gradient**, to balance the charge. The uptake is **passive**.",
      table: {
        columns: ["Passive mode", "What happens", "Energy"],
        rows: [
          { cells: ["Facilitated diffusion", "Carrier helps a solute down its gradient", "None"], pyqExampleId: "b5713505-d0b1-4187-91cb-c641b027907d" },
          { cells: ["Ion exchange", "Ions swap between root surface and soil", "None"] },
          { cells: ["Mass flow", "Ions carried in with the water stream", "None"] },
          { cells: ["Donnan equilibrium", "Fixed ions inside pull in oppositely charged ions", "None"], pyqExampleId: "b2f3cf04-80a4-4029-8988-8833bbf224f6" },
        ],
      },
      pyqExampleId: "73193119-ac75-41a6-956c-cc7bd9f3ea2a",
      selfCheckExample: {
        prompt: "A root cell holds many large, fixed negative charges in its cytoplasm. Which ions will collect inside it, and does this cost the cell ATP?",
        steps: [
          "Fixed ions draw in ions of the opposite charge to balance the charge.",
          "Here the fixed charges are negative, so cations collect, by Donnan equilibrium, a passive process.",
        ],
        answer: "Cations collect inside, with no ATP spent.",
      },
      practiceSet: [
        { prompt: "In what form are minerals absorbed by plants?", answer: "In the ionic (dissolved) form" },
        { prompt: "Is mineral absorption dependent on water absorption?", answer: "No, it is independent" },
        { prompt: "Which solutes cross the membrane without being facilitated?", answer: "Lipid-soluble ones" },
        { prompt: "Name two passive modes of mineral uptake other than facilitated diffusion.", answer: "Ion exchange and mass flow (also Donnan equilibrium)" },
      ],
      traps: [
        {
          title: "Against the gradient but still passive",
          body: "Donnan equilibrium moves ions **against** their concentration gradient, yet it is **passive**. A student who equates 'against the gradient' with 'active' picks active absorption.",
        },
        {
          title: "Gradient yes, energy no",
          body: "For facilitated diffusion, 'expenditure of energy' and 'root pressure' are wrong. It needs only a **concentration gradient** and a carrier.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-active-ions",
      name: "Active uptake and the journey up the xylem",
      intuition:
        "Most ions are charged and wanted in large amounts, so root cells pay to pump them in, using ATP from respiration. Cut off the oxygen and the pump stalls at once.",
      definition:
        "- **Active absorption** takes ions in **against the concentration gradient**, spending **ATP from respiration**. It **drops suddenly** when roots are **deprived of oxygen**.\n" +
        "- Mineral ions are absorbed mostly through the **region of elongation** of the root.\n" +
        "- Absorbed ions are pulled **up with the xylem sap** by **transpiration pull** to apices, young leaves, flowers, fruits, seeds and storage organs, and unloaded by fine veins to nearby cells, which take them up **actively**.\n" +
        "- Xylem exudate shows that **some nitrogen travels as inorganic ions** while **much of it is carried in organic form** (amino acids and related compounds). **Small amounts of inorganic phosphorus and sulphur** are also carried.\n" +
        "- Ions are **remobilised** from older to younger parts: phosphorus, sulphur, nitrogen and potassium move readily; **calcium**, being structural, is not remobilised.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Energy for active uptake", "ATP from respiration"] },
          { cells: ["Region of root where ions are mostly absorbed", "Region of elongation"], pyqExampleId: "7f44b576-b64f-413d-8a99-28da802ae6ed" },
          { cells: ["Force that lifts ions", "Transpiration pull, with the xylem sap"] },
          { cells: ["Form of nitrogen in xylem", "Some inorganic ions, much organic (amino acids)"] },
          { cells: ["Readily remobilised ions", "P, S, N and K"] },
          { cells: ["Not remobilised", "Calcium"] },
        ],
      },
      pyqExampleId: "d1d2c63e-9e70-4944-b78b-494f06bb5f23",
      selfCheckExample: {
        prompt: "Before leaf fall, a deciduous tree moves nutrients from old leaves to young ones. Which of potassium and calcium will move, and why?",
        steps: [
          "Phosphorus, sulphur, nitrogen and potassium are readily remobilised.",
          "Calcium is part of structural components and is not remobilised.",
        ],
        answer: "Potassium moves; calcium stays in the old leaves.",
      },
      practiceSet: [
        { prompt: "Active absorption of ions takes place with or against the concentration gradient?", answer: "Against the gradient" },
        { prompt: "In what form does much of the nitrogen in xylem sap travel?", answer: "Organic form, as amino acids and related compounds" },
        { prompt: "Which force pulls absorbed ions upward along with the xylem sap?", answer: "Transpiration pull" },
        { prompt: "Is it correct that xylem carries only inorganic and phloem only organic substances?", answer: "No; materials are also exchanged between xylem and phloem" },
      ],
      traps: [
        {
          title: "Oxygen cut-off hits active uptake",
          body: "Ion exchange, mass flow and Donnan equilibrium are passive and do not need respiration. Only **active absorption** drops sharply without oxygen.",
        },
        {
          title: "Not the root hair zone or the root cap",
          body: "For minerals, the answer is the **region of elongation**. The root cap and meristematic region are the distractors.",
        },
      ],
    },
  ],
};
