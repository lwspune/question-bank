import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CR_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement and Double Displacement Reactions",
  title: "Displacement and Double Displacement Reactions",
  oneLineDefinition:
    "A more reactive element pushing a less reactive one out of its compound, two compounds exchanging ions, and the precipitation reactions the board asks about.",
  whyItMatters:
    "41 questions. Twenty-six were set in board papers from 2023 to 2026: an iron nail in copper sulphate solution, with the colour of the nail and of the solution (2024, 2025 and 2026), copper recovering silver from silver nitrate (2025), the yellow precipitate of lead iodide (2023, 2024 and 2026), the white precipitate of barium sulphate (2024, 2025 and 2026), and the difference between a displacement and a double displacement reaction (2024 and 2025). The textbook adds the NCERT equations to balance and name.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctscr-displacement",
      name: "Displacement reaction",
      intuition:
        "A more reactive metal is a stronger competitor. Put it in a solution of a less reactive metal's salt and it takes that metal's place, pushing the weaker metal out as a solid. If the metal in the solution is MORE reactive, nothing happens.",
      definition:
        "- In a **displacement reaction** a more reactive element displaces (removes) a less reactive element from its compound.\n" +
        "- Iron nail in copper sulphate solution (NCERT Activity 1.9): \\(\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)\\). The nail turns brownish (copper is deposited) and the blue colour of the solution fades.\n" +
        "- Other examples: \\(\\text{Zn}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{ZnSO}_4(aq) + \\text{Cu}(s)\\); \\(\\text{Pb}(s) + \\text{CuCl}_2(aq) \\rightarrow \\text{PbCl}_2(aq) + \\text{Cu}(s)\\). Zinc and lead are more reactive than copper.\n" +
        "- Copper is more reactive than silver: \\(\\text{Cu}(s) + 2\\text{AgNO}_3(aq) \\rightarrow \\text{Cu(NO}_3)_2(aq) + 2\\text{Ag}(s)\\). This is how silver is recovered from silver nitrate solution.\n" +
        "- A reactive metal also displaces hydrogen from a dilute acid: \\(\\text{Zn} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{H}_2\\).",
      formula: {
        label: "Iron displaces copper",
        latex: "\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)",
      },
      authoredExample: {
        prompt: "Clean iron nails are kept in copper sulphate solution for 20 minutes. What changes are seen in the nails and in the solution? Write the equation and name the type of reaction.",
        steps: [
          "The nails become coated with a reddish brown layer of copper.",
          "The blue colour of the copper sulphate solution fades towards pale green, because iron sulphate forms.",
          "\\(\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)\\).",
          "Iron is more reactive than copper and displaces it: a displacement reaction.",
        ],
        answer: "Brown copper on the nails, blue solution fades to pale green; displacement",
      },
      selfCheckExample: {
        prompt: "Zinc granules are dropped into blue copper sulphate solution. What do you see, and why?",
        steps: [
          "\\(\\text{Zn}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{ZnSO}_4(aq) + \\text{Cu}(s)\\).",
          "Zinc is more reactive than copper, so reddish brown copper coats the zinc and the blue colour fades, since zinc sulphate solution is colourless.",
        ],
        answer: "A reddish brown coat of copper on the zinc; the blue colour fades",
      },
      practiceSet: [
        { prompt: "Will copper displace iron from iron sulphate solution? Give a reason.", answer: "No. Copper is less reactive than iron, so it cannot displace it" },
        { prompt: "Write the equation for the reaction of lead with copper chloride solution.", answer: "Pb(s) + CuCl₂(aq) → PbCl₂(aq) + Cu(s)" },
        { prompt: "Why is the reaction of iron with dilute hydrochloric acid a displacement reaction?", answer: "Iron displaces hydrogen from the acid: Fe + 2HCl → FeCl₂ + H₂" },
      ],
      pyqExampleId: "47605050-3440-4a01-9113-b3c9dea1bf0f",
      traps: [
        {
          title: "Getting the reactivity backwards",
          body: "Zinc gets a copper coat in copper sulphate solution because zinc is MORE reactive than copper. A reason that says copper is more reactive than zinc is false.",
        },
        {
          title: "Saying the solution turns green with zinc",
          body: "With iron the blue solution fades to pale green (iron sulphate). With zinc it becomes colourless (zinc sulphate). Name the colour of the salt that forms.",
        },
        {
          title: "Calling Fe₂O₃ + 2Al a double displacement",
          body: "When one reactant is a free element that takes the place of another, it is a displacement. A double displacement needs two compounds exchanging ions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctscr-double-displacement",
      name: "Double displacement and precipitation reactions",
      intuition:
        "Two compounds in solution swap partners: the positive ion of one pairs with the negative ion of the other. If one of the new pairs does not dissolve in water, it comes out of the solution as a solid, the precipitate.",
      definition:
        "- **Double displacement reaction:** a reaction in which there is an exchange of ions between the reactants.\n" +
        "- **Precipitate:** an insoluble substance formed in a reaction. Any reaction that produces a precipitate is a **precipitation reaction**.\n" +
        "- Sodium sulphate + barium chloride (NCERT Activity 1.10): \\(\\text{Na}_2\\text{SO}_4(aq) + \\text{BaCl}_2(aq) \\rightarrow \\text{BaSO}_4(s) + 2\\text{NaCl}(aq)\\). The white precipitate of BaSO₄ is formed by Ba²⁺ and SO₄²⁻; sodium chloride stays in solution.\n" +
        "- **Displacement vs double displacement:** in a displacement one reactant is a free element that replaces another; in a double displacement both reactants are compounds and they exchange ions.\n" +
        "- An acid reacting with a base (neutralisation) is also a double displacement, but it forms no precipitate.",
      table: {
        columns: ["Reaction", "Ions that pair up", "What you see"],
        rows: [
          {
            cells: ["Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl", "Ba²⁺ with SO₄²⁻; Na⁺ with Cl⁻", "A white precipitate of barium sulphate"],
            pyqExampleId: "e8961cd3-f16c-49fd-bd8c-8d0cbb2b8d33",
            noteAmber: "Board 2024, 2025 and 2026 asked this reaction: its equation, the ions in the precipitate, and its two type names.",
          },
          {
            cells: ["Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃", "Pb²⁺ with I⁻; K⁺ with NO₃⁻", "A yellow precipitate of lead iodide"],
            pyqExampleId: "e4cf01c8-2884-41bd-9399-ba5afa8ec902",
            noteAmber: "Board 2023, 2024 and 2026 asked what is seen and the type of reaction.",
          },
          {
            cells: ["AgNO₃ + NaCl → AgCl + NaNO₃", "Ag⁺ with Cl⁻; Na⁺ with NO₃⁻", "A white precipitate of silver chloride"],
            pyqExampleId: "12d22c28-e6db-4b63-abbd-0b440543e382",
          },
          {
            cells: ["3BaCl₂ + Al₂(SO₄)₃ → 3BaSO₄ + 2AlCl₃", "Ba²⁺ with SO₄²⁻; Al³⁺ with Cl⁻", "A white precipitate of barium sulphate"],
            pyqExampleId: "8f28b659-089f-44db-9641-48decf0e1850",
            noteAmber: "Board 2024: it balances only with 3 BaCl₂.",
          },
          {
            cells: ["NaOH + HCl → NaCl + H₂O", "Na⁺ with Cl⁻; H⁺ with OH⁻", "No precipitate: a neutralisation"],
            pyqExampleId: "2bb7f1eb-ef3f-412a-bb6f-8ec169f59f6c",
          },
        ],
      },
      practiceSet: [
        { prompt: "Silver nitrate solution is added to sodium chloride solution. Name the precipitate and give its colour.", answer: "Silver chloride, white" },
        { prompt: "Why is the reaction of sodium hydroxide with hydrochloric acid a double displacement reaction?", answer: "The two compounds exchange ions: Na⁺ pairs with Cl⁻ and H⁺ with OH⁻ to give NaCl and water" },
        { prompt: "Name the ions present in barium sulphate.", answer: "Ba²⁺ and SO₄²⁻" },
      ],
      pyqExampleId: "4046f757-158f-4482-9720-cda039e8c878",
      traps: [
        {
          title: "Naming the wrong yellow precipitate",
          body: "In lead nitrate + potassium iodide, the yellow precipitate is lead iodide, PbI₂. Potassium nitrate stays dissolved. Saying \"potassium iodide precipitates\" names a reactant.",
        },
        {
          title: "Writing lead nitrate as PbNO₃",
          body: "Lead is Pb²⁺, so lead nitrate is Pb(NO₃)₂ and lead iodide is PbI₂. With the right formulas the equation needs 2 KI and 2 KNO₃.",
        },
        {
          title: "Calling every double displacement a precipitation",
          body: "A double displacement is a precipitation reaction only if an insoluble product forms. Neutralisation exchanges ions but gives no precipitate.",
        },
      ],
    },
  ],
};
