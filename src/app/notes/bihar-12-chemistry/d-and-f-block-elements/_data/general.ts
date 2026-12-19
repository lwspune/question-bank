import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_DF_GENERAL_NOTE: SubtopicNote = {
  subtopicName: "General Properties of the Transition Elements (d-Block)",
  title: "Transition Elements: Magnetism, Colour, Oxidation States, Complexes",
  oneLineDefinition:
    "Transition metal ions are paramagnetic and coloured because of unpaired electrons in partly filled d orbitals; they show many oxidation states and form complexes because their ions are small, highly charged and have vacant d orbitals.",
  whyItMatters:
    "6 questions: two each from 2023 and 2025 and one each from 2024 and 2026. Short answers ask why transition metal compounds are paramagnetic and coloured (2023) and why transition elements form complexes (2026). The MCQs ask which ion is paramagnetic (2023), the maximum oxidation state of chromium (2024), which compound can be coloured and which ion is diamagnetic (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcdf-magnetic",
      name: "Paramagnetism and the magnetic moment",
      intuition:
        "Each unpaired electron spins like a tiny magnet. An ion with unpaired electrons is pulled into a magnetic field (paramagnetic); one with all electrons paired is pushed out weakly (diamagnetic).",
      definition:
        "- **Paramagnetic:** has unpaired electrons; attracted by a magnetic field. Most transition metal ions.\n" +
        "- **Diamagnetic:** all electrons paired; repelled weakly. \\(d^0\\) ions (Sc³⁺, Ti⁴⁺) and \\(d^{10}\\) ions (Zn²⁺, Cu⁺, Ag⁺).\n" +
        "- **Spin-only magnetic moment:** \\(\\mu = \\sqrt{n(n+2)}\\) BM, where n is the number of unpaired electrons.",
      formula: {
        label: "Spin-only magnetic moment",
        latex: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}",
        symbols: [{ symbol: "\\(n\\)", meaning: "number of unpaired electrons" }],
      },
      authoredExample: {
        prompt: "Find the spin-only magnetic moment of Fe²⁺ (Z = 26).",
        steps: [
          "Fe²⁺ is \\(3d^6\\): 4 unpaired electrons.",
          "\\(\\mu = \\sqrt{4(4+2)} = \\sqrt{24}\\).",
          "\\(\\mu \\approx 4.90\\) BM.",
        ],
        answer: "About 4.90 BM",
      },
      selfCheckExample: {
        prompt: "An ion has a magnetic moment of 1.73 BM. How many unpaired electrons does it have?",
        steps: ["\\(\\sqrt{1 \\times 3} = 1.73\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Is Zn²⁺ paramagnetic or diamagnetic?", answer: "Diamagnetic (3d¹⁰, no unpaired electron)" },
        { prompt: "Which is diamagnetic: Ti³⁺ or Ti⁴⁺?", answer: "Ti⁴⁺ (3d⁰)" },
        { prompt: "Find μ for an ion with 3 unpaired electrons.", answer: "\\(\\sqrt{15} \\approx 3.87\\) BM" },
      ],
      pyqExampleId: "c9737479-eb97-4626-9b86-47a31dd09e51",
      traps: [
        {
          title: "Every transition metal ion is paramagnetic",
          body: "d⁰ and d¹⁰ ions have no unpaired electrons: Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺ and Ag⁺ are diamagnetic.",
        },
        {
          title: "Putting the d-electron count in the formula",
          body: "In \\(\\mu = \\sqrt{n(n+2)}\\), n is the number of UNPAIRED electrons. For Ni²⁺ (3d⁸) use n = 2, not 8.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcdf-colour",
      name: "Why transition metal compounds are coloured",
      intuition:
        "Ligands split the five d orbitals into two groups of slightly different energy. An electron jumping from the lower to the upper group absorbs some visible light, and we see the colours that are left.",
      definition:
        "- Colour comes from **d-d transitions**: an electron in a partly filled d subshell absorbs visible light and moves to a higher d orbital; the complementary colour is seen.\n" +
        "- It needs a **partly filled** d subshell. \\(d^0\\) and \\(d^{10}\\) ions are colourless.\n" +
        "- Cu²⁺ (3d⁹) compounds are blue; Cu⁺ (3d¹⁰), Zn²⁺ and Sc³⁺ compounds are white.",
      table: {
        columns: ["Ion", "Configuration", "Colour of compounds"],
        rows: [
          { cells: ["Sc³⁺", "3d⁰", "Colourless"] },
          { cells: ["Ti³⁺", "3d¹", "Purple"] },
          { cells: ["Cu²⁺", "3d⁹", "Blue"] },
          { cells: ["Cu⁺", "3d¹⁰", "Colourless"] },
          { cells: ["Zn²⁺", "3d¹⁰", "Colourless"], noteAmber: "Board 2023 asked why these compounds are paramagnetic and coloured." },
        ],
      },
      practiceSet: [
        { prompt: "Why is CuSO₄·5H₂O blue but ZnSO₄ white?", answer: "Cu²⁺ (3d⁹) has a partly filled d subshell for d-d transitions; Zn²⁺ (3d¹⁰) does not" },
        { prompt: "Is Cu₂Cl₂ coloured?", answer: "No: copper is Cu⁺, 3d¹⁰" },
      ],
      pyqExampleId: "513a4d70-f2e2-489d-ba85-8a5cd79426fe",
      traps: [
        {
          title: "Any copper compound is coloured",
          body: "Only Cu(II) compounds are. Cu(I) compounds such as Cu₂Cl₂ are d¹⁰ and colourless.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcdf-oxidation-complex",
      name: "Oxidation states and complex formation",
      intuition:
        "The 3d and 4s electrons have similar energies, so a transition metal can give away a varying number of them. Its small, highly charged ions with empty d orbitals also grab the lone pairs of ligands, forming complexes.",
      definition:
        "- **Variable oxidation states:** (n−1)d and ns electrons are close in energy, so several can be lost. The highest state usually equals the total of ns and (n−1)d electrons up to Mn.\n" +
        "- Cr (3d⁵4s¹) reaches +6 (CrO₃, K₂Cr₂O₇); Mn reaches +7 (KMnO₄).\n" +
        "- **Complexes form because** the ions are small with a high charge, and have vacant d orbitals of suitable energy to accept lone pairs from ligands. Examples: [Fe(CN)₆]⁴⁻, [Cu(NH₃)₄]²⁺.",
      table: {
        columns: ["Element", "Outer electrons", "Highest oxidation state", "Example"],
        rows: [
          { cells: ["Ti", "3d²4s²", "+4", "TiO₂"] },
          { cells: ["V", "3d³4s²", "+5", "V₂O₅"] },
          { cells: ["Cr", "3d⁵4s¹", "+6", "K₂Cr₂O₇"] },
          { cells: ["Mn", "3d⁵4s²", "+7", "KMnO₄"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the highest oxidation state of manganese?", answer: "+7, as in KMnO₄" },
        { prompt: "Give two reasons why transition metals form complexes.", answer: "Small, highly charged ions; vacant d orbitals that accept lone pairs from ligands" },
      ],
      pyqExampleId: "b0e6836e-f7a5-4321-ada1-27c46ac49816",
      traps: [
        {
          title: "Chromium's top state as +3",
          body: "+3 is chromium's MOST STABLE state, but its HIGHEST is +6 (all six 3d⁵4s¹ electrons used).",
        },
      ],
    },
  ],
};
