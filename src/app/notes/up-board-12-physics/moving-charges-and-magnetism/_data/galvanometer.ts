import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_MC_GALVANOMETER_NOTE: SubtopicNote = {
  subtopicName: "The Moving Coil Galvanometer",
  title: "The Moving Coil Galvanometer",
  oneLineDefinition:
    "A coil turning in a radial field against a spring deflects in proportion to the current; a small shunt in parallel turns it into an ammeter, a large resistance in series into a voltmeter.",
  whyItMatters:
    "19 questions, from every year from 2023 to 2026, the biggest page of the chapter. The principle with a diagram, the radial field and how to raise the sensitivity was asked twice in 2025 and in 2026, and current sensitivity was defined in 2024 (twice) with an MCQ on it in 2023. The ammeter brings the most: what a shunt is (twice in 2023), why an ammeter has low resistance (2023), the ammeter against the milliammeter, a shunt passing 10% of the current, what a bigger shunt does to the range and the ideal meters (all 2024), a shunt cut from a wire (2024) and a 15 Ω, 4 mA galvanometer made into a 6 A ammeter (2026). Conversion into a voltmeter came twice in 2023, twice in 2025 and in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppmc-working",
      name: "Principle and sensitivity of the galvanometer",
      intuition:
        "The coil is a current loop, so a field turns it; a fine spring turns it back. The coil settles where the two twists balance. Shape the magnet's poles so the field is radial and the coil's face always lies along the field: the magnetic twist then depends on the current alone, and the pointer moves in equal steps for equal currents.",
      definition:
        "- **Principle:** a current-carrying coil in a magnetic field feels a torque NIAB.\n" +
        "- **Parts:** a rectangular coil on a soft-iron core between concave pole pieces, a phosphor-bronze suspension or spring, a pointer and scale.\n" +
        "- **Radial field:** the concave poles and the iron core make the field point along radii, so the plane of the coil is always along B, sin θ = 1, and the torque is NIAB at every position.\n" +
        "- **Balance:** \\(NIAB = k\\phi\\), where k is the restoring torque per unit twist, so \\(\\phi = \\dfrac{NAB}{k}I\\), and the deflection is proportional to the current.\n" +
        "- **Current sensitivity:** deflection per unit current, \\(\\dfrac{\\phi}{I} = \\dfrac{NAB}{k}\\). **Voltage sensitivity:** \\(\\dfrac{\\phi}{V} = \\dfrac{NAB}{kG}\\).\n" +
        "- **To raise sensitivity:** more turns N, larger area A, a stronger field B, a weaker spring (smaller k).",
      formula: {
        label: "Galvanometer balance and sensitivity",
        latex: "NIAB = k\\phi, \\qquad \\frac{\\phi}{I} = \\frac{NAB}{k}, \\qquad \\frac{\\phi}{V} = \\frac{NAB}{kG}",
      },
      authoredExample: {
        prompt: "A galvanometer coil has 50 turns of area \\(4 \\times 10^{-4}\\) m² in a radial field of 0.25 T, and its spring constant is \\(10^{-6}\\) N m/rad. Find its current sensitivity and the deflection for 20 μA.",
        steps: [
          "\\(\\dfrac{\\phi}{I} = \\dfrac{NAB}{k} = \\dfrac{50 \\times 4 \\times 10^{-4} \\times 0.25}{10^{-6}} = 5000\\) rad/A.",
          "\\(\\phi = 5000 \\times 20 \\times 10^{-6} = 0.1\\) rad.",
        ],
        answer: "5000 rad/A; 0.1 rad",
      },
      selfCheckExample: {
        prompt: "Why are the pole pieces of a galvanometer made concave?",
        steps: ["With the soft-iron core they make the field radial, so the torque is NIAB at every position of the coil."],
        answer: "To make the field radial, so the deflection is proportional to the current",
      },
      practiceSet: [
        { prompt: "Does increasing the area of the coil increase or decrease the sensitivity?", answer: "Increase" },
        { prompt: "Define the current sensitivity of a galvanometer.", answer: "The deflection per unit current, NAB/k" },
      ],
      pyqExampleId: "8310f789-0d11-4875-93ed-ffd3ad2c82e3",
      traps: [
        {
          title: "More turns, more voltage sensitivity",
          body: "Doubling N doubles the current sensitivity but also roughly doubles the coil's resistance G, so the voltage sensitivity NAB/(kG) may not change.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-ammeter",
      name: "Galvanometer into an ammeter",
      intuition:
        "A galvanometer is ruined by more than a few milliamperes. Give the extra current a side road: a very small resistance across the coil takes almost all of it, while the coil carries only its safe share. The whole meter now has a tiny resistance, which is what an ammeter in series needs.",
      definition:
        "- **Shunt:** a small resistance S joined in **parallel** with the galvanometer.\n" +
        "- Full-scale current \\(I_g\\), coil resistance G, desired range I. The voltage across coil and shunt is the same: \\(I_g G = (I - I_g)S\\), so \\(S = \\dfrac{I_g G}{I - I_g}\\).\n" +
        "- Resistance of the ammeter \\(= \\dfrac{GS}{G + S}\\), smaller than S. An **ideal ammeter** has zero resistance, so it does not change the current it measures; it is joined in **series**.\n" +
        "- For a fraction f of the main current through the coil: \\(S = \\dfrac{fG}{1 - f}\\); 10% gives G/9.\n" +
        "- A **bigger shunt** sends more current through the coil: the range falls and the meter becomes more sensitive. A milliammeter has a bigger resistance than an ammeter.\n" +
        "- A shunt cut from a wire: \\(S = \\dfrac{\\rho l}{A}\\), so \\(l = \\dfrac{SA}{\\rho}\\).\n" +
        "- Uses of a shunt: making an ammeter, and protecting a galvanometer from large currents.",
      formula: {
        label: "Shunt for an ammeter",
        latex: "S = \\frac{I_g G}{I - I_g}",
      },
      authoredExample: {
        prompt: "A galvanometer of resistance 40 Ω gives full-scale deflection for 10 mA. What shunt makes it an ammeter of range 2 A?",
        steps: [
          "\\(S = \\dfrac{I_g G}{I - I_g} = \\dfrac{0.01 \\times 40}{2 - 0.01} = \\dfrac{0.4}{1.99}\\).",
          "\\(S \\approx 0.20\\) Ω, joined in parallel.",
        ],
        answer: "About 0.20 Ω in parallel",
      },
      selfCheckExample: {
        prompt: "What is the resistance of an ideal ammeter, and how is an ammeter joined in a circuit?",
        steps: ["It must not change the current it measures."],
        answer: "Zero; in series",
      },
      practiceSet: [
        { prompt: "What shunt lets only 10% of the main current pass through a galvanometer of resistance R?", answer: "R/9" },
        { prompt: "What happens to the range of an ammeter if its shunt resistance is increased?", answer: "It decreases" },
        { prompt: "Which has the larger resistance, an ammeter or a milliammeter?", answer: "The milliammeter" },
      ],
      pyqExampleId: "4e81c385-1d1e-49cf-a032-26e936910881",
      traps: [
        {
          title: "Shunt in series",
          body: "The shunt goes in PARALLEL with the coil. A resistance in series is how a voltmeter is made.",
        },
        {
          title: "Milliamperes left as they are",
          body: "Change Ig to amperes before using S = IgG/(I − Ig): 4 mA is 0.004 A.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-voltmeter",
      name: "Galvanometer into a voltmeter",
      intuition:
        "A voltmeter goes across a part of a circuit and should borrow almost no current from it. Put a big resistance in series with the coil: now a large voltage is needed to push even the full-scale current, and the scale can be marked in volts.",
      definition:
        "- **Conversion:** a large resistance R in **series** with the galvanometer.\n" +
        "- Full-scale current \\(I_g\\) for range V: \\(V = I_g(G + R)\\), so \\(R = \\dfrac{V}{I_g} - G\\).\n" +
        "- Resistance of the voltmeter = G + R, very large. An **ideal voltmeter** has infinite resistance and draws no current; it is joined in **parallel** across the part.\n" +
        "- Rule to remember: voltmeter, high resistance, series resistor, parallel connection; ammeter, low resistance, parallel shunt, series connection.",
      formula: {
        label: "Series resistance for a voltmeter",
        latex: "R = \\frac{V}{I_g} - G",
      },
      authoredExample: {
        prompt: "A galvanometer of 25 Ω gives full-scale deflection for 2 mA. What resistance makes it a voltmeter of range 10 V?",
        steps: [
          "\\(R = \\dfrac{V}{I_g} - G = \\dfrac{10}{0.002} - 25 = 5000 - 25\\).",
          "\\(R = 4975\\) Ω, joined in series.",
        ],
        answer: "4975 Ω in series",
      },
      selfCheckExample: {
        prompt: "What is the resistance of an ideal voltmeter?",
        steps: ["It must draw no current from the part it is across."],
        answer: "Infinite",
      },
      practiceSet: [
        { prompt: "To measure potential difference with a galvanometer, what do we connect to it?", answer: "A high resistance in series" },
        { prompt: "Why is a voltmeter joined in parallel?", answer: "It must have the same potential difference as the part it measures" },
      ],
      pyqExampleId: "e5ce3a22-d67a-4f23-af7c-0617e3543491",
      traps: [
        {
          title: "Forgetting to subtract G",
          body: "V/Ig is the TOTAL resistance of the voltmeter. The resistor to add is that minus the coil's own G.",
        },
      ],
    },
  ],
};
