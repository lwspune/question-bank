import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_SE_DOPING_NOTE: SubtopicNote = {
  subtopicName: "Intrinsic and Extrinsic Semiconductors",
  title: "Pure and Doped Semiconductors: n-type and p-type",
  oneLineDefinition:
    "A pure (intrinsic) crystal has equal numbers of free electrons and holes, ne = nh = ni; a few parts per million of a pentavalent donor make it n-type (electrons in majority) and of a trivalent acceptor make it p-type (holes in majority), and in every case ne × nh = ni² at equilibrium.",
  whyItMatters:
    "5 questions, the most of any page here, from every year 2024 to 2026. Three are 2-mark short answers: the hole concentration from ne × nh = ni² (2025), two differences between p-type and n-type (2026 Exam 1) and the differences between intrinsic and extrinsic semiconductors (2026 Exam 2). Two are MCQs: that a p-type semiconductor is electrically neutral (2024) and that phosphorus gives n-type silicon (2026 Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapse-pairs",
      name: "Electrons and holes, and the rule ne × nh = ni²",
      intuition:
        "In pure silicon each atom holds hands with four neighbours through shared electrons. Heat now and then shakes one electron loose. Two carriers are born at that moment: the free electron, and the empty place it left behind, which we call a hole. Because they are born together, a pure crystal always has as many holes as free electrons.",
      definition:
        "- **Intrinsic semiconductor:** pure Si or Ge, with no impurity. Each atom forms four covalent bonds.\n" +
        "- **Hole:** the vacancy left in a bond when an electron breaks free. It acts as an effective positive charge; it moves when a bound electron from a nearby bond jumps into it.\n" +
        "- In a pure crystal every broken bond gives one electron and one hole, so \\(n_e = n_h = n_i\\).\n" +
        "- At \\(T = 0\\) K no bond is broken and the pure crystal behaves as an insulator.\n" +
        "- **Recombination:** a free electron meets a hole and fills it. At equilibrium, pairs are made as fast as they recombine.\n" +
        "- The current is carried by both: \\(I = I_e + I_h\\).\n" +
        "- In equilibrium, pure or doped, \\(n_e n_h = n_i^2\\). When doping raises one carrier, the other falls.\n" +
        "- In a doped crystal nearly every impurity atom gives one carrier, so the majority concentration is close to the impurity concentration.",
      formula: {
        label: "Carrier concentrations at thermal equilibrium",
        latex: "n_e = n_h = n_i \\ \\text{(pure crystal)}, \\qquad n_e\\, n_h = n_i^2 \\ \\text{(pure or doped)}",
        symbols: [
          { symbol: "\\(n_e\\)", meaning: "number of free electrons per cubic metre" },
          { symbol: "\\(n_h\\)", meaning: "number of holes per cubic metre" },
          { symbol: "\\(n_i\\)", meaning: "intrinsic carrier concentration of the pure crystal" },
        ],
      },
      authoredExample: {
        prompt: "A germanium crystal has an intrinsic carrier concentration of \\(2 \\times 10^{19}\\ \\text{m}^{-3}\\). It is doped with boron, and the hole concentration becomes \\(4 \\times 10^{23}\\ \\text{m}^{-3}\\). Find the electron concentration at thermal equilibrium.",
        steps: [
          "Given: \\(n_i = 2 \\times 10^{19}\\ \\text{m}^{-3}\\), \\(n_h = 4 \\times 10^{23}\\ \\text{m}^{-3}\\).",
          "Formula: \\(n_e n_h = n_i^2\\), so \\(n_e = \\dfrac{n_i^2}{n_h}\\).",
          "Substitution: \\(n_e = \\dfrac{(2 \\times 10^{19})^2}{4 \\times 10^{23}} = \\dfrac{4 \\times 10^{38}}{4 \\times 10^{23}}\\).",
          "Answer: \\(n_e = 1 \\times 10^{15}\\ \\text{m}^{-3}\\). Boron is trivalent, so the crystal is p-type and the electrons are now the minority.",
        ],
        answer: "1 × 10¹⁵ m⁻³",
      },
      selfCheckExample: {
        prompt: "A doped sample has \\(4 \\times 10^{21}\\) free electrons and \\(1 \\times 10^{11}\\) holes in each cubic metre. Find the intrinsic carrier concentration of the material.",
        steps: [
          "\\(n_i^2 = n_e n_h = (4 \\times 10^{21})(1 \\times 10^{11}) = 4 \\times 10^{32}\\).",
          "\\(n_i = \\sqrt{4 \\times 10^{32}} = 2 \\times 10^{16}\\ \\text{m}^{-3}\\).",
        ],
        answer: "2 × 10¹⁶ m⁻³",
      },
      practiceSet: [
        { prompt: "A pure crystal has \\(7 \\times 10^{15}\\) free electrons in each cubic metre. How many holes does each cubic metre hold?", answer: "\\(7 \\times 10^{15}\\), the same number" },
        { prompt: "What is a hole in a semiconductor?", answer: "The vacancy left in a covalent bond when an electron breaks free; it acts as a positive charge" },
        { prompt: "How does pure silicon behave at 0 K?", answer: "As an insulator, since no bond is broken" },
      ],
      pyqExampleId: "4b827733-fe64-48c1-9a16-29d36ade6365",
      traps: [
        {
          title: "Using ne = nh in a doped crystal",
          body: "Equal numbers hold only in a PURE crystal. Once the crystal is doped the two are unequal, and only the product \\(n_e n_h = n_i^2\\) stays fixed. Divide \\(n_i^2\\) by the known carrier; do not copy the known value.",
        },
        {
          title: "Forgetting to square ni",
          body: "The rule uses \\(n_i^2\\). Write the square as a separate step, with the power of ten doubled, before you divide. Dividing \\(n_i\\) itself gives an answer wrong by a huge factor, and the unit \\(\\text{m}^{-3}\\) must be written with the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapse-dopants",
      name: "n-type and p-type semiconductors",
      intuition:
        "Replace one silicon atom in a million by an atom with five outer electrons. Four of them bond with the neighbours, and the fifth is left over, loosely held, and soon free. Replace it instead by an atom with only three, and one bond is short of an electron: a hole. The valency of a tiny pinch of impurity decides which carrier runs the crystal.",
      definition:
        "- **Doping:** adding a very small amount (a few parts per million) of a suitable impurity to pure Si or Ge. The impurity atoms take the place of some Si or Ge atoms in the lattice.\n" +
        "- **n-type:** doped with a **pentavalent** impurity (valency 5): arsenic, antimony or phosphorus. The fifth electron is set free with very little energy (about 0.01 eV in Ge, 0.05 eV in Si), so the impurity is a **donor**. Electrons are the majority carriers and holes the minority: \\(n_e \\gg n_h\\).\n" +
        "- **p-type:** doped with a **trivalent** impurity (valency 3): indium, boron or aluminium. One bond has a hole, which accepts an electron from a neighbour, so the impurity is an **acceptor**. Holes are the majority carriers and electrons the minority: \\(n_h \\gg n_e\\).\n" +
        "- In the band picture, a donor adds a level just below the conduction band and an acceptor adds a level just above the valence band.\n" +
        "- **Both types are electrically neutral.** Each free electron of n-type is matched by a fixed positive donor ion, and each hole of p-type by a fixed negative acceptor ion. The letters n and p name the majority carrier, not a charge on the crystal.",
      table: {
        columns: ["Point", "n-type semiconductor", "p-type semiconductor"],
        rows: [
          {
            cells: ["Impurity added", "Pentavalent: P, As, Sb", "Trivalent: B, Al, In"],
            noteAmber: "Board 2026 (Exam 2) asked which element is doped into silicon to give n-type: phosphorus.",
          },
          { cells: ["Name of the impurity", "Donor", "Acceptor"] },
          {
            cells: ["Majority carriers", "Electrons", "Holes"],
            noteAmber: "Board 2026 (Exam 1) asked two differences between p-type and n-type.",
          },
          { cells: ["Minority carriers", "Holes", "Electrons"] },
          { cells: ["Carrier numbers", "\\(n_e \\gg n_h\\)", "\\(n_h \\gg n_e\\)"] },
          { cells: ["New energy level", "Donor level just below the conduction band", "Acceptor level just above the valence band"] },
          {
            cells: ["Charge on the crystal", "Neutral", "Neutral"],
            pyqExampleId: "36ade281-dc33-4bce-80a4-404b9e6425bc",
            noteAmber: "Board 2024 asked whether a p-type semiconductor is positive, negative or neutral: neutral.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Antimony is added to pure germanium. Which type of semiconductor is formed?", answer: "n-type" },
        { prompt: "From indium, arsenic and antimony, pick the impurity that gives p-type silicon.", answer: "Indium" },
        { prompt: "What are the minority carriers in an n-type crystal?", answer: "Holes" },
        { prompt: "Why is an n-type crystal not negatively charged?", answer: "Every free electron is balanced by a fixed positive donor ion, so the crystal stays neutral" },
      ],
      pyqExampleId: "0733d097-728a-44de-8c84-6c2cd53b50a8",
      traps: [
        {
          title: "Calling a p-type crystal positive",
          body: "The p stands for the positive majority carriers (holes), not for the charge of the crystal. Neutral atoms were added to a neutral crystal, so the crystal stays neutral. The option \"positive\" is the one a hurried student picks.",
        },
        {
          title: "Picking a trivalent element for n-type",
          body: "Boron, aluminium and indium are trivalent and give p-type. For n-type the impurity must be pentavalent: phosphorus, arsenic or antimony.",
        },
        {
          title: "A difference written for one side only",
          body: "\"n-type has electrons as majority carriers\" is half a point. Write the matching p-type entry beside it (holes as majority carriers), in a two-column table, or the point may not be counted.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapse-intext",
      name: "Intrinsic and extrinsic semiconductors compared",
      intuition:
        "A pure crystal leaves everything to the weather: only temperature decides how many carriers it has, and at room temperature that is very few. Doping takes the control into our hands, since the amount of impurity now sets how well the crystal conducts.",
      definition:
        "- An **intrinsic** semiconductor is pure Si or Ge; an **extrinsic** semiconductor is Si or Ge doped with a pentavalent or trivalent impurity.\n" +
        "- A \"distinguish\" answer is a two-column table: each point is written for BOTH kinds. Two clear points answer a 2-mark question.",
      table: {
        columns: ["Point", "Intrinsic semiconductor", "Extrinsic semiconductor"],
        rows: [
          { cells: ["Composition", "Pure, no impurity added", "Doped with a few parts per million of impurity"] },
          {
            cells: ["Electrons and holes", "Equal: \\(n_e = n_h = n_i\\)", "Unequal: \\(n_e \\gg n_h\\) in n-type, \\(n_h \\gg n_e\\) in p-type"],
            noteAmber: "Board 2026 (Exam 2) asked the differences between intrinsic and extrinsic semiconductors.",
          },
          { cells: ["Conductivity", "Low", "Much higher"] },
          { cells: ["Conductivity controlled by", "Temperature only", "Amount of impurity as well as temperature"] },
          { cells: ["Kinds", "One kind", "Two kinds, n-type and p-type"] },
        ],
      },
      practiceSet: [
        { prompt: "A silicon crystal has a few parts per million of aluminium added. Is it intrinsic or extrinsic?", answer: "Extrinsic (it is p-type)" },
        { prompt: "In which kind of semiconductor does the conductivity depend on temperature alone?", answer: "Intrinsic" },
        { prompt: "State the two kinds of extrinsic semiconductor.", answer: "n-type and p-type" },
      ],
      pyqExampleId: "c79b702a-7b14-4bdd-b976-9bab9b39f302",
      traps: [
        {
          title: "Saying an extrinsic semiconductor conducts like a metal",
          body: "Doping raises the conductivity a great deal, but the crystal is still a semiconductor. Write \"much higher than the pure crystal\", not \"as high as a metal\".",
        },
      ],
    },
  ],
};
