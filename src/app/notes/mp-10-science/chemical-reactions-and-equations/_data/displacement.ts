import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CR_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement and Double Displacement Reactions",
  title: "Displacement and Double Displacement Reactions",
  oneLineDefinition:
    "In displacement a more reactive element takes the place of a less reactive one in its compound; in double displacement two compounds exchange ions, and when one new compound is insoluble it settles out as a precipitate.",
  whyItMatters:
    "6 questions, the most of any page in this chapter. The MCQs asked the type of aluminium with iron oxide (2024) and of potassium hydroxide with sulphuric acid (2025). The papers also asked why copper sulphate solution changes colour when an iron nail is dipped in it (2025), the name for reactions that exchange ions (2023), what a precipitation reaction is, with an example (2023), and the type and equation of sodium sulphate with barium chloride (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtscr-displacement",
      name: "Displacement reaction",
      intuition:
        "A stronger metal pushes a weaker metal out of its salt. Put the stronger one into a solution of the weaker one's salt: the stronger metal goes into the solution, and the weaker metal comes out as a solid. Often the colour of the solution changes too, and that is your sign that it happened.",
      definition:
        "- **Displacement reaction:** a more reactive element displaces (removes) a less reactive element from its compound.\n" +
        "- Order of reactivity for the metals in this chapter, most to least: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag.\n" +
        "- Zinc and lead are more reactive than copper, so each displaces copper from its compounds.\n" +
        "- Aluminium is more reactive than iron, so it removes the oxygen from iron oxide and sets the iron free.\n" +
        "- A metal placed in the salt of a MORE reactive metal shows no change.",
      formula: {
        label: "General form (A more reactive than B)",
        latex: "\\text{A} + \\text{BC} \\rightarrow \\text{AC} + \\text{B}",
      },
      authoredExample: {
        prompt: "A clean copper wire is dipped in silver nitrate solution. What do you see? Write the balanced equation and name the reaction.",
        steps: [
          "Copper is above silver in the order of reactivity, so it displaces silver.",
          "Skeletal: \\(\\text{Cu} + \\text{AgNO}_3 \\rightarrow \\text{Cu(NO}_3)_2 + \\text{Ag}\\). Cu(NO₃)₂ needs 2 NO₃, so take 2 AgNO₃ and 2 Ag.",
          "\\(\\text{Cu}(s) + 2\\text{AgNO}_3(aq) \\rightarrow \\text{Cu(NO}_3)_2(aq) + 2\\text{Ag}(s)\\). Check: Cu 1 = 1; Ag 2 = 2; N 2 = 2; O 6 = 6.",
          "Copper nitrate is blue, so the colourless solution slowly turns blue, and shiny silver collects on the wire.",
        ],
        answer: "The solution turns blue and silver deposits on the wire; Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag, a displacement reaction",
      },
      selfCheckExample: {
        prompt: "A copper strip is kept in zinc sulphate solution. Will a reaction take place? Give a reason.",
        steps: [
          "Copper is below zinc in the order of reactivity.",
          "A less reactive metal cannot displace a more reactive one.",
        ],
        answer: "No reaction. Copper is less reactive than zinc",
      },
      practiceSet: [
        { prompt: "Magnesium ribbon is dipped in copper sulphate solution. Write the equation and name the solid formed.", answer: "Mg + CuSO₄ → MgSO₄ + Cu; reddish brown copper is formed" },
        { prompt: "Why does aluminium set iron free when heated with iron(III) oxide?", answer: "Aluminium is more reactive than iron, so it takes the oxygen and leaves iron" },
        { prompt: "Lead is placed in copper chloride solution. Which metal comes out as a solid?", answer: "Copper. Lead is more reactive and displaces it" },
      ],
      pyqExampleId: "90ec3595-bd67-4227-805e-9d37f54dcea3",
      traps: [
        {
          title: "Getting the colour change backwards",
          body: "Blue belongs to copper compounds. When copper is pushed OUT of its salt the blue fades; when copper goes INTO a solution the solution turns blue.",
        },
        {
          title: "A reason with no reactivity in it",
          body: "\"Why does the colour change\" earns its marks only if you say WHICH metal is more reactive and write the equation. \"Because a reaction happens\" earns nothing.",
        },
        {
          title: "Trusting the coefficients printed in an MCQ",
          body: "The 2024 MCQ printed the aluminium and iron oxide equation with one Fe on the right. The type is still displacement; balanced, the right side needs 2Fe.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtscr-ion-exchange",
      name: "Double displacement reaction",
      intuition:
        "Two couples swap partners. In each compound a positive ion is paired with a negative ion; in the reaction the positive ion of one compound pairs up with the negative ion of the other. Two compounds go in and two new compounds come out.",
      definition:
        "- **Double displacement reaction:** a reaction in which there is an exchange of ions between the reactants.\n" +
        "- Both reactants are compounds, and so are both products. No free element appears on either side.\n" +
        "- An acid and a base reacting to give a salt and water (neutralisation) is a double displacement: H⁺ of the acid pairs with OH⁻ of the base to make water.\n" +
        "- When one product is insoluble, the reaction is also a precipitation reaction.",
      formula: {
        label: "General form",
        latex: "\\text{AB} + \\text{CD} \\rightarrow \\text{AD} + \\text{CB}",
      },
      authoredExample: {
        prompt: "Calcium hydroxide reacts with hydrochloric acid to give calcium chloride and water. Write the balanced equation, show which ions change partners and name the type.",
        steps: [
          "Skeletal: \\(\\text{Ca(OH)}_2 + \\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O}\\).",
          "CaCl₂ needs 2 Cl, so take 2 HCl; the left then has 4 H, so take 2 H₂O.",
          "\\(\\text{Ca(OH)}_2 + 2\\text{HCl} \\rightarrow \\text{CaCl}_2 + 2\\text{H}_2\\text{O}\\). Check: Ca 1 = 1; O 2 = 2; H 4 = 4; Cl 2 = 2.",
          "Ca²⁺ leaves OH⁻ and pairs with Cl⁻; H⁺ leaves Cl⁻ and pairs with OH⁻.",
        ],
        answer: "Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O; a double displacement reaction (a neutralisation)",
      },
      selfCheckExample: {
        prompt: "Is Zn + CuSO₄ → ZnSO₄ + Cu a double displacement reaction? Give a reason.",
        steps: [
          "One reactant, zinc, is a free element, not a compound.",
          "Only one element changes place, so it is a displacement reaction.",
        ],
        answer: "No. It is a displacement reaction, because a free element replaces another in a compound",
      },
      practiceSet: [
        { prompt: "In AgNO₃ + NaCl → AgCl + NaNO₃, which ions exchange partners?", answer: "Ag⁺ pairs with Cl⁻, and Na⁺ pairs with NO₃⁻" },
        { prompt: "What name is given to the double displacement between an acid and a base?", answer: "Neutralisation" },
        { prompt: "How many compounds are on each side of a double displacement reaction?", answer: "Two on each side" },
      ],
      pyqExampleId: "44382402-c28b-4253-8d24-a9593f1521c6",
      traps: [
        {
          title: "Calling neutralisation a combination",
          body: "An acid and a base give TWO products, a salt and water, so it cannot be a combination. It is a double displacement.",
        },
        {
          title: "Thinking double displacement must give a solid",
          body: "A precipitate forms only in some of them. Neutralisation is a double displacement with no precipitate at all.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtscr-precipitate",
      name: "Precipitation reactions",
      intuition:
        "Pour one clear solution into another and a cloudy solid appears at once. The two compounds have swapped ions, and one of the new compounds does not dissolve in water. That solid, which slowly settles, is the precipitate.",
      definition:
        "- **Precipitate:** an insoluble substance formed in a reaction.\n" +
        "- **Precipitation reaction:** any reaction that produces a precipitate.\n" +
        "- The precipitate is shown with (s) or a downward arrow (↓) after its formula; the soluble product stays as (aq).\n" +
        "- A full answer gives the balanced equation and names the precipitate with its colour.",
      table: {
        columns: ["Solutions mixed", "Balanced equation", "Precipitate and colour"],
        rows: [
          {
            cells: ["Sodium sulphate and barium chloride", "Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl", "Barium sulphate, white"],
            pyqExampleId: "3cd1b212-c68f-4846-90b5-5ebfe11b2db8",
            noteAmber: "The papers printed this reaction three times: twice in 2024 and once in 2026.",
          },
          { cells: ["Lead nitrate and potassium iodide", "Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃", "Lead iodide, yellow"] },
          { cells: ["Silver nitrate and sodium chloride", "AgNO₃ + NaCl → AgCl + NaNO₃", "Silver chloride, white"] },
          { cells: ["Barium chloride and dilute sulphuric acid", "BaCl₂ + H₂SO₄ → BaSO₄ + 2HCl", "Barium sulphate, white"] },
        ],
      },
      practiceSet: [
        { prompt: "Lead nitrate solution is added to potassium iodide solution. Name the precipitate and give its colour.", answer: "Lead iodide, yellow" },
        { prompt: "What does a downward arrow after a formula in an equation show?", answer: "That the substance is a precipitate (an insoluble solid)" },
        { prompt: "Sodium chloride solution is poured into silver nitrate solution. Give the balanced equation and the name of the solid formed.", answer: "AgNO₃ + NaCl → AgCl + NaNO₃; white silver chloride" },
      ],
      pyqExampleId: "280c6f2f-2b4c-4b88-80c7-3d53a4833dad",
      traps: [
        {
          title: "An example with no precipitate named",
          body: "\"Write an example\" needs the balanced equation AND the name and colour of the insoluble product. The equation alone leaves a mark behind.",
        },
        {
          title: "Calling the soluble product the precipitate",
          body: "Only the insoluble product is the precipitate. In the barium chloride reactions it is barium sulphate; the other product stays dissolved in the solution.",
        },
      ],
    },
  ],
};
