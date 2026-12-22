import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_EC_ELECTROLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Electrolytic Cells and Electrolysis",
  title: "Electrolysis: Faraday's Laws and the Products at Each Electrode",
  oneLineDefinition:
    "In an electrolytic cell an outside voltage drives a reaction that would not go by itself; Faraday's laws tie the mass set free at an electrode to the charge passed, and the ions present decide what forms at each electrode.",
  whyItMatters:
    "4 questions: one from 2020, two from 2025 and one from 2026. Faraday's first law was asked in 2020 and again in 2025, the second time with a molar conductivity numerical. The 2026 long answer asked the mass of copper deposited by a current, together with the definition of electrode potential and a labelled fuel cell diagram. A 2025 MCQ asked the products of electrolysis of molten sodium chloride.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjcec-faraday",
      name: "Faraday's two laws of electrolysis",
      intuition:
        "Every ion that turns into a metal atom needs a fixed number of electrons. Pass twice the charge and you supply twice the electrons, so twice the metal comes out. An ion that needs three electrons per atom gives fewer atoms for the same charge than one that needs a single electron.",
      definition:
        "- **First law:** the amount of chemical reaction at an electrode (the mass deposited or set free) is directly proportional to the quantity of electricity passed through the electrolyte: \\(w = ZQ = ZIt\\). Z, the **electrochemical equivalent**, is the mass set free by one coulomb.\n" +
        "- **Second law:** when the same quantity of electricity passes through different electrolytes, the masses of substances set free are proportional to their chemical equivalent weights (atomic mass ÷ number of electrons needed to reduce the cation): \\(\\dfrac{w_1}{w_2} = \\dfrac{E_1}{E_2}\\).\n" +
        "- **Charge:** \\(Q = It\\), with I in ampere and t in SECONDS.\n" +
        "- **One faraday** (F) is the charge on one mole of electrons, 96487 C, rounded to 96500 C mol⁻¹.\n" +
        "- For \\(\\text{M}^{n+} + ne^- \\rightarrow \\text{M}\\), n faradays set free one mole of the metal, so \\(w = \\dfrac{M I t}{n F}\\).",
      formula: {
        label: "Mass set free by a current",
        latex: "w = Z I t = \\frac{M\\,I\\,t}{n\\,F}, \\qquad \\frac{w_1}{w_2} = \\frac{E_1}{E_2}",
        symbols: [
          { symbol: "\\(Z\\)", meaning: "electrochemical equivalent, g per coulomb" },
          { symbol: "\\(M\\)", meaning: "molar mass of the substance set free, g mol⁻¹" },
          { symbol: "\\(n\\)", meaning: "electrons in the electrode reaction for one atom" },
          { symbol: "\\(E\\)", meaning: "chemical equivalent weight, atomic mass divided by n" },
        ],
      },
      authoredExample: {
        prompt: "A current of 2.0 A is passed through AgNO₃ solution for 30 minutes. Find the mass of silver deposited at the cathode. (Ag = 108 g mol⁻¹, F = 96500 C mol⁻¹)",
        steps: [
          "Given: \\(I = 2.0\\) A, \\(t = 30 \\times 60 = 1800\\) s.",
          "Charge: \\(Q = It = 2.0 \\times 1800 = 3600\\) C.",
          "Electrode reaction: \\(\\text{Ag}^+ + e^- \\rightarrow \\text{Ag}\\), so \\(n = 1\\): 96500 C deposit 108 g.",
          "Formula: \\(w = \\dfrac{M Q}{n F} = \\dfrac{108 \\times 3600}{1 \\times 96500}\\).",
          "\\(w = 4.03\\) g.",
        ],
        answer: "4.03 g of silver",
      },
      selfCheckExample: {
        prompt: "The same charge is passed through two cells in series, one with AgNO₃ and one with molten Al₂O₃. If 2.16 g of silver is deposited, what mass of aluminium is set free? (Ag = 108, Al = 27)",
        steps: [
          "Equivalent weights: Ag = 108 ÷ 1 = 108; Al = 27 ÷ 3 = 9.",
          "Second law: \\(w_{\\text{Al}} = 2.16 \\times \\dfrac{9}{108}\\).",
        ],
        answer: "0.18 g",
      },
      practiceSet: [
        { prompt: "How many coulombs are needed to reduce one mole of Al³⁺ ions to aluminium?", answer: "3 F = 289500 C" },
        { prompt: "A current of 0.4 A flows for 25 minutes. How much charge has passed?", answer: "600 C", method: "\\(Q = 0.4 \\times 1500\\)" },
        { prompt: "Write the unit of the electrochemical equivalent Z.", answer: "g C⁻¹ (kg C⁻¹ in SI)" },
      ],
      pyqExampleId: "321acb96-3db9-4847-b7b4-7a70df98b2d8",
      traps: [
        {
          title: "Time left in minutes",
          body: "Q = It needs t in seconds. Multiply minutes by 60 (and hours by 3600) before you put the time in, or the mass comes out 60 times too small.",
        },
        {
          title: "Forgetting n",
          body: "Divide by the number of electrons in the electrode reaction: 2 for Ni²⁺ or Zn²⁺, 3 for Al³⁺. Writing the half equation first shows n at once.",
        },
        {
          title: "Swapping the two laws",
          body: "The FIRST law is one electrolyte, mass against charge. The SECOND law is different electrolytes with the same charge, mass against equivalent weight. State the formula after the words.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcec-products",
      name: "Products of electrolysis",
      intuition:
        "In a melt only the salt's own ions are present, so they are the ones discharged. In water, water itself can be reduced or oxidised, and whichever change is easier takes place at each electrode.",
      definition:
        "- **Electrolytic cell:** an outside source of voltage drives a non-spontaneous reaction. The cathode (negative) is where reduction happens; the anode (positive) is where oxidation happens.\n" +
        "- **Molten NaCl:** only Na⁺ and Cl⁻ are present. Cathode: \\(\\text{Na}^+ + e^- \\rightarrow \\text{Na}\\). Anode: \\(\\text{Cl}^- \\rightarrow \\tfrac{1}{2}\\text{Cl}_2 + e^-\\).\n" +
        "- **Aqueous NaCl:** at the cathode water is reduced to H₂, because E° of Na⁺/Na (−2.71 V) is far below that of H⁺/H₂ (0.00 V). At the anode Cl₂ is set free (oxygen needs an overpotential), and NaOH is left in solution.\n" +
        "- **Copper electrodes in CuSO₄ solution:** copper dissolves from the anode and deposits on the cathode. With impure copper as anode this gives pure copper.\n" +
        "- Sodium and magnesium are made by electrolysis of their fused chlorides, aluminium from aluminium oxide with cryolite.",
      table: {
        columns: ["Electrolyte", "At the cathode", "At the anode"],
        rows: [
          {
            cells: ["Molten NaCl", "Sodium metal", "Chlorine gas"],
            noteAmber: "Board 2025 asked this pair as an MCQ.",
            pyqExampleId: "fa549283-ff20-4af3-a83d-2b59a46afedd",
          },
          { cells: ["Aqueous NaCl", "Hydrogen gas", "Chlorine gas, with NaOH left in solution"] },
          { cells: ["CuSO₄ with copper electrodes", "Copper is deposited", "Copper dissolves"] },
          { cells: ["Dilute H₂SO₄", "Hydrogen gas", "Oxygen gas"] },
          { cells: ["Concentrated H₂SO₄", "Hydrogen gas", "Peroxodisulphate ion, S₂O₈²⁻"] },
        ],
      },
      practiceSet: [
        { prompt: "What forms at the cathode when aqueous sodium chloride is electrolysed?", answer: "Hydrogen gas" },
        {
          prompt: "Why is sodium not set free at the cathode from aqueous NaCl?",
          answer: "E° of Na⁺/Na (−2.71 V) is much lower than that of H⁺/H₂ (0.00 V), so water is reduced instead",
        },
        { prompt: "Name the metal made by electrolysis of its oxide in the presence of cryolite.", answer: "Aluminium" },
      ],
      pyqExampleId: "fa549283-ff20-4af3-a83d-2b59a46afedd",
      traps: [
        {
          title: "Using the aqueous answer for a melt",
          body: "H₂ and Cl₂ are the products from AQUEOUS NaCl. A MOLTEN salt has no water, so sodium metal forms at the cathode. Read the word \"molten\" or \"fused\" in the stem.",
        },
        {
          title: "Putting oxidation at the cathode",
          body: "In both kinds of cell, reduction is at the cathode and oxidation at the anode. Only the signs change: in an electrolytic cell the cathode is negative.",
        },
      ],
    },
  ],
};
