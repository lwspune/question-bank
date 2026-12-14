import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_CH_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Reactions and Electrochemistry",
  title: "Reactions and Electrochemistry",
  oneLineDefinition:
    "pH and hydrogen ions, electrolysis and the faraday, what a catalyst does, hard and soft acids and bases, the alkyne formula, a Friedel-Crafts reaction and a mole calculation.",
  whyItMatters:
    "Eight questions in the bank, two of them on electrolysis. Both turn on one fact: 96,500 coulombs is one mole of electrons.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgchre-electrolysis",
      name: "pH and electrolysis",
      intuition:
        "pH counts hydrogen ions backwards, and in electrolysis the charge passed decides how many moles of ions are discharged.",
      definition:
        "- **pH** \\(= -\\log[\\text{H}^+]\\): as pH **rises**, the hydrogen ion concentration **falls**, ten times for each step.\n" +
        "- **One faraday** = **96,500 C** = one mole of electrons.\n" +
        "- In molten NaCl, sodium is laid down at the **cathode** and chlorine given off at the **anode**; one faraday gives **23 g Na** and **35.5 g \\(\\text{Cl}_2\\)**.\n" +
        "- The same charge through solutions of **singly charged** ions (Na⁺, K⁺, Rb⁺) lays down **equal moles** of each metal.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["pH rises from 1 to 4: \\([\\text{H}^+]\\)", "Decreases"], pyqExampleId: "b75cd77f-bfb0-45af-a70e-a896bf151519" },
          { cells: ["100 A for 965 s through molten NaCl", "23 g Na at cathode, 35.5 g \\(\\text{Cl}_2\\) at anode"], pyqExampleId: "225933bf-0e54-47e1-8410-6f53c41acabd" },
          { cells: ["Same current through NaCl, KCl, RbCl", "\\(n_{\\text{Na}} = n_{\\text{K}} = n_{\\text{Rb}}\\)"], pyqExampleId: "4b434abc-dc03-4485-831b-7ca124e1a69a" },
        ],
      },
      pyqExampleId: "225933bf-0e54-47e1-8410-6f53c41acabd",
      selfCheckExample: {
        prompt: "How many coulombs lay down 46 g of sodium from molten NaCl?",
        steps: ["46 g of sodium is 2 moles.", "Each mole needs one faraday: \\(2 \\times 96500 = 193000\\) C."],
        answer: "193,000 C.",
      },
      practiceSet: [
        { prompt: "At which electrode is sodium laid down?", answer: "The cathode" },
        { prompt: "If pH falls, does \\([\\text{H}^+]\\) rise or fall?", answer: "Rise" },
      ],
      traps: [
        {
          title: "Chlorine comes off as \\(\\text{Cl}_2\\)",
          body: "One faraday frees one mole of Cl atoms, that is **half a mole of \\(\\text{Cl}_2\\)**: 35.5 g, not 71 g or 17.5 g.",
        },
        {
          title: "Cathode for the metal",
          body: "Positive Na⁺ goes to the **negative cathode**. The option with sodium at the anode has the electrodes swapped.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgchre-reactions",
      name: "Catalysts, acids and organic reactions",
      intuition:
        "A catalyst opens an easier path without being used up; organic questions here are a formula, a reaction type and a mole count.",
      definition:
        "- A **catalyst** (उत्प्रेरक) **lowers the activation energy** and helps reach equilibrium faster; it is **not always** in the same phase as the reactants.\n" +
        "- **Pearson** gave the terms **hard and soft acids and bases**.\n" +
        "- Alkanes \\(\\text{C}_n\\text{H}_{2n+2}\\), alkenes \\(\\text{C}_n\\text{H}_{2n}\\), **alkynes \\(\\text{C}_n\\text{H}_{2n-2}\\)**.\n" +
        "- Benzene with acetyl chloride over \\(\\text{AlCl}_3\\) is a Friedel-Crafts acylation, an **electrophilic substitution**.\n" +
        "- One mole of HCHO holds 2 moles of H atoms, so **2 moles of HCHO give 4 g of hydrogen**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not true of a catalyst", "Always in the same phase as reactants and products"], pyqExampleId: "b6ca83bc-0262-4477-adc9-85e20870c31c" },
          { cells: ["Hard and soft acids and bases were named by", "Pearson"], pyqExampleId: "27f38a4d-ad50-4f5d-93d0-27fc5aa20036" },
          { cells: ["General formula of alkynes", "\\(\\text{C}_n\\text{H}_{2n-2}\\)"], pyqExampleId: "535fa831-77b5-4bdd-b3d0-7a889ed98c1f" },
          { cells: ["\\(\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{COCl}\\) over \\(\\text{AlCl}_3\\)", "Electrophilic substitution"], pyqExampleId: "b69c62fa-8314-4c2d-958c-fda37fb2305b" },
          { cells: ["Hydrogen from 2 moles of HCHO", "4 g"], pyqExampleId: "dcad01f8-6a7c-4c04-ad6d-e40808cf5454" },
        ],
      },
      pyqExampleId: "b6ca83bc-0262-4477-adc9-85e20870c31c",
      selfCheckExample: {
        prompt: "What is the formula of the alkyne with 3 carbon atoms?",
        steps: ["Alkynes are \\(\\text{C}_n\\text{H}_{2n-2}\\).", "With \\(n = 3\\): \\(\\text{C}_3\\text{H}_4\\)."],
        answer: "\\(\\text{C}_3\\text{H}_4\\), propyne.",
      },
      practiceSet: [
        { prompt: "Does a catalyst raise or lower the activation energy?", answer: "Lower" },
        { prompt: "Who introduced hard and soft acids and bases?", answer: "Pearson" },
      ],
      traps: [
        {
          title: "Solid catalysts work on gases",
          body: "Iron in the Haber process is a solid catalyst for gases. So **always the same phase** is the statement that is not true.",
        },
        {
          title: "Benzene substitutes, it does not add",
          body: "The ring keeps its stability by swapping an H for the acyl group. The reaction is **substitution** by an **electrophile**, not an addition.",
        },
      ],
    },
  ],
};
