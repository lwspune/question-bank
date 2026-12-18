import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EL_OHM_NOTE: SubtopicNote = {
  subtopicName: "Ohm's Law",
  title: "Ohm's Law and Its Verification",
  oneLineDefinition:
    "At constant temperature the current through a metallic conductor is directly proportional to the potential difference across it, so V = IR, where R is its resistance.",
  whyItMatters:
    "4 questions. Two long answers ask for Ohm's law with its formula, one also with the circuit to verify it. Two MCQs find a current from V and R, once dressed up as the charge passing per second.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsel-ohm",
      name: "Ohm's law, resistance and the verifying circuit",
      intuition:
        "Push twice as hard and twice as much charge flows each second, as long as the wire does not warm up. That steady ratio of push to flow is the wire's resistance.",
      definition:
        "- **Ohm's law:** at constant temperature, the current through a metallic conductor is **directly proportional** to the potential difference across its ends.\n" +
        "- The constant ratio V/I is the **resistance (R)** of the conductor. SI unit: the **ohm (Ω)**; 1 Ω = 1 V per 1 A.\n" +
        "- A graph of V against I is a **straight line through the origin**.\n" +
        "- **Verification circuit:** a nichrome wire, an ammeter, a plug key and a battery joined in **series**, with a voltmeter in **parallel** across the wire. Use one cell, then two, three and four; note V and I each time. V/I comes out the same each time.\n" +
        "- Because current is charge per second, I = V/R also gives the charge passing per second.",
      formula: {
        label: "Ohm's law",
        latex: "V \\propto I \\qquad V = IR \\qquad R = \\frac{V}{I}",
      },
      authoredExample: {
        prompt: "An electric iron of resistance 40 Ω is connected to a 220 V supply. Find the current it draws.",
        steps: [
          "\\(I = \\frac{V}{R}\\).",
          "\\(I = \\frac{220}{40}\\).",
          "\\(I = 5.5\\) A.",
        ],
        answer: "5.5 A",
      },
      practiceSet: [
        { prompt: "What shape is the V against I graph for a conductor obeying Ohm's law?", answer: "A straight line through the origin" },
        { prompt: "What is 1 ohm in terms of volt and ampere?", answer: "1 volt per ampere" },
        { prompt: "A 12 V battery drives 3 A through a resistor. What is its resistance?", answer: "4 Ω" },
      ],
      pyqExampleId: "40da2054-9711-48c9-a4cb-93f95d696da0",
      traps: [
        {
          title: "Leaving out constant temperature",
          body: "The law holds only if the temperature stays the same. A statement without that condition is incomplete.",
        },
        {
          title: "Voltmeter in series in the diagram",
          body: "In the verification circuit the voltmeter goes across the wire, in parallel. Only the ammeter, key and battery are in series.",
        },
      ],
    },
  ],
};
