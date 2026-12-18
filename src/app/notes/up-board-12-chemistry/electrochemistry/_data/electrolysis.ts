import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_EC_ELECTROLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Electrolytic Cells and Electrolysis",
  title: "Electrolysis and Faraday's Laws",
  oneLineDefinition:
    "How an electrolytic cell differs from a galvanic cell, Faraday's two laws of electrolysis, and how to find the mass of a metal deposited by a given current in a given time.",
  whyItMatters:
    "3 questions, from the UP Board papers of 2024 and 2025. In 2025 the paper asked Faraday's laws twice, once with a calculation of the copper deposited from copper sulphate by a current of 2.0 A in 20 minutes. In 2024 it asked the differences between a galvanic cell and an electrolytic cell. Few questions, but each is a long answer worth 3 to 5 marks, and both laws must be stated in words.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcec-faraday",
      name: "Faraday's laws of electrolysis",
      intuition:
        "Every ion that is discharged at an electrode takes or gives a fixed number of electrons. So the amount of substance deposited depends only on how many electrons have passed, that is, on the charge. One mole of electrons is one faraday, about 96500 coulombs. Count the faradays and you know how many moles of metal come out.",
      definition:
        "- **First law:** the amount of chemical reaction (mass of substance deposited or liberated) at an electrode during electrolysis is proportional to the quantity of electricity passed through the electrolyte: \\(w = ZQ = ZIt\\), where Z is the electrochemical equivalent, I the current in amperes and t the time in **seconds**.\n" +
        "- **Second law:** the amounts of different substances liberated by the same quantity of electricity passing through their solutions are proportional to their chemical equivalent weights (atomic mass divided by the number of electrons needed to reduce its cation): \\(\\dfrac{w_1}{w_2} = \\dfrac{E_1}{E_2}\\).\n" +
        "- **Faraday constant:** the charge on one mole of electrons, 1 F = 96487 C mol⁻¹ ≈ 96500 C mol⁻¹.\n" +
        "- For \\(\\text{M}^{n+} + ne^{-} \\rightarrow \\text{M}\\), n faradays deposit one mole of M. So mass deposited = \\(\\dfrac{M \\times I \\times t}{n \\times F}\\).",
      formula: {
        label: "Mass deposited",
        latex: "w = \\frac{M\\,I\\,t}{nF}, \\qquad Q = It",
      },
      authoredExample: {
        prompt: "A current of 1.5 A is passed through silver nitrate solution for 10 minutes. Find the mass of silver deposited at the cathode. (Ag = 108 g mol⁻¹, F = 96500 C mol⁻¹)",
        steps: [
          "\\(Q = It = 1.5 \\times (10 \\times 60) = 900\\,\\text{C}\\).",
          "At the cathode \\(\\text{Ag}^{+} + e^{-} \\rightarrow \\text{Ag}\\), so 96500 C deposit 108 g.",
          "\\(w = \\dfrac{108 \\times 900}{96500} = 1.007\\,\\text{g}\\).",
        ],
        answer: "About 1.01 g of silver",
      },
      selfCheckExample: {
        prompt: "How much charge is needed to deposit 1 mol of aluminium from molten Al₂O₃? (F = 96500 C mol⁻¹)",
        steps: [
          "\\(\\text{Al}^{3+} + 3e^{-} \\rightarrow \\text{Al}\\): one mole of Al needs 3 mol of electrons.",
          "\\(Q = 3F = 3 \\times 96500 = 289500\\,\\text{C}\\).",
        ],
        answer: "3 F, that is 2.895 × 10⁵ C",
      },
      practiceSet: [
        { prompt: "How many coulombs pass when a current of 0.5 A flows for 30 minutes?", answer: "900 C" },
        { prompt: "What mass of copper is deposited from CuSO₄ by 2 F of electricity? (Cu = 63.5)", answer: "63.5 g, one mole" },
        { prompt: "The same charge is passed through solutions of AgNO₃ and CuSO₄ in series. What is the ratio of the masses of Ag and Cu deposited?", answer: "108 : 31.75, the ratio of their equivalent weights (about 3.4 : 1)" },
      ],
      pyqExampleId: "c2b1ad79-efc4-4056-8512-7d7522ba4b20",
      traps: [
        {
          title: "Time in minutes",
          body: "Q = It needs t in seconds. Twenty minutes is 1200 s; putting 20 in the formula makes the answer sixty times too small.",
        },
        {
          title: "Ignoring the charge on the ion",
          body: "Cu²⁺ needs 2 F per mole and Al³⁺ needs 3 F. Divide by n, or the mass comes out two or three times too large.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcec-cell-types",
      name: "Galvanic cell and electrolytic cell",
      intuition:
        "The two cells run the same kind of chemistry in opposite directions. A galvanic cell lets a reaction that wants to happen push electrons through a wire, and you get electricity. An electrolytic cell takes electricity from outside and uses it to force a reaction that would not happen by itself.",
      definition:
        "- **Galvanic (electrochemical) cell:** converts the chemical energy of a spontaneous redox reaction into electrical energy (Daniell cell).\n" +
        "- **Electrolytic cell:** uses electrical energy from an outside source to carry out a non-spontaneous chemical reaction (electrolysis of molten NaCl, electroplating).\n" +
        "- In both, oxidation takes place at the **anode** and reduction at the **cathode**; only the signs of the electrodes differ.",
      table: {
        columns: ["Point", "Galvanic cell", "Electrolytic cell"],
        rows: [
          { cells: ["Energy change", "Chemical energy into electrical energy", "Electrical energy into chemical energy"] },
          { cells: ["Reaction", "Spontaneous, ΔG negative", "Non-spontaneous, ΔG positive"] },
          { cells: ["Anode", "Negative; oxidation", "Positive; oxidation"] },
          { cells: ["Cathode", "Positive; reduction", "Negative; reduction"] },
          { cells: ["Set-up", "Two half-cells in separate solutions joined by a salt bridge", "Both electrodes usually in one electrolyte; no salt bridge"] },
          { cells: ["Example", "Daniell cell, Zn | Zn²⁺ || Cu²⁺ | Cu", "Electrolysis of molten NaCl; electroplating"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the sign of the anode in an electrolytic cell?", answer: "Positive" },
        { prompt: "In which kind of cell is a non-spontaneous reaction carried out?", answer: "An electrolytic cell" },
        { prompt: "A lead storage battery is being charged. Is it working as a galvanic or an electrolytic cell?", answer: "As an electrolytic cell" },
      ],
      pyqExampleId: "8d255559-7301-4212-a38d-a6e2c09954a6",
      traps: [
        {
          title: "\"The anode is always negative\"",
          body: "The anode is where oxidation happens in every cell. It is negative in a galvanic cell but positive in an electrolytic cell.",
        },
        {
          title: "Too few points",
          body: "A difference question is usually worth 2 to 3 marks. Give at least four points as a table: energy change, spontaneity, signs of the electrodes, salt bridge.",
        },
      ],
    },
  ],
};
