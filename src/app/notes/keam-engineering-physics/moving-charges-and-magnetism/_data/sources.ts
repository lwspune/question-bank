import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MC_SOURCES_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field of Currents",
  title: "Magnetic Field of Currents",
  oneLineDefinition:
    "The laws for the field, and the field of a straight wire, a loop and a solenoid.",
  whyItMatters:
    "14 questions: 3 from KEAM Pharmacy and 11 from KEAM Engineering (3 from 2024). Learn three formulas and the rule for the direction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmc-laws",
      name: "Biot-Savart law, Ampere's law and the straight wire",
      intuition:
        "Each small piece of current makes a small field around itself. Ampere's law gives the same result in one step when the shape is simple.",
      definition:
        "- Biot-Savart: \\(d\\vec B=\\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec l\\times\\vec r}{r^3}\\). The source is the vector \\(I\\,d\\vec l\\), and \\(dB\\propto\\dfrac{1}{r^2}\\).\n" +
        "- Ampere: \\(\\oint\\vec B\\cdot d\\vec l=\\mu_0I_{enclosed}\\). It is another form of the Biot-Savart law.\n" +
        "- Long straight wire: \\(B=\\dfrac{\\mu_0I}{2\\pi r}\\), in circles around the wire.\n" +
        "- \\(\\dfrac{\\mu_0}{4\\pi}=10^{-7}\\ T\\,m\\,A^{-1}\\).",
      visualizationSlug: "magnetic-field-around-wire",
      formula: {
        label: "Long straight wire",
        latex: "B=\\dfrac{\\mu_0I}{2\\pi r}",
      },
      authoredExample: {
        prompt: "Find the field 5 cm from a long wire with 10 A.",
        steps: [
          "\\(\\dfrac{2\\times10^{-7}\\times10}{0.05}\\).",
        ],
        answer: "\\(4\\times10^{-5}\\) T",
      },
      selfCheckExample: {
        prompt: "A wire with 8 A gives a field \\(B\\) at a point. What current gives \\(\\dfrac B4\\) at the same point?",
        steps: [
          "\\(B\\propto I\\).",
        ],
        answer: "2 A",
      },
      practiceSet: [
        { prompt: "Distance doubled from a long wire: field?", answer: "halved" },
        { prompt: "Field at a point on the line of a straight wire?", answer: "zero" },
        { prompt: "Line integral around a loop with no current inside?", answer: "zero" },
        { prompt: "Shape of the field lines of a straight wire?", answer: "circles" },
      ],
      pyqExampleId: "6cabc1db-20db-4b92-be5d-454e41259129",
      traps: [
        {
          title: "Electric and magnetic laws",
          body: "Gauss and Coulomb deal with charges. The partner of Biot-Savart is Ampere's law.",
        },
        {
          title: "What is enclosed",
          body: "The line integral depends on the current inside the loop. The length of the loop does not matter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmc-coil",
      name: "Field at the centre of a loop",
      intuition:
        "All parts of the loop push the field in the same direction at the centre. A small loop is closer to its centre, so its field is stronger.",
      definition:
        "- \\(B=\\dfrac{\\mu_0NI}{2R}\\).\n" +
        "- Same wire rewound into \\(n\\) turns: \\(N\\) becomes \\(n\\) and \\(R\\) becomes \\(\\dfrac Rn\\), so \\(B\\) becomes \\(n^2\\) times.\n" +
        "- Charge \\(q\\) going round \\(f\\) times a second: \\(I=qf\\).\n" +
        "- Right hand: fingers along the current, thumb along the field at the centre.",
      formula: {
        label: "Same wire, n turns",
        latex: "B_n=n^2B",
      },
      authoredExample: {
        prompt: "A wire makes one loop with field \\(B\\) at the centre. The same wire is wound into 5 turns with the same current. Find the field.",
        steps: [
          "\\(5^2\\).",
        ],
        answer: "\\(25B\\)",
      },
      selfCheckExample: {
        prompt: "Find the field at the centre of a 20-turn coil of radius 10 cm with 2 A.",
        steps: [
          "\\(\\dfrac{4\\pi\\times10^{-7}\\times20\\times2}{0.2}\\).",
        ],
        answer: "\\(8\\pi\\times10^{-5}\\) T",
      },
      practiceSet: [
        { prompt: "Same radius, 3 turns in place of 1: field?", answer: "3 times" },
        { prompt: "Radius doubled, same turns and current: field?", answer: "halved" },
        { prompt: "Electron goes round 10¹⁵ times a second: current?", answer: "\\(1.6\\times10^{-4}\\) A" },
        { prompt: "Current reversed: field at the centre?", answer: "reversed" },
      ],
      pyqExampleId: "e2cee8e8-728d-494a-a031-7b85525c6167",
      traps: [
        {
          title: "Same wire or same radius",
          body: "More turns of the same radius give \\(n\\) times the field. The same length of wire gives \\(n^2\\) times. KEAM's keys use the second meaning.",
        },
        {
          title: "Two and two pi",
          body: "A loop has \\(2R\\) below, a straight wire has \\(2\\pi r\\). Mixing them brings a factor of about 3.",
        },
        {
          title: "Thumb",
          body: "For a loop the thumb is the field. For a straight wire the thumb is the current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmc-solenoid",
      name: "Solenoid and toroid",
      intuition:
        "Inside a long coil the fields of all turns add to a uniform field. Outside they nearly cancel.",
      definition:
        "- \\(B=\\mu_0nI\\), with \\(n=\\dfrac NL\\) turns per metre.\n" +
        "- At the end of a long solenoid: half of this.\n" +
        "- Toroid: \\(B=\\dfrac{\\mu_0NI}{2\\pi r}\\) inside, zero outside.\n" +
        "- The field inside does not depend on the radius of the solenoid.\n" +
        "- A synchrotron uses solenoids and toroids for its strong fields.",
      visualizationSlug: "solenoid-field-lines",
      formula: {
        label: "Solenoid",
        latex: "B=\\mu_0\\dfrac NLI",
      },
      authoredExample: {
        prompt: "A solenoid of length 0.5 m carries 5 A and has a field of \\(4\\pi\\times10^{-3}\\) T. Find the number of turns.",
        steps: [
          "\\(N=\\dfrac{BL}{\\mu_0I}=\\dfrac{4\\pi\\times10^{-3}\\times0.5}{4\\pi\\times10^{-7}\\times5}\\).",
        ],
        answer: "1000",
      },
      selfCheckExample: {
        prompt: "Find the field in a solenoid with 500 turns per metre and 2 A.",
        steps: [
          "\\(4\\pi\\times10^{-7}\\times1000\\).",
        ],
        answer: "\\(4\\pi\\times10^{-4}\\) T",
      },
      practiceSet: [
        { prompt: "Turns and length both doubled: field?", answer: "unchanged" },
        { prompt: "Current tripled: field?", answer: "3 times" },
        { prompt: "Field just outside a long solenoid?", answer: "nearly zero" },
        { prompt: "Field at the end of a long solenoid?", answer: "half of the middle value" },
      ],
      pyqExampleId: "ced1208d-dacf-4daf-bddc-63f0ff19e4a1",
      traps: [
        {
          title: "Turns or turns per metre",
          body: "If the total number is given, divide by the length first.",
        },
        {
          title: "Pi in the current",
          body: "A current such as \\(\\dfrac7\\pi\\) A is chosen so that \\(\\pi\\) cancels. Keep \\(\\pi\\) as a letter until the end.",
        },
      ],
    },
  ],
};
