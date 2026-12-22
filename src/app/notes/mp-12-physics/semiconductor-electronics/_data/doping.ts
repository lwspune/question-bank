import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_SE_DOPING_NOTE: SubtopicNote = {
  subtopicName: "Intrinsic and Extrinsic Semiconductors",
  title: "Intrinsic and Extrinsic Semiconductors: n-type and p-type",
  oneLineDefinition:
    "A pure (intrinsic) semiconductor has as many free electrons as holes, ne = nh = ni; doping it with a few parts per million of a pentavalent donor gives n-type (electrons in majority), and of a trivalent acceptor gives p-type (holes in majority).",
  whyItMatters:
    "8 questions, two in each year from 2023 to 2026, the most of any page here. The written ones ask differences: intrinsic against extrinsic (2023 and 2025) and n-type against p-type (2026, three differences). The objective parts ask whether ne equals nh in a pure crystal (2023 true or false), the majority carriers in p-type (2024 blank, 2026 one line) and in n-type (2025 MCQ), and what a trivalent impurity makes (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppse-carriers",
      name: "Electrons and holes in a pure crystal",
      intuition:
        "In pure silicon every atom shares its four outer electrons with four neighbours. When heat knocks one electron out of a bond, two carriers appear at once: the free electron, and the empty place it left, the hole. They are born in pairs, so in a pure crystal their numbers are always equal.",
      definition:
        "- **Intrinsic semiconductor:** a pure semiconductor such as Si or Ge, with no impurity added. Each atom forms four covalent bonds with its neighbours.\n" +
        "- **Hole:** the vacancy left in a bond when an electron breaks free. It behaves as a positive charge, and it moves when a neighbouring bound electron jumps into it.\n" +
        "- Each broken bond gives one electron and one hole, so in a pure crystal \\(n_e = n_h = n_i\\), where \\(n_i\\) is the intrinsic carrier concentration.\n" +
        "- Electrons and holes both carry current: \\(I = I_e + I_h\\).\n" +
        "- Pairs are made by heat and lost by **recombination** (an electron falling into a hole). At equilibrium the two rates are equal.\n" +
        "- In any semiconductor in equilibrium, pure or doped, \\(n_e n_h = n_i^2\\). Raising one carrier by doping lowers the other.",
      formula: {
        label: "Carrier concentrations",
        latex: "n_e = n_h = n_i \\ \\text{(pure)}, \\qquad n_e\\, n_h = n_i^2 \\ \\text{(any, in equilibrium)}",
        symbols: [
          { symbol: "\\(n_e\\)", meaning: "free electrons per cubic metre" },
          { symbol: "\\(n_h\\)", meaning: "holes per cubic metre" },
          { symbol: "\\(n_i\\)", meaning: "intrinsic carrier concentration of the pure crystal" },
        ],
      },
      authoredExample: {
        prompt: "Pure silicon has \\(n_i = 1.5 \\times 10^{16}\\ \\text{m}^{-3}\\). After doping, the hole concentration is \\(3 \\times 10^{21}\\ \\text{m}^{-3}\\). Find the electron concentration.",
        steps: [
          "Given: \\(n_i = 1.5 \\times 10^{16}\\ \\text{m}^{-3}\\), \\(n_h = 3 \\times 10^{21}\\ \\text{m}^{-3}\\).",
          "Formula: \\(n_e n_h = n_i^2\\), so \\(n_e = \\dfrac{n_i^2}{n_h}\\).",
          "Substitution: \\(n_e = \\dfrac{(1.5 \\times 10^{16})^2}{3 \\times 10^{21}} = \\dfrac{2.25 \\times 10^{32}}{3 \\times 10^{21}}\\).",
          "\\(n_e = 7.5 \\times 10^{10}\\ \\text{m}^{-3}\\). Holes now far outnumber electrons.",
        ],
        answer: "7.5 × 10¹⁰ m⁻³",
      },
      selfCheckExample: {
        prompt: "In a pure germanium rod, the electrons carry 2.6 mA and the holes carry 1.4 mA. What is the total current?",
        steps: ["\\(I = I_e + I_h = 2.6 + 1.4 = 4.0\\) mA."],
        answer: "4.0 mA",
      },
      practiceSet: [
        { prompt: "What is a hole in a semiconductor?", answer: "The vacancy left in a covalent bond when an electron breaks free; it acts as a positive charge" },
        { prompt: "Name the process in which a free electron fills a hole.", answer: "Recombination" },
        { prompt: "Doping a crystal raises its electron concentration. What happens to its hole concentration at the same temperature?", answer: "It falls, since the product of the two stays equal to n_i squared" },
      ],
      pyqExampleId: "e0c2bbaa-15f2-46ed-a9fb-fde2d949a364",
      traps: [
        {
          title: "A hole is a proton",
          body: "A hole is a missing electron in a bond. It behaves like a positive charge, but no positive particle moves; bound electrons hop into it one after another.",
        },
        {
          title: "Equal numbers in every semiconductor",
          body: "\\(n_e = n_h\\) holds only in a PURE crystal. In a doped crystal the numbers are unequal; only their product \\(n_e n_h = n_i^2\\) stays fixed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppse-np",
      name: "n-type and p-type semiconductors",
      intuition:
        "Swap one silicon atom in a million for an atom with five outer electrons, and four of them bond while the fifth wanders off free. Swap it for an atom with only three, and one bond is left one electron short: a hole. A pinch of the right impurity decides which carrier is in charge.",
      definition:
        "- **Doping:** adding a very small amount (a few parts per million) of a suitable impurity to pure Si or Ge.\n" +
        "- **n-type:** doped with a **pentavalent** (valency 5) impurity such as arsenic, antimony or phosphorus. The fifth electron is given away, so the impurity is a **donor**. Electrons are the majority carriers, holes the minority: \\(n_e \\gg n_h\\).\n" +
        "- **p-type:** doped with a **trivalent** (valency 3) impurity such as indium, boron or aluminium. One bond is left with a hole, which accepts an electron, so the impurity is an **acceptor**. Holes are the majority carriers, electrons the minority: \\(n_h \\gg n_e\\).\n" +
        "- The donor adds an energy level just below the conduction band; the acceptor adds one just above the valence band.\n" +
        "- Both types stay **electrically neutral** overall: every extra carrier is balanced by the charge of its ionised impurity atom.",
      table: {
        columns: ["Point", "n-type", "p-type"],
        rows: [
          {
            cells: ["Impurity added", "Pentavalent (valency 5): As, Sb, P", "Trivalent (valency 3): In, B, Al"],
            noteAmber: "Board 2024 asked: a trivalent impurity gives a p-type semiconductor.",
          },
          { cells: ["Name of the impurity atom", "Donor", "Acceptor"] },
          {
            cells: ["Majority carriers", "Electrons", "Holes"],
            noteAmber: "Asked three times: n-type in 2025 (electrons), p-type in 2024 and 2026 (holes).",
          },
          { cells: ["Minority carriers", "Holes", "Electrons"] },
          { cells: ["Carrier numbers", "\\(n_e \\gg n_h\\)", "\\(n_h \\gg n_e\\)"] },
          { cells: ["New energy level", "Donor level just below the conduction band", "Acceptor level just above the valence band"] },
          { cells: ["Overall charge", "Neutral", "Neutral"] },
        ],
      },
      practiceSet: [
        { prompt: "Antimony is added to pure germanium. Which type of semiconductor is formed?", answer: "n-type" },
        { prompt: "From arsenic, aluminium and phosphorus, pick the acceptor impurity.", answer: "Aluminium" },
        { prompt: "What are the minority carriers in a p-type crystal?", answer: "Electrons" },
      ],
      pyqExampleId: "2cc9ecb1-9be6-4bf7-a1d7-113ebe655838",
      traps: [
        {
          title: "Calling n-type crystal negatively charged",
          body: "The n stands for the negative majority carriers, not the charge of the crystal. Each free electron is balanced by a positive donor ion, so an n-type crystal is neutral. The same holds for p-type.",
        },
        {
          title: "Swapping donor and acceptor",
          body: "A donor GIVES an electron, so it is pentavalent and makes n-type. An acceptor TAKES an electron (it has a hole), so it is trivalent and makes p-type. A trivalent impurity never gives n-type.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppse-purevsdoped",
      name: "Intrinsic and extrinsic semiconductors compared",
      intuition:
        "A pure crystal is at the mercy of temperature: only heat decides how many carriers it has, and at room temperature that is very few. Doping hands the control to us: the amount of impurity sets the conductivity.",
      definition:
        "- An **intrinsic** semiconductor is pure; an **extrinsic** one is doped with a pentavalent or trivalent impurity.\n" +
        "- A \"write the differences\" answer gives each point for BOTH sides, in a two-column table. Two differences for a 2-mark question, more when the marks ask for more.",
      table: {
        columns: ["Point", "Intrinsic semiconductor", "Extrinsic semiconductor"],
        rows: [
          { cells: ["What it is", "Pure Si or Ge, no impurity", "Si or Ge doped with a few parts per million of impurity"] },
          {
            cells: ["Electrons and holes", "Equal: \\(n_e = n_h = n_i\\)", "Unequal: \\(n_e \\gg n_h\\) (n-type) or \\(n_h \\gg n_e\\) (p-type)"],
            noteAmber: "Board 2023 and 2025 asked the differences between intrinsic and extrinsic semiconductors.",
          },
          { cells: ["Conductivity", "Very low", "Much higher"] },
          { cells: ["Conductivity depends on", "Temperature only", "Amount of doping as well as temperature"] },
          { cells: ["Types", "One kind only", "Two kinds: n-type and p-type"] },
        ],
      },
      practiceSet: [
        { prompt: "Is a germanium crystal doped with indium intrinsic or extrinsic?", answer: "Extrinsic (it is p-type)" },
        { prompt: "In which kind of semiconductor can the conductivity be set by the amount of impurity?", answer: "Extrinsic" },
        { prompt: "About how much impurity is added when a semiconductor is doped?", answer: "A few parts per million" },
      ],
      pyqExampleId: "52a42b92-9140-4dd7-a76b-64442f31dbe1",
      traps: [
        {
          title: "Writing one side of a difference",
          body: "\"An intrinsic semiconductor is pure\" is not a difference on its own. Write the matching point for the extrinsic side too (doped with impurity), or the point is not counted.",
        },
      ],
    },
  ],
};
