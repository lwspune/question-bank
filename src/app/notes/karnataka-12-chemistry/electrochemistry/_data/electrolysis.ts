import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_EC_ELECTROLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Electrolytic Cells and Electrolysis",
  title: "Electrolysis: What Decides the Products, and Faraday's Mass Rule",
  oneLineDefinition:
    "In electrolysis an outside current drives a non-spontaneous reaction; what forms at each electrode depends on the state of the electrolyte, the electrodes, the electrode potentials of the species present and overpotential, and the mass formed follows m = MIt/nF.",
  whyItMatters:
    "2 questions: a 3-mark numerical problem on the mass of copper deposited from CuSO₄ by a current (2024), and a 3-mark answer naming three factors that decide the products of electrolysis (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacec-products",
      name: "Factors that decide the products of electrolysis",
      intuition:
        "An electrolytic cell is a crowd of species all able to take or give electrons: the ions of the salt, the water, and sometimes the electrode itself. At each electrode only the easiest change wins. Which one is easiest depends on what is present, on their electrode potentials, and on how slow some reactions are in practice.",
      definition:
        "- **State of the electrolyte:** molten or in water. In water, H₂O can be reduced or oxidised in place of the ions.\n" +
        "- **Nature of the electrodes:** an inert electrode (platinum, gold) only gives or takes electrons; a reactive electrode (copper) itself takes part.\n" +
        "- **Standard electrode potentials** of the oxidising and reducing species present: at the cathode the reduction with the higher E° is preferred; at the anode the oxidation with the lower E° is preferred.\n" +
        "- **Overpotential:** some reactions are so slow that extra voltage is needed, so a reaction expected on E° alone may lose (oxygen at the anode in brine).\n" +
        "- **Concentration** of the electrolyte: dilute H₂SO₄ gives O₂ at the anode, concentrated H₂SO₄ gives the peroxodisulphate ion \\(\\text{S}_2\\text{O}_8^{2-}\\).\n" +
        "- **Brine (aqueous NaCl):** cathode \\(\\text{H}_2\\text{O(l)} + e^- \\rightarrow \\tfrac{1}{2}\\text{H}_2(g) + \\text{OH}^-(aq)\\); anode \\(\\text{Cl}^-(aq) \\rightarrow \\tfrac{1}{2}\\text{Cl}_2(g) + e^-\\); NaOH stays in solution.",
      table: {
        columns: ["Electrolyte and electrodes", "Product at cathode", "Product at anode"],
        rows: [
          { cells: ["Molten NaCl, inert electrodes", "Sodium metal", "Chlorine gas"] },
          { cells: ["Aqueous NaCl, inert electrodes", "Hydrogen gas", "Chlorine gas (overpotential of oxygen)"] },
          { cells: ["Dilute H₂SO₄, platinum electrodes", "Hydrogen gas", "Oxygen gas"] },
          { cells: ["Concentrated H₂SO₄, platinum electrodes", "Hydrogen gas", "Peroxodisulphate ion, S₂O₈²⁻"] },
          {
            cells: ["CuSO₄ solution, copper electrodes", "Copper is deposited", "The copper anode dissolves"],
            noteAmber: "Board 2026 asked three factors that decide the products: name three from the list above.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which gas forms at the cathode when aqueous sodium chloride is electrolysed?", answer: "Hydrogen" },
        { prompt: "In the electrolysis of brine, water has a lower E° for oxidation than Cl⁻, yet chlorine forms at the anode. Why?", answer: "Because of the overpotential of oxygen" },
        { prompt: "Name two inert electrodes.", answer: "Platinum and gold (graphite also)" },
        { prompt: "What forms at the cathode when molten sodium chloride is electrolysed?", answer: "Sodium metal" },
      ],
      pyqExampleId: "f4f44bb2-7b51-43a6-971f-6b6cc0ed95a0",
      traps: [
        {
          title: "Sodium from salt water",
          body: "Sodium forms only from MOLTEN NaCl. In water, H⁺ (from H₂O, E° = 0.00 V) is reduced far more easily than Na⁺ (E° = −2.71 V), so hydrogen comes off instead.",
        },
        {
          title: "Two factors when three are asked",
          body: "A 3-mark \"any three factors\" answer pays one mark a factor. Name three distinct ones, each with a short example, rather than one factor explained at length.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacec-faradaymass",
      name: "Mass deposited by a current",
      intuition:
        "Every ion that turns into an atom at the cathode needs a fixed number of electrons. Count the electrons sent through the cell and you know how many atoms were made. The current and the time tell you the charge, the faraday turns charge into moles of electrons, and the electrode reaction turns those into grams.",
      definition:
        "- **Faraday's first law:** the mass deposited or set free at an electrode is directly proportional to the charge passed: \\(m = ZIt\\), Z being the electrochemical equivalent.\n" +
        "- **Charge:** \\(Q = It\\), with I in amperes and t in SECONDS.\n" +
        "- **One faraday** is the charge on one mole of electrons, 96487 C mol⁻¹ (about 96500).\n" +
        "- From the electrode reaction, n faradays deposit one mole: Ag⁺ needs 1 F, Cu²⁺ 2 F, Al³⁺ 3 F.\n" +
        "- So \\(m = \\dfrac{M \\times Q}{n \\times F}\\).",
      formula: {
        label: "Mass deposited in electrolysis",
        latex: "m = \\frac{M \\times I \\times t}{n \\times F}",
        symbols: [
          { symbol: "\\(M\\)", meaning: "molar mass of the substance, g mol⁻¹" },
          { symbol: "\\(I\\)", meaning: "current, A" },
          { symbol: "\\(t\\)", meaning: "time, s" },
          { symbol: "\\(n\\)", meaning: "electrons needed for one ion, from the electrode reaction" },
        ],
      },
      authoredExample: {
        prompt: "A current of 0.80 A is passed through AgNO₃ solution for 25 minutes. What mass of silver is deposited at the cathode? (Ag = 108 g mol⁻¹, F = 96500 C mol⁻¹)",
        steps: [
          "Given: \\(I = 0.80\\) A, \\(t = 25 \\times 60 = 1500\\) s.",
          "Charge: \\(Q = It = 0.80 \\times 1500 = 1200\\) C.",
          "Cathode reaction: \\(\\text{Ag}^{+} + e^- \\rightarrow \\text{Ag}\\), so 96500 C deposit 108 g.",
          "Mass: \\(m = \\dfrac{108 \\times 1200}{96500} = 1.343\\) g.",
        ],
        answer: "1.343 g of silver",
      },
      selfCheckExample: {
        prompt: "What charge in coulombs deposits 0.54 g of aluminium from Al³⁺ ions? (Al = 27 g mol⁻¹, F = 96500 C mol⁻¹)",
        steps: [
          "Moles of Al \\(= 0.54/27 = 0.02\\) mol; \\(\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}\\) needs \\(3 \\times 0.02 = 0.06\\) mol of electrons.",
          "\\(Q = 0.06 \\times 96500\\) C.",
        ],
        answer: "5790 C",
      },
      practiceSet: [
        { prompt: "A current of 2 A flows for 5 minutes. How much charge passes?", answer: "600 C" },
        { prompt: "How many faradays reduce 1 mol of \\(\\text{MnO}_4^-\\) to Mn²⁺?", answer: "5 F", method: "\\(\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\rightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}\\)" },
        { prompt: "What mass of copper is deposited by 1 F of charge from Cu²⁺ ions? (Cu = 63.5 g mol⁻¹)", answer: "31.75 g" },
      ],
      pyqExampleId: "35095d6e-0370-4ba3-9677-fab5519dd473",
      traps: [
        {
          title: "Time left in minutes",
          body: "Q = It needs t in seconds. Change minutes to seconds in the Given line, before any other step.",
        },
        {
          title: "One faraday for every metal",
          body: "1 F deposits a mole only of a singly charged ion. Read n from the electrode reaction: a doubly charged ion needs 2 F a mole, a triply charged one 3 F.",
        },
      ],
    },
  ],
};
