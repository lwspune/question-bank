import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_MC_GALVANOMETER_NOTE: SubtopicNote = {
  subtopicName: "The Moving Coil Galvanometer",
  title: "The Moving Coil Galvanometer",
  oneLineDefinition:
    "In a moving coil galvanometer the magnetic torque NIAB is balanced by the spring's torque kφ, so the deflection is proportional to the current; a small shunt in parallel turns it into an ammeter, a large resistance in series into a voltmeter.",
  whyItMatters:
    "8 questions, two from 2022, three from 2024, two from 2025 and one from 2026. On the galvanometer itself Bihar asks the galvanometer constant (2022), that the current is proportional to the deflection (2024) and what more turns do to the sensitivity (2025). The rest are on the ammeter: how a galvanometer becomes one (2024), the resistance of an ideal ammeter (2022, 2026), what a shunt does to its range (2025), and two uses of a shunt (2024, short answer).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpmc-galvanometer",
      name: "Principle, galvanometer constant and sensitivity",
      intuition:
        "The current turns the coil, and a spring twists back against it. The coil stops where the two twists balance. Twice the current means twice the turning effort, so it stops at twice the angle: the scale is even.",
      definition:
        "- **Principle:** a current loop in a magnetic field feels a torque. A radial field (curved pole pieces and a soft-iron core) keeps the plane of the coil along B, so the torque is always NIAB.\n" +
        "- **Balance:** \\(NIAB = k\\phi\\), k being the torsion constant of the spring. So \\(I = \\dfrac{k}{NAB}\\phi\\), and \\(I \\propto \\phi\\).\n" +
        "- **Galvanometer constant:** \\(G = \\dfrac{k}{NAB}\\) (current per unit deflection).\n" +
        "- **Current sensitivity:** \\(\\dfrac{\\phi}{I} = \\dfrac{NAB}{k}\\). More turns, larger area, stronger field or a weaker spring make it more sensitive.\n" +
        "- **Voltage sensitivity:** \\(\\dfrac{\\phi}{V} = \\dfrac{NAB}{kR}\\).",
      formula: {
        label: "Moving coil galvanometer",
        latex: "NIAB = k\\phi, \\qquad I = \\frac{k}{NAB}\\phi, \\qquad \\frac{\\phi}{I} = \\frac{NAB}{k}",
      },
      authoredExample: {
        prompt: "A galvanometer coil has 50 turns of area \\(4 \\times 10^{-4}\\) m² in a radial field of 0.25 T. The spring constant is \\(10^{-6}\\) N m per degree. Find the deflection for a current of 1 mA.",
        steps: [
          "\\(\\phi = \\dfrac{NIAB}{k} = \\dfrac{50 \\times 10^{-3} \\times 4 \\times 10^{-4} \\times 0.25}{10^{-6}}\\).",
          "Numerator \\(= 5 \\times 10^{-6}\\), so \\(\\phi = 5^\\circ\\).",
        ],
        answer: "5°",
      },
      selfCheckExample: {
        prompt: "The number of turns of a galvanometer coil is tripled, all else unchanged. What happens to its current sensitivity?",
        steps: ["\\(\\dfrac{\\phi}{I} = \\dfrac{NAB}{k} \\propto N\\), so it triples."],
        answer: "It triples",
      },
      practiceSet: [
        { prompt: "Why is the field in a moving coil galvanometer made radial?", answer: "So the coil's plane is always along B and the torque is NIAB, giving a deflection proportional to current" },
        { prompt: "Name two ways to make a galvanometer more sensitive.", answer: "More turns; a stronger magnetic field (also a larger coil area or a weaker spring)" },
      ],
      pyqExampleId: "ce8e1c8f-28ab-410f-b820-80344a0cff31",
      traps: [
        {
          title: "Galvanometer constant inverted",
          body: "G = k/(NAB), current per unit deflection. Its inverse, NAB/k, is the current SENSITIVITY.",
        },
        {
          title: "Current proportional to the field",
          body: "For a given galvanometer, B is fixed; the current is proportional to the DEFLECTION.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpmc-ammeter",
      name: "Galvanometer to ammeter: the shunt",
      intuition:
        "A galvanometer cannot take much current. Put a small resistance beside it in parallel and most of the current takes that easy path, so only a safe fraction goes through the coil. The scale is then marked for the whole current.",
      definition:
        "- **Ammeter:** a low resistance S (the **shunt**) in parallel with the galvanometer G. It goes in series in the circuit.\n" +
        "- **Shunt needed** for a range I with full-scale current I_g: \\(S = \\dfrac{I_gG}{I - I_g}\\).\n" +
        "- A smaller shunt gives a larger range. An **ideal ammeter has zero resistance**, so it does not change the current it measures.\n" +
        "- **Uses of a shunt:** it turns a galvanometer into an ammeter and sets its range; it protects the galvanometer from a large current.\n" +
        "- **Voltmeter:** a high resistance R in series with G, \\(R = \\dfrac{V}{I_g} - G\\). An ideal voltmeter has infinite resistance.",
      formula: {
        label: "Shunt and series resistance",
        latex: "S = \\frac{I_g G}{I - I_g}, \\qquad R = \\frac{V}{I_g} - G",
      },
      authoredExample: {
        prompt: "A galvanometer of resistance 40 Ω gives full deflection at 5 mA. Find the shunt needed to make it an ammeter of range 1 A.",
        steps: [
          "\\(S = \\dfrac{I_gG}{I - I_g} = \\dfrac{5 \\times 10^{-3} \\times 40}{1 - 0.005}\\).",
          "\\(S = \\dfrac{0.2}{0.995} = 0.201\\ \\Omega\\), in parallel.",
        ],
        answer: "about 0.2 Ω in parallel",
      },
      selfCheckExample: {
        prompt: "The same galvanometer (40 Ω, 5 mA) is to read up to 10 V. What resistance goes in series?",
        steps: ["\\(R = \\dfrac{V}{I_g} - G = \\dfrac{10}{0.005} - 40 = 1960\\ \\Omega\\)."],
        answer: "1960 Ω in series",
      },
      practiceSet: [
        { prompt: "What is the resistance of an ideal voltmeter?", answer: "Infinite" },
        { prompt: "What happens to the range of an ammeter when a smaller shunt is used?", answer: "It increases" },
        { prompt: "Is an ammeter joined in series or in parallel in a circuit?", answer: "In series" },
      ],
      pyqExampleId: "40ad1a86-3a79-40d1-9137-cc05ad6f9e3a",
      traps: [
        {
          title: "Shunt in series",
          body: "An ammeter needs a LOW resistance in PARALLEL. A high resistance in series makes a voltmeter.",
        },
        {
          title: "Ideal meters swapped",
          body: "Ideal ammeter: zero resistance. Ideal voltmeter: infinite resistance. The MCQ offers the other one.",
        },
      ],
    },
  ],
};
