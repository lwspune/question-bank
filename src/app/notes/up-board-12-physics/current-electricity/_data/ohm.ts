import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_CE_OHM_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Ohm's Law",
  title: "Electric Current and Ohm's Law",
  oneLineDefinition:
    "Current is the charge passing per second; Ohm's law says V is proportional to I for a conductor at a fixed temperature, and devices that break it are called non-ohmic.",
  whyItMatters:
    "3 questions, from the 2023 and 2025 papers. Two ask about ohmic and non-ohmic resistances: their V-I graphs (2025), and the graph with dynamic resistance (2023). The third (2025) finds the current made by the electron going round the hydrogen nucleus 6.0 × 10¹⁵ times a second.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppce-current",
      name: "Electric current",
      intuition:
        "Current counts how much charge crosses a section of a wire each second. Even a single electron going round in a circle is a current: each time round it carries its charge e past any point of the orbit.",
      definition:
        "- **Current:** \\(I = \\dfrac{q}{t}\\), the charge flowing through a cross-section per second. Unit ampere (A) = C/s.\n" +
        "- Its direction is that of positive charge flow, opposite to the motion of electrons.\n" +
        "- Current is a scalar: it has a direction along the wire, but currents add as numbers at a junction.\n" +
        "- **A charge going round a circle** f times a second makes a current \\(I = qf = \\dfrac{q}{T}\\).",
      formula: {
        label: "Electric current",
        latex: "I = \\frac{q}{t}, \\qquad I = qf \\ \\text{(charge going round a circle)}",
      },
      authoredExample: {
        prompt: "A charge of 90 C passes through a lamp in 1.5 minutes. Find the current, and the number of electrons crossing per second.",
        steps: [
          "\\(I = \\dfrac{q}{t} = \\dfrac{90}{90} = 1\\) A.",
          "Electrons per second \\(= \\dfrac{I}{e} = \\dfrac{1}{1.6 \\times 10^{-19}} = 6.25 \\times 10^{18}\\).",
        ],
        answer: "1 A; 6.25 × 10¹⁸ electrons per second",
      },
      selfCheckExample: {
        prompt: "An electron goes round a nucleus \\(10^{16}\\) times per second. What current does it make?",
        steps: ["\\(I = ef = 1.6 \\times 10^{-19} \\times 10^{16} = 1.6 \\times 10^{-3}\\) A."],
        answer: "1.6 mA",
      },
      practiceSet: [
        { prompt: "What is the SI unit of current?", answer: "Ampere (C/s)" },
        { prompt: "Is electric current a vector?", answer: "No: currents add as numbers" },
      ],
      pyqExampleId: "3740236f-e2a0-4b7f-b2f5-229827bdddca",
      traps: [
        {
          title: "Time in minutes",
          body: "I = q/t needs t in seconds. 1.5 minutes is 90 s.",
        },
        {
          title: "Direction of current",
          body: "Conventional current flows opposite to the electrons. Electrons drift from the negative terminal towards the positive one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppce-ohmic",
      name: "Ohm's law and non-ohmic devices",
      intuition:
        "For a metal wire kept at one temperature, doubling the voltage doubles the current: the V-I graph is a straight line through the origin. Devices such as a diode do not behave like this; for them the slope of the graph changes from point to point, so we speak of a resistance at each point.",
      definition:
        "- **Ohm's law:** at constant temperature and other physical conditions, the current through a conductor is proportional to the potential difference across it: \\(V = IR\\).\n" +
        "- **Resistance** R: unit ohm (Ω) = V/A.\n" +
        "- **Ohmic resistance:** obeys Ohm's law; straight-line V-I graph through the origin (metal wires).\n" +
        "- **Non-ohmic:** does not obey it; the graph is a curve, may differ for the two directions, or may have more than one current for one voltage (diode, transistor, electrolyte, thermistor).\n" +
        "- **Dynamic (a.c.) resistance:** at a point of a curved graph, \\(r_d = \\dfrac{\\Delta V}{\\Delta I}\\), the reciprocal of the slope of the I-V graph there.",
      formula: {
        label: "Ohm's law and dynamic resistance",
        latex: "V = IR, \\qquad r_d = \\frac{\\Delta V}{\\Delta I}",
      },
      authoredExample: {
        prompt: "Near a point on the curve of a diode, the voltage rises from 0.70 V to 0.75 V and the current rises from 10 mA to 30 mA. Find the dynamic resistance there.",
        steps: [
          "\\(\\Delta V = 0.05\\) V, \\(\\Delta I = 20\\) mA = 0.02 A.",
          "\\(r_d = \\dfrac{\\Delta V}{\\Delta I} = \\dfrac{0.05}{0.02} = 2.5\\ \\Omega\\).",
        ],
        answer: "2.5 Ω",
      },
      selfCheckExample: {
        prompt: "A wire carries 0.4 A when 6 V is applied. What current flows at 15 V, if the temperature stays the same?",
        steps: ["\\(R = \\dfrac{6}{0.4} = 15\\ \\Omega\\), so \\(I = \\dfrac{15}{15} = 1\\) A."],
        answer: "1 A",
      },
      practiceSet: [
        { prompt: "What shape is the V-I graph of an ohmic conductor?", answer: "A straight line through the origin" },
        { prompt: "Give two non-ohmic devices.", answer: "A junction diode and a thermistor (or a transistor, an electrolyte)" },
      ],
      pyqExampleId: "cd0dff73-d4e0-4e91-adfb-a927dd68e201",
      traps: [
        {
          title: "Leaving out the condition",
          body: "Ohm's law holds only at constant temperature and other physical conditions. A board answer without this condition loses a mark.",
        },
        {
          title: "Dynamic resistance as V/I",
          body: "For a curved graph, dynamic resistance is the ratio of the CHANGES, ΔV/ΔI, not V/I at the point.",
        },
      ],
    },
  ],
};
