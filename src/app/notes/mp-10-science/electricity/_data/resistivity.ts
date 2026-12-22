import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_EL_RESISTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Resistance and Resistivity",
  title: "Resistance, the Ohm and Metals for Wires",
  oneLineDefinition:
    "Resistance opposes the flow of charge and is measured in ohms; it grows with a wire's length, falls as its cross-section grows, and depends on the material through its resistivity.",
  whyItMatters:
    "4 questions, all from board papers of 2023 to 2025. Two test the unit of resistance (a 2023 MCQ and a 2025 true or false item). The 2-mark answers ask for two factors that resistance depends on (2024) and the two metals used for transmission wires (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsel-resistance-factors",
      name: "Resistance, the ohm and what resistance depends on",
      intuition:
        "Electrons moving through a wire keep being held back by the atoms around them. Resistance measures this holding back. A longer path holds them back more; a wider path lets more of them through at once.",
      definition:
        "- **Resistance (R)** is the property of a conductor that opposes the flow of charge through it. It controls how much current flows.\n" +
        "- From Ohm's law, \\(R = \\frac{V}{I}\\). SI unit: the **ohm (Ω)**. A conductor has a resistance of 1 Ω when a potential difference of 1 V across it drives a current of 1 A.\n" +
        "- Resistance depends on: (1) the **length** l, \\(R \\propto l\\); (2) the **area of cross-section** A, \\(R \\propto \\frac{1}{A}\\); (3) the **nature of the material**.\n" +
        "- Together: \\(R = \\rho \\frac{l}{A}\\). The constant ρ (rho) is the **resistivity** of the material; its SI unit is the **ohm metre (Ω m)**.\n" +
        "- Resistivity depends on the material, not on the length or thickness of the wire. Both resistance and resistivity change with **temperature**.\n" +
        "- For \"write any two factors\", give two with their effect: a longer wire has more resistance, a thicker wire has less.",
      formula: {
        label: "Resistance",
        latex: "R = \\frac{V}{I} \\qquad R = \\rho\\,\\frac{l}{A}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
          { symbol: "\\(\\rho\\)", meaning: "resistivity of the material, in ohm metre" },
          { symbol: "\\(l\\)", meaning: "length of the wire, in metre" },
          { symbol: "\\(A\\)", meaning: "area of cross-section, in square metre" },
        ],
      },
      authoredExample: {
        prompt: "Two wires of the same metal have the same length. The first has an area of cross-section of 1 mm² and a resistance of 8 Ω. The second has an area of 2 mm². Find the resistance of the second wire.",
        steps: [
          "Same metal and same length, so \\(R \\propto \\frac{1}{A}\\).",
          "The area doubles, so the resistance halves.",
          "\\(R_2 = \\frac{8}{2} = 4\\) Ω.",
        ],
        answer: "4 ohm",
      },
      selfCheckExample: {
        prompt: "A potential difference of 3 V drives a current of 0.2 A through a wire. Find its resistance.",
        steps: [
          "Given: \\(V = 3\\) V, \\(I = 0.2\\) A.",
          "Formula: \\(R = \\frac{V}{I}\\).",
          "\\(R = \\frac{3}{0.2} = 15\\) Ω.",
        ],
        answer: "15 ohm",
      },
      practiceSet: [
        { prompt: "True or false: a thicker wire of the same metal and length has less resistance.", answer: "True. Resistance falls as the area of cross-section grows." },
        { prompt: "What is the SI unit of resistivity?", answer: "The ohm metre (Ω m)" },
        { prompt: "A wire of resistance 10 Ω is cut into two equal halves. What is the resistance of each half?", answer: "5 Ω", method: "Half the length gives half the resistance." },
      ],
      pyqExampleId: "9a29762f-6691-443a-a386-e103b8cddde1",
      traps: [
        {
          title: "Ohm and ohm metre mixed up",
          body: "Resistance is measured in ohm; resistivity in ohm metre. A unit question may offer both.",
        },
        {
          title: "One factor for a two-factor question",
          body: "\"Write any two factors\" wants two, each with its effect: more length, more resistance; more area, less resistance.",
        },
        {
          title: "Resistance rising with thickness",
          body: "A thicker wire has less resistance, R ∝ 1/A. Writing R ∝ A turns the rule upside down.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsel-wire-materials",
      name: "Which material is used where",
      intuition:
        "A wire that carries power to a town should lose as little energy as heat, so it needs a very low resistivity. A heater coil wants the opposite: it must get hot and stay whole.",
      definition:
        "- Metals such as silver, copper and aluminium have a **very low resistivity**: they are good conductors.\n" +
        "- **Copper and aluminium** are generally used for **electrical transmission lines**.\n" +
        "- **Tungsten** is used almost only for the **filaments** of electric bulbs.\n" +
        "- An **alloy** (nichrome, manganin, constantan) has a higher resistivity than the metals it is made of, and it does **not oxidise (burn)** readily at high temperatures. So alloys are used in heating devices such as electric irons and toasters.\n" +
        "- **Insulators** such as glass and rubber have a very high resistivity.",
      table: {
        columns: ["Material", "Resistivity", "Main use"],
        rows: [
          {
            cells: ["Copper", "Very low, 1.62 × 10⁻⁸ Ω m", "Transmission lines and connecting wires"],
            noteAmber: "Board 2023 asked which two metals are used for transmission wires: copper and aluminium.",
          },
          { cells: ["Aluminium", "Very low, 2.63 × 10⁻⁸ Ω m", "Transmission lines"] },
          { cells: ["Silver", "Lowest, 1.60 × 10⁻⁸ Ω m", "The best conductor"] },
          { cells: ["Tungsten", "Low, 5.20 × 10⁻⁸ Ω m", "Filaments of electric bulbs"] },
          { cells: ["Nichrome (alloy)", "Much higher than its metals", "Coils of heaters, irons and toasters"] },
          { cells: ["Glass, rubber", "Very high", "Insulators"] },
        ],
      },
      practiceSet: [
        { prompt: "Which metal is used for the filament of an electric bulb?", answer: "Tungsten" },
        { prompt: "Give one reason why a toaster's coil is made of an alloy and not pure copper.", answer: "An alloy has a higher resistivity, so it heats more; it also does not burn readily when hot" },
        { prompt: "Name one insulator.", answer: "Glass, rubber or ebonite" },
      ],
      pyqExampleId: "09f14739-c211-4097-ab81-9d817e9e0f18",
      traps: [
        {
          title: "Copper in a heater coil",
          body: "Heater coils use an alloy such as nichrome. Copper and aluminium are for transmission lines and wiring, where little heat is wanted.",
        },
        {
          title: "Two metals without the reason",
          body: "Name both copper and aluminium, and add why: their resistivity is low, so little energy is lost as heat.",
        },
      ],
    },
  ],
};
