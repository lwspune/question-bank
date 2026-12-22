import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_CE_OHM_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Ohm's Law",
  title: "Electric Current and Ohm's Law",
  oneLineDefinition:
    "Current is the charge crossing a section of a conductor per second; Ohm's law says V = RI while physical conditions stay the same, and NCERT names three ways real materials and devices break it.",
  whyItMatters:
    "2 questions, both on the limitations of Ohm's law: three limitations for 3 marks in 2024 and any two for 2 marks in 2025. Learn the three NCERT types, each with its example, and write as many points as the marks ask for.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapce-current-ohm",
      name: "Electric current and Ohm's law",
      intuition:
        "Current is a count: how many coulombs pass a cut through the wire every second. Ohm found that for a metal wire at a steady temperature, doubling the voltage doubles that count. So voltage divided by current stays fixed, and that fixed number is the resistance.",
      definition:
        "- **Electric current:** the net charge crossing a cross-section of a conductor per unit time, \\(I = \\dfrac{q}{t}\\). SI unit ampere, 1 A = 1 C/s.\n" +
        "- The direction of conventional current is the direction in which positive charge would move, opposite to the motion of electrons.\n" +
        "- **Ohm's law:** the current through a conductor is proportional to the potential difference across its ends, provided its temperature and other physical conditions stay the same: \\(V \\propto I\\), so \\(V = RI\\).\n" +
        "- R is the **resistance**. SI unit ohm, 1 Ω = 1 V/A.\n" +
        "- A material that keeps to V = RI gives a straight V-I graph through the origin; one that does not is non-ohmic.",
      formula: {
        label: "Current and Ohm's law",
        latex: "I = \\frac{q}{t}, \\qquad V = RI, \\qquad R = \\frac{V}{I}",
      },
      authoredExample: {
        prompt: "A charge of 48 C flows through a resistor in 2 minutes while the potential difference across it is 2 V. Find the current and the resistance.",
        steps: [
          "Given: q = 48 C, t = 2 min = 120 s, V = 2 V.",
          "Formula: \\(I = \\dfrac{q}{t}\\) and \\(R = \\dfrac{V}{I}\\).",
          "\\(I = \\dfrac{48\\ \\text{C}}{120\\ \\text{s}} = 0.4\\) A.",
          "\\(R = \\dfrac{2\\ \\text{V}}{0.4\\ \\text{A}} = 5\\ \\Omega\\).",
        ],
        answer: "0.4 A; 5 Ω",
      },
      selfCheckExample: {
        prompt: "A 15 Ω resistor carries a steady current of 0.6 A. Find the potential difference across it.",
        steps: ["\\(V = RI = 15 \\times 0.6 = 9\\) V."],
        answer: "9 V",
      },
      practiceSet: [
        { prompt: "A wire carries 1.5 A when 6 V is applied across it. Find its resistance.", answer: "4 Ω" },
        { prompt: "Write the ohm in terms of the volt and the ampere.", answer: "1 Ω = 1 V/A" },
        { prompt: "State the condition under which Ohm's law holds.", answer: "The temperature and other physical conditions of the conductor stay the same" },
      ],
      traps: [
        {
          title: "Law stated without its condition",
          body: "Ohm's law holds only while the temperature and other physical conditions stay the same. A statement without that line is incomplete.",
        },
        {
          title: "Time left in minutes",
          body: "\\(I = q/t\\) needs t in seconds. Two minutes is 120 s; dividing by 2 gives a current 60 times too large.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapce-ohm-limits",
      name: "Limitations of Ohm's law",
      intuition:
        "Ohm's law is a rule that many conductors follow, not a law of nature that every device must obey. Several parts of electronic circuits break it on purpose, and NCERT sorts the ways they break it into three kinds.",
      definition:
        "NCERT lists three types of departure from Ohm's law:\n" +
        "- **(a) V stops being proportional to I:** the V-I graph is no longer a straight line.\n" +
        "- **(b) The relation depends on the sign of V:** reversing V with the same size does not give a current of the same size the other way. A **diode** behaves like this.\n" +
        "- **(c) The relation is not unique:** there is more than one value of V for the same current I. **GaAs** (gallium arsenide) behaves like this.\n" +
        "- Materials and devices that break Ohm's law are widely used in electronic circuits.\n" +
        "- A 2-mark question wants two of these, a 3-mark question all three. Write each as a full sentence with its example.",
      table: {
        columns: ["Limitation", "What is seen", "Example"],
        rows: [
          {
            cells: ["V not proportional to I", "The V-I graph bends away from a straight line", "A conductor whose resistivity rises with the current"],
            noteAmber: "Board 2025 asked any two limitations of Ohm's law for 2 marks.",
            pyqExampleId: "3423fba6-8cb4-4bf3-a88d-f83011699618",
          },
          {
            cells: ["Depends on the sign of V", "Reversing V gives a current of a different size", "A p-n junction diode"],
            noteAmber: "Board 2024 asked three limitations of Ohm's law for 3 marks.",
            pyqExampleId: "1190698e-51eb-4f23-9bc1-856f94ec43a0",
          },
          { cells: ["Not unique", "More than one V for the same current I", "GaAs (gallium arsenide)"] },
          { cells: ["Ohmic conductor, for comparison", "A straight line through the origin", "A metal wire at a steady temperature"] },
        ],
      },
      practiceSet: [
        { prompt: "Name a device in which reversing the applied voltage changes the size of the current.", answer: "A diode" },
        { prompt: "For a certain material, two different voltages give the same current. Does it obey Ohm's law?", answer: "No. The V-I relation is not unique, as in GaAs." },
        { prompt: "What is the shape of the V-I graph of a conductor that obeys Ohm's law?", answer: "A straight line through the origin" },
      ],
      pyqExampleId: "3423fba6-8cb4-4bf3-a88d-f83011699618",
      traps: [
        {
          title: "One point written at length",
          body: "Each limitation earns one mark. A long paragraph on the diode alone earns one mark, however good it is; write as many separate points as the question asks.",
        },
        {
          title: "Examples swapped",
          body: "The diode is the example of a relation that depends on the sign of V; GaAs is the example of a relation that is not unique. Pairing them the other way loses the example marks.",
        },
        {
          title: "The condition given as a limitation",
          body: "'Ohm's law needs a steady temperature' is the condition of the law, not one of its limitations. The limitations are the three NCERT types: non-linear, sign-dependent, not unique.",
        },
      ],
    },
  ],
};
