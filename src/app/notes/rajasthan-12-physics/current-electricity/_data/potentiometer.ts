import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_CE_POTENTIOMETER_NOTE: SubtopicNote = {
  subtopicName: "Meter Bridge and Potentiometer",
  title: "Meter Bridge and Potentiometer",
  oneLineDefinition:
    "The meter bridge is a Wheatstone bridge built on a uniform wire 1 m long, so the ratio of two resistances is the ratio of the two lengths at balance; the potentiometer balances a cell against the fall of potential along a long uniform wire, so the emfs of two cells compare as their balancing lengths.",
  whyItMatters:
    "2 questions, both from the 2020 paper on the old syllabus: why the balance point of a meter bridge is kept near the middle, and Kirchhoff's second law with the circuit for comparing the emfs of two cells on a potentiometer. The present NCERT book names the meter bridge only as a use of the Wheatstone bridge and does not teach the potentiometer, so learn the two ideas briefly.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpce-meter-bridge-balance",
      name: "Meter bridge and its balance point",
      intuition:
        "Stretch a Wheatstone bridge out along a metre of uniform wire. Two of its arms become the two pieces of wire on either side of the jockey, and their resistances are simply in the ratio of their lengths. Slide the jockey until the galvanometer is still, and read the ratio off the scale.",
      definition:
        "- **Old syllabus:** the 2020 paper asked this; the present NCERT book only names the meter bridge as a practical form of the Wheatstone bridge.\n" +
        "- A uniform wire AB, 1 m long, is stretched along a scale. A known resistance R goes in the left gap and the unknown S in the right gap; a galvanometer joins the point between the gaps to a jockey on the wire.\n" +
        "- At balance at a length l cm from A: \\(\\dfrac{R}{S} = \\dfrac{l}{100 - l}\\), so \\(S = R\\dfrac{100 - l}{l}\\).\n" +
        "- **Why near the middle:** choose R close to S so that l is near 50 cm. There the bridge is most sensitive, and the extra resistance of the end strips and contacts makes the smallest percentage error.",
      formula: {
        label: "Meter bridge",
        latex: "\\frac{R}{S} = \\frac{l}{100 - l}, \\qquad S = R\\,\\frac{100 - l}{l}",
      },
      authoredExample: {
        prompt: "In a meter bridge a 6 Ω resistor is in the left gap and an unknown resistor in the right gap. The balance point is 40 cm from the left end. Find the unknown resistance.",
        steps: [
          "Given: R = 6 Ω, l = 40 cm, so 100 − l = 60 cm.",
          "Formula: \\(S = R\\dfrac{100 - l}{l}\\).",
          "\\(S = 6 \\times \\dfrac{60}{40} = 9\\ \\Omega\\).",
        ],
        answer: "9 Ω",
      },
      selfCheckExample: {
        prompt: "A meter bridge has 12 Ω in the left gap and 8 Ω in the right gap. How far from the left end is the balance point?",
        steps: [
          "\\(\\dfrac{12}{8} = \\dfrac{l}{100 - l}\\), so \\(8l = 1200 - 12l\\).",
          "\\(20l = 1200\\), so l = 60 cm.",
        ],
        answer: "60 cm",
      },
      practiceSet: [
        { prompt: "On what principle does a meter bridge work?", answer: "The balanced Wheatstone bridge" },
        { prompt: "In a meter bridge the right-gap resistance is three times the left-gap one. Where is the balance point?", answer: "25 cm from the left end" },
        { prompt: "How long is the wire of a meter bridge?", answer: "1 m" },
      ],
      pyqExampleId: "ad9b6c22-d9f6-4557-9ba6-6fb6dd58ccf9",
      traps: [
        {
          title: "Length taken from the wrong end",
          body: "l is measured from the end on the side of the left-gap resistor R. Measure from the other end and the two resistances swap places in the answer.",
        },
        {
          title: "Only 'it is the centre' given",
          body: "The reason earns the mark: near the middle the bridge is most sensitive and the end resistances cause the least error.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpce-potentiometer-two-cells",
      name: "Comparing two emfs on a potentiometer",
      intuition:
        "A steady current down a long uniform wire makes the potential fall evenly, like marks on a ruler. A cell joined against the wire through a galvanometer balances at the mark where the wire's fall equals its emf, and at that mark the cell gives no current at all.",
      definition:
        "- **Old syllabus:** the 2020 paper asked this; the present NCERT book does not teach the potentiometer.\n" +
        "- **Principle:** with a steady current in a uniform wire, the p.d. across a length l is \\(V = kl\\), where k is the potential gradient (volt per metre).\n" +
        "- **Circuit:** a driver battery, key and rheostat send a steady current through the wire AB. The positive terminals of the two cells go to end A; their negative terminals go to a two-way key, whose common point leads through a galvanometer to a jockey on the wire.\n" +
        "- With each cell in turn the balancing lengths are \\(l_1\\) and \\(l_2\\): \\(\\varepsilon_1 = kl_1\\) and \\(\\varepsilon_2 = kl_2\\), so \\(\\dfrac{\\varepsilon_1}{\\varepsilon_2} = \\dfrac{l_1}{l_2}\\).\n" +
        "- The driver battery's emf must be larger than either emf, or no balance point is found on the wire.\n" +
        "- The same 2020 question also asked **Kirchhoff's second law**: round any closed loop, \\(\\sum \\varepsilon = \\sum IR\\) (see the Kirchhoff page).",
      formula: {
        label: "Potentiometer",
        latex: "V = kl, \\qquad \\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{l_1}{l_2}",
      },
      authoredExample: {
        prompt: "On a potentiometer a cell of emf 1.5 V balances at 300 cm. A second cell balances at 220 cm on the same wire with the same current. Find the emf of the second cell.",
        steps: [
          "Given: ε₁ = 1.5 V, l₁ = 300 cm, l₂ = 220 cm.",
          "Formula: \\(\\dfrac{\\varepsilon_2}{\\varepsilon_1} = \\dfrac{l_2}{l_1}\\).",
          "\\(\\varepsilon_2 = 1.5 \\times \\dfrac{220}{300} = 1.1\\) V.",
        ],
        answer: "1.1 V",
      },
      selfCheckExample: {
        prompt: "A potentiometer wire 4 m long has a steady p.d. of 2 V across it. At what length does a cell of emf 1.3 V balance?",
        steps: [
          "\\(k = \\dfrac{2}{4} = 0.5\\) V/m.",
          "\\(l = \\dfrac{\\varepsilon}{k} = \\dfrac{1.3}{0.5} = 2.6\\) m.",
        ],
        answer: "2.6 m",
      },
      practiceSet: [
        { prompt: "How much current does the cell under test give at the balance point of a potentiometer?", answer: "None" },
        { prompt: "Two cells balance at 150 cm and 120 cm on the same potentiometer wire. Find the ratio of their emfs.", answer: "1.25 (that is, 5 : 4)" },
        { prompt: "Must the driver battery's emf be larger or smaller than the emfs being compared?", answer: "Larger" },
      ],
      pyqExampleId: "9edfc23a-d7bb-489a-9d87-b451b07f4385",
      traps: [
        {
          title: "Cells joined the wrong way round",
          body: "The positive terminals of the driver battery and of both cells must go to the same end A. With one reversed, the galvanometer never reads zero.",
        },
        {
          title: "Circuit described but not drawn",
          body: "A 2020-style question says 'draw a circuit diagram'. Show the driver battery, key, rheostat, wire AB, both cells, the two-way key, G and the jockey; words alone lose the diagram marks.",
        },
      ],
    },
  ],
};
