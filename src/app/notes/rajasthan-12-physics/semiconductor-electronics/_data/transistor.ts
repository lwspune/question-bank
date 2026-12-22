import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_SE_TRANSISTOR_NOTE: SubtopicNote = {
  subtopicName: "Junction Transistor",
  title: "The n-p-n Transistor as a Common Emitter Amplifier",
  oneLineDefinition:
    "Amplification raises the strength of a weak signal without changing its shape; in a common emitter amplifier the base-emitter junction is forward biased and the collector-base junction reverse biased, so a small change in base current gives a change β times larger in collector current, and the output across RL is a larger copy of the input, 180° out of phase.",
  whyItMatters:
    "1 question, a long OR answer in the 2020 paper, set on the old RBSE syllabus: what amplification is, the circuit of an n-p-n transistor as a common emitter amplifier, and its working. The present NCERT book has dropped the transistor, so give it less time; no later Rajasthan paper in this bank asked it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpse-ce-amplifier",
      name: "Common emitter amplifier",
      intuition:
        "A transistor is like a small hand on a big tap. A tiny turn of the handle (the base current) lets a far larger flow through the pipe (the collector current). Wiggle the handle in time with a weak signal and the big flow wiggles the same way, only much more strongly.",
      definition:
        "- **Amplification:** raising the amplitude of a weak signal without changing its shape or frequency.\n" +
        "- **Transistor:** emitter (heavily doped), base (very thin, lightly doped) and collector. The currents obey \\(I_E = I_B + I_C\\).\n" +
        "- **Biasing:** the base-emitter junction is **forward** biased by \\(V_{BB}\\); the collector-base junction is **reverse** biased by \\(V_{CC}\\).\n" +
        "- **Circuit (n-p-n, common emitter):** the emitter is common to input and output. The input signal is applied in the base circuit with \\(V_{BB}\\); the collector is joined through the load \\(R_L\\) to the positive end of \\(V_{CC}\\); the output is taken across \\(R_L\\) (between collector and emitter).\n" +
        "- **Working:** the input changes the base current by \\(\\Delta I_B\\); the collector current changes by \\(\\Delta I_C = \\beta\\, \\Delta I_B\\), many times larger. The voltage across \\(R_L\\) changes greatly, giving an amplified output.\n" +
        "- When the input rises, \\(I_C\\) rises, the drop across \\(R_L\\) rises and the collector voltage falls: the output is **180° out of phase** with the input.",
      formula: {
        label: "Current gain and voltage gain",
        latex: "\\beta = \\frac{\\Delta I_C}{\\Delta I_B}, \\qquad A_V = \\beta \\frac{R_L}{R_{in}}",
        symbols: [
          { symbol: "\\(\\beta\\)", meaning: "current gain in common emitter" },
          { symbol: "\\(R_L\\)", meaning: "load resistance in the collector circuit" },
          { symbol: "\\(R_{in}\\)", meaning: "input resistance of the base circuit" },
        ],
      },
      authoredExample: {
        prompt: "An n-p-n transistor with β = 60 is used as a common emitter amplifier with a load of 5 kΩ and an input resistance of 1.5 kΩ. Find the voltage gain and the output voltage for an input signal of 6 mV.",
        steps: [
          "Given: \\(\\beta = 60\\), \\(R_L = 5\\ \\text{k}\\Omega\\), \\(R_{in} = 1.5\\ \\text{k}\\Omega\\), \\(v_i = 6\\) mV.",
          "Formula: \\(A_V = \\beta \\dfrac{R_L}{R_{in}}\\).",
          "Substitution: \\(A_V = 60 \\times \\dfrac{5}{1.5} = 200\\).",
          "Output: \\(v_o = A_V v_i = 200 \\times 6 = 1200\\) mV \\(= 1.2\\) V, 180° out of phase with the input.",
        ],
        answer: "Voltage gain 200; output 1.2 V",
      },
      selfCheckExample: {
        prompt: "In a common emitter circuit the base current changes by 20 μA and β = 120. By how much does the collector current change?",
        steps: ["\\(\\Delta I_C = \\beta\\, \\Delta I_B = 120 \\times 20 = 2400\\) μA \\(= 2.4\\) mA."],
        answer: "2.4 mA",
      },
      practiceSet: [
        { prompt: "Which junction of a transistor amplifier is reverse biased?", answer: "The collector-base junction" },
        { prompt: "What is the phase difference between the input and the output of a common emitter amplifier?", answer: "180°" },
        { prompt: "A transistor has an emitter current of 6 mA and a base current of 0.15 mA. Find its collector current.", answer: "\\(I_C = 6 - 0.15 = 5.85\\) mA" },
      ],
      pyqExampleId: "939e9b08-91a8-493b-8cbe-341c1811cea9",
      traps: [
        {
          title: "Output drawn in phase with the input",
          body: "In common emitter the output is INVERTED: a rise in input gives a fall in collector voltage. Show the output wave upside down compared with the input.",
        },
        {
          title: "Wrong bias on the collector",
          body: "Only the base-emitter junction is forward biased. The collector-base junction must be reverse biased, so for n-p-n the collector goes to the POSITIVE end of \\(V_{CC}\\).",
        },
        {
          title: "Writing the currents the wrong way",
          body: "The emitter current is the largest: \\(I_E = I_B + I_C\\). Writing \\(I_C = I_B + I_E\\) breaks every step that follows.",
        },
      ],
    },
  ],
};
