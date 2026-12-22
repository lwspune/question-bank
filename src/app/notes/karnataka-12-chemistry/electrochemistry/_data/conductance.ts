import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_EC_CONDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Conductance of Electrolytic Solutions",
  title: "Conductance: Conductors, Molar Conductivity, Kohlrausch's Law and Weak Acids",
  oneLineDefinition:
    "Materials are conductors, semiconductors or insulators by how well they conduct; for a solution, molar conductivity Λm = κ × 1000/c rises to a limiting value Λ°m as the solution is diluted, Kohlrausch's law builds Λ°m from its ions, and α = Λm/Λ°m gives a weak electrolyte's degree of dissociation and Ka.",
  whyItMatters:
    "5 questions: one from 2024, two from 2025 and two from 2026. Two are MCQs: the name of the molar conductivity as concentration approaches zero (2024) and picking the one non-semiconductor from a list (2025). The other three are 3-mark numerical problems: the dissociation constant of acetic acid from its conductivity (2025), and from the 2026 papers, λ° of Cl⁻ from CaCl₂ data and the degree of dissociation of methanoic acid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacec-conductortypes",
      name: "Conductors, semiconductors and insulators",
      intuition:
        "In a metal the current is carried by electrons that drift through a fixed lattice, so the metal itself does not change. In a solution the current is carried by ions that move to the electrodes, and chemical change happens there. Heating shakes a metal's lattice and gets in the electrons' way, but it helps ions move through a liquid.",
      definition:
        "- **Conductors:** metals and their alloys have very large conductivity. Some non-metals, **carbon-black, graphite** and some organic polymers, also conduct by electrons.\n" +
        "- **Semiconductors:** conductivity between conductors and insulators: **silicon, doped silicon, gallium arsenide**.\n" +
        "- **Insulators:** very low conductivity: glass, ceramics.\n" +
        "- **Superconductors:** zero resistivity, so infinite conductivity.\n" +
        "- **Electronic (metallic) conductance** depends on the nature and structure of the metal, the number of valence electrons per atom, and temperature: it DECREASES as temperature rises.\n" +
        "- **Electrolytic (ionic) conductance** depends on the nature of the electrolyte, the size of its ions and their solvation, the nature and viscosity of the solvent, the concentration, and temperature: it INCREASES as temperature rises.",
      table: {
        columns: ["Class", "Conductivity", "Examples"],
        rows: [
          { cells: ["Conductor", "Very large", "Metals, alloys, graphite, carbon-black"] },
          {
            cells: ["Semiconductor", "Between conductors and insulators", "Silicon, doped silicon, gallium arsenide"],
            noteAmber: "Board 2025 asked which item of such a list is NOT a semiconductor.",
          },
          { cells: ["Insulator", "Very low", "Glass, ceramics"] },
          { cells: ["Superconductor", "Infinite (zero resistivity)", "Some metals and alloys at very low temperature, some ceramics and mixed oxides"] },
        ],
      },
      practiceSet: [
        { prompt: "To which class of materials does glass belong?", answer: "Insulators" },
        { prompt: "How does the conductivity of copper wire change when it is heated?", answer: "It decreases" },
        { prompt: "How does the conductivity of a KCl solution change when it is warmed?", answer: "It increases" },
        { prompt: "What is the resistivity of a superconductor?", answer: "Zero" },
      ],
      pyqExampleId: "79e1da89-9c06-4ff4-8ec5-cd02b9e8521c",
      traps: [
        {
          title: "Calling carbon a semiconductor",
          body: "Silicon sits next to carbon in the periodic table, but graphite and carbon-black are CONDUCTORS. The book's semiconductors are silicon, doped silicon and gallium arsenide.",
        },
        {
          title: "One temperature rule for both",
          body: "Heating lowers the conductance of a metal but raises the conductance of an electrolyte solution. A one-mark answer that gives the same trend for both is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacec-molarcond",
      name: "Conductivity, molar conductivity and the limiting value",
      intuition:
        "Conductivity κ looks at one cube of solution, so adding water, which leaves fewer ions in each cube, lowers it. Molar conductivity follows all the ions of one mole wherever they go. On dilution those ions get more room and move more freely, so Λm climbs, and as the concentration approaches zero it levels off at its limiting value.",
      definition:
        "- **Conductivity** \\(\\kappa = \\dfrac{1}{\\rho} = \\dfrac{G^*}{R}\\), where the cell constant \\(G^* = l/A\\) (cm⁻¹); unit S cm⁻¹.\n" +
        "- **Molar conductivity** \\(\\Lambda_m = \\dfrac{\\kappa}{c}\\); with κ in S cm⁻¹ and c in mol L⁻¹, \\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}\\), unit S cm² mol⁻¹.\n" +
        "- **On dilution:** κ decreases, \\(\\Lambda_m\\) increases.\n" +
        "- **Limiting molar conductivity** \\(\\Lambda_m^{\\circ}\\): the molar conductivity when the concentration approaches zero (infinite dilution).\n" +
        "- **Strong electrolyte:** \\(\\Lambda_m = \\Lambda_m^{\\circ} - A\\sqrt{c}\\), a straight line against \\(\\sqrt{c}\\); extending it to \\(c = 0\\) gives \\(\\Lambda_m^{\\circ}\\).\n" +
        "- **Weak electrolyte:** \\(\\Lambda_m\\) shoots up steeply at low concentration, so \\(\\Lambda_m^{\\circ}\\) cannot be read from the graph (Kohlrausch's law is used instead).",
      formula: {
        label: "Molar conductivity",
        latex: "\\Lambda_m = \\frac{\\kappa \\times 1000}{c}, \\qquad \\kappa = \\frac{G^*}{R}",
        symbols: [
          { symbol: "\\(\\kappa\\)", meaning: "conductivity, S cm⁻¹" },
          { symbol: "\\(c\\)", meaning: "concentration, mol L⁻¹" },
          { symbol: "\\(G^*\\)", meaning: "cell constant l/A, cm⁻¹" },
          { symbol: "\\(R\\)", meaning: "measured resistance, ohm" },
        ],
      },
      authoredExample: {
        prompt: "A conductivity cell of cell constant 1.5 cm⁻¹ filled with 0.06 mol L⁻¹ NaCl solution shows a resistance of 250 ohm. Calculate the conductivity and the molar conductivity.",
        steps: [
          "Given: \\(G^* = 1.5\\) cm⁻¹, \\(R = 250\\) ohm, \\(c = 0.06\\) mol L⁻¹.",
          "Conductivity: \\(\\kappa = \\dfrac{G^*}{R} = \\dfrac{1.5}{250} = 0.006\\) S cm⁻¹.",
          "Formula: \\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}\\).",
          "Substitution: \\(\\Lambda_m = \\dfrac{0.006 \\times 1000}{0.06} = \\dfrac{6}{0.06} = 100\\) S cm² mol⁻¹.",
        ],
        answer: "\\(\\kappa = 6 \\times 10^{-3}\\) S cm⁻¹; \\(\\Lambda_m = 100\\) S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A 0.024 mol L⁻¹ solution of KBr has a conductivity of \\(3.6 \\times 10^{-3}\\) S cm⁻¹. Find its molar conductivity.",
        steps: ["\\(\\Lambda_m = \\dfrac{3.6 \\times 10^{-3} \\times 1000}{0.024} = \\dfrac{3.6}{0.024}\\)."],
        answer: "150 S cm² mol⁻¹",
      },
      practiceSet: [
        { prompt: "Write the unit of molar conductivity.", answer: "S cm² mol⁻¹ (S m² mol⁻¹ in SI)" },
        { prompt: "Water is added to a solution of KNO₃. What happens to its conductivity κ?", answer: "It falls: fewer ions in each unit volume" },
        { prompt: "How is \\(\\Lambda_m^{\\circ}\\) of a strong electrolyte such as KCl found?", answer: "By plotting \\(\\Lambda_m\\) against \\(\\sqrt{c}\\) and extending the straight line to zero concentration" },
      ],
      pyqExampleId: "06fca573-3eb2-44a5-8f60-1238a5832587",
      traps: [
        {
          title: "Specific conductance for the limiting value",
          body: "Specific conductance is just another name for conductivity κ, and it FALLS on dilution. The value reached as concentration approaches zero is the limiting MOLAR conductivity, \\(\\Lambda_m^{\\circ}\\).",
        },
        {
          title: "Leaving out the 1000",
          body: "With κ in S cm⁻¹ and c in mol L⁻¹, multiply by 1000 (cm³ in a litre). Without it the molar conductivity is a thousand times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacec-kohlrausch",
      name: "Kohlrausch's law of independent migration of ions",
      intuition:
        "At infinite dilution the ions are so far apart that none feels the others. Each kind of ion then carries its own fixed share of the current, whatever partner ion it came with. So the limiting molar conductivity of a salt is just the shares of its ions added up, each counted as many times as it appears in the formula.",
      definition:
        "- **Law:** the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion: \\(\\Lambda_m^{\\circ} = \\nu_+\\lambda_+^{\\circ} + \\nu_-\\lambda_-^{\\circ}\\).\n" +
        "- \\(\\nu_+\\) and \\(\\nu_-\\) are the numbers of cations and anions given by one formula unit: for Na₂SO₄ they are 2 and 1.\n" +
        "- **Use 1:** an unknown ion value from a salt and a known ion value, by rearranging the law.\n" +
        "- **Use 2:** \\(\\Lambda_m^{\\circ}\\) of a weak electrolyte from strong ones, for example \\(\\Lambda_m^{\\circ}(\\text{CH}_3\\text{COOH}) = \\Lambda_m^{\\circ}(\\text{CH}_3\\text{COOK}) + \\Lambda_m^{\\circ}(\\text{HCl}) - \\Lambda_m^{\\circ}(\\text{KCl})\\).\n" +
        "- **Use 3:** the degree of dissociation of a weak electrolyte (next concept).",
      formula: {
        label: "Kohlrausch's law",
        latex: "\\Lambda_m^{\\circ} = \\nu_+\\lambda_+^{\\circ} + \\nu_-\\lambda_-^{\\circ}",
        symbols: [
          { symbol: "\\(\\lambda_+^{\\circ}, \\lambda_-^{\\circ}\\)", meaning: "limiting molar conductivities of the cation and the anion" },
          { symbol: "\\(\\nu_+, \\nu_-\\)", meaning: "numbers of cations and anions in one formula unit" },
        ],
      },
      authoredExample: {
        prompt: "Calculate \\(\\Lambda_m^{\\circ}\\) for K₂SO₄. (\\(\\lambda^{\\circ}(\\text{K}^+) = 73.5\\) and \\(\\lambda^{\\circ}(\\text{SO}_4^{2-}) = 160.0\\) S cm² mol⁻¹)",
        steps: [
          "Given: one K₂SO₄ gives two K⁺ and one SO₄²⁻, so \\(\\nu_+ = 2\\), \\(\\nu_- = 1\\).",
          "Formula: \\(\\Lambda_m^{\\circ} = \\nu_+\\lambda_+^{\\circ} + \\nu_-\\lambda_-^{\\circ}\\).",
          "Substitution: \\(\\Lambda_m^{\\circ} = 2 \\times 73.5 + 1 \\times 160.0 = 147.0 + 160.0\\).",
          "Answer: \\(\\Lambda_m^{\\circ} = 307.0\\) S cm² mol⁻¹.",
        ],
        answer: "307.0 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "\\(\\Lambda_m^{\\circ}\\) of NaBr is 128.2 S cm² mol⁻¹ and \\(\\lambda^{\\circ}(\\text{Na}^+) = 50.1\\) S cm² mol⁻¹. Find \\(\\lambda^{\\circ}(\\text{Br}^-)\\).",
        steps: ["NaBr gives one ion of each kind: \\(128.2 = 50.1 + \\lambda^{\\circ}(\\text{Br}^-)\\)."],
        answer: "78.1 S cm² mol⁻¹",
      },
      practiceSet: [
        { prompt: "Write \\(\\Lambda_m^{\\circ}\\) of Al₂(SO₄)₃ in terms of its ion values.", answer: "\\(2\\lambda^{\\circ}(\\text{Al}^{3+}) + 3\\lambda^{\\circ}(\\text{SO}_4^{2-})\\)" },
        { prompt: "Find \\(\\Lambda_m^{\\circ}\\) of NaOH, given \\(\\lambda^{\\circ}(\\text{Na}^+) = 50.1\\) and \\(\\lambda^{\\circ}(\\text{OH}^-) = 199.1\\) S cm² mol⁻¹.", answer: "249.2 S cm² mol⁻¹" },
        { prompt: "Why can \\(\\Lambda_m^{\\circ}\\) of acetic acid not be read off its graph of \\(\\Lambda_m\\) against \\(\\sqrt{c}\\)?", answer: "For a weak electrolyte the curve rises steeply near zero concentration, so it cannot be extended to c = 0" },
      ],
      pyqExampleId: "f39d12b4-092b-4830-8573-f585ec41456e",
      traps: [
        {
          title: "Counting each ion once",
          body: "A salt with two anions (CaCl₂, MgBr₂) or two cations (K₂SO₄, Na₂SO₄) counts that ion's \\(\\lambda^{\\circ}\\) twice. Write the ν numbers in the formula line so the examiner sees them.",
        },
        {
          title: "Adding the salt you should subtract",
          body: "In building a weak acid from three strong electrolytes, the salt that holds the two UNWANTED ions (KCl, NaCl) is subtracted. Check that only the acid's two ions are left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacec-weakacid",
      name: "Degree of dissociation and the dissociation constant",
      intuition:
        "At infinite dilution a weak acid is fully split into ions, and Λ°m is the conductivity it would have then. At a real concentration only part of it is split, so only part of that conductivity shows up. The fraction that shows up, Λm divided by Λ°m, is the fraction dissociated.",
      definition:
        "- **Degree of dissociation:** \\(\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^{\\circ}}\\), with \\(\\Lambda_m\\) at the given concentration and \\(\\Lambda_m^{\\circ}\\) the limiting value.\n" +
        "- If only κ is given, find \\(\\Lambda_m = \\kappa \\times 1000/c\\) first.\n" +
        "- If ion values are given, build \\(\\Lambda_m^{\\circ}\\) from them first by Kohlrausch's law.\n" +
        "- For a weak acid HA at concentration c: \\(K_a = \\dfrac{c\\alpha^2}{1 - \\alpha}\\), unit mol L⁻¹.\n" +
        "- α grows as the solution is diluted; it is always less than 1.",
      formula: {
        label: "Degree of dissociation and dissociation constant",
        latex: "\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^{\\circ}}, \\qquad K_a = \\frac{c\\alpha^2}{1-\\alpha}",
        symbols: [
          { symbol: "\\(\\alpha\\)", meaning: "degree of dissociation, a fraction below 1" },
          { symbol: "\\(c\\)", meaning: "concentration of the weak acid, mol L⁻¹" },
          { symbol: "\\(K_a\\)", meaning: "acid dissociation constant, mol L⁻¹" },
        ],
      },
      authoredExample: {
        prompt: "A 0.0050 mol L⁻¹ solution of a weak acid HA has a conductivity of \\(1.2 \\times 10^{-4}\\) S cm⁻¹. Its \\(\\Lambda_m^{\\circ}\\) is 400 S cm² mol⁻¹. Find α and Ka.",
        steps: [
          "Given: \\(c = 0.0050\\) mol L⁻¹, \\(\\kappa = 1.2 \\times 10^{-4}\\) S cm⁻¹, \\(\\Lambda_m^{\\circ} = 400\\) S cm² mol⁻¹.",
          "\\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c} = \\dfrac{1.2 \\times 10^{-4} \\times 1000}{0.0050} = 24\\) S cm² mol⁻¹.",
          "\\(\\alpha = \\dfrac{\\Lambda_m}{\\Lambda_m^{\\circ}} = \\dfrac{24}{400} = 0.06\\).",
          "\\(K_a = \\dfrac{c\\alpha^2}{1-\\alpha} = \\dfrac{0.0050 \\times (0.06)^2}{0.94} = 1.91 \\times 10^{-5}\\) mol L⁻¹.",
        ],
        answer: "\\(\\alpha = 0.06\\); \\(K_a = 1.91 \\times 10^{-5}\\) mol L⁻¹",
      },
      selfCheckExample: {
        prompt: "A 0.01 mol L⁻¹ solution of a weak base has \\(\\Lambda_m = 19.5\\) S cm² mol⁻¹ and \\(\\Lambda_m^{\\circ} = 260\\) S cm² mol⁻¹. Find its degree of dissociation.",
        steps: ["\\(\\alpha = \\dfrac{19.5}{260} = 0.075\\), that is 7.5% dissociated."],
        answer: "0.075",
      },
      practiceSet: [
        { prompt: "A weak acid has α = 0.02 at a concentration of 0.05 mol L⁻¹. Find Ka.", answer: "\\(2.04 \\times 10^{-5}\\) mol L⁻¹", method: "\\(K_a = 0.05 \\times 0.0004/0.98\\)" },
        { prompt: "What happens to the degree of dissociation of a weak acid when its solution is diluted?", answer: "It increases" },
        { prompt: "A weak acid is 4% dissociated. Write α as a fraction.", answer: "0.04" },
      ],
      pyqExampleId: "d6fae106-bfb4-438a-8683-08e955bd8c4f",
      traps: [
        {
          title: "Turning the ratio upside down",
          body: "α is \\(\\Lambda_m\\) over \\(\\Lambda_m^{\\circ}\\): the smaller value on top. An α above 1 is impossible, so it shows the ratio was flipped.",
        },
        {
          title: "Skipping the Λm step",
          body: "When the question gives conductivity κ, it is not yet Λm. Convert with \\(\\kappa \\times 1000/c\\) first, and show that line: it carries a mark.",
        },
      ],
    },
  ],
};
