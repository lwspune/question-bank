import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_SE_JUNCTION_NOTE: SubtopicNote = {
  subtopicName: "p-n Junction and the Semiconductor Diode",
  title: "The p-n Junction Diode, Diode Circuits and the Transistor",
  oneLineDefinition:
    "Joining p- and n-type crystals makes a depletion layer and a barrier; forward bias narrows it and current flows, reverse bias widens it and only a tiny current flows until breakdown. A transistor adds a third region to amplify.",
  whyItMatters:
    "42 questions, from every year from 2023 to 2026, fourteen of them in 2023: the largest set in this chapter. The V-I characteristic in forward or reverse bias, with knee voltage, dynamic resistance or avalanche breakdown, came eleven times, every year. Forward and reverse bias compared came eight times, and the depletion layer and barrier seven times. Seven circuit sums (2023 to 2026) find a current, a resistance or a peak voltage with ideal or real diodes. The transistor as a common-emitter amplifier with its current gain (seven questions) and as an oscillator (two) were asked only in 2023.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppse-junction-formation",
      name: "Depletion layer and potential barrier",
      intuition:
        "At the moment p and n meet, electrons rush from the crowded n side into the hole-rich p side and fill holes near the junction. That leaves bare ions on both sides, a thin strip emptied of free carriers. The ions' electric field then stops any more crossing, and a balance is reached.",
      definition:
        "When a p-n junction forms, **diffusion** of electrons (n to p) and holes (p to n) leaves a thin region near the junction with no free carriers, only fixed ions: the **depletion layer** (about 10⁻⁶ m thick). The ions set up an electric field from n to p and a **potential barrier** (about 0.7 V for Si, 0.3 V for Ge) that opposes further diffusion and drives a **drift** current the other way. The facts are below.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Depletion layer", "Region near the junction with no free electrons or holes, only immobile ions"], pyqExampleId: "7573a573-31b7-4666-a5c4-003d139bba30" },
          { cells: ["Charge on its sides", "Negative ions on the p side, positive ions on the n side"] },
          { cells: ["Potential barrier", "About 0.7 V (Si) or 0.3 V (Ge); field from n to p"] },
          { cells: ["Free carriers in it", "Neither electrons nor holes"], pyqExampleId: "b0e7e841-c22b-4bd6-8d16-212cd1c1146f" },
          { cells: ["At equilibrium", "Diffusion current equals drift current; net current zero"] },
          { cells: ["Forward bias", "Diffusion current exceeds drift current"], pyqExampleId: "a776cd37-c7fb-492c-a814-14465a5851e7" },
          { cells: ["Charge on a hole", "+e, equal and opposite to an electron's"] },
        ],
      },
      practiceSet: [
        { prompt: "What are the charges on the two sides of a depletion layer?", answer: "Negative on the p side, positive on the n side" },
        { prompt: "Why does diffusion across a junction stop?", answer: "The field of the depletion layer's ions sets up a potential barrier that opposes it" },
      ],
      pyqExampleId: "7573a573-31b7-4666-a5c4-003d139bba30",
      traps: [
        {
          title: "Barrier field from p to n",
          body: "The p side gains negative ions and the n side positive ones, so the field points from n to p.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppse-biasing",
      name: "Forward and reverse bias",
      intuition:
        "Connect the battery so it pushes carriers towards the junction and it helps them over the barrier: the layer shrinks and current flows easily. Connect it the other way and it pulls carriers away: the layer grows and only the few minority carriers trickle across.",
      definition:
        "A diode is **forward biased** when its p side is at the higher potential than its n side, and **reverse biased** when the p side is at the lower potential. Always compare the two potentials, whatever their signs. The two conditions are compared below.",
      table: {
        columns: ["Point", "Forward bias", "Reverse bias"],
        rows: [
          { cells: ["Connection", "p to positive, n to negative", "p to negative, n to positive"], pyqExampleId: "270e272b-73ab-470e-baf4-5db348358a40" },
          { cells: ["Depletion layer and barrier", "Narrower, lower", "Wider, higher"] },
          { cells: ["Current", "Large (mA), by majority carriers", "Tiny (μA), by minority carriers"] },
          { cells: ["Resistance", "Low (zero for an ideal diode)", "Very high (infinite for an ideal diode)"], pyqExampleId: "db4abc86-6091-4090-b277-88a6764a3741" },
          { cells: ["Example", "p at 0 V, n at −2.2 V: p higher, conducts", "p at −2 V, n at 0 V: p lower, blocks"], pyqExampleId: "ecd0c0be-e8c3-490a-b38f-cac34804c299" },
          { cells: ["Solar cell, photodiode", "Solar cell works with no external bias", "Photodiode is used in reverse bias"] },
        ],
      },
      practiceSet: [
        { prompt: "The p side of a diode is at −1 V and the n side at −4 V. Is it forward or reverse biased?", answer: "Forward biased: the p side is at the higher potential" },
      ],
      pyqExampleId: "270e272b-73ab-470e-baf4-5db348358a40",
      traps: [
        {
          title: "Judging by the sign of the voltage",
          body: "A negative voltage on the n side is forward bias. Compare the potentials of the two ends, not their signs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppse-vi-curve",
      name: "V-I characteristics and dynamic resistance",
      intuition:
        "In forward bias almost nothing flows until the battery beats the barrier; past that knee the current shoots up. In reverse bias a tiny steady current flows until, at the breakdown voltage, it suddenly avalanches. The slope of the forward curve gives the diode's dynamic resistance.",
      definition:
        "- **Forward curve:** current negligible up to the **knee (threshold) voltage** (about 0.7 V Si, 0.3 V Ge), then rises steeply.\n" +
        "- **Reverse curve:** a small, nearly constant reverse current (μA) until the **breakdown voltage**, where it rises sharply.\n" +
        "- **Avalanche breakdown:** in a large reverse field, minority carriers gain enough energy to knock more electrons free, which multiply like an avalanche.\n" +
        "- **Dynamic resistance:** \\(r_d = \\dfrac{\\Delta V}{\\Delta I}\\), the reciprocal of the slope of the forward curve; static resistance is V/I at one point.\n" +
        "- Circuit: battery, rheostat, milliammeter (microammeter in reverse) in series with the diode, voltmeter across it.",
      formula: {
        label: "Diode resistance",
        latex: "r_d = \\frac{\\Delta V}{\\Delta I}, \\qquad R_{\\text{static}} = \\frac{V}{I}",
      },
      authoredExample: {
        prompt: "When the forward voltage of a diode rises from 0.70 V to 0.75 V, the current rises from 10 mA to 30 mA. Find its dynamic resistance.",
        steps: ["\\(r_d = \\dfrac{0.05}{20 \\times 10^{-3}} = 2.5\\ \\Omega\\)."],
        answer: "2.5 Ω",
      },
      selfCheckExample: {
        prompt: "A diode of dynamic resistance 40 Ω needs what change of voltage for a 5 mA change of current?",
        steps: ["ΔV = r ΔI = 40 × 5 × 10⁻³."],
        answer: "0.2 V",
      },
      practiceSet: [
        { prompt: "What is avalanche breakdown?", answer: "A sharp rise of reverse current at high reverse voltage, as accelerated carriers free more carriers by collision" },
      ],
      pyqExampleId: "0686aafb-df84-4e7e-a518-7456dd904055",
      traps: [
        {
          title: "Dynamic resistance as V/I",
          body: "Dynamic resistance uses CHANGES, ΔV/ΔI, read from the slope; V/I at a point is the static resistance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppse-diode-circuits",
      name: "Diode circuit sums",
      intuition:
        "Decide each diode's state first. A forward-biased ideal diode is just a wire; a reverse-biased one is a break in the circuit. Redraw with wires and breaks, and the rest is ordinary resistor arithmetic. A real silicon diode also eats about 0.7 V and adds a small resistance.",
      definition:
        "- **Ideal diode:** forward biased = zero resistance (a wire); reverse biased = infinite resistance (open).\n" +
        "- Check each diode's direction against the current from the battery's positive terminal; redraw, then use series and parallel rules.\n" +
        "- **Real diode:** a drop of about 0.7 V (Si) plus forward resistance R_F: \\(I = \\dfrac{V - V_\\gamma}{R_F + R_L}\\); load voltage \\(I R_L\\).\n" +
        "- **Series resistor:** \\(R = \\dfrac{V - V_d}{I}\\).",
      formula: {
        label: "Real diode in series",
        latex: "I = \\frac{V - V_\\gamma}{R_F + R_L}, \\qquad V_L = I R_L",
      },
      authoredExample: {
        prompt: "A silicon diode (drop 0.7 V, forward resistance 20 Ω) and a 1 kΩ load are in series with a 10 V peak supply. Find the peak current and the peak load voltage.",
        steps: [
          "\\(I = \\dfrac{10 - 0.7}{20 + 1000} = \\dfrac{9.3}{1020} \\approx 9.1\\) mA.",
          "\\(V_L = 9.1 \\times 10^{-3} \\times 1000 \\approx 9.1\\) V.",
        ],
        answer: "About 9.1 mA; about 9.1 V",
      },
      selfCheckExample: {
        prompt: "A 12 Ω resistor and an ideal reverse-biased diode are in parallel with a 6 Ω resistor. What is the equivalent resistance?",
        steps: ["The diode branch is open, so only the 6 Ω conducts."],
        answer: "6 Ω",
      },
      practiceSet: [
        { prompt: "A 2 V battery drives 10 mA through a diode (drop 0.6 V) and a resistor R in series. Find R.", answer: "140 Ω" },
      ],
      pyqExampleId: "a822d8ac-eddb-4505-aae0-0bd14230e188",
      traps: [
        {
          title: "Ignoring the diode's direction",
          body: "Read the arrow of each diode: current flows only from p (the triangle) to n (the bar). A diode pointing against the current blocks its whole branch.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppse-transistor",
      name: "The transistor as a common-emitter amplifier",
      intuition:
        "In a transistor a small change in the base current makes a big change in the collector current. Pass that collector current through a load resistor and a tiny input signal comes out as a large voltage swing: amplification, paid for by the battery.",
      definition:
        "- **Currents:** \\(I_E = I_B + I_C\\).\n" +
        "- **Current gains:** \\(\\alpha = \\dfrac{\\Delta I_C}{\\Delta I_E}\\) (slightly below 1), \\(\\beta = \\dfrac{\\Delta I_C}{\\Delta I_B}\\) (tens to hundreds); \\(\\beta = \\dfrac{\\alpha}{1 - \\alpha}\\), \\(\\alpha = \\dfrac{\\beta}{1 + \\beta}\\).\n" +
        "- **Common emitter amplifier:** emitter common to input and output; base-emitter forward biased, collector-base reverse biased.\n" +
        "- **Voltage gain:** \\(A_V = \\beta\\dfrac{R_L}{R_i}\\); the output is 180° out of phase with the input. Power gain = β × A_V.\n" +
        "- **Output characteristics:** I_C against V_CE for fixed values of I_B.",
      formula: {
        label: "Transistor gains",
        latex: "\\beta = \\frac{\\Delta I_C}{\\Delta I_B}, \\qquad \\alpha = \\frac{\\beta}{1 + \\beta}, \\qquad A_V = \\beta\\,\\frac{R_L}{R_i}",
      },
      authoredExample: {
        prompt: "In a common-emitter amplifier, a change of 25 μA in base current changes the collector current by 2 mA. Find β and α.",
        steps: [
          "\\(\\beta = \\dfrac{2 \\times 10^{-3}}{25 \\times 10^{-6}} = 80\\).",
          "\\(\\alpha = \\dfrac{80}{81} \\approx 0.988\\).",
        ],
        answer: "β = 80; α ≈ 0.988",
      },
      selfCheckExample: {
        prompt: "What is the phase difference between input and output of a common-emitter amplifier?",
        steps: ["A rise in base current lowers the collector voltage."],
        answer: "180°",
      },
      practiceSet: [
        { prompt: "β = 50, load 5 kΩ, input resistance 1 kΩ. Find the voltage gain.", answer: "250" },
      ],
      pyqExampleId: "fae9efa5-0489-4dc9-ad90-8b6f193ec234",
      traps: [
        {
          title: "α greater than 1",
          body: "α = I_C/I_E is always slightly LESS than 1, because I_C is part of I_E. It is β that is large.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppse-oscillator",
      name: "The transistor as an oscillator",
      intuition:
        "An amplifier makes a signal bigger. Feed part of its output back to its own input, in step, and it keeps itself going with no input at all, like a swing pushed at the right moment each time. That self-sustained AC is an oscillator.",
      definition:
        "An **oscillator** produces sustained AC of constant frequency and amplitude from a DC supply. A transistor amplifier with an LC tank circuit and **positive feedback** (part of the output returned in phase to the input) makes up the energy lost in each cycle. The parts are listed below.",
      table: {
        columns: ["Part", "Role"],
        rows: [
          { cells: ["LC tank circuit", "Sets the frequency, f = 1/(2π√(LC))"], pyqExampleId: "9db929a3-9a44-45a8-aa0e-3bd3edca7c3d" },
          { cells: ["Transistor amplifier", "Amplifies the oscillations, taking energy from the battery"] },
          { cells: ["Feedback coil (mutual inductance)", "Returns part of the output to the base, in phase: positive feedback"] },
          { cells: ["Result", "Undamped oscillations of constant amplitude"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of feedback does an oscillator need?", answer: "Positive feedback, in phase with the input" },
      ],
      pyqExampleId: "9db929a3-9a44-45a8-aa0e-3bd3edca7c3d",
      traps: [
        {
          title: "An oscillator needs an input signal",
          body: "An oscillator has NO input signal; its feedback supplies its own input. It converts DC into AC.",
        },
      ],
    },
  ],
};
