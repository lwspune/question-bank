import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_MC_FIELDS_NOTE: SubtopicNote = {
  subtopicName: "Fields of Wires, Coils and Solenoids",
  title: "Fields of Wires, Coils and Solenoids",
  oneLineDefinition:
    "The magnetic field of the three standard shapes, and the force on a wire.",
  whyItMatters:
    "11 questions, 4 from 2022 and 4 from 2025. Know three formulas and how each one changes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpmc-wire",
      name: "Straight wire and force on a wire",
      intuition:
        "Hold the wire with your right hand, the thumb along the current. Your fingers show the field: it goes round the wire in circles. A second wire in this field is pulled or pushed.",
      definition:
        "- Long wire: \\(B=\\dfrac{\\mu_0I}{2\\pi r}\\), a hyperbola on a graph.\n" +
        "- Force on a wire: \\(F=BIl\\sin\\theta\\).\n" +
        "- Two parallel wires: \\(\\dfrac Fl=\\dfrac{\\mu_0I_1I_2}{2\\pi r}\\). Same direction attract, opposite directions repel.\n" +
        "- Rod at rest on a smooth slope, \\(B\\) vertical: \\(BIl=mg\\tan\\theta\\).\n" +
        "- \\(\\dfrac{\\mu_0}{2\\pi}=2\\times10^{-7}\\) in SI units.",
      visualizationSlug: "magnetic-field-around-wire",
      formula: {
        label: "Two parallel wires",
        latex: "\\dfrac Fl=\\dfrac{\\mu_0I_1I_2}{2\\pi r}",
      },
      authoredExample: {
        prompt: "Wires with 10 A and 15 A in the same direction are 5 cm apart. Find the force on 2 m of one wire.",
        steps: [
          "\\(\\dfrac{2\\times10^{-7}\\times150}{0.05}=6\\times10^{-4}\\) N/m.",
        ],
        answer: "\\(1.2\\times10^{-3}\\) N, attraction",
      },
      selfCheckExample: {
        prompt: "Find the field 4 cm from a long wire with 8 A.",
        steps: [
          "\\(\\dfrac{2\\times10^{-7}\\times8}{0.04}\\).",
        ],
        answer: "\\(4\\times10^{-5}\\) T",
      },
      practiceSet: [
        { prompt: "Distance doubled: field of a wire?", answer: "Half" },
        { prompt: "Both currents doubled: force between the wires?", answer: "4 times" },
        { prompt: "Force on a wire along B?", answer: "Zero" },
        { prompt: "Both currents reversed: attraction or repulsion changes?", answer: "No" },
      ],
      pyqExampleId: "7492983d-8acd-47f7-977d-d8da91604f54",
      traps: [
        {
          title: "Opposite currents repel",
          body: "It is the reverse of charges: equal directions attract. Half of the options in 2025 used the word \"attract\".",
        },
        {
          title: "One r, not r squared",
          body: "The field of a long wire falls as \\(\\dfrac1r\\), and so does the force. \\(r^2\\) belongs to point charges.",
        },
        {
          title: "Tangent on the slope",
          body: "The magnetic force is level, not along the slope. So \\(BIl\\cos30^\\circ=mg\\sin30^\\circ\\), which gives \\(\\tan30^\\circ\\).",
        },
        {
          title: "Left hand or right hand",
          body: "The left-hand rule gives the force. The direction of the field of a current comes from the right-hand rule.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpmc-coil",
      name: "Circular coil: centre and axis",
      intuition:
        "All parts of a ring push the field through the centre in the same direction, so it is strongest there. Along the axis you are farther from every part, and the field falls quickly.",
      definition:
        "- Centre: \\(B=\\dfrac{\\mu_0NI}{2r}\\).\n" +
        "- Axis: \\(B=\\dfrac{\\mu_0NIr^2}{2(r^2+x^2)^{3/2}}\\).\n" +
        "- \\(\\dfrac{B_{centre}}{B_{axis}}=\\left(1+\\dfrac{x^2}{r^2}\\right)^{3/2}\\).\n" +
        "- \\(x=\\sqrt3\\,r\\) gives \\(\\dfrac18\\) of the field at the centre.\n" +
        "- Same wire, other number of turns: \\(B\\propto N^2\\).\n" +
        "- Electron on an orbit: \\(I=ef\\).",
      formula: {
        label: "Field on the axis",
        latex: "B=\\dfrac{\\mu_0NIr^2}{2(r^2+x^2)^{3/2}}",
      },
      authoredExample: {
        prompt: "At what distance on the axis is the field \\(\\dfrac1{27}\\) of the field at the centre of a ring of radius 2 cm?",
        steps: [
          "\\(\\left(1+\\dfrac{x^2}{r^2}\\right)^{3/2}=27\\), so \\(1+\\dfrac{x^2}{r^2}=9\\).",
        ],
        answer: "\\(x=2\\sqrt8\\approx5.7\\) cm",
      },
      selfCheckExample: {
        prompt: "A wire makes one ring with a field \\(B\\) at its centre. The same wire is wound into 4 turns with the same current. Find the field.",
        steps: [
          "\\(B\\propto N^2\\).",
        ],
        answer: "16B",
      },
      practiceSet: [
        { prompt: "Half ring: field at its centre?", answer: "\\(\\dfrac{\\mu_0I}{4r}\\)" },
        { prompt: "Radius doubled, same N and I: field at the centre?", answer: "Half" },
        { prompt: "Charge q, f turns per second: current?", answer: "qf" },
        { prompt: "Two equal fields at right angles: total?", answer: "√2 B" },
      ],
      pyqExampleId: "227744de-c8b5-49e3-bcad-ece79b1e0a8b",
      traps: [
        {
          title: "Radius changes with the turns",
          body: "From 9 turns to 3 the radius becomes 3 times as large. So \\(B\\) falls 3 times for the turns and 3 times for the radius: \\(\\dfrac{B_1}9\\).",
        },
        {
          title: "The power is three halves",
          body: "\\(64^{2/3}=16\\), so \\(x^2=15R^2\\). If you take the square root of 64, you get \\(\\sqrt7R\\), which is no option.",
        },
        {
          title: "Four to the power three halves",
          body: "\\((4r^2)^{3/2}=8r^3\\), and with the 2 in front you get 16. The option with 8 forgets this 2.",
        },
        {
          title: "Two loops, one new factor",
          body: "In the 2026 figure each loop gives \\(\\dfrac{\\mu_0I}{16R}\\). Then add the vectors: \\(1+\\dfrac1{\\sqrt2}\\) along \\(\\hat i\\) and \\(\\dfrac1{\\sqrt2}\\) along \\(\\hat j\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpmc-solenoid",
      name: "Solenoid",
      intuition:
        "Many rings in a row make a long tube with an even field inside. At the open end half of the rings are missing on one side, so the field is only half as strong.",
      definition:
        "- Inside: \\(B=\\mu_0nI\\), with \\(n=\\dfrac NL\\) turns per metre.\n" +
        "- At an end: \\(\\dfrac12\\mu_0nI\\).\n" +
        "- Several layers: add the turns of all layers.\n" +
        "- The diameter does not matter for a long solenoid.\n" +
        "- With a core: \\(B=\\mu_0\\mu_rnI\\).",
      visualizationSlug: "solenoid-field-lines",
      formula: {
        label: "Inside a solenoid",
        latex: "B=\\mu_0nI",
      },
      authoredExample: {
        prompt: "A solenoid of 0.4 m has 2 layers of 600 turns each and carries 2 A. Find the field inside. (\\(\\mu_0=4\\pi\\times10^{-7}\\))",
        steps: [
          "\\(n=\\dfrac{1200}{0.4}=3000\\) per metre.",
          "\\(4\\pi\\times10^{-7}\\times6000\\).",
        ],
        answer: "\\(7.5\\times10^{-3}\\) T",
      },
      selfCheckExample: {
        prompt: "The field in the middle of a long solenoid is 8 mT. Find it at one end.",
        steps: [
          "Half.",
        ],
        answer: "4 mT",
      },
      practiceSet: [
        { prompt: "Length and turns both doubled: field?", answer: "The same" },
        { prompt: "Field just outside a long solenoid?", answer: "Nearly zero" },
        { prompt: "Current doubled: field?", answer: "Doubled" },
        { prompt: "Field lines inside?", answer: "Parallel and even" },
      ],
      pyqExampleId: "7fb631db-296c-4d28-8649-beff838c098e",
      traps: [
        {
          title: "At one end",
          body: "The words \"at one end\" ask for half. \\(6.28\\times10^{-4}\\) T is the field inside, and it was the first option.",
        },
        {
          title: "Turns per metre",
          body: "100 turns on 50 cm are 200 turns per metre. If you put 100, you get \\(1.57\\times10^{-4}\\) T, also printed.",
        },
        {
          title: "Extra numbers",
          body: "The diameter of 4 cm is not needed. But all five layers count: \\(n=5000\\) per metre.",
        },
      ],
    },
  ],
};
