import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EL_OHM_NOTE: SubtopicNote = {
  subtopicName: "Ohm's Law",
  title: "Ohm's Law: V = IR and Its Circuit",
  oneLineDefinition:
    "Ohm's law says the potential difference across a conductor is directly proportional to the current through it, at constant temperature; the ratio V/I is its resistance.",
  whyItMatters:
    "2 questions. The 2025 written answer asked Ohm's law, the definition and SI unit of resistance, and the V-I graph of a nichrome wire. A 2023 MCQ showed the Ohm's law circuit and asked you to name the meter in series (the ammeter). The circuit for studying Ohm's law was also asked to be drawn in 2024 and 2025, inside the resistance and heating questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsel-v-over-i",
      name: "Ohm's law and the straight-line graph",
      intuition:
        "Push a cart twice as hard and, on the same road, it moves twice as fast. Double the potential difference across a wire and the current through it doubles too, as long as the wire does not warm up. The road's roughness is the wire's resistance.",
      definition:
        "- **Ohm's law:** the potential difference V across a metallic wire is directly proportional to the current I through it, **provided its temperature remains the same**.\n" +
        "- So \\(V \\propto I\\), that is \\(\\frac{V}{I} = R\\), a constant for the given wire at a given temperature. Written as \\(V = IR\\).\n" +
        "- **Resistance (R):** the property of a conductor to resist the flow of charge through it. SI unit: the **ohm (Ω)**. 1 Ω = 1 V/1 A.\n" +
        "- **V-I graph:** plot V against I for a nichrome wire. The points lie on a **straight line through the origin**; its slope gives R.\n" +
        "- Since \\(I = \\frac{V}{R}\\), for a given potential difference the current halves if the resistance is doubled.",
      formula: {
        label: "Ohm's law",
        latex: "V = IR",
        symbols: [
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
        ],
      },
      authoredExample: {
        prompt: "An electric heater draws a current of 2.5 A from the 220 V mains. Find the resistance of its coil.",
        steps: [
          "Given: \\(V = 220\\) V, \\(I = 2.5\\) A.",
          "Formula: \\(R = \\frac{V}{I}\\).",
          "Substitution: \\(R = \\frac{220}{2.5}\\).",
          "Answer: \\(R = 88\\) Ω.",
        ],
        answer: "88 Ω",
      },
      selfCheckExample: {
        prompt: "A student records these readings for a wire: 0.5 V with 0.1 A, 1.0 V with 0.2 A, and 1.5 V with 0.3 A. Does the wire obey Ohm's law, and what is its resistance?",
        steps: [
          "Find V/I for each reading: \\(\\frac{0.5}{0.1} = 5\\), \\(\\frac{1.0}{0.2} = 5\\), \\(\\frac{1.5}{0.3} = 5\\).",
          "The ratio stays the same, so V is proportional to I and the graph is a straight line through the origin.",
        ],
        answer: "Yes, it obeys Ohm's law; R = 5 Ω",
      },
      practiceSet: [
        { prompt: "A 12 V battery drives a current through a 24 Ω resistor. Find the current.", answer: "0.5 A", method: "\\(I = \\frac{V}{R} = \\frac{12}{24}\\)" },
        { prompt: "Define one ohm.", answer: "The resistance of a conductor in which a potential difference of 1 V drives a current of 1 A" },
        { prompt: "What is the shape of the V-I graph of a wire that obeys Ohm's law?", answer: "A straight line through the origin" },
        { prompt: "If the resistance of a circuit is doubled at the same potential difference, what happens to the current?", answer: "It becomes half" },
      ],
      pyqExampleId: "bfb3640c-4940-4cf2-a901-fd66084ea397",
      traps: [
        {
          title: "Ohm's law without its condition",
          body: "The law holds only while the temperature of the conductor stays the same. A statement that leaves out this condition loses a mark.",
        },
        {
          title: "Curved V-I graph",
          body: "For a wire obeying Ohm's law, the V-I graph is a STRAIGHT line, and it starts from the origin. Label both axes with their quantities.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsel-ohm-setup",
      name: "The circuit for studying Ohm's law",
      intuition:
        "The experiment changes the current step by step and reads the push across the wire each time. So the circuit needs something to change the current, something to read the current, and something to read the potential difference.",
      definition:
        "- In **series:** a battery (or cells), a plug key, an **ammeter**, a **rheostat** and the nichrome wire XY.\n" +
        "- In **parallel**, across the wire XY only: a **voltmeter**.\n" +
        "- Close the key, read the ammeter and voltmeter. Then change the current (with the rheostat or by adding cells) and read both again. Plot V against I.\n" +
        "- Draw the diagram with standard symbols and mark the + and − terminals of both meters.",
      table: {
        columns: ["Part of the circuit", "How it is joined", "Why it is there"],
        rows: [
          { cells: ["Battery and plug key", "In series", "Supply and switch the current"] },
          { cells: ["Ammeter", "In series", "Reads the current I"] },
          { cells: ["Rheostat", "In series", "Changes the current"] },
          { cells: ["Nichrome wire XY", "In series", "The conductor being tested"] },
          { cells: ["Voltmeter", "In parallel across XY", "Reads the potential difference V"] },
        ],
      },
      practiceSet: [
        { prompt: "Which device in the Ohm's law circuit changes the current?", answer: "The rheostat" },
        { prompt: "Across which part is the voltmeter joined in the Ohm's law circuit?", answer: "Across the nichrome wire (the resistor) being tested" },
        { prompt: "What is plotted after the readings are taken?", answer: "A graph of V against I" },
      ],
      pyqExampleId: "ed77e8da-6b32-4412-aa33-562427db3c5a",
      traps: [
        {
          title: "Meters swapped in the diagram",
          body: "The meter joined in line with the cell and the resistor is the AMMETER; the one joined across the resistor is the VOLTMETER. Read where each meter sits before naming it.",
        },
        {
          title: "No rheostat or key in the drawing",
          body: "The board's labelled circuit expects the battery, plug key, ammeter, rheostat, resistor and voltmeter. Each missing part costs marks.",
        },
      ],
    },
  ],
};
