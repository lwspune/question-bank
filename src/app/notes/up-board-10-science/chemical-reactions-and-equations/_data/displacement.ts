import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CR_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement and Double Displacement Reactions",
  title: "Displacement and Double Displacement Reactions",
  oneLineDefinition:
    "In displacement a more reactive element pushes a less reactive one out of its compound; in double displacement two compounds swap their ions, often leaving an insoluble precipitate.",
  whyItMatters:
    "14 questions, seven in each year. The papers ask why copper sulphate solution changes colour when an iron nail is dipped in it (2026), why a copper rod turns silver nitrate solution blue (2025), which type of reaction iron with copper sulphate, zinc with sulphuric acid and aluminium with iron oxide are (MCQs), and to explain a precipitation reaction with an example (2025 and 2026). The balanced equation for barium chloride with sodium sulphate is asked three times.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utscr-displacement",
      name: "Displacement reaction",
      intuition:
        "Think of a stronger player taking a weaker player's seat. A more reactive metal placed in a solution of a less reactive metal's salt takes its place in the compound, and the weaker metal comes out as a solid. The colour of the solution often changes as it happens.",
      definition:
        "- **Displacement reaction:** a more reactive element displaces a less reactive element from its compound.\n" +
        "- Reactivity, most to least, for the metals asked: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag.\n" +
        "- Iron in copper sulphate: the blue solution turns light green (iron sulphate) and a reddish brown coat of copper forms on the iron.\n" +
        "- Copper in silver nitrate: the solution turns blue (copper nitrate) and shiny silver collects on the copper.\n" +
        "- A metal above hydrogen displaces hydrogen from a dilute acid: \\(\\text{Zn} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{H}_2\\).\n" +
        "- A metal below another in the list does nothing: copper placed in iron sulphate solution shows no change.",
      formula: {
        label: "Iron displaces copper",
        latex: "\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)",
      },
      authoredExample: {
        prompt: "A strip of zinc is kept in copper sulphate solution for some time. What do you see? Write the equation and name the reaction.",
        steps: [
          "Zinc is above copper in the reactivity series, so it displaces copper.",
          "\\(\\text{Zn}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{ZnSO}_4(aq) + \\text{Cu}(s)\\).",
          "Zinc sulphate is colourless, so the blue colour of the solution fades. Reddish brown copper deposits on the zinc strip.",
          "One element takes the place of another in its compound: a displacement reaction.",
        ],
        answer: "The blue colour fades and copper deposits on the zinc; Zn + CuSO₄ → ZnSO₄ + Cu, a displacement reaction",
      },
      selfCheckExample: {
        prompt: "Will a reaction take place if a silver wire is dipped in copper sulphate solution? Give a reason.",
        steps: [
          "Silver is below copper in the reactivity series.",
          "A less reactive metal cannot displace a more reactive one, so no reaction takes place.",
        ],
        answer: "No. Silver is less reactive than copper",
      },
      practiceSet: [
        { prompt: "Write the equation when magnesium is added to dilute hydrochloric acid. Which type of reaction is it?", answer: "Mg + 2HCl → MgCl₂ + H₂; displacement (magnesium displaces hydrogen)" },
        { prompt: "Aluminium powder is heated with iron(III) oxide. Which metal is set free and why?", answer: "Iron. Aluminium is more reactive than iron, so it takes the oxygen" },
        { prompt: "Lead is dipped in copper chloride solution. Which solid is formed?", answer: "Copper. Lead is more reactive than copper and displaces it" },
      ],
      pyqExampleId: "fe61642a-fefb-47ca-a329-6aa25c468c79",
      traps: [
        {
          title: "Getting the colours the wrong way round",
          body: "Iron in copper sulphate: blue solution turns light green, brown copper on the nail. Copper in silver nitrate: colourless solution turns blue, silver on the copper. The blue colour always belongs to copper compounds.",
        },
        {
          title: "Calling it double displacement",
          body: "Only ONE element changes places in a displacement reaction (an element and a compound react). Two compounds swapping partners is double displacement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utscr-double-displacement",
      name: "Double displacement and precipitation reactions",
      intuition:
        "Mix two clear salt solutions and a cloud of solid may appear at once. The two compounds have swapped their ions, and one of the new compounds does not dissolve in water. That solid is a precipitate.",
      definition:
        "- **Double displacement reaction:** two compounds exchange their ions to form two new compounds.\n" +
        "- **Precipitate:** an insoluble solid formed in a reaction between solutions.\n" +
        "- **Precipitation reaction:** any reaction that produces a precipitate. Most are double displacement reactions.\n" +
        "- A downward arrow (↓) after a formula, or (s), marks the precipitate.",
      table: {
        columns: ["Solutions mixed", "Balanced equation", "Precipitate"],
        rows: [
          { cells: ["Sodium sulphate + barium chloride", "Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl", "Barium sulphate, white"] },
          { cells: ["Barium chloride + dilute sulphuric acid", "BaCl₂ + H₂SO₄ → BaSO₄ + 2HCl", "Barium sulphate, white"] },
          { cells: ["Lead nitrate + potassium iodide", "Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃", "Lead iodide, yellow"] },
          { cells: ["Silver nitrate + sodium chloride", "AgNO₃ + NaCl → AgCl + NaNO₃", "Silver chloride, white"] },
        ],
      },
      practiceSet: [
        { prompt: "What colour is the precipitate when lead nitrate and potassium iodide solutions are mixed? Name it.", answer: "Yellow; lead iodide" },
        { prompt: "Write the balanced equation for silver nitrate solution reacting with sodium chloride solution.", answer: "AgNO₃ + NaCl → AgCl + NaNO₃" },
        { prompt: "Is HCl + NaOH → NaCl + H₂O a precipitation reaction? Why?", answer: "No. No insoluble solid forms; it is a neutralisation" },
      ],
      pyqExampleId: "ea7c474e-f491-4b42-82db-bceafd74d7f0",
      traps: [
        {
          title: "An example without the precipitate named",
          body: "\"Explain precipitation with an example\" needs the balanced equation AND the name and colour of the precipitate, such as white barium sulphate.",
        },
        {
          title: "Leaving 2NaCl as NaCl",
          body: "Na₂SO₄ + BaCl₂ gives BaSO₄ + 2NaCl. Without the 2 the sodium and chlorine do not balance.",
        },
      ],
    },
  ],
};
