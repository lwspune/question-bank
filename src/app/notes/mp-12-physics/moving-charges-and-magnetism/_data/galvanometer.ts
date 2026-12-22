import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_MC_GALVANOMETER_NOTE: SubtopicNote = {
  subtopicName: "The Moving Coil Galvanometer",
  title: "The Moving Coil Galvanometer",
  oneLineDefinition:
    "In a moving coil galvanometer the magnetic torque NIAB on the coil is balanced by the spring's torque kφ, so the deflection is proportional to the current; a small shunt in parallel makes it an ammeter and a large resistance in series makes it a voltmeter.",
  whyItMatters:
    "3 questions. Two are one-mark parts from 2023: a blank on what a shunt reduces (the galvanometer's resistance) and, in one sentence, how a galvanometer is turned into a voltmeter. The third is a written answer from 2026: define the sensitivity of a moving coil galvanometer, write its formula and the conditions for it to be large.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppmc-sensitivity",
      name: "Working and sensitivity of the galvanometer",
      intuition:
        "The current twists the coil one way and a spring twists it back. The coil settles where the two twists match. A bigger current twists harder, so the coil settles further round, and the pointer's angle tells you the current.",
      definition:
        "- **Construction:** a coil of many turns, free to turn about a fixed axis, in a uniform radial magnetic field. A cylindrical soft iron core makes the field radial and also stronger.\n" +
        "- **Magnetic torque:** \\(\\tau = NIAB\\) (sin θ = 1, since the field is radial).\n" +
        "- **Balance:** a spring gives a counter torque kφ, k being the torsional constant (restoring torque per unit twist). At rest \\(k\\phi = NIAB\\), so \\(\\phi = \\left(\\dfrac{NAB}{k}\\right)I\\) and \\(\\phi \\propto I\\).\n" +
        "- **Current sensitivity:** the deflection per unit current, \\(\\dfrac{\\phi}{I} = \\dfrac{NAB}{k}\\).\n" +
        "- **Voltage sensitivity:** the deflection per unit voltage, \\(\\dfrac{\\phi}{V} = \\dfrac{NAB}{kR}\\), R being the galvanometer's resistance.\n" +
        "- **Large sensitivity needs:** more turns N, a larger coil area A, a stronger field B and a smaller torsional constant k. The easy way for a maker is more turns.\n" +
        "- **More turns and voltage sensitivity:** doubling N doubles the current sensitivity, but the resistance also doubles, so the voltage sensitivity stays the same.",
      formula: {
        label: "Moving coil galvanometer",
        latex: "k\\phi = NIAB, \\qquad \\frac{\\phi}{I} = \\frac{NAB}{k}, \\qquad \\frac{\\phi}{V} = \\frac{NAB}{kR}",
        symbols: [
          { symbol: "\\(k\\)", meaning: "torsional constant of the spring, restoring torque per unit twist" },
          { symbol: "\\(\\phi\\)", meaning: "steady deflection of the coil" },
          { symbol: "\\(R\\)", meaning: "resistance of the galvanometer coil" },
        ],
      },
      authoredExample: {
        prompt: "A galvanometer coil has 80 turns of area \\(2.5 \\times 10^{-4}\\) m² in a radial field of 0.2 T. The torsional constant is \\(4 \\times 10^{-6}\\) N m per radian. Find its current sensitivity and the deflection for 0.5 mA.",
        steps: [
          "Given: \\(N = 80\\), \\(A = 2.5 \\times 10^{-4}\\) m², \\(B = 0.2\\) T, \\(k = 4 \\times 10^{-6}\\) N m rad⁻¹.",
          "Current sensitivity \\(\\dfrac{\\phi}{I} = \\dfrac{NAB}{k} = \\dfrac{80 \\times 2.5 \\times 10^{-4} \\times 0.2}{4 \\times 10^{-6}} = \\dfrac{4 \\times 10^{-3}}{4 \\times 10^{-6}} = 1000\\) rad/A.",
          "Deflection \\(\\phi = 1000 \\times 0.5 \\times 10^{-3} = 0.5\\) rad.",
        ],
        answer: "1000 rad/A; 0.5 rad",
      },
      selfCheckExample: {
        prompt: "Galvanometer Q is the same as galvanometer P except that it has three times the turns and three times the resistance. Compare their current and voltage sensitivities.",
        steps: [
          "Current sensitivity NAB/k is proportional to N, so Q's is 3 times P's.",
          "Voltage sensitivity NAB/kR has N/R = 3N/3R, so it is the same for both.",
        ],
        answer: "Current sensitivity 3 times; voltage sensitivity equal",
      },
      practiceSet: [
        { prompt: "What two jobs does the soft iron core of a moving coil galvanometer do?", answer: "It makes the magnetic field radial and it makes the field stronger" },
        { prompt: "Define the voltage sensitivity of a galvanometer.", answer: "The deflection per unit voltage across it, φ/V = NAB/kR" },
        { prompt: "Why is the scale of a moving coil galvanometer even (linear)?", answer: "The deflection is proportional to the current, φ = (NAB/k) I" },
      ],
      pyqExampleId: "48739ff6-3bd0-4b65-9684-989e722dd0d1",
      traps: [
        {
          title: "Sensitivity turned upside down",
          body: "Current sensitivity is deflection per unit current, φ/I = NAB/k. The current per unit deflection, k/NAB, is its inverse.",
        },
        {
          title: "A stiffer spring for more sensitivity",
          body: "k sits in the denominator. A SMALL torsional constant, a spring that twists easily, makes the galvanometer more sensitive.",
        },
        {
          title: "More turns always help",
          body: "More turns raise the current sensitivity, but the coil's resistance rises in the same ratio, so the voltage sensitivity does not change.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppmc-meters",
      name: "Galvanometer to ammeter and voltmeter",
      intuition:
        "A galvanometer is too delicate for a big current and its resistance would upset the circuit. Give the current an easy side road (a small shunt in parallel) and most of it bypasses the coil: an ammeter. Put a big resistance in its path (in series) and it draws almost no current: a voltmeter.",
      definition:
        "- **Why not as it is:** a galvanometer gives full-scale deflection for a current of the order of μA, and its resistance is large, so in series it would change the current it measures.\n" +
        "- **Ammeter:** a small resistance rₛ, the **shunt**, in parallel with the coil. The combined resistance \\(\\dfrac{R_G r_s}{R_G + r_s} \\approx r_s\\) is small. The shunt lowers the resistance of the meter.\n" +
        "- **Shunt for a range I** (full-scale current \\(I_g\\)): the shunt and coil share one voltage, \\(I_g R_G = (I - I_g)r_s\\), so \\(r_s = \\dfrac{I_g R_G}{I - I_g}\\).\n" +
        "- **Voltmeter:** a large resistance R in **series** with the coil, \\(R_G + R \\approx R\\), large. It is joined in parallel across the part of the circuit being measured, and draws very little current.\n" +
        "- **Series resistance for a range V:** \\(V = I_g(R_G + R)\\), so \\(R = \\dfrac{V}{I_g} - R_G\\).",
      formula: {
        label: "Shunt and series resistance",
        latex: "r_s = \\frac{I_g R_G}{I - I_g}, \\qquad R = \\frac{V}{I_g} - R_G",
        symbols: [
          { symbol: "\\(I_g\\)", meaning: "current for full-scale deflection of the galvanometer" },
          { symbol: "\\(R_G\\)", meaning: "resistance of the galvanometer coil" },
        ],
      },
      authoredExample: {
        prompt: "A galvanometer of resistance 60 Ω gives full-scale deflection at 2 mA. What shunt makes it an ammeter of range 0 to 3 A?",
        steps: [
          "Given: \\(R_G = 60\\ \\Omega\\), \\(I_g = 2 \\times 10^{-3}\\) A, \\(I = 3\\) A.",
          "Formula: \\(r_s = \\dfrac{I_g R_G}{I - I_g}\\).",
          "\\(r_s = \\dfrac{2 \\times 10^{-3} \\times 60}{3 - 0.002} = \\dfrac{0.12}{2.998}\\).",
          "\\(r_s = 0.04\\ \\Omega\\), joined in parallel with the coil.",
        ],
        answer: "about 0.04 Ω in parallel",
      },
      selfCheckExample: {
        prompt: "A galvanometer of resistance 60 Ω gives full-scale deflection at 2 mA. What resistance turns it into a voltmeter of range 0 to 5 V, and how is it joined?",
        steps: [
          "\\(R = \\dfrac{V}{I_g} - R_G = \\dfrac{5}{2 \\times 10^{-3}} - 60 = 2500 - 60\\).",
          "\\(R = 2440\\ \\Omega\\), in series with the coil.",
        ],
        answer: "2440 Ω in series",
      },
      practiceSet: [
        { prompt: "How is a voltmeter joined to the part of a circuit whose voltage it measures?", answer: "In parallel across that part" },
        { prompt: "Why must an ammeter have a small resistance?", answer: "So that putting it in series hardly changes the current it measures" },
        { prompt: "An ammeter is made with a shunt much smaller than the coil's resistance. What is the ammeter's resistance close to?", answer: "The resistance of the shunt" },
      ],
      pyqExampleId: "610178f8-b497-4a00-ba03-055ae15a9d79",
      traps: [
        {
          title: "Shunt in series, resistance in parallel",
          body: "It is the other way round. Ammeter: small shunt in PARALLEL with the coil. Voltmeter: large resistance in SERIES with the coil.",
        },
        {
          title: "Wrong word in the shunt blank",
          body: "A shunt reduces the RESISTANCE of the galvanometer (and lets it carry a bigger current). Writing current or sensitivity in that blank loses the mark.",
        },
        {
          title: "Voltmeter put in series in the circuit",
          body: "The high resistance goes in series with the COIL, but the finished voltmeter goes in parallel across the part of the circuit.",
        },
      ],
    },
  ],
};
