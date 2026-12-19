import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CE_OHM_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Ohm's Law",
  title: "Electric Current and Ohm's Law",
  oneLineDefinition:
    "Current is the charge passing per second, I = q/t; at a fixed temperature the current through a metal is proportional to the voltage across it, V = IR, and a conductor that keeps to this straight line is called ohmic.",
  whyItMatters:
    "4 questions, one from each paper of 2022, 2024, 2025 and 2026. Bihar asks what the ampere-hour measures (charge, 2022), ohmic and non-ohmic resistances with an example of each (2024, short answer), the resistance read off a V-I graph drawn at an angle θ to the current axis (2025), and when Ohm's law fails (when the temperature changes, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpce-current",
      name: "Electric current and the units of charge",
      intuition:
        "Current is a flow rate, like litres of water per second through a pipe, except that it counts coulombs of charge. So charge is current multiplied by time, and any unit of current times a unit of time is a unit of charge.",
      definition:
        "- **Current:** \\(I = \\dfrac{q}{t}\\) (steady), or \\(I = \\dfrac{dq}{dt}\\). SI unit: ampere, 1 A = 1 C s⁻¹.\n" +
        "- **Charge:** \\(q = It\\). So the coulomb is an ampere-second, and the **ampere-hour** (A h) is also a unit of charge: 1 A h = 3600 C.\n" +
        "- Current is a **scalar**: it has a direction along the wire but does not add like a vector.\n" +
        "- The conventional current flows from + to −, opposite to the motion of electrons.",
      formula: {
        label: "Current and charge",
        latex: "I = \\frac{q}{t}, \\qquad q = It, \\qquad 1\\ \\text{A h} = 3600\\ \\text{C}",
      },
      authoredExample: {
        prompt: "A battery is rated 2.5 A h. How much charge can it deliver, and for how long can it give 0.5 A?",
        steps: [
          "\\(q = 2.5 \\times 3600 = 9000\\) C.",
          "\\(t = \\dfrac{q}{I} = \\dfrac{9000}{0.5} = 18\\,000\\) s = 5 h.",
        ],
        answer: "9000 C; 5 hours",
      },
      selfCheckExample: {
        prompt: "A current of 0.4 A flows for 2 minutes. How much charge passes?",
        steps: ["\\(q = It = 0.4 \\times 120 = 48\\) C."],
        answer: "48 C",
      },
      practiceSet: [
        { prompt: "Is electric current a scalar or a vector?", answer: "A scalar" },
        { prompt: "How many coulomb make one ampere-hour?", answer: "3600 C" },
      ],
      pyqExampleId: "999a61bb-7415-4e30-a6e8-fc24077e8920",
      traps: [
        {
          title: "Ampere-hour read as energy",
          body: "Ampere × hour is current × time = CHARGE. Energy would need a voltage as well (watt-hour).",
        },
        {
          title: "Minutes left as minutes",
          body: "q = It needs t in seconds. 2 minutes is 120 s.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpce-ohms-law",
      name: "Ohm's law, ohmic and non-ohmic conductors",
      intuition:
        "For a metal wire at a steady temperature, doubling the push (voltage) doubles the flow (current), so V/I stays fixed and that fixed ratio is the resistance. Many devices do not behave like that: a diode lets current through one way only, so its graph is not a straight line.",
      definition:
        "- **Ohm's law:** at constant temperature and other physical conditions, the current through a conductor is directly proportional to the potential difference across it: \\(V \\propto I\\), \\(V = IR\\).\n" +
        "- **Resistance** \\(R = \\dfrac{V}{I}\\), unit ohm (Ω) = V A⁻¹.\n" +
        "- **Ohmic conductor:** obeys Ohm's law; its V-I graph is a straight line through the origin. Example: a copper or nichrome wire at constant temperature.\n" +
        "- **Non-ohmic conductor:** does not obey it; the graph is curved, or differs with the direction of current. Examples: a p-n junction diode, a thermistor, an electrolyte.\n" +
        "- Ohm's law fails when the **temperature changes**, because R itself changes.\n" +
        "- **Reading a graph:** with V on the x-axis and I on the y-axis, the slope is I/V = 1/R. If the line makes angle θ with the I-axis, its slope is cot θ, so R = tan θ.",
      formula: {
        label: "Ohm's law",
        latex: "V = IR, \\qquad R = \\frac{V}{I}",
      },
      authoredExample: {
        prompt: "A wire carries 0.6 A when 3 V is applied, and 1.2 A at 6 V. Is it ohmic? Find its resistance.",
        steps: [
          "\\(\\dfrac{V}{I} = \\dfrac{3}{0.6} = 5\\ \\Omega\\) and \\(\\dfrac{6}{1.2} = 5\\ \\Omega\\).",
          "V/I is the same, so the wire obeys Ohm's law: it is ohmic, with R = 5 Ω.",
        ],
        answer: "Ohmic; R = 5 Ω",
      },
      selfCheckExample: {
        prompt: "On a graph with V along the x-axis and I along the y-axis, a straight line through the origin makes 45° with the x-axis. Find R.",
        steps: ["Slope \\(= \\dfrac{I}{V} = \\tan 45^\\circ = 1\\), so \\(R = \\dfrac{V}{I} = 1\\ \\Omega\\)."],
        answer: "1 Ω",
      },
      practiceSet: [
        { prompt: "Give one example each of an ohmic and a non-ohmic conductor.", answer: "A nichrome wire; a p-n junction diode" },
        { prompt: "Why does the filament of a bulb not obey Ohm's law over a wide range?", answer: "It heats up, and its resistance rises with temperature" },
        { prompt: "What is the shape of the V-I graph of an ohmic conductor?", answer: "A straight line through the origin" },
      ],
      pyqExampleId: "326c0704-d603-42d5-91f9-e24fec77c48f",
      traps: [
        {
          title: "Which axis the angle is measured from",
          body: "If the line makes θ with the CURRENT axis, R = tan θ; with the VOLTAGE axis (I on y), R = cot θ. Draw the axes before choosing.",
        },
        {
          title: "Leaving out the condition",
          body: "Ohm's law holds only at constant temperature. A definition without \"physical conditions remaining the same\" loses a mark.",
        },
      ],
    },
  ],
};
