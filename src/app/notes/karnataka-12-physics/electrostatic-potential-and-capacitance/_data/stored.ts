import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EP_STORED_NOTE: SubtopicNote = {
  subtopicName: "Energy Stored in a Capacitor",
  title: "Energy Stored in a Capacitor",
  oneLineDefinition:
    "A charged capacitor stores energy U = ½CV² = Q²/(2C) = ½QV in the field between its plates, and gives all of it back when it is fully discharged; the energy per unit volume is ½ε₀E².",
  whyItMatters:
    "1 question, a one-mark MCQ from 2024: the energy released when a capacitor charged by a cell is fully discharged, worked out with U = ½CV².",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapep-energy",
      name: "Energy of a charged capacitor and energy density",
      intuition:
        "Charging a capacitor is like filling a tank against rising pressure: the first bit of charge goes on easily, but each later bit must be pushed against the voltage already built up. The average push is half the final voltage, which is where the half in ½CV² comes from.",
      definition:
        "**Derivation outline** (one step a line):\n" +
        "- At some stage the capacitor holds charge Q′, so the potential difference is \\(V' = \\dfrac{Q'}{C}\\).\n" +
        "- Moving a further small charge δQ′ from one plate to the other needs work \\(\\delta W = V'\\,\\delta Q' = \\dfrac{Q'}{C}\\,\\delta Q'\\).\n" +
        "- Adding up from 0 to Q: \\(W = \\displaystyle\\int_0^Q \\dfrac{Q'}{C}\\,dQ' = \\dfrac{Q^2}{2C}\\).\n" +
        "- This work is stored as potential energy: \\(U = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2}QV\\), using Q = CV.\n" +
        "- On full discharge all of this energy is released.\n" +
        "**Energy density:** the energy is stored in the field between the plates; per unit volume, \\(u = \\dfrac{1}{2}\\varepsilon_0 E^2\\).",
      formula: {
        label: "Energy stored in a capacitor",
        latex: "U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV, \\qquad u = \\frac{1}{2}\\varepsilon_0 E^2",
        symbols: [
          { symbol: "\\(C\\)", meaning: "capacitance in farad" },
          { symbol: "\\(V\\)", meaning: "potential difference across the capacitor" },
          { symbol: "\\(Q\\)", meaning: "charge on the capacitor" },
          { symbol: "\\(u\\)", meaning: "energy per unit volume of the field" },
        ],
      },
      authoredExample: {
        prompt: "An 8 μF capacitor is charged to 250 V. Find the charge on it and the energy stored in it.",
        steps: [
          "Given: \\(C = 8 \\times 10^{-6}\\) F, \\(V = 250\\) V.",
          "Charge: \\(Q = CV = 8 \\times 10^{-6} \\times 250 = 2 \\times 10^{-3}\\) C.",
          "Formula: \\(U = \\dfrac{1}{2}CV^2\\).",
          "Substitution: \\(U = \\dfrac{1}{2} \\times 8 \\times 10^{-6} \\times 62500 = 0.25\\) J. Check: \\(\\dfrac{1}{2}QV = \\dfrac{1}{2} \\times 2 \\times 10^{-3} \\times 250 = 0.25\\) J.",
        ],
        answer: "Q = 2 mC; U = 0.25 J",
      },
      selfCheckExample: {
        prompt: "A capacitor carrying 30 μC stores 450 μJ of energy. Find its capacitance.",
        steps: ["\\(C = \\dfrac{Q^2}{2U} = \\dfrac{(3 \\times 10^{-5})^2}{2 \\times 4.5 \\times 10^{-4}} = \\dfrac{9 \\times 10^{-10}}{9 \\times 10^{-4}} = 10^{-6}\\) F = 1 μF."],
        answer: "1 μF",
      },
      practiceSet: [
        { prompt: "The field between the plates of an air capacitor is \\(2 \\times 10^5\\) V/m. Find the energy density there.", answer: "\\(u = \\dfrac{1}{2} \\times 8.85 \\times 10^{-12} \\times 4 \\times 10^{10} \\approx 0.177\\) J m⁻³" },
        { prompt: "The charge on a capacitor is doubled while its capacitance stays the same. By what factor does the stored energy change?", answer: "It becomes 4 times, since U = Q²/(2C)" },
        { prompt: "Where is the energy of a charged capacitor stored?", answer: "In the electric field between its plates" },
      ],
      pyqExampleId: "7d72ade1-5958-4862-b2f9-d9e375062cfb",
      traps: [
        {
          title: "Half left out",
          body: "\\(CV^2\\) without the half is twice the stored energy, and the MCQ sets exactly that doubled value as an option. Write \\(U = \\dfrac{1}{2}CV^2\\) before substituting.",
        },
        {
          title: "Voltage not squared",
          body: "\\(\\dfrac{1}{2}CV\\) is not an energy; it is half the charge. Square the voltage, or use \\(\\dfrac{1}{2}QV\\) with the charge found first.",
        },
        {
          title: "Microfarad not converted",
          body: "Put C in farad: 8 μF is \\(8 \\times 10^{-6}\\) F. Leaving it as 8 gives an energy a million times too large.",
        },
      ],
    },
  ],
};
