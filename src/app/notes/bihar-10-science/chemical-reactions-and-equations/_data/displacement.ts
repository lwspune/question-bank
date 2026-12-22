import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CR_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement and Double Displacement Reactions",
  title: "Displacement and Double Displacement Reactions",
  oneLineDefinition:
    "In a displacement reaction a more reactive metal pushes a less reactive metal out of its salt solution; in a double displacement reaction two compounds swap their ions, often giving an insoluble precipitate.",
  whyItMatters:
    "2 questions, both 2024 MCQs: which metal iron can push out of its salt solution, and the type of the reaction of zinc with copper sulphate. Both rest on one idea, the order of reactivity of metals.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btscr-metal-swap",
      name: "Displacement by a more reactive metal",
      intuition:
        "A stronger metal takes the place of a weaker one in its compound, the way a stronger player takes a seat from a weaker one. A weaker metal cannot push out a stronger one.",
      definition:
        "- **Displacement reaction:** a **more reactive** element takes the place of a **less reactive** one in its compound.\n" +
        "- **Iron nail in copper sulphate solution:** the blue colour fades and the nail gets a **brownish coat** of copper: \\(\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)\\)\n" +
        "- Lead also displaces copper: \\(\\text{Pb}(s) + \\text{CuCl}_2(aq) \\rightarrow \\text{PbCl}_2(aq) + \\text{Cu}(s)\\)\n" +
        "- **Order of reactivity** (most to least): K, Na, Ca, Mg, Al, Zn, Fe, Pb, Cu, Ag, Au.\n" +
        "- A metal can displace only the metals BELOW it in this list. Iron can push out copper and silver, never sodium, calcium or magnesium.",
      table: {
        columns: ["Metal added", "Salt solution", "Does it react?"],
        rows: [
          { cells: ["Iron", "Copper sulphate", "Yes, copper is pushed out"] },
          { cells: ["Copper", "Iron sulphate", "No, copper is less reactive"] },
          { cells: ["Copper", "Silver nitrate", "Yes, silver is pushed out"] },
          { cells: ["Iron", "Magnesium sulphate", "No, magnesium is more reactive"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does the blue colour of copper sulphate solution fade when an iron nail is dipped in it?", answer: "Iron displaces copper, forming ferrous sulphate, which is pale green" },
        { prompt: "Can silver displace copper from copper sulphate solution?", answer: "No, silver is less reactive than copper" },
        { prompt: "Which is more reactive, aluminium or zinc?", answer: "Aluminium" },
      ],
      pyqExampleId: "d07a019a-bf39-4e2b-a442-e0923fd0dcbb",
      traps: [
        {
          title: "Iron displacing sodium or magnesium",
          body: "Sodium, calcium and magnesium are ABOVE iron in reactivity. Iron can displace only metals below it, such as copper.",
        },
        {
          title: "Displacement or double displacement",
          body: "If a METAL (an element) goes in and a different metal comes out, it is displacement. If two COMPOUNDS swap partners, it is double displacement.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btscr-ion-swap",
      name: "Double displacement and precipitation",
      intuition:
        "Two dancing couples swap partners. In a double displacement reaction two compounds in solution exchange their ions, and often one of the new pairs cannot stay dissolved and drops out as a solid.",
      definition:
        "- **Double displacement reaction:** two compounds **exchange ions** to form two new compounds.\n" +
        "- If one product is an **insoluble solid**, it settles as a **precipitate**; such a reaction is a **precipitation reaction**.\n" +
        "- Lead nitrate with potassium iodide gives a **yellow** precipitate of lead iodide.\n" +
        "- Barium chloride with a sulphate gives a **white** precipitate of barium sulphate.",
      formula: {
        label: "Exchange of partners",
        latex: "\\text{AB} + \\text{CD} \\rightarrow \\text{AD} + \\text{CB}",
      },
      authoredExample: {
        prompt: "Barium chloride solution is mixed with sodium sulphate solution. Write the balanced equation, name the type of reaction and name the precipitate.",
        steps: [
          "The ions swap: barium joins sulphate, sodium joins chloride.",
          "\\(\\text{Na}_2\\text{SO}_4(aq) + \\text{BaCl}_2(aq) \\rightarrow \\text{BaSO}_4(s) + 2\\text{NaCl}(aq)\\)",
          "Check: Na 2 = 2; Cl 2 = 2; Ba 1 = 1; S 1 = 1; O 4 = 4.",
          "Barium sulphate does not dissolve, so it settles as a white solid.",
        ],
        answer: "Double displacement (precipitation) reaction; the white precipitate is barium sulphate",
      },
      selfCheckExample: {
        prompt: "Silver nitrate solution is added to sodium chloride solution and a white solid forms. Write the equation and name the solid.",
        steps: [
          "Silver joins chloride; sodium joins nitrate.",
          "\\(\\text{AgNO}_3(aq) + \\text{NaCl}(aq) \\rightarrow \\text{AgCl}(s) + \\text{NaNO}_3(aq)\\)",
          "Check: Ag 1 = 1; N 1 = 1; O 3 = 3; Na 1 = 1; Cl 1 = 1.",
        ],
        answer: "AgNO₃ + NaCl → AgCl + NaNO₃; the white solid is silver chloride",
      },
      practiceSet: [
        { prompt: "What colour is the precipitate when lead nitrate solution is mixed with potassium iodide solution?", answer: "Yellow (lead iodide)" },
        { prompt: "What is an insoluble solid formed in a reaction called?", answer: "A precipitate" },
        { prompt: "Name the type of reaction between two salt solutions that swap their ions.", answer: "Double displacement reaction" },
      ],
      traps: [
        {
          title: "Every double displacement gives a precipitate",
          body: "Only when a product is insoluble does a precipitate form. The exchange of ions is what makes it double displacement.",
        },
      ],
    },
  ],
};
