import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_CE_OHM_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Ohm's Law",
  title: "Electric Current and Ohm's Law",
  oneLineDefinition:
    "Electric current is the charge crossing a section of a conductor per second; Ohm's law says the potential difference across a conductor is proportional to the current through it, V = RI, and its resistance R = ρl/A depends on its length, its area and its material.",
  whyItMatters:
    "1 question, a 2023 multiple choice that showed a colour-coded carbon resistor and asked its tolerance: the last band was gold, so ±5%. The colour code is not in the present NCERT book, but one table of ten colours and two tolerance bands answers every such item.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpce-current-resistance",
      name: "Current, Ohm's law and resistance of a wire",
      intuition:
        "Push harder and more charge flows each second: the push is the potential difference, the flow is the current, and the ratio of the two is the resistance. A long, thin wire is a narrow road for charge, so it resists more than a short, thick one of the same metal.",
      definition:
        "- **Current:** \\(I = \\dfrac{q}{t}\\), the net charge crossing a section of the conductor per second. SI unit ampere (1 A = 1 C/s).\n" +
        "- **Ohm's law:** at a fixed temperature, the potential difference V across a conductor is proportional to the current I through it, \\(V = RI\\). R is its **resistance**, in ohm (1 Ω = 1 V/A).\n" +
        "- **Resistance of a wire:** \\(R = \\dfrac{\\rho l}{A}\\). It grows with the length l and falls as the area of cross-section A grows.\n" +
        "- **Resistivity ρ** depends only on the material and its temperature, not on the size of the wire. SI unit ohm metre (Ω m).",
      formula: {
        label: "Ohm's law and resistance",
        latex: "V = RI, \\qquad R = \\frac{\\rho l}{A}",
        symbols: [
          { symbol: "\\(\\rho\\)", meaning: "resistivity of the material, in ohm metre" },
          { symbol: "\\(l\\)", meaning: "length of the wire" },
          { symbol: "\\(A\\)", meaning: "area of cross-section of the wire" },
        ],
      },
      authoredExample: {
        prompt: "A wire 4 m long with a cross-section of \\(2 \\times 10^{-7}\\ \\text{m}^2\\) is made of a metal of resistivity \\(1.6 \\times 10^{-8}\\ \\Omega\\,\\text{m}\\). Find its resistance and the current through it when 0.8 V is applied across its ends.",
        steps: [
          "Given: l = 4 m, \\(A = 2 \\times 10^{-7}\\ \\text{m}^2\\), \\(\\rho = 1.6 \\times 10^{-8}\\ \\Omega\\,\\text{m}\\), V = 0.8 V.",
          "Formula: \\(R = \\dfrac{\\rho l}{A}\\), then \\(I = \\dfrac{V}{R}\\).",
          "\\(R = \\dfrac{1.6 \\times 10^{-8} \\times 4}{2 \\times 10^{-7}} = 0.32\\ \\Omega\\).",
          "\\(I = \\dfrac{0.8}{0.32} = 2.5\\) A.",
        ],
        answer: "0.32 Ω; 2.5 A",
      },
      selfCheckExample: {
        prompt: "A charge of 36 C flows through a 5 Ω resistor in 12 s. Find the current and the potential difference across the resistor.",
        steps: [
          "\\(I = \\dfrac{q}{t} = \\dfrac{36}{12} = 3\\) A.",
          "\\(V = RI = 5 \\times 3 = 15\\) V.",
        ],
        answer: "3 A; 15 V",
      },
      practiceSet: [
        { prompt: "What is the SI unit of resistivity?", answer: "Ohm metre (Ω m)" },
        { prompt: "A wire of resistance 6 Ω is cut into three equal pieces. What is the resistance of each piece?", answer: "2 Ω, since R is proportional to the length" },
        { prompt: "A current of 0.25 A flows through a 20 Ω resistor. What is the potential difference across it?", answer: "5 V" },
      ],
      traps: [
        {
          title: "Resistance and resistivity mixed up",
          body: "Resistance changes when the wire is made longer or thinner; resistivity does not, because it belongs to the material. A question that cuts or stretches a wire is asking about R, never ρ.",
        },
        {
          title: "Area left in square millimetres",
          body: "Put A into \\(R = \\rho l/A\\) in square metres: \\(1\\ \\text{mm}^2 = 10^{-6}\\ \\text{m}^2\\). A value left in mm² gives an answer a million times too small.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpce-colour-bands",
      name: "Colour code of carbon resistors",
      intuition:
        "A carbon resistor is too small to print its value on, so the value is painted on as coloured rings. The first two rings are digits, the third tells how many zeros to add, and a separate gold or silver ring at the end tells how far the true value may stray.",
      definition:
        "- **Old book topic:** the present NCERT book does not teach the colour code, but the 2023 paper asked it, so learn the table once.\n" +
        "- A carbon resistor carries four bands. Band 1 and band 2 give the **first two digits**; band 3 is the **multiplier**, the power of ten; band 4, a little apart, is the **tolerance**.\n" +
        "- **Value** = (digit 1, digit 2) × 10 to the power of band 3. Red, violet, orange is 27 × 10³ Ω = 27 kΩ.\n" +
        "- **Tolerance:** gold ±5%, silver ±10%, no fourth band ±20%.\n" +
        "- Gold and silver as a THIRD band are multipliers of 10⁻¹ and 10⁻².",
      table: {
        columns: ["Band colour", "What it stands for"],
        rows: [
          { cells: ["Black", "Digit 0, multiplier 1"] },
          { cells: ["Brown", "Digit 1, multiplier 10"] },
          { cells: ["Red", "Digit 2, multiplier 10²"] },
          { cells: ["Orange", "Digit 3, multiplier 10³"] },
          { cells: ["Yellow", "Digit 4, multiplier 10⁴"] },
          { cells: ["Green", "Digit 5, multiplier 10⁵"] },
          { cells: ["Blue", "Digit 6, multiplier 10⁶"] },
          { cells: ["Violet", "Digit 7, multiplier 10⁷"] },
          { cells: ["Grey", "Digit 8, multiplier 10⁸"] },
          { cells: ["White", "Digit 9, multiplier 10⁹"] },
          {
            cells: ["Gold", "As the last band, tolerance ±5%; as the third band, multiplier 10⁻¹"],
            noteAmber: "Board 2023 asked the tolerance of a resistor whose last band is gold.",
            pyqExampleId: "3168a7da-77db-4d41-9b27-5ac67d7168d3",
          },
          { cells: ["Silver", "As the last band, tolerance ±10%; as the third band, multiplier 10⁻²"] },
          { cells: ["No fourth band", "Tolerance ±20%"] },
        ],
      },
      practiceSet: [
        { prompt: "A carbon resistor has the bands red, violet, orange and gold. Write its value and tolerance.", answer: "27 kΩ ± 5%" },
        { prompt: "A carbon resistor has the bands brown, black, red and silver. Write its value and tolerance.", answer: "1 kΩ ± 10%" },
        { prompt: "What is the tolerance of a carbon resistor with only three bands?", answer: "±20%" },
      ],
      pyqExampleId: "3168a7da-77db-4d41-9b27-5ac67d7168d3",
      traps: [
        {
          title: "Gold and silver swapped",
          body: "Gold is the tighter one, ±5%; silver is ±10%. A multiple choice offers 10% to catch the swap.",
        },
        {
          title: "Third band read as a digit",
          body: "Band 3 is the number of zeros, not a third digit. Brown, black, red is 10 × 10² = 1000 Ω, not 102 Ω.",
        },
        {
          title: "Bands read from the wrong end",
          body: "Start from the end farther from the gold or silver band. The tolerance band always comes last.",
        },
      ],
    },
  ],
};
