import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_CE_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electrical Energy and Power",
  title: "Electrical Energy and Power",
  oneLineDefinition:
    "A current I through a resistor R with p.d. V across it turns electrical energy into heat at the rate P = VI = I²R = V²/R watts; with R = ρl/A and j = I/A, one numerical can chain a wire's size to its power and its current.",
  whyItMatters:
    "1 question, a 5-mark numerical in the March 2026 paper: from a wire's length, area, resistivity and the power it gives out, find its resistance, the current and the current density. Each part is one formula, so show each one in its own line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapce-power-heating",
      name: "Electric power, and chaining it to R = ρl/A",
      intuition:
        "Electrons pushed through a resistor keep bumping into its atoms and hand over the energy they gain, so the resistor warms up. Power is how fast that energy is handed over. If you know how the wire is made you know R, and from R and the power you can work back to the current.",
      definition:
        "- In time Δt a charge IΔt falls through a p.d. V, so the energy given out is \\(\\Delta W = VI\\Delta t\\).\n" +
        "- **Power:** \\(P = VI\\). With V = IR, \\(P = I^2R = \\dfrac{V^2}{R}\\). SI unit watt, 1 W = 1 J/s.\n" +
        "- **Energy** in time t: \\(W = Pt = I^2Rt\\), in joule.\n" +
        "- **The chain in a numerical:** \\(R = \\dfrac{\\rho l}{A}\\), then \\(I = \\sqrt{\\dfrac{P}{R}}\\) from \\(P = I^2R\\), then \\(j = \\dfrac{I}{A}\\).\n" +
        "- Pick the power formula from what is given: I and R give I²R, V and R give V²/R, V and I give VI.",
      formula: {
        label: "Electric power",
        latex: "P = VI = I^2R = \\frac{V^2}{R}, \\qquad I = \\sqrt{\\frac{P}{R}}",
      },
      authoredExample: {
        prompt: "A heating wire is 3 m long with a cross-section of \\(0.4 \\times 10^{-6}\\) m², and its material has resistivity \\(1.2 \\times 10^{-6}\\) Ω m. It gives out heat at 81 W. Find its resistance, the current in it, the current density and the heat given out in 2 minutes.",
        steps: [
          "Given: l = 3 m, A = \\(0.4 \\times 10^{-6}\\) m², \\(\\rho = 1.2 \\times 10^{-6}\\) Ω m, P = 81 W, t = 120 s.",
          "\\(R = \\dfrac{\\rho l}{A} = \\dfrac{1.2 \\times 10^{-6} \\times 3}{0.4 \\times 10^{-6}} = 9\\ \\Omega\\).",
          "\\(P = I^2R\\), so \\(I = \\sqrt{\\dfrac{81}{9}} = 3\\) A.",
          "\\(j = \\dfrac{I}{A} = \\dfrac{3}{0.4 \\times 10^{-6}} = 7.5 \\times 10^{6}\\) A/m².",
          "\\(W = Pt = 81 \\times 120 = 9720\\) J.",
        ],
        answer: "9 Ω; 3 A; \\(7.5 \\times 10^{6}\\) A/m²; 9720 J",
      },
      selfCheckExample: {
        prompt: "A heater of resistance 46 Ω is joined to a 230 V supply. Find the power it takes.",
        steps: ["\\(P = \\dfrac{V^2}{R} = \\dfrac{230^2}{46} = \\dfrac{52\\,900}{46} = 1150\\) W."],
        answer: "1150 W",
      },
      practiceSet: [
        { prompt: "A 12 V supply drives a current of 3 A through a lamp. Find the power.", answer: "36 W" },
        { prompt: "The same current flows through a wire whose resistance is doubled. What happens to the power?", answer: "It doubles, since P = I²R" },
        { prompt: "Write the watt in terms of the joule and the second.", answer: "1 W = 1 J/s" },
      ],
      pyqExampleId: "35495bfc-6175-4bdf-92ea-b18657044271",
      traps: [
        {
          title: "Square root forgotten",
          body: "From \\(P = I^2R\\), \\(I^2 = P/R\\). Writing I = P/R gives the square of the current, not the current.",
        },
        {
          title: "Power written as V²R",
          body: "Power is \\(V^2/R\\). Check with P = VI and I = V/R: R goes below the line.",
        },
        {
          title: "One answer for three parts",
          body: "A three-part numerical gives marks part by part. Write the formula, the substitution and the answer with its unit (Ω, A, A/m²) for each part.",
        },
      ],
    },
  ],
};
