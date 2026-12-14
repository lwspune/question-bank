import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EL_OHM_NOTE: SubtopicNote = {
  subtopicName: "Ohm's Law",
  title: "Ohm's Law and the V-I Graph",
  oneLineDefinition:
    "At constant temperature the current through a metallic conductor is directly proportional to the potential difference across it, V = IR; its V-I graph is a straight line through the origin whose slope is the resistance.",
  whyItMatters:
    "19 questions, fourteen of them from the board papers, and Ohm's law was asked every year from 2022 to 2026: state it, draw the V-I graph and the circuit to verify it, find R from a table or graph, compare resistances from slopes, and work out the new current when V or R changes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsel-ohms-law",
      name: "Ohm's law, resistance and the V-I graph",
      intuition:
        "Push harder and more charge flows: double the potential difference across a wire and the current doubles too. The fixed ratio between push and flow is the wire's resistance.",
      definition:
        "- **Ohm's law:** the current through a metallic wire is **directly proportional** to the potential difference across its ends, **provided its temperature remains the same**: \\(V \\propto I\\), so \\(V = IR\\).\n" +
        "- R is the **resistance**, the property of a conductor to **oppose the flow of current**. SI unit: the **ohm (Ω)**. **1 ohm**: the resistance of a conductor that carries **1 A** when the potential difference across it is **1 V**.\n" +
        "- The **V-I graph** is a **straight line through the origin**. With V on the y-axis and I on the x-axis, the **slope = V/I = R**. A steeper line means a larger resistance.\n" +
        "- With I on the y-axis and V on the x-axis (an I-V graph), the slope is 1/R, so the **steepest line** is the **smallest** resistance.\n" +
        "- **Verifying circuit:** cell(s), key, ammeter in series with the resistor, voltmeter across it; change the number of cells, record V and I each time, and V/I stays constant.\n" +
        "- At a fixed V, \\(I \\propto \\dfrac{1}{R}\\): replace 2 Ω by 8 Ω and the current falls to a quarter.",
      formula: {
        label: "Ohm's law",
        latex: "V = IR, \\qquad R = \\dfrac{V}{I} = \\text{slope of the } V\\text{-}I \\text{ graph}",
      },
      authoredExample: {
        prompt: "The potential difference across a heater is 50 V when it draws 2.5 A. What current will it draw at 150 V?",
        steps: [
          "\\(R = \\dfrac{V}{I} = \\dfrac{50}{2.5} = 20\\ \\Omega\\).",
          "At 150 V, \\(I = \\dfrac{V}{R} = \\dfrac{150}{20} = 7.5\\) A.",
        ],
        answer: "7.5 A",
      },
      selfCheckExample: {
        prompt: "The resistance of a device stays the same while the potential difference across it is made three times. What happens to the current?",
        steps: [
          "\\(I = \\dfrac{V}{R}\\) with R fixed, so I is proportional to V.",
        ],
        answer: "It becomes three times",
      },
      practiceSet: [
        { prompt: "State Ohm's law.", answer: "At constant temperature, the current through a conductor is directly proportional to the potential difference across it" },
        { prompt: "A 12 V battery drives 2.5 mA through a resistor. Find the resistance.", answer: "4800 Ω" },
        { prompt: "What does the slope of a V-I graph give?", answer: "The resistance" },
        { prompt: "How much current does a 1200 Ω bulb draw from a 220 V source?", answer: "About 0.18 A" },
      ],
      pyqExampleId: "e851b67b-606a-4ce4-bba9-33c4d8185c6e",
      traps: [
        {
          title: "Reading the slope of an I-V graph as R",
          body: "On an I-V graph (I up, V across) the slope is 1/R, so the steepest line has the least resistance (board 2024).",
        },
        {
          title: "Leaving out the temperature condition",
          body: "Ohm's law holds only if the temperature of the conductor stays the same; say so when you state it.",
        },
        {
          title: "Current rising when R goes up",
          body: "With the same battery, replacing 2 Ω by 8 Ω makes the current I/4, and the potential difference stays the same (board 2026).",
        },
      ],
    },
  ],
};
