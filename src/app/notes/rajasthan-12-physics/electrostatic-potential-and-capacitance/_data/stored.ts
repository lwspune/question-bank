import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EP_STORED_NOTE: SubtopicNote = {
  subtopicName: "Energy Stored in a Capacitor",
  title: "Energy Stored in a Charged Capacitor",
  oneLineDefinition:
    "The work done in charging a capacitor is stored as electrostatic potential energy, U = Q²/2C = ½CV² = ½QV, held in the electric field between the plates.",
  whyItMatters:
    "1 question, from 2025: an objective MCQ on the form in which a capacitor stores energy. The answer is potential energy (electrostatic), not kinetic, heat or magnetic energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpep-field-energy",
      name: "Energy of a charged capacitor and where it is stored",
      intuition:
        "Charging a capacitor is like filling a tank from the bottom: each new bit of charge has to be pushed against the charge already sitting there. Nothing moves once charging stops, so the work is kept as stored energy, ready to be released. It sits in the electric field between the plates.",
      definition:
        "- **Derivation in short:** when the charge is q, the potential difference is \\(\\dfrac{q}{C}\\). Moving a further charge dq takes \\(dW = \\dfrac{q}{C}\\,dq\\). Adding from 0 to Q: \\(W = \\displaystyle\\int_0^Q \\dfrac{q}{C}\\,dq = \\dfrac{Q^2}{2C}\\).\n" +
        "- **Three forms:** \\(U = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}CV^2 = \\dfrac{1}{2}QV\\).\n" +
        "- **Form of the energy:** electrostatic POTENTIAL energy, because it depends on the positions of the charges, not on their motion.\n" +
        "- **Where:** in the electric field between the plates. Energy per unit volume (energy density) \\(u = \\dfrac{1}{2}\\varepsilon_0 E^2\\).\n" +
        "- At a fixed C, U grows as the square of V (or of Q).",
      formula: {
        label: "Energy stored and energy density",
        latex: "U = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2 = \\frac{1}{2}QV, \\qquad u = \\frac{1}{2}\\varepsilon_0E^2",
      },
      authoredExample: {
        prompt: "A 25 μF capacitor is charged to 40 V. Find the energy stored, using two of the three forms.",
        steps: [
          "Given: \\(C = 25 \\times 10^{-6}\\) F, \\(V = 40\\) V.",
          "Formula: \\(U = \\dfrac{1}{2}CV^2\\).",
          "Substitution: \\(U = \\dfrac{1}{2} \\times 25 \\times 10^{-6} \\times 1600 = 0.02\\) J.",
          "Check: \\(Q = CV = 1 \\times 10^{-3}\\) C, and \\(\\dfrac{1}{2}QV = \\dfrac{1}{2} \\times 10^{-3} \\times 40 = 0.02\\) J.",
        ],
        answer: "0.02 J",
      },
      selfCheckExample: {
        prompt: "A 3 μF capacitor carries a charge of \\(6 \\times 10^{-4}\\) C. Find the energy stored.",
        steps: ["\\(U = \\dfrac{Q^2}{2C} = \\dfrac{(6 \\times 10^{-4})^2}{2 \\times 3 \\times 10^{-6}} = \\dfrac{3.6 \\times 10^{-7}}{6 \\times 10^{-6}} = 0.06\\) J."],
        answer: "0.06 J",
      },
      practiceSet: [
        { prompt: "The charge on a capacitor is doubled, its capacitance staying the same. By what factor does the stored energy change?", answer: "It becomes 4 times" },
        { prompt: "Find the energy density in air where the field is \\(2 \\times 10^5\\) V/m.", answer: "\\(\\dfrac{1}{2} \\times 8.85 \\times 10^{-12} \\times 4 \\times 10^{10} = 0.177\\) J m⁻³" },
        { prompt: "Where is the energy of a charged capacitor stored?", answer: "In the electric field between its plates" },
      ],
      pyqExampleId: "f4a52dfb-c7af-45dc-9f85-4c745460830b",
      traps: [
        {
          title: "Kinetic or heat energy chosen",
          body: "The charges on a charged capacitor are at rest, so the energy is not kinetic. It is electrostatic potential energy. Heat appears only in the wires while charging, and magnetic energy belongs to a coil carrying current.",
        },
        {
          title: "The half missing",
          body: "\\(U = \\dfrac{1}{2}CV^2\\), not \\(CV^2\\). The charge was pushed through an average of half the final voltage.",
        },
        {
          title: "Energy placed on the plates",
          body: "Write that the energy is stored in the FIELD between the plates. The plates only hold the charge.",
        },
      ],
    },
  ],
};
