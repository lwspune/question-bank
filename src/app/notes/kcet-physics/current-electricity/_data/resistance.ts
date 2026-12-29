import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_CE_RESISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Resistance and Resistivity",
  title: "Resistance and Resistivity",
  oneLineDefinition:
    "Ohm's law, size and shape of a wire, temperature, and the colour bands of a resistor.",
  whyItMatters:
    "10 questions, 2 from 2022 and 2 from 2024. Separate the wire from its material.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpce-ohm",
      name: "Ohm's law and the shape of a wire",
      intuition:
        "A long narrow corridor slows a crowd, a short wide one does not. So a long thin wire resists more. What the wire is made of is a separate fact, the resistivity.",
      definition:
        "- \\(V=IR\\), \\(\\vec J=\\sigma\\vec E\\), \\(\\vec E=\\rho\\vec J\\), \\(\\sigma=\\dfrac1\\rho\\).\n" +
        "- \\(R=\\dfrac{\\rho L}A=\\dfrac{4\\rho L}{\\pi D^2}\\).\n" +
        "- Stretching keeps the volume: \\(R\\propto L^2\\), and \\(\\rho\\) stays the same.\n" +
        "- Small stretch of \\(x\\)%: \\(R\\) grows by about \\(2x\\)%.\n" +
        "- Ammeter in series, voltmeter in parallel. The \\(+\\) terminal goes to the higher potential.",
      visualizationSlug: "resistance-wire-geometry",
      formula: {
        label: "Resistance of a wire",
        latex: "R=\\dfrac{\\rho L}{A}",
      },
      authoredExample: {
        prompt: "A wire of \\(6\\ \\Omega\\) is stretched to 3 times its length. Find the new resistance.",
        steps: [
          "\\(R\\propto L^2\\): \\(6\\times9\\).",
        ],
        answer: "\\(54\\ \\Omega\\)",
      },
      selfCheckExample: {
        prompt: "Two copper wires have lengths 1 : 2 and diameters 1 : 2. Find the ratio of their resistances.",
        steps: [
          "\\(\\dfrac{1}{1}:\\dfrac{2}{4}\\).",
        ],
        answer: "2 : 1",
      },
      practiceSet: [
        { prompt: "Diameter halved, same length: R?", answer: "4 times" },
        { prompt: "Wire cut into 2 equal parts, joined in parallel: R?", answer: "R/4" },
        { prompt: "Wire of 10 Ω cut in half: ρ?", answer: "The same" },
        { prompt: "Unit of conductivity?", answer: "S/m" },
      ],
      pyqExampleId: "1eb6c277-4606-429e-9f19-8b7185f0edf8",
      traps: [
        {
          title: "Steep, then flat",
          body: "\\(R\\propto\\dfrac1{D^2}\\) is a falling curve. It is not a straight line and it never touches the axis.",
        },
        {
          title: "Stretched by 10%",
          body: "The length becomes 1.1 times and \\(R\\) becomes \\(1.1^2=1.21\\) times. The specific resistance belongs to the material and does not change, so the word \"same\" is right for it.",
        },
        {
          title: "Read resistivity and conductivity slowly",
          body: "\\(E=\\rho J\\) is right and \\(E=\\sigma J\\) is wrong. Check: a high resistivity needs a stronger field for the same current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpce-temperature",
      name: "Effect of temperature",
      intuition:
        "In a hot metal the atoms shake more, and electrons bump into them more often. In a semiconductor heat sets more electrons free, and this helps more than the bumps hurt.",
      definition:
        "- Metal: \\(R_t=R_0(1+\\alpha t)\\), \\(\\alpha>0\\).\n" +
        "- Semiconductor: resistivity falls when heated, \\(\\alpha<0\\).\n" +
        "- Alloys (nichrome, manganin, constantan): high \\(\\rho\\), very small \\(\\alpha\\). Used for wire-wound resistors.\n" +
        "- \\(\\alpha=\\dfrac{R_2-R_1}{R_1t_2-R_2t_1}\\), with \\(t\\) in \\(^\\circ C\\).\n" +
        "- Slope of an \\(I\\)-\\(V\\) line is \\(\\dfrac1R\\): the flatter line is the hotter wire.",
      formula: {
        label: "Resistance of a metal",
        latex: "R_t=R_0(1+\\alpha t)",
      },
      authoredExample: {
        prompt: "A coil has \\(20\\ \\Omega\\) at \\(0^\\circ C\\) and \\(25\\ \\Omega\\) at \\(50^\\circ C\\). Find \\(\\alpha\\) and the resistance at \\(80^\\circ C\\).",
        steps: [
          "\\(\\alpha=\\dfrac5{20\\times50}=0.005\\).",
          "\\(20(1+0.4)\\).",
        ],
        answer: "\\(0.005\\ ^\\circ C^{-1}\\) and \\(28\\ \\Omega\\)",
      },
      selfCheckExample: {
        prompt: "The resistance of a rod falls when it is heated. What kind of material is it?",
        steps: [
          "\\(\\alpha<0\\).",
        ],
        answer: "A semiconductor",
      },
      practiceSet: [
        { prompt: "Material of a standard resistor?", answer: "Manganin or constantan" },
        { prompt: "Tungsten lamp: R larger cold or hot?", answer: "Hot" },
        { prompt: "Sign of α for silicon?", answer: "Negative" },
        { prompt: "Two I-V lines: the steeper one is hotter or colder?", answer: "Colder" },
      ],
      pyqExampleId: "744ce7cb-3942-4aef-880c-afaacd736b32",
      traps: [
        {
          title: "High but nearly flat",
          body: "Nichrome lies high on the graph and hardly rises. Copper is lower but climbs steeply. The curve that falls is the semiconductor.",
        },
        {
          title: "Which line is hot",
          body: "On an \\(I\\)-\\(V\\) graph the \\(30^\\circ\\) line has the larger resistance, \\(\\sqrt3\\) against 1. So it belongs to \\(400^\\circ C\\).",
        },
        {
          title: "Do not start from zero",
          body: "The given temperatures are 100 and 400, and neither is \\(0^\\circ C\\). Use \\(\\dfrac{1+400\\alpha}{1+100\\alpha}\\). The quick form \\(\\dfrac{\\sqrt3-1}{300}\\) gives 0.0024, which is near a wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpce-colour",
      name: "Colour code",
      intuition:
        "A resistor is too small for printed numbers, so coloured rings are used. The first two rings are digits, the third says how many zeros follow, and the fourth says how exact the value is.",
      definition:
        "- Black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9.\n" +
        "- Third band: \\(10^{\\text{digit}}\\). Gold \\(10^{-1}\\), silver \\(10^{-2}\\).\n" +
        "- Fourth band: gold 5%, silver 10%, no band 20%.\n" +
        "- Write the value as two digits times a power of ten first.",
      formula: {
        label: "Three bands",
        latex: "R=(10a+b)\\times10^{c}",
      },
      authoredExample: {
        prompt: "Read brown, green, orange, silver.",
        steps: [
          "1, 5, then \\(10^3\\).",
          "Silver is 10%.",
        ],
        answer: "\\(15\\ k\\Omega\\pm10\\%\\)",
      },
      selfCheckExample: {
        prompt: "Which colours show \\(560\\ \\Omega\\pm5\\%\\)?",
        steps: [
          "\\(56\\times10^1\\).",
        ],
        answer: "Green, blue, brown, gold",
      },
      practiceSet: [
        { prompt: "Third band for 33 kΩ?", answer: "Orange" },
        { prompt: "Yellow, violet, black?", answer: "47 Ω" },
        { prompt: "Tolerance with no fourth band?", answer: "20%" },
        { prompt: "Digit of white?", answer: "9" },
      ],
      pyqExampleId: "cf8fb6e7-67d6-43c7-bc6a-5b6c0359ef29",
      traps: [
        {
          title: "Two digits first",
          body: "\\(4.7\\ k\\Omega=47\\times10^2\\), so the third band is red. If you write \\(4.7\\times10^3\\), you choose orange, and it was printed.",
        },
        {
          title: "Gold in the third place",
          body: "There it means \\(\\times10^{-1}\\). So grey, red, gold is \\(8.2\\ \\Omega\\), not \\(82\\ \\Omega\\). In the fourth place gold is 5%.",
        },
      ],
    },
  ],
};
