import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MC_GALVANOMETER_NOTE: SubtopicNote = {
  subtopicName: "The Moving Coil Galvanometer",
  title: "The Moving Coil Galvanometer",
  oneLineDefinition:
    "In a moving coil galvanometer the magnetic torque NIAB on the coil is balanced by the spring's torque kφ, so the deflection φ = (NAB/k)I; a high resistance in series turns it into a voltmeter, and a small shunt in parallel turns it into an ammeter.",
  whyItMatters:
    "4 questions. Three are the same 3-mark answer, how to convert a galvanometer into a voltmeter (2024, and with a circuit diagram in 2025 and 2026 Exam 1). The fourth is a 2026 Exam 2 MCQ on what doubling the turns does to the current and voltage sensitivity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmc-coil-sensitivity",
      name: "How the galvanometer works, and its two sensitivities",
      intuition:
        "Current makes the coil twist; a hair spring twists back. The coil stops where the two twists balance. Twice the current, twice the twist, so the pointer swings twice as far, and the scale can be marked evenly.",
      definition:
        "- **Construction:** a coil of many turns, free to turn about a fixed axis, in a uniform **radial** magnetic field. A cylindrical soft iron core makes the field radial and also stronger.\n" +
        "- **Magnetic torque:** \\(\\tau = NIAB\\). The field is radial, so the plane of the coil is always along the field and sin θ = 1.\n" +
        "- **Balance:** a spring gives a counter torque \\(k\\phi\\), k being the torsional constant (restoring torque per unit twist). At rest \\(k\\phi = NIAB\\), so \\(\\phi = \\left(\\dfrac{NAB}{k}\\right)I\\).\n" +
        "- **Current sensitivity:** deflection per unit current, \\(\\dfrac{\\phi}{I} = \\dfrac{NAB}{k}\\).\n" +
        "- **Voltage sensitivity:** deflection per unit voltage, \\(\\dfrac{\\phi}{V} = \\dfrac{NAB}{kR}\\), R being the resistance of the coil.\n" +
        "- **To raise the current sensitivity:** more turns, a larger area, a stronger field or a smaller k.\n" +
        "- **More turns and the voltage sensitivity:** more turns means a longer wire and so a larger R in the same ratio, so N/R, and the voltage sensitivity, stay the same.",
      formula: {
        label: "Moving coil galvanometer",
        latex: "k\\phi = NIAB, \\qquad \\frac{\\phi}{I} = \\frac{NAB}{k}, \\qquad \\frac{\\phi}{V} = \\frac{NAB}{kR}",
        symbols: [
          { symbol: "\\(k\\)", meaning: "torsional constant of the spring" },
          { symbol: "\\(\\phi\\)", meaning: "steady angular deflection of the coil" },
          { symbol: "\\(R\\)", meaning: "resistance of the coil" },
        ],
      },
      authoredExample: {
        prompt: "A galvanometer coil has 120 turns, each of area \\(3 \\times 10^{-4}\\) m², in a radial field of 0.25 T. The torsional constant is \\(1.5 \\times 10^{-5}\\) N m per radian. Find its current sensitivity and the deflection for a current of 0.2 mA.",
        steps: [
          "Given: \\(N = 120\\), \\(A = 3 \\times 10^{-4}\\) m², \\(B = 0.25\\) T, \\(k = 1.5 \\times 10^{-5}\\) N m rad⁻¹.",
          "Current sensitivity \\(\\dfrac{\\phi}{I} = \\dfrac{NAB}{k} = \\dfrac{120 \\times 3 \\times 10^{-4} \\times 0.25}{1.5 \\times 10^{-5}} = \\dfrac{9 \\times 10^{-3}}{1.5 \\times 10^{-5}} = 600\\) rad/A.",
          "Deflection \\(\\phi = 600 \\times 0.2 \\times 10^{-3} = 0.12\\) rad.",
        ],
        answer: "600 rad/A; 0.12 rad",
      },
      selfCheckExample: {
        prompt: "A galvanometer has a current sensitivity of 600 rad/A and a coil resistance of 40 Ω. Find its voltage sensitivity.",
        steps: [
          "\\(\\dfrac{\\phi}{V} = \\dfrac{\\phi}{IR} = \\dfrac{1}{R}\\cdot\\dfrac{\\phi}{I} = \\dfrac{600}{40}\\).",
          "Voltage sensitivity = 15 rad/V.",
        ],
        answer: "15 rad/V",
      },
      practiceSet: [
        { prompt: "Why is the magnetic field in a moving coil galvanometer made radial?", answer: "So the plane of the coil is always along the field, sin θ = 1 in every position, and the deflection is proportional to the current" },
        { prompt: "Give two reasons a galvanometer cannot be used as an ammeter as it is.", answer: "It gives full-scale deflection for a current of the order of μA, and its large resistance, put in series, changes the current being measured" },
        { prompt: "Does a stiffer spring (larger k) make a galvanometer more or less sensitive?", answer: "Less sensitive, since k is in the denominator of NAB/k" },
      ],
      pyqExampleId: "13e5e30e-e235-4b20-807d-97cdb3d0683c",
      traps: [
        {
          title: "More turns raise both sensitivities",
          body: "More turns raise the current sensitivity, but the coil's resistance rises in the same ratio, so the voltage sensitivity is unchanged. The MCQ option saying both rise is the one a hurried student picks.",
        },
        {
          title: "sin θ kept in the galvanometer torque",
          body: "The field is radial, so the coil's plane always lies along it and the torque is NIAB with no sin θ.",
        },
        {
          title: "Sensitivity turned upside down",
          body: "Current sensitivity is deflection per unit current, φ/I. The current needed per unit deflection, k/NAB, is its inverse. Write the ratio the right way up.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapmc-to-voltmeter",
      name: "Converting a galvanometer into a voltmeter (and an ammeter)",
      intuition:
        "A voltmeter sits across a part of a circuit and should steal almost no current from it, so it must have a very high resistance. Put a big resistor in series with the galvanometer and the pair becomes just that: only a tiny current flows, and that current is a measure of the voltage across the pair.",
      definition:
        "- **Voltmeter:** connect a **high resistance R in series** with the galvanometer (resistance G, full-scale current \\(I_g\\)). The combination is joined **in parallel** across the points whose potential difference is to be measured.\n" +
        "- **Circuit diagram:** terminal, galvanometer G, resistance R, terminal, all in one line (series); show the pair joined across a resistor of the circuit. In the exam, draw it: the diagram carries marks.\n" +
        "- **Value of R for a range 0 to V:** at full scale \\(V = I_g(G + R)\\), so \\(R = \\dfrac{V}{I_g} - G\\).\n" +
        "- **Why it works:** the total resistance G + R is large, so the voltmeter draws very little current and hardly changes the voltage it measures. The scale is marked in volts.\n" +
        "- **Ammeter, for contrast:** a small shunt \\(r_s\\) **in parallel** with the galvanometer, \\(r_s = \\dfrac{I_g G}{I - I_g}\\). The meter's resistance is then about \\(r_s\\), small, and it goes in series in the circuit.",
      formula: {
        label: "Series resistance and shunt",
        latex: "R = \\frac{V}{I_g} - G, \\qquad r_s = \\frac{I_g G}{I - I_g}",
        symbols: [
          { symbol: "\\(G\\)", meaning: "resistance of the galvanometer" },
          { symbol: "\\(I_g\\)", meaning: "current for full-scale deflection" },
          { symbol: "\\(V,\\ I\\)", meaning: "range wanted for the voltmeter, or for the ammeter" },
        ],
      },
      authoredExample: {
        prompt: "A galvanometer of resistance 25 Ω gives full-scale deflection for 4 mA. How will you convert it into a voltmeter of range 0 to 10 V?",
        steps: [
          "Given: \\(G = 25\\ \\Omega\\), \\(I_g = 4 \\times 10^{-3}\\) A, \\(V = 10\\) V.",
          "Formula: \\(R = \\dfrac{V}{I_g} - G\\).",
          "\\(R = \\dfrac{10}{4 \\times 10^{-3}} - 25 = 2500 - 25\\).",
          "\\(R = 2475\\ \\Omega\\), connected in series with the galvanometer.",
        ],
        answer: "2475 Ω in series",
      },
      selfCheckExample: {
        prompt: "A galvanometer of resistance 25 Ω gives full-scale deflection for 4 mA. What shunt converts it into an ammeter of range 0 to 2 A, and how is it joined?",
        steps: [
          "\\(r_s = \\dfrac{I_g G}{I - I_g} = \\dfrac{4 \\times 10^{-3} \\times 25}{2 - 0.004} = \\dfrac{0.1}{1.996}\\).",
          "\\(r_s = 0.05\\ \\Omega\\), in parallel with the galvanometer.",
        ],
        answer: "about 0.05 Ω in parallel",
      },
      practiceSet: [
        { prompt: "A galvanometer of resistance 50 Ω, full scale at 1 mA, has 4950 Ω joined in series with it. What is the range of this voltmeter?", answer: "\\(V = I_g(G + R) = 10^{-3} \\times 5000 = 5\\) V, so 0 to 5 V" },
        { prompt: "Why must a voltmeter have a high resistance?", answer: "So that, joined in parallel, it draws very little current and does not change the voltage it measures" },
        { prompt: "How is a voltmeter connected to the part of a circuit whose voltage it measures?", answer: "In parallel, across that part" },
      ],
      pyqExampleId: "a874dcdf-355f-4b6a-bcf2-299a398ae59d",
      traps: [
        {
          title: "Series and parallel mixed up",
          body: "Voltmeter: high resistance in SERIES with the galvanometer. Ammeter: small shunt in PARALLEL with it. Swapping them is the most common way to lose all 3 marks.",
        },
        {
          title: "G not subtracted",
          body: "\\(V/I_g\\) is the total resistance of the voltmeter. The resistance to add in series is \\(V/I_g - G\\).",
        },
        {
          title: "No circuit diagram",
          body: "When the question says with a circuit diagram, draw G and R in series between two terminals and label them. The words alone earn only part of the marks.",
        },
      ],
    },
  ],
};
