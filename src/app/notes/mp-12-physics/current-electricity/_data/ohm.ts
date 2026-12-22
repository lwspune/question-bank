import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_CE_OHM_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Ohm's Law",
  title: "Electric Current and Ohm's Law",
  oneLineDefinition:
    "Current is the rate of flow of charge, read by an ammeter joined in series; Ohm's law says that at a steady temperature V = IR, and a conductor whose V-I graph stays a straight line through the origin is called ohmic.",
  whyItMatters:
    "3 questions, one each from 2023, 2024 and 2026. MP asked Ohm's law with its V-I graph (2023, an OR question), the instrument that measures current (2024, a one-word answer: the ammeter) and the meaning of ohmic and non-ohmic resistances (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppce-current-ammeter",
      name: "Electric current and the meters that read it",
      intuition:
        "Current counts how much charge crosses a section of the wire every second. To count it, the meter must sit in the path of the charge so that all of it passes through: that is why an ammeter is joined in series. A voltmeter compares the potential at two points, so it is joined across them.",
      definition:
        "- **Electric current:** the charge crossing a cross-section of a conductor per unit time, \\(I = \\dfrac{q}{t}\\); for a current that changes, \\(I = \\dfrac{dq}{dt}\\).\n" +
        "- SI unit ampere: 1 A = 1 C s⁻¹. Conventional current is taken in the direction positive charge would move, opposite to the flow of electrons.\n" +
        "- **Ammeter:** measures current. It is joined in **series** and has a very low resistance, so it hardly changes the current it measures.\n" +
        "- **Voltmeter:** measures potential difference. It is joined in **parallel** across the part and has a very high resistance.\n" +
        "- **Galvanometer:** a device to detect current; in a balanced bridge it shows zero deflection.",
      formula: {
        label: "Electric current",
        latex: "I = \\frac{q}{t}, \\qquad 1\\ \\text{A} = 1\\ \\text{C s}^{-1}",
      },
      authoredExample: {
        prompt: "A charge of 90 C flows through a heater element in 1.5 minutes. Find the current, and say how the ammeter that reads it is joined.",
        steps: [
          "Given: q = 90 C, t = 1.5 min = 1.5 × 60 = 90 s.",
          "Formula: \\(I = \\dfrac{q}{t}\\).",
          "\\(I = \\dfrac{90\\ \\text{C}}{90\\ \\text{s}} = 1\\) A.",
          "The ammeter is joined in series with the heater, so the same 1 A passes through it.",
        ],
        answer: "1 A; the ammeter goes in series",
      },
      selfCheckExample: {
        prompt: "A steady current of 0.25 A flows through a lamp for 40 s. How much charge passes through it?",
        steps: ["\\(q = It = 0.25 \\times 40 = 10\\) C."],
        answer: "10 C",
      },
      practiceSet: [
        { prompt: "Which instrument is joined in parallel to measure the potential difference across a resistor?", answer: "A voltmeter" },
        { prompt: "Why must an ammeter have a very low resistance?", answer: "So that joining it in series hardly changes the current it measures" },
        { prompt: "How many coulomb pass a point each second when the current is 3 A?", answer: "3 C" },
      ],
      pyqExampleId: "df9c8823-a637-42f1-8f6c-ea0801a4f035",
      traps: [
        {
          title: "Ammeter and voltmeter swapped",
          body: "An ammeter is joined in SERIES and reads current; a voltmeter is joined in PARALLEL and reads potential difference. A blank on 'measures current' wants the word ammeter.",
        },
        {
          title: "Minutes left as minutes",
          body: "\\(I = q/t\\) needs t in seconds. 1.5 minutes is 90 s, not 1.5.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppce-ohms-law",
      name: "Ohm's law and its V-I graph",
      intuition:
        "For a metal wire kept at the same temperature, twice the push (voltage) gives twice the flow (current). So V divided by I stays fixed, and that fixed number is the resistance. Plotted on a graph, the readings fall on a straight line that starts at the origin.",
      definition:
        "- **Ohm's law:** if the temperature and other physical conditions of a conductor stay the same, the current I through it is directly proportional to the potential difference V across its ends: \\(V \\propto I\\), so \\(V = RI\\).\n" +
        "- R is the **resistance** of the conductor. SI unit ohm (Ω), 1 Ω = 1 V A⁻¹. G.S. Ohm found the law in 1828.\n" +
        "- **V-I graph:** take I along the x-axis and V along the y-axis. An ohmic conductor gives a straight line through the origin, and its slope V/I is R.\n" +
        "- If the axes are the other way round (V along x, I along y), the slope is 1/R.\n" +
        "- With V on the y-axis, a steeper line means a larger resistance.\n" +
        "- **Board answer:** state the law with its condition, write V = IR, then draw the graph with both axes named and their units, a straight line through the origin, and the slope marked as R.",
      formula: {
        label: "Ohm's law",
        latex: "V = IR, \\qquad R = \\frac{V}{I} = \\text{slope of the V-I graph}",
      },
      authoredExample: {
        prompt: "A coil of wire kept at room temperature gives these readings: 2 V with 0.25 A, 4 V with 0.5 A and 6 V with 0.75 A. Does it obey Ohm's law? Find its resistance and the current it would carry at 10 V.",
        steps: [
          "\\(\\dfrac{V}{I} = \\dfrac{2}{0.25} = 8\\ \\Omega\\), \\(\\dfrac{4}{0.5} = 8\\ \\Omega\\), \\(\\dfrac{6}{0.75} = 8\\ \\Omega\\).",
          "V/I is the same for every reading, so the coil obeys Ohm's law and R = 8 Ω.",
          "At 10 V: \\(I = \\dfrac{V}{R} = \\dfrac{10}{8} = 1.25\\) A.",
        ],
        answer: "Yes; R = 8 Ω; 1.25 A",
      },
      selfCheckExample: {
        prompt: "The V-I graph of a wire, with V on the y-axis and I on the x-axis, is a straight line through the origin that passes through I = 0.5 A, V = 6 V. Find the resistance of the wire.",
        steps: ["Slope \\(= \\dfrac{V}{I} = \\dfrac{6}{0.5} = 12\\ \\Omega\\), and the slope is R."],
        answer: "12 Ω",
      },
      practiceSet: [
        { prompt: "State the condition under which Ohm's law holds.", answer: "The temperature and other physical conditions of the conductor stay the same" },
        { prompt: "Two wires A and B give straight V-I lines with V on the y-axis, and A's line is steeper. Which has the larger resistance?", answer: "A" },
        { prompt: "Write the ohm in terms of the volt and the ampere.", answer: "1 Ω = 1 V A⁻¹" },
      ],
      pyqExampleId: "067e5bbd-aafd-48ba-aa44-922a4e485689",
      traps: [
        {
          title: "Law without its condition",
          body: "Ohm's law holds only while the temperature and other physical conditions stay the same. Writing \\(V \\propto I\\) without that line loses a mark.",
        },
        {
          title: "Slope read the wrong way",
          body: "With V on the y-axis the slope is R; with I on the y-axis it is 1/R. Name the axes on the graph, or the examiner cannot tell which you mean.",
        },
        {
          title: "Line not through the origin",
          body: "No voltage, no current: an ohmic V-I line starts at the origin. A line drawn from a point on one axis is marked wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppce-ohmic-nonohmic",
      name: "Ohmic and non-ohmic resistances",
      intuition:
        "Ohm's law is not obeyed by every material. A metal wire at a steady temperature keeps to it; many devices used in electronic circuits do not, and that is exactly what makes them useful.",
      definition:
        "- **Ohmic resistance:** obeys Ohm's law. V/I stays constant, so the V-I graph is a straight line through the origin. Example: a copper wire at a steady temperature.\n" +
        "- **Non-ohmic resistance:** does not obey Ohm's law. NCERT names three ways a device can depart from it.\n" +
        "- First, V stops being proportional to I, so the graph curves.\n" +
        "- Second, the relation depends on the sign of V: reversing V does not give the same current the other way. A **diode** behaves like this.\n" +
        "- Third, the relation is not unique: one current can go with more than one voltage. **GaAs** (gallium arsenide) behaves like this.\n" +
        "- For 'what are ohmic and non-ohmic resistances?', give both definitions, the shape of each graph and one example of each.",
      table: {
        columns: ["Point", "Ohmic resistance", "Non-ohmic resistance"],
        rows: [
          {
            cells: ["Ohm's law", "Obeyed: V/I is constant", "Not obeyed: V/I changes"],
            noteAmber: "Board 2026 asked what ohmic and non-ohmic resistances are.",
            pyqExampleId: "5bd0f28c-cc99-43fd-8288-06b4bba9eecf",
          },
          { cells: ["V-I graph", "Straight line through the origin", "Curved, or different for the two directions of V"] },
          { cells: ["Reversing V", "The same current flows the other way", "The current may be quite different, as in a diode"] },
          { cells: ["Examples", "Copper wire at a steady temperature", "Diode, GaAs"] },
        ],
      },
      practiceSet: [
        { prompt: "Is a junction diode ohmic or non-ohmic? Give the reason.", answer: "Non-ohmic: reversing the voltage does not give the same current in the opposite direction" },
        { prompt: "What is the shape of the V-I graph of an ohmic conductor?", answer: "A straight line through the origin" },
        { prompt: "Name the material NCERT gives for which one current can go with more than one voltage.", answer: "GaAs (gallium arsenide)" },
      ],
      pyqExampleId: "5bd0f28c-cc99-43fd-8288-06b4bba9eecf",
      traps: [
        {
          title: "Non-ohmic taken as 'no resistance'",
          body: "A non-ohmic device still has a value of V/I at each point; it just does not stay constant. Write 'V is not proportional to I', not 'it has no resistance'.",
        },
        {
          title: "Definitions without examples",
          body: "The question wants both definitions AND one example of each. An answer with no example drops marks.",
        },
      ],
    },
  ],
};
