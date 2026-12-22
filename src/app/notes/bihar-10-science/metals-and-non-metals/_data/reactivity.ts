import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_MN_REACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "The Reactivity Series",
  title: "The Reactivity Series and Displacement Reactions",
  oneLineDefinition:
    "The reactivity series lists metals from the most reactive (potassium) to the least reactive (gold), and a metal higher in it can push a lower metal out of that metal's salt solution.",
  whyItMatters:
    "2 questions, both MCQs in 2026: the least reactive metal among magnesium, iron, zinc and aluminium, and which metal can displace zinc from zinc sulphate solution.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsmn-series-order",
      name: "The order of the reactivity series",
      intuition:
        "Think of the series as a ladder. The metals at the top give away electrons most easily and react fiercely; the ones at the bottom hardly react at all, which is why gold and silver are found lying free in the ground.",
      definition:
        "- The **reactivity (activity) series** is a list of metals in order of **decreasing reactivity**, built from displacement experiments.\n" +
        "- A short way to remember the order: **K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Hg, Ag, Au**.\n" +
        "- Metals **above hydrogen** give hydrogen gas with dilute hydrochloric or sulphuric acid; metals **below hydrogen** (copper, mercury, silver, gold) do not.\n" +
        "- To find the least reactive metal in a list, pick the one **lowest** in the series; for the most reactive, the **highest**.",
      table: {
        columns: ["Metal", "Place in the series", "A fact to remember"],
        rows: [
          { cells: ["Potassium (K)", "Most reactive", "Catches fire in air, kept under kerosene"] },
          { cells: ["Sodium (Na)", "Second", "Reacts violently with cold water"] },
          { cells: ["Calcium (Ca)", "Third", "Reacts with cold water, less violently"] },
          { cells: ["Magnesium (Mg)", "Fourth", "Reacts with hot water"] },
          { cells: ["Aluminium (Al)", "Fifth", "Reacts with steam"] },
          { cells: ["Zinc (Zn)", "Sixth", "Reacts with steam"] },
          {
            cells: ["Iron (Fe)", "Seventh", "Reacts with steam; lowest of Mg, Al, Zn and Fe"],
            noteAmber: "Board 2026 asked the least reactive of Mg, Fe, Zn and Al: iron.",
          },
          { cells: ["Lead (Pb)", "Eighth", "Just above hydrogen"] },
          { cells: ["Copper (Cu)", "Below hydrogen", "No hydrogen from dilute acids"] },
          { cells: ["Mercury (Hg)", "Below copper", "No hydrogen from dilute acids"] },
          { cells: ["Silver (Ag)", "Below mercury", "Found free in nature"] },
          { cells: ["Gold (Au)", "Least reactive", "Found free in nature"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is more reactive: aluminium or lead?", answer: "Aluminium (it is higher in the series)" },
        { prompt: "Name a metal that does not give hydrogen with dilute hydrochloric acid.", answer: "Copper (also mercury, silver or gold)" },
        { prompt: "Arrange calcium, copper and zinc in decreasing order of reactivity.", answer: "Calcium > zinc > copper" },
      ],
      pyqExampleId: "1d54a5b3-b440-4856-85f4-8921cb6cb0fb",
      traps: [
        {
          title: "Reading the series upside down",
          body: "Potassium at the top is the MOST reactive; gold at the bottom is the LEAST. The least reactive metal in a list is the one lowest down.",
        },
        {
          title: "Putting aluminium below zinc",
          body: "Aluminium is above zinc and iron. Its protective oxide layer makes it look unreactive in daily life, but it is a reactive metal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsmn-push-out",
      name: "Displacement: a stronger metal takes the place of a weaker one",
      intuition:
        "Drop an iron nail into blue copper sulphate solution. After a while the nail turns brownish and the blue colour fades. Iron, being more reactive, has pushed copper out of its salt and taken its place.",
      definition:
        "- **Metal A + salt solution of metal B → salt of A + metal B**, but **only if A is more reactive than B** (higher in the series).\n" +
        "- If A is **less** reactive than B, **no reaction** takes place.\n" +
        "- NCERT's example: iron displaces copper from copper sulphate. The solution goes from **blue to pale green** (iron(II) sulphate) and a **brown coat of copper** forms on the iron.\n" +
        "- To answer \"which metal can displace X\", choose a metal **above X** in the series.",
      formula: {
        label: "Iron displacing copper",
        latex: "\\text{Fe} + \\text{CuSO}_4 \\rightarrow \\text{FeSO}_4 + \\text{Cu}",
      },
      authoredExample: {
        prompt: "A copper wire is dipped in silver nitrate solution. Will a reaction take place? If yes, write the balanced equation.",
        steps: [
          "Copper is above silver in the reactivity series, so copper can displace silver.",
          "Equation: \\(\\text{Cu} + 2\\text{AgNO}_3 \\rightarrow \\text{Cu(NO}_3)_2 + 2\\text{Ag}\\).",
          "Check: Cu 1 = 1, Ag 2 = 2, N 2 = 2, O 6 = 6.",
        ],
        answer: "Yes: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag; silver collects on the wire and the solution turns blue",
      },
      selfCheckExample: {
        prompt: "A strip of lead is placed in copper(II) chloride solution. Will copper be displaced? Write the equation if it is.",
        steps: [
          "Lead is above copper in the series, so lead is more reactive.",
          "\\(\\text{Pb} + \\text{CuCl}_2 \\rightarrow \\text{PbCl}_2 + \\text{Cu}\\).",
        ],
        answer: "Yes: Pb + CuCl₂ → PbCl₂ + Cu",
      },
      practiceSet: [
        { prompt: "Can silver displace copper from copper sulphate solution? Why?", answer: "No: silver is below copper in the series, so it is less reactive" },
        { prompt: "An iron nail is kept in copper sulphate solution. What colour change do you see in the solution?", answer: "Blue changes to pale green" },
        { prompt: "Which metal can displace aluminium from aluminium chloride solution: iron or magnesium?", answer: "Magnesium, because it is above aluminium" },
      ],
      pyqExampleId: "3e56d5ee-afc3-4584-9141-c45acf82ba2a",
      traps: [
        {
          title: "Any metal can displace any other",
          body: "Displacement happens only when the free metal is higher in the series than the metal in the salt. A copper strip dropped into iron(II) sulphate solution does nothing.",
        },
        {
          title: "Forgetting to balance the silver",
          body: "Silver nitrate has one silver per formula, so copper needs two AgNO₃ and gives two Ag. Count every atom before you finish.",
        },
      ],
    },
  ],
};
