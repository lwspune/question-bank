import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_SC_DIODES_GATES_NOTE: SubtopicNote = {
  subtopicName: "Diodes and Logic Gates",
  title: "Diodes and Logic Gates",
  oneLineDefinition:
    "Treating diodes as one way switches, reducing gate networks and finding amplifier gain.",
  whyItMatters:
    "8 questions, 4 of them EASY. Most come with a figure, so read it carefully.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpsc-diode",
      name: "Ideal diodes as switches, and amplifier voltage gain",
      intuition:
        "An ideal diode is a wire when forward biased and a gap when reverse biased. A transistor used as an amplifier multiplies a small input signal by a gain.",
      definition:
        "- **Forward**: p side at higher potential. It conducts with zero resistance.\n" +
        "- **Reverse**: open circuit, no current.\n" +
        "- A diode in series with a source \\(V_{fix}\\) conducts only when the input exceeds it.\n" +
        "- In a bridge, if the ratios match, the middle resistor carries no current.\n" +
        "- Common emitter: voltage gain \\(A_v=\\beta\\dfrac{R_{out}}{R_{in}}\\).",
      visualizationSlug: "cet-diode-bias",
      formula: {
        label: "Voltage gain of a common emitter amplifier",
        latex: "A_v=\\beta\\,\\dfrac{R_{out}}{R_{in}}",
      },
      authoredExample: {
        prompt: "An input of 5 V feeds \\(200\\,\\Omega\\) and an ideal diode ending at a \\(+2\\) V terminal. Find the current.",
        steps: [
          "Diode is forward biased since \\(5>2\\).",
          "\\(I=\\dfrac{5-2}{200}\\).",
        ],
        answer: "\\(15\\) mA",
      },
      selfCheckExample: {
        prompt: "A common emitter amplifier has \\(\\beta=80\\), \\(R_{in}=2\\,k\\Omega\\) and \\(R_{out}=8\\,k\\Omega\\). Voltage gain?",
        steps: [
          "\\(80\\times\\dfrac82\\).",
        ],
        answer: "\\(320\\)",
      },
      practiceSet: [
        { prompt: "Ideal diode, reverse biased. Current?", answer: "Zero" },
        { prompt: "Anode \\(-2\\) V, cathode \\(-5\\) V. Conducts?", answer: "Yes" },
        { prompt: "Anode \\(-8\\) V, cathode \\(-1\\) V. Conducts?", answer: "No" },
        { prompt: "\\(6\\,\\Omega\\) in parallel with \\(3\\,\\Omega\\)?", answer: "\\(2\\,\\Omega\\)" },
      ],
      pyqExampleId: "72255401-7aaa-4622-8407-f94d565ccc22",
      traps: [
        {
          title: "Comparing sizes of negative voltages",
          body: "Compare potentials with their signs. A smaller number without the sign can be the higher potential.",
        },
        {
          title: "One answer for both polarities",
          body: "When the question does not fix which end is positive, work out both cases.",
        },
        {
          title: "Current before the barrier",
          body: "Below the fixed voltage on the other side, the current is zero, not negative.",
        },
        {
          title: "Gain without the resistance ratio",
          body: "Voltage gain is \\(\\beta\\) times output over input resistance. \\(\\beta\\) alone is the current gain.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpsc-gates",
      name: "Logic gates, and power gain",
      intuition:
        "Write the output of each gate as an expression and simplify from input to output. De Morgan's rules turn an inverted product into a sum of inverted terms.",
      definition:
        "- AND \\(=AB\\), OR \\(=A+B\\), NOT \\(=\\bar A\\).\n" +
        "- NAND \\(=\\overline{AB}\\), NOR \\(=\\overline{A+B}\\).\n" +
        "- NAND with joined inputs is a NOT gate.\n" +
        "- De Morgan: \\(\\overline{AB}=\\bar A+\\bar B\\) and \\(\\overline{A+B}=\\bar A\\,\\bar B\\).\n" +
        "- For pulse inputs, mark the time slots and find the output in each.\n" +
        "- Amplifier: power gain \\(=A_v\\times\\beta\\), with \\(\\beta=A_v\\dfrac{R_{in}}{R_{out}}\\).",
      visualizationSlug: "jee-logic-gate-switches",
      formula: {
        label: "De Morgan",
        latex: "\\overline{\\bar A\\cdot\\bar B}=A+B",
      },
      authoredExample: {
        prompt: "Two inputs go to a NOR gate and its output goes to a NOT gate. What is \\(Y\\)?",
        steps: [
          "\\(\\overline{\\overline{A+B}}=A+B\\).",
        ],
        answer: "An OR gate",
      },
      selfCheckExample: {
        prompt: "An amplifier has voltage gain 40, input impedance \\(200\\,\\Omega\\) and output impedance \\(800\\,\\Omega\\). Find the power gain.",
        steps: [
          "\\(\\beta=40\\times\\dfrac{200}{800}=10\\).",
          "\\(40\\times10\\).",
        ],
        answer: "\\(400\\)",
      },
      practiceSet: [
        { prompt: "NAND of \\(1,1\\)?", answer: "\\(0\\)" },
        { prompt: "NOR of \\(0,0\\)?", answer: "\\(1\\)" },
        { prompt: "\\(A+\\bar A\\)?", answer: "\\(1\\)" },
        { prompt: "NAND with inputs joined to \\(A\\)?", answer: "\\(\\bar A\\)" },
      ],
      pyqExampleId: "2f882f2b-dd67-4858-b7f9-f748521b8b99",
      traps: [
        {
          title: "Stopping at an intermediate gate",
          body: "Carry the expression through every gate, including the last inverter.",
        },
        {
          title: "Reading De Morgan wrongly",
          body: "Breaking a bar changes AND into OR. Both the bar and the operation change.",
        },
        {
          title: "Current gain and power gain mixed",
          body: "Power gain is the product of voltage gain and current gain, not one of them alone.",
        },
        {
          title: "Slot by slot",
          body: "In timing questions check every interval where either input changes.",
        },
      ],
    },
  ],
};
