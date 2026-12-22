import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CR_REDOX_NOTE: SubtopicNote = {
  subtopicName: "Oxidation and Reduction",
  title: "Oxidation and Reduction",
  oneLineDefinition:
    "Oxidation is the gain of oxygen or loss of hydrogen and reduction is the opposite, loss of oxygen or gain of hydrogen; a reaction with both is called redox, and the substance that gives oxygen is the oxidising agent.",
  whyItMatters:
    "4 questions, all MCQs: respiration as an oxidation (2025), and in 2026 the type of the reaction of copper with oxygen, which substance is an oxidant, and the electrode where electrons are released in electrolysis.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btscr-gain-lose",
      name: "Oxidation and reduction by oxygen and hydrogen",
      intuition:
        "Follow the oxygen. Whatever picks oxygen up is oxidised; whatever gives oxygen away is reduced. The two always happen together, because the oxygen must come from somewhere.",
      definition:
        "- **Oxidation:** a substance **gains oxygen** or **loses hydrogen**.\n" +
        "- **Reduction:** a substance **loses oxygen** or **gains hydrogen**.\n" +
        "- Heated copper powder in air gets a **black** coat of copper(II) oxide: copper is oxidised.\n" +
        "- Pass hydrogen over hot copper oxide and the black coat turns **brown** again: \\(\\text{CuO} + \\text{H}_2 \\xrightarrow{\\text{heat}} \\text{Cu} + \\text{H}_2\\text{O}\\). Copper oxide is reduced and hydrogen is oxidised.\n" +
        "- A reaction where one reactant is oxidised and another is reduced is a **redox reaction**, for example \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\).\n" +
        "- **Respiration** is an oxidation: glucose is oxidised to carbon dioxide and water, and energy is given out (it is exothermic too).",
      table: {
        columns: ["Reaction", "Oxidised", "Reduced"],
        rows: [
          { cells: ["CuO + H₂ → Cu + H₂O", "Hydrogen", "Copper oxide"] },
          { cells: ["ZnO + C → Zn + CO", "Carbon", "Zinc oxide"] },
          { cells: ["MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂", "Hydrogen chloride", "Manganese dioxide"] },
        ],
      },
      practiceSet: [
        { prompt: "In ZnO + C → Zn + CO, which substance gains oxygen?", answer: "Carbon, which is oxidised to carbon monoxide" },
        { prompt: "What is a reaction called in which oxidation and reduction take place together?", answer: "A redox reaction" },
        { prompt: "Is the loss of hydrogen oxidation or reduction?", answer: "Oxidation" },
      ],
      pyqExampleId: "1c2e766c-3e6d-471a-b3e3-cde4d3cbe690",
      traps: [
        {
          title: "Calling respiration endothermic",
          body: "Respiration GIVES OUT energy, so it is exothermic, and glucose is oxidised in it. The MCQ answer is oxidation.",
        },
        {
          title: "Only one side of a redox",
          body: "In CuO + H₂, copper oxide is reduced AND hydrogen is oxidised. Name both when asked what is oxidised and what is reduced.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btscr-agents",
      name: "Oxidising and reducing agents, and electrons at the electrodes",
      intuition:
        "The oxidising agent is the giver of oxygen, so it is reduced itself. The reducing agent takes the oxygen away, so it is oxidised itself.",
      definition:
        "- **Oxidising agent (oxidant):** gives oxygen, removes hydrogen, or takes electrons. Oxygen, **ozone** (O₃) and chlorine are common oxidants.\n" +
        "- **Reducing agent (reductant):** takes oxygen, gives hydrogen, or gives electrons. Hydrogen, carbon, carbon monoxide and hydrogen sulphide are common reductants.\n" +
        "- In the wider sense, **oxidation is the loss of electrons** and **reduction is the gain of electrons**.\n" +
        "- **Electrolysis:** at the **anode** (positive electrode) negative ions give up electrons, which is oxidation, and these electrons flow out into the circuit. At the **cathode** (negative electrode) positive ions take electrons, which is reduction.\n" +
        "- The 2026 paper asked where electrons are released. The present NCERT chapter does not discuss electrons at the electrodes, so learn just this one line.",
      table: {
        columns: ["Electrode", "Charge", "What happens"],
        rows: [
          { cells: ["Anode", "Positive", "Electrons are given up (oxidation)"] },
          { cells: ["Cathode", "Negative", "Electrons are taken in (reduction)"] },
        ],
      },
      practiceSet: [
        { prompt: "In CuO + H₂ → Cu + H₂O, which substance is the oxidising agent?", answer: "Copper oxide: it gives oxygen to hydrogen" },
        { prompt: "Name one gas that acts as a reducing agent.", answer: "Hydrogen (or carbon monoxide)" },
        { prompt: "At which electrode does reduction take place in electrolysis?", answer: "At the cathode" },
      ],
      pyqExampleId: "53d78834-17c7-4c41-864d-1657238521bb",
      traps: [
        {
          title: "Hydrogen as an oxidant",
          body: "Hydrogen, carbon monoxide and hydrogen sulphide TAKE oxygen, so they are reducing agents. Ozone and oxygen are oxidants.",
        },
        {
          title: "Electrons released at the cathode",
          body: "The cathode TAKES electrons. Electrons are given up at the ANODE, where oxidation happens.",
        },
      ],
    },
  ],
};
