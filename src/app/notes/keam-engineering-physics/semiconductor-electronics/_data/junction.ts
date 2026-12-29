import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_SC_JUNCTION_NOTE: SubtopicNote = {
  subtopicName: "p-n Junction Diode",
  title: "p-n Junction Diode",
  oneLineDefinition:
    "Depletion layer, barrier, forward and reverse bias, and simple diode circuits.",
  whyItMatters:
    "17 questions: 3 from KEAM Pharmacy and 14 from KEAM Engineering (6 from 2024). Forward bias lowers the barrier, reverse bias raises it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepsc-formation",
      name: "Formation of the junction",
      intuition:
        "Carriers cross to the side where they are few and recombine. They leave fixed ions behind, and these build a field that stops the flow.",
      definition:
        "- Holes diffuse from p to n, electrons from n to p.\n" +
        "- Left behind: negative acceptor ions on the p side, positive donor ions on the n side. This is the depletion region, about \\(1\\ \\mu m\\) or less thick.\n" +
        "- Diffusion current flows from p to n. Drift current flows from n to p.\n" +
        "- Without a battery the two are equal and the net current is zero.\n" +
        "- Barrier: about 0.7 V for silicon, 0.3 V for germanium.",
      visualizationSlug: "cet-pn-depletion",
      formula: {
        label: "No bias",
        latex: "I_{diffusion}=I_{drift}",
      },
      authoredExample: {
        prompt: "The depletion layer is \\(0.5\\ \\mu m\\) wide and the barrier is 0.6 V. Find the average field in it.",
        steps: [
          "\\(\\dfrac{0.6}{0.5\\times10^{-6}}\\).",
        ],
        answer: "\\(1.2\\times10^6\\ V\\,m^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "In which direction does the electric field in the depletion layer point?",
        steps: [
          "It goes from the positive ions to the negative ions.",
        ],
        answer: "From the n side to the p side",
      },
      practiceSet: [
        { prompt: "Fixed ions on the n side?", answer: "positive donors" },
        { prompt: "Free carriers in the depletion layer?", answer: "almost none" },
        { prompt: "Direction of the drift current?", answer: "from n to p" },
        { prompt: "Net current without bias?", answer: "zero" },
      ],
      pyqExampleId: "4f8140ac-7832-4e60-9955-183e82e4c587",
      traps: [
        {
          title: "Donors stay on their own side",
          body: "The ions do not move. Donors are on the n side and acceptors on the p side. The options exchange them.",
        },
        {
          title: "Majority on its own side",
          body: "Majority holes come from the p side. \"Holes from n to p\" is a false diffusion.",
        },
        {
          title: "Micrometre",
          body: "Both nm and mm are offered. The usual order is the micrometre.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepsc-bias",
      name: "Forward and reverse bias",
      intuition:
        "A battery can work against the barrier or with it. Against it the current grows quickly, and with it almost nothing flows.",
      definition:
        "- Forward: p side to plus. Barrier \\(V_0-V\\), layer narrow, low resistance, current rises exponentially after the cut-in voltage.\n" +
        "- Reverse: p side to minus. Barrier \\(V_0+V\\), layer wide, high resistance, small current of minority carriers that hardly depends on the voltage.\n" +
        "- Breakdown voltage: the reverse current rises suddenly.\n" +
        "- Cut-in voltage: the forward voltage after which the current rises quickly.\n" +
        "- Dynamic resistance: \\(r_d=\\dfrac{\\Delta V}{\\Delta I}\\).",
      visualizationSlug: "cet-diode-bias",
      formula: {
        label: "Barrier height",
        latex: "\\text{forward: }V_0-V,\\qquad\\text{reverse: }V_0+V",
      },
      authoredExample: {
        prompt: "A junction has a built-in potential of 0.7 V. Find the barrier for 0.3 V forward and for 5 V reverse.",
        steps: [
          "\\(0.7-0.3\\) and \\(0.7+5\\).",
        ],
        answer: "0.4 V and 5.7 V",
      },
      selfCheckExample: {
        prompt: "The current in a diode rises by 10 mA when the forward voltage goes from 0.7 V to 0.8 V. Find the dynamic resistance.",
        steps: [
          "\\(\\dfrac{0.1}{0.01}\\).",
        ],
        answer: "\\(10\\ \\Omega\\)",
      },
      practiceSet: [
        { prompt: "Reverse bias: depletion layer?", answer: "wider" },
        { prompt: "Forward bias: junction resistance?", answer: "small" },
        { prompt: "Carriers of the reverse current?", answer: "minority carriers" },
        { prompt: "Shape of the forward curve?", answer: "exponential rise" },
      ],
      pyqExampleId: "7f4162ab-64fa-4b29-84e7-e06aada93c52",
      traps: [
        {
          title: "Minority carriers in reverse bias",
          body: "They are helped across the junction, not stopped. Bias does not create or remove them either.",
        },
        {
          title: "Same direction as the barrier",
          body: "The reverse voltage acts with the barrier potential, so the barrier grows. \"In the opposite direction\" is forward bias.",
        },
        {
          title: "Cut-in and breakdown",
          body: "Cut-in is a forward voltage, breakdown is a reverse voltage.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepsc-circuits",
      name: "Circuits with ideal diodes",
      intuition:
        "An ideal diode is a closed switch in one direction and an open switch in the other. Replace each one and the circuit becomes simple.",
      definition:
        "- Compare the potentials: the diode conducts if the p side (the arrow's tail) is higher.\n" +
        "- Conducting: treat as a wire. Not conducting: remove the branch.\n" +
        "- Two diodes in series that face opposite ways block the branch for both directions.\n" +
        "- Then use \\(I=\\dfrac VR\\).",
      formula: {
        label: "Conducting branch",
        latex: "I=\\dfrac{V_1-V_2}{R}",
      },
      authoredExample: {
        prompt: "The p side of an ideal diode is at +6 V. Its n side is joined through \\(200\\ \\Omega\\) to +2 V. Find the current.",
        steps: [
          "The p side is higher, so the diode conducts.",
          "\\(\\dfrac{6-2}{200}\\).",
        ],
        answer: "20 mA",
      },
      selfCheckExample: {
        prompt: "The p side is at −3 V and the n side leads through \\(100\\ \\Omega\\) to −1 V. Find the current.",
        steps: [
          "The p side is lower.",
        ],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Voltage across a conducting ideal diode?", answer: "zero" },
        { prompt: "Current in a branch with a reverse biased ideal diode?", answer: "zero" },
        { prompt: "Real silicon diode: drop while conducting?", answer: "about 0.7 V" },
        { prompt: "p at −1 V and n at −4 V: does it conduct?", answer: "yes" },
      ],
      pyqExampleId: "fc405ac1-d654-4c29-a65c-0b7d2a1494c5",
      traps: [
        {
          title: "Negative potentials",
          body: "−5 V is lower than −2 V. Only the difference counts, not the sign of each.",
        },
        {
          title: "Do not divide before checking",
          body: "An option equals the difference divided by the resistance, though the diode is reverse biased. Test the diode first.",
        },
      ],
    },
  ],
};
