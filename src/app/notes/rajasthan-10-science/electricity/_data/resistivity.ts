import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EL_RESISTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Resistance and Resistivity",
  title: "Resistance and Resistivity: Length, Area and Material",
  oneLineDefinition:
    "The resistance of a wire grows with its length and falls as its cross-section grows, while its resistivity is fixed by the material alone; silver and copper have the lowest resistivity.",
  whyItMatters:
    "5 questions. Twice the paper gave a resistance and a resistivity and changed the length of the wire: halved in 2023 (a one-line answer), doubled in 2026 (an MCQ). A 2025 MCQ asked the best conductor (silver) and a 2025 blank asked why wires are made of copper. The 2024 written answer asked the definition and SI unit of resistance, how an ammeter is joined, and the Ohm's law circuit.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsel-rho-l-over-a",
      name: "What the resistance of a wire depends on",
      intuition:
        "Crowds leave a stadium faster through a wide gate than a narrow one, and a long corridor slows them more than a short one. Charge moving through a wire meets the same: a long, thin wire holds it back more than a short, thick one.",
      definition:
        "- **Resistance** is the property of a conductor that opposes the flow of charge through it. SI unit: the **ohm (Ω)**.\n" +
        "- Resistance is **directly proportional to the length** l: \\(R \\propto l\\).\n" +
        "- Resistance is **inversely proportional to the area of cross-section** A: \\(R \\propto \\frac{1}{A}\\).\n" +
        "- It also depends on the **material** and on the temperature.\n" +
        "- Together \\(R = \\rho \\frac{l}{A}\\). The constant ρ is the **resistivity** of the material, in **ohm metre (Ω m)**.\n" +
        "- **Resistivity does not change** with the length or thickness of the wire. Only a change of material (or temperature) changes it.\n" +
        "- So a question that gives two values, one in Ω and one in Ω m, is asking: the Ω value (resistance) follows the length, the Ω m value (resistivity) stays as it is.",
      formula: {
        label: "Resistance of a wire",
        latex: "R = \\rho \\frac{l}{A}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
          { symbol: "\\(\\rho\\)", meaning: "resistivity of the material, in ohm metre" },
          { symbol: "\\(l\\)", meaning: "length of the wire, in metre" },
          { symbol: "\\(A\\)", meaning: "area of cross-section, in square metre" },
        ],
      },
      authoredExample: {
        prompt: "A 2 m length of nichrome wire has a resistance of 20 Ω. What is the resistance of a 5 m length of the same wire, and does its resistivity change?",
        steps: [
          "Same material and same thickness, so \\(R \\propto l\\).",
          "\\(\\frac{R_2}{20} = \\frac{5}{2}\\), so \\(R_2 = 20 \\times 2.5 = 50\\) Ω.",
          "Resistivity depends only on the material, so it does not change.",
        ],
        answer: "50 Ω; the resistivity stays the same",
      },
      selfCheckExample: {
        prompt: "Two copper wires have the same length. The one with an area of cross-section of 4 mm² has a resistance of 0.5 Ω. Find the resistance of the one with an area of 1 mm².",
        steps: [
          "Same material and length, so \\(R \\propto \\frac{1}{A}\\).",
          "The area becomes one quarter, so the resistance becomes four times.",
          "\\(R = 0.5 \\times 4 = 2\\) Ω.",
        ],
        answer: "2 Ω",
      },
      practiceSet: [
        { prompt: "What is the SI unit of resistivity?", answer: "The ohm metre (Ω m)" },
        { prompt: "A wire of resistance 16 Ω is cut into four equal pieces. What is the resistance of each piece?", answer: "4 Ω", method: "Each piece has a quarter of the length, so a quarter of the resistance." },
        { prompt: "Does the resistivity of a wire change when the wire is made thicker?", answer: "No. Resistivity depends only on the material and temperature" },
        { prompt: "Name two factors on which the resistance of a wire depends.", answer: "Any two: its length, its area of cross-section, its material" },
      ],
      pyqExampleId: "1dda859b-0c8b-4ffe-81c1-d5dddc75efab",
      traps: [
        {
          title: "Resistivity changed with length",
          body: "Cutting or stretching a wire changes its RESISTANCE, never its resistivity. In an option list, any choice that changes the Ω m value is wrong.",
        },
        {
          title: "Thicker wire given more resistance",
          body: "A thicker wire has a larger area of cross-section and so LESS resistance, \\(R \\propto \\frac{1}{A}\\).",
        },
        {
          title: "Ohm and ohm metre mixed up",
          body: "Resistance is in ohm, resistivity in ohm metre. The unit printed beside a value tells you which quantity it is.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsel-conductor-ranking",
      name: "Good conductors, alloys and where each is used",
      intuition:
        "Choosing a wire is like choosing a road. For carrying power far away you want the smoothest road, with the least loss. For a heater you want a rough road that turns the current's energy into heat, and a surface that does not burn.",
      definition:
        "- Metals and alloys have very low resistivity, from about \\(10^{-8}\\) to \\(10^{-6}\\) Ω m. They are good conductors. Insulators such as rubber and glass have resistivity of the order of \\(10^{12}\\) to \\(10^{17}\\) Ω m.\n" +
        "- **Silver** has the lowest resistivity, so it is the best conductor; it is too costly for wiring.\n" +
        "- **Copper** and **aluminium** have very low resistivity and are used for electrical transmission lines; copper is used for household wires.\n" +
        "- **Tungsten** is used almost only for the filaments of electric bulbs.\n" +
        "- An **alloy** has a higher resistivity than its metals and does not oxidise (burn) easily when hot, so alloys such as **nichrome** are used in heaters, irons and toasters.",
      table: {
        columns: ["Material", "Resistivity at 20 °C (Ω m)", "Use"],
        rows: [
          { cells: ["Silver", "1.60 × 10⁻⁸", "Best conductor, but costly"] },
          { cells: ["Copper", "1.62 × 10⁻⁸", "House wiring and transmission lines"] },
          { cells: ["Aluminium", "2.63 × 10⁻⁸", "Transmission lines"] },
          { cells: ["Tungsten", "5.20 × 10⁻⁸", "Filament of electric bulbs"] },
          { cells: ["Iron", "10.0 × 10⁻⁸", "Not chosen for wiring: a poorer conductor"] },
          { cells: ["Nichrome (alloy)", "100 × 10⁻⁶", "Heating elements of irons, toasters and heaters"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is nichrome, and not copper, used in the coil of an electric iron?", answer: "Nichrome has a high resistivity and does not oxidise easily at high temperature" },
        { prompt: "Name the metal used for the filament of an electric bulb.", answer: "Tungsten" },
        { prompt: "Arrange silver, iron and aluminium from the best to the poorest conductor.", answer: "Silver, aluminium, iron" },
      ],
      pyqExampleId: "5299d95b-36fd-4608-8b1c-21dd071cecc3",
      traps: [
        {
          title: "Copper named as the best conductor",
          body: "Copper is the metal USED for wires, but SILVER has the lowest resistivity and is the best conductor. Copper is chosen because it is nearly as good and far cheaper.",
        },
        {
          title: "Alloys said to conduct better",
          body: "An alloy has a HIGHER resistivity than the metals it is made of. That is exactly why it suits a heating element.",
        },
      ],
    },
  ],
};
