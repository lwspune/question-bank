import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_MN_REACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "The Reactivity Series",
  title: "The Reactivity Series and Displacement",
  oneLineDefinition:
    "The reactivity series lists metals in decreasing order of activity, worked out from displacement reactions; a metal displaces any metal below it from a solution of its salt.",
  whyItMatters:
    "18 questions, ten of them from the board papers. The board gives four metal and salt pairs and asks in which new products form (2024, 2025), names a metal that displaces iron but not aluminium, and asks what you see when iron or zinc is put in copper sulphate or ferrous sulphate solution. The textbook adds the table of four metals A, B, C and D to be put in order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsmn-displacement",
      name: "Displacement from salt solutions",
      intuition:
        "Put an iron nail in blue copper sulphate solution: after a while the nail is coated brown with copper and the solution turns pale green. Iron has pushed copper out of its salt because iron is more reactive. Put copper in green ferrous sulphate and nothing happens.",
      definition:
        "- **A more reactive metal displaces a less reactive metal from its salt solution.** If metal A displaces B, A is more reactive than B.\n" +
        "- Iron in copper sulphate: \\(\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)\\). Blue fades to pale green; a reddish-brown coat of copper forms on the iron.\n" +
        "- Zinc in ferrous sulphate: \\(\\text{Zn} + \\text{FeSO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{Fe}\\). The light green colour fades and iron is deposited.\n" +
        "- No reaction when the metal added is less reactive: copper in ferrous sulphate, silver in ferrous sulphate, aluminium in calcium sulphate.\n" +
        "- Food cans are coated with **tin, not zinc**, because zinc is more reactive and would react with the food.",
      formula: {
        label: "Displacement",
        latex: "\\text{A} + \\text{BX} \\rightarrow \\text{AX} + \\text{B}\\quad(\\text{A more reactive than B})",
      },
      authoredExample: {
        prompt: "In which of these do new products form? (i) CuSO₄ + Mg (ii) FeSO₄ + Pb (iii) CaSO₄ + Al (iv) ZnSO₄ + Ca",
        steps: [
          "(i) Magnesium is above copper: \\(\\text{CuSO}_4 + \\text{Mg} \\rightarrow \\text{MgSO}_4 + \\text{Cu}\\). New products.",
          "(ii) Lead is below iron: no reaction.",
          "(iii) Aluminium is below calcium: no reaction.",
          "(iv) Calcium is above zinc: \\(\\text{ZnSO}_4 + \\text{Ca} \\rightarrow \\text{CaSO}_4 + \\text{Zn}\\). New products.",
        ],
        answer: "(i) and (iv)",
      },
      selfCheckExample: {
        prompt: "A metal M displaces iron from ferrous sulphate but not aluminium from aluminium sulphate. Is M magnesium, copper, lead or zinc?",
        steps: [
          "M is more reactive than iron, so it is not copper or lead.",
          "M is less reactive than aluminium, so it is not magnesium.",
        ],
        answer: "Zinc",
      },
      practiceSet: [
        { prompt: "What would you observe when zinc is added to iron(II) sulphate solution? Write the equation.", answer: "The pale green colour fades and iron is deposited: Zn + FeSO₄ → ZnSO₄ + Fe" },
        { prompt: "Which pair gives a displacement reaction: NaCl and Cu, MgCl₂ and Al, FeSO₄ and Ag, or AgNO₃ and Cu?", answer: "AgNO₃ and Cu: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag" },
        { prompt: "Why are food cans coated with tin and not with zinc?", answer: "Zinc is more reactive than tin and would react with the food" },
      ],
      pyqExampleId: "b3aaa7ce-19ca-4bdf-8663-31549b9a1f47",
      traps: [
        {
          title: "Reading the reaction backwards",
          body: "It is the free metal that must be more reactive than the metal in the salt. Copper in iron sulphate does nothing, even though iron in copper sulphate reacts.",
        },
        {
          title: "Calling the iron sulphate solution blue",
          body: "Copper sulphate is blue and iron(II) sulphate pale green. As iron displaces copper, blue changes to pale green.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsmn-series",
      name: "The reactivity series",
      intuition:
        "Line up the results of many displacement reactions and a single order appears, from potassium at the top to gold at the bottom. Hydrogen sits in the list too: metals above it can push it out of dilute acids.",
      definition:
        "- The **reactivity series** is a list of metals arranged in **decreasing order of their activities**.\n" +
        "- It is developed from **displacement reactions** (and reactions with water and acids): a metal that displaces another is placed above it.\n" +
        "- Metals above **hydrogen** displace it from dilute acids; copper, mercury, silver and gold do not.\n" +
        "- To order unknown metals from a table, count how many salts each one displaces: the one that displaces most is the most reactive.",
      table: {
        columns: ["Metal", "Symbol", "Reactivity"],
        rows: [
          { cells: ["Potassium", "K", "Most reactive"] },
          { cells: ["Sodium", "Na", ""] },
          { cells: ["Calcium", "Ca", ""] },
          { cells: ["Magnesium", "Mg", ""] },
          { cells: ["Aluminium", "Al", ""] },
          { cells: ["Zinc", "Zn", ""] },
          { cells: ["Iron", "Fe", ""] },
          { cells: ["Lead", "Pb", "Last metal above hydrogen"] },
          {
            cells: ["Hydrogen", "H", "Reference point"],
            noteAmber: "Two metals that displace hydrogen from dilute acids: zinc, magnesium. Two that do not: copper, silver.",
            pyqExampleId: "1c75555c-51b2-4491-a779-d033ce818f30",
          },
          { cells: ["Copper", "Cu", ""] },
          { cells: ["Mercury", "Hg", ""] },
          { cells: ["Silver", "Ag", ""] },
          { cells: ["Gold", "Au", "Least reactive"] },
        ],
      },
      practiceSet: [
        { prompt: "Arrange aluminium, calcium, copper and lead in the order of the reactivity series.", answer: "Calcium > aluminium > lead > copper" },
        { prompt: "On the basis of which type of reaction is the reactivity series decided?", answer: "Displacement reactions" },
        { prompt: "Metal B displaces iron, copper and zinc from their salts; C displaces only iron and copper. Which is more reactive?", answer: "B" },
      ],
      pyqExampleId: "d48601c4-7fa6-46b1-a239-e3bf53a89df5",
      traps: [
        {
          title: "Putting aluminium above magnesium",
          body: "The order is K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Hg, Ag, Au. Learn it with hydrogen in its place.",
        },
        {
          title: "Saying lead does not displace hydrogen",
          body: "Lead lies just above hydrogen in the series. The metals that do not give hydrogen with dilute acids are those below it: copper, mercury, silver and gold.",
        },
      ],
    },
  ],
};
