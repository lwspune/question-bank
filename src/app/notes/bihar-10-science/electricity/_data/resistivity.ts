import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EL_RESISTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Resistance and Resistivity",
  title: "Resistance, Resistivity and the Best Conductors",
  oneLineDefinition:
    "Resistance is a conductor's opposition to current, measured in ohms; it grows with length, falls with thickness, and depends on the material through its resistivity, measured in ohm metre.",
  whyItMatters:
    "4 questions. The 2026 paper asked, as a written answer, what resistance is and its SI unit, and two MCQs on the best conductor and on pure water. The 2025 paper asked the unit of resistivity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsel-length-and-thickness",
      name: "Resistance and what it depends on",
      intuition:
        "A long, thin pipe lets less water through than a short, wide one. A wire behaves the same way with current: the longer and thinner it is, the more it holds the current back.",
      definition:
        "- **Resistance** is the property of a conductor by which it **opposes the flow of current** through it.\n" +
        "- SI unit: the **ohm (Ω)**. A conductor has a resistance of **1 Ω** when a potential difference of 1 V across it drives a current of 1 A.\n" +
        "- **Length l:** R is directly proportional to l. Double the length and the resistance doubles.\n" +
        "- **Area of cross-section A:** R is inversely proportional to A. A thicker wire has less resistance.\n" +
        "- R also depends on the **nature of the material** and on its **temperature**.\n" +
        "- Together: \\(R = \\rho\\,\\dfrac{l}{A}\\), where \\(\\rho\\) (rho) is the resistivity of the material.",
      formula: {
        label: "Resistance of a wire",
        latex: "R = \\rho\\,\\frac{l}{A}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
          { symbol: "\\(\\rho\\)", meaning: "resistivity of the material, in ohm metre" },
          { symbol: "\\(l\\)", meaning: "length, in metre" },
          { symbol: "\\(A\\)", meaning: "area of cross-section, in square metre" },
        ],
      },
      authoredExample: {
        prompt: "A uniform wire of resistance 8 Ω is cut into two equal halves. What is the resistance of each half?",
        steps: [
          "Material and thickness do not change; only the length is halved.",
          "R is directly proportional to l, so R is halved too.",
          "Each half: \\(\\dfrac{8}{2} = 4\\ \\Omega\\).",
        ],
        answer: "4 Ω each",
      },
      selfCheckExample: {
        prompt: "Two copper wires have the same length. Wire P has a resistance of 10 Ω. Wire Q has double the area of cross-section of P. Find the resistance of Q.",
        steps: [
          "Same material and length; R is inversely proportional to A.",
          "Doubling A halves R: \\(R_Q = \\dfrac{10}{2} = 5\\ \\Omega\\).",
        ],
        answer: "5 Ω",
      },
      practiceSet: [
        { prompt: "What is the SI unit of resistance?", answer: "The ohm (Ω)" },
        { prompt: "Which wire of the same metal and length has less resistance, a thick one or a thin one?", answer: "The thick one" },
        { prompt: "The length of a wire is made three times, keeping its thickness the same. What happens to its resistance?", answer: "It becomes three times" },
      ],
      pyqExampleId: "a582898c-0368-4481-b3b7-973b23a33fd3",
      traps: [
        {
          title: "Saying a thicker wire has more resistance",
          body: "Resistance falls as the area of cross-section grows. A thick wire lets current through more easily.",
        },
        {
          title: "Definition with no unit",
          body: "\"What is resistance? Write its SI unit\" has two parts. Give the definition AND the ohm, Ω.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsel-ohm-metre",
      name: "Resistivity and its unit, the ohm metre",
      intuition:
        "Resistance depends on the size of a wire; resistivity does not. Resistivity is a property of the material alone, so copper has the same resistivity whether the wire is long or short.",
      definition:
        "- **Resistivity (ρ)** is a property of the material. It does not change with the length or thickness of the wire. It changes with temperature.\n" +
        "- From \\(R = \\rho\\dfrac{l}{A}\\): \\(\\rho = \\dfrac{R\\,A}{l}\\).\n" +
        "- Unit: \\(\\dfrac{\\Omega \\times \\text{m}^2}{\\text{m}} = \\Omega\\,\\text{m}\\), the **ohm metre**.\n" +
        "- Metals and alloys have very low resistivity, about 10⁻⁸ Ω m to 10⁻⁶ Ω m. Insulators like rubber and glass have about 10¹² Ω m to 10¹⁷ Ω m.\n" +
        "- An **alloy** has a higher resistivity than its metals and does not oxidise (burn) easily when hot, so heater and iron coils are made of alloys such as nichrome.",
      formula: {
        label: "Resistivity",
        latex: "\\rho = \\frac{R\\,A}{l}",
      },
      authoredExample: {
        prompt: "A wire 2 m long with an area of cross-section of 5 × 10⁻⁷ m² has a resistance of 4 Ω. Find the resistivity of its material.",
        steps: [
          "Given: \\(R = 4\\ \\Omega\\), \\(A = 5 \\times 10^{-7}\\ \\text{m}^2\\), \\(l = 2\\) m.",
          "Formula: \\(\\rho = \\dfrac{R\\,A}{l}\\).",
          "Substitution: \\(\\rho = \\dfrac{4 \\times 5 \\times 10^{-7}}{2}\\).",
          "\\(\\rho = 1 \\times 10^{-6}\\ \\Omega\\,\\text{m}\\).",
        ],
        answer: "1 × 10⁻⁶ Ω m",
      },
      selfCheckExample: {
        prompt: "A copper wire is 50 m long and has an area of cross-section of 1 × 10⁻⁶ m². The resistivity of copper is 1.62 × 10⁻⁸ Ω m. Find its resistance.",
        steps: [
          "\\(R = \\rho\\,\\dfrac{l}{A} = \\dfrac{1.62 \\times 10^{-8} \\times 50}{1 \\times 10^{-6}}\\).",
          "\\(R = 1.62 \\times 50 \\times 10^{-2} = 81 \\times 10^{-2} = 0.81\\ \\Omega\\).",
        ],
        answer: "0.81 Ω",
      },
      practiceSet: [
        { prompt: "Does the resistivity of a copper wire change if the wire is made longer?", answer: "No. Resistivity depends only on the material (and its temperature)" },
        { prompt: "Why are the coils of an electric toaster made of an alloy?", answer: "An alloy has a high resistivity and does not oxidise (burn) easily at high temperature" },
      ],
      pyqExampleId: "aee3ce89-8065-4258-868c-727e6364190f",
      traps: [
        {
          title: "Ohm per metre",
          body: "The unit of resistivity is ohm metre (Ω m), a product. Ohm per metre (Ω/m) is a wrong option the board sets beside it.",
        },
        {
          title: "Resistivity changing with length",
          body: "Cutting or stretching a wire changes its resistance, not its resistivity. Resistivity belongs to the material.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsel-silver-to-glass",
      name: "Good conductors, alloys and bad conductors",
      intuition:
        "Lower resistivity means an easier path for current. Silver tops the list, copper and aluminium come next, and these are the metals wires are made of.",
      definition:
        "- **Silver** has the lowest resistivity, so it is the **best conductor**. It is costly, so wires are made of **copper and aluminium**.\n" +
        "- **Tungsten** is used for bulb filaments; **nichrome**, an alloy, for heating coils.\n" +
        "- **Pure (distilled) water** has almost no ions, so it is a **bad conductor**. Tap water conducts because of the salts dissolved in it.\n" +
        "- Glass, rubber and ebonite are insulators.",
      table: {
        columns: ["Material", "Resistivity (Ω m) at 20 °C", "Use or nature"],
        rows: [
          { cells: ["Silver", "1.60 × 10⁻⁸", "Best conductor"], pyqExampleId: "b4436f7e-2428-4c39-8de8-0fd1f89e20ce", noteAmber: "Board 2026 asked the best conductor among aluminium, copper and silver." },
          { cells: ["Copper", "1.62 × 10⁻⁸", "Connecting wires"] },
          { cells: ["Aluminium", "2.63 × 10⁻⁸", "Transmission lines"] },
          { cells: ["Tungsten", "5.20 × 10⁻⁸", "Bulb filament"] },
          { cells: ["Pure water", "Very high (almost no ions)", "Bad conductor"], pyqExampleId: "71c8d293-0261-4c39-9112-f0c947adafeb", noteAmber: "Board 2026 asked what kind of conductor pure water is." },
          { cells: ["Glass", "10¹⁰ to 10¹⁴", "Insulator"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are household wires made of copper and not silver?", answer: "Silver conducts better but is very costly; copper has nearly as low a resistivity and is cheaper" },
        { prompt: "Name the metal used for the filament of a bulb.", answer: "Tungsten" },
      ],
      pyqExampleId: "b4436f7e-2428-4c39-8de8-0fd1f89e20ce",
      traps: [
        {
          title: "Copper as the best conductor",
          body: "Copper is the metal we use most, but silver has the lower resistivity. When silver is an option, silver is the best conductor.",
        },
        {
          title: "Calling pure water a good conductor",
          body: "Tap water conducts because of dissolved salts. Pure distilled water has almost no ions and is a bad conductor.",
        },
      ],
    },
  ],
};
