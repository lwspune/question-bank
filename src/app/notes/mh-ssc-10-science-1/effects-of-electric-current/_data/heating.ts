import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_EE_HEATING_NOTE: SubtopicNote = {
  subtopicName: "Heating Effect of Electric Current",
  title: "Heating Effect of Current: Joule's Law and Heating Materials",
  oneLineDefinition:
    "When a current flows through a resistor, heat is produced in it; Joule's law gives the heat as H = I²Rt, and heating appliances use conductors of high resistivity such as nichrome and tungsten.",
  whyItMatters:
    "8 questions, four of them from board papers. The board asked why nichrome and not a pure metal is used in heating appliances (2019), the unit of electric power (2024), the metal used for the coil of a bulb (2025) and the heat produced by 1 A in a 100 Ω wire for 10 s (2026). The textbook adds a resistance from its power, and reasons for tungsten, nichrome and copper or aluminium.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss1-ee-joule",
      name: "Joule's law of heating",
      intuition:
        "Pushing current through a resistor is like pushing a crowd through a narrow door: the effort turns into heat. More current, more resistance or more time all mean more heat.",
      definition:
        "- When a resistor is joined in a circuit, **heat is produced in it** because of the current. This is the **heating effect of electric current**.\n" +
        "- The energy given by the cell in time t is \\(P \\times t\\), so the heat is \\(H = V_{AB} \\times I \\times t\\).\n" +
        "- With Ohm's law \\(V_{AB} = IR\\): \\(H = I^2 R t\\). This is **Joule's law of heating**. Also \\(H = \\dfrac{V^2}{R}\\,t\\).\n" +
        "- Heat produced per second is the power: \\(P = I^2 R = \\dfrac{V^2}{R}\\). Heat is in **joule**, power in **watt**.\n" +
        "- On the same 220 V, a coil of **smaller** resistance gives **more** heat: a 22 Ω coil gives 2200 W, the same wire cut to half (11 Ω) gives 4400 W.",
      formula: {
        label: "Joule's law of heating",
        latex: "H = I^2 R t = V I t = \\dfrac{V^2}{R}\\,t",
        symbols: [
          { symbol: "\\(H\\)", meaning: "heat produced in joule" },
          { symbol: "\\(I\\)", meaning: "current in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance in ohm" },
          { symbol: "\\(t\\)", meaning: "time in second" },
        ],
      },
      authoredExample: {
        prompt: "A current of 2 A flows through a 50 Ω resistor for 30 seconds. Find the heat produced.",
        steps: [
          "Given: \\(I = 2\\ \\text{A}\\), \\(R = 50\\ \\Omega\\), \\(t = 30\\ \\text{s}\\).",
          "Formula: \\(H = I^2 R t\\).",
          "Substitution: \\(H = (2)^2 \\times 50 \\times 30\\).",
          "\\(H = 6000\\ \\text{J}\\).",
        ],
        answer: "6000 J",
      },
      selfCheckExample: {
        prompt: "Heat is produced at the rate of 160 J per second in a 40 Ω resistor. Find the potential difference across it.",
        steps: [
          "160 J per second means \\(P = 160\\ \\text{W}\\).",
          "\\(P = \\dfrac{V^2}{R}\\), so \\(V^2 = P \\times R = 160 \\times 40 = 6400\\).",
          "\\(V = \\sqrt{6400} = 80\\ \\text{V}\\).",
        ],
        answer: "80 V",
      },
      practiceSet: [
        { prompt: "A current of 0.5 A flows through a 20 Ω wire for 40 s. Find the heat produced.", answer: "\\(H = (0.5)^2 \\times 20 \\times 40 = 200\\ \\text{J}\\)" },
        { prompt: "Write Joule's law of heating in terms of V, R and t.", answer: "\\(H = \\dfrac{V^2}{R}\\,t\\)" },
        { prompt: "What is the name of the unit 1 J/s?", answer: "1 watt (W)" },
      ],
      pyqExampleId: "3a0c1c64-bb4f-4fce-98f0-010d27a5b563",
      traps: [
        {
          title: "Forgetting to square the current",
          body: "Heat goes as the square of the current: double the current and the heat becomes four times, not two times.",
        },
        {
          title: "Time left in minutes",
          body: "With R in ohm and I in ampere, t must be in seconds to get H in joule.",
        },
        {
          title: "Joule as the unit of power",
          body: "Joule is the unit of energy (heat); the unit of power is the watt, 1 W = 1 J/s.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ee-materials",
      name: "Which conductor for which job",
      intuition:
        "A heater wants its wire to get hot; a transmission line wants its wire to stay cool. So the two jobs use opposite kinds of conductor: one of high resistivity and one of low resistivity.",
      definition:
        "- Equipment such as the **water boiler, electric cooker and electric bulb** uses the heating effect of current. **Conductors of higher resistivity** are used in them.\n" +
        "- A coil of the alloy **Nichrome** is used as the resistor in the electric heater and cooker.\n" +
        "- A **tungsten** wire is used in the electric bulb. The current heats it to nearly **3400 °C** and it **emits light**; it also radiates some heat. The bulb has a solenoid-type (coiled) coil in a glass bulb filled with **nitrogen gas or vacuum**.\n" +
        "- Wires that only have to carry current, such as **connecting wires** and **power transmission lines**, are made of **copper or aluminium**, which have low resistivity, so little energy is wasted as heat.\n" +
        "- **Give scientific reasons** in three steps: the statement, the scientific principle, the conclusion.",
      table: {
        columns: ["Statement", "Scientific principle", "Conclusion"],
        rows: [
          {
            cells: ["Nichrome, not a pure metal, in an iron, heater, boiler or toaster", "Heating appliances work on the heating effect of current and need a conductor of high resistivity", "So the alloy nichrome is used as the heating coil"],
            pyqExampleId: "003a3f08-1924-45f0-b8d7-3aad7ef24bd2",
            noteAmber: "Board 2019 asked this reason, word for word from the textbook.",
          },
          {
            cells: ["Tungsten for the coil of an electric bulb", "A bulb works on the heating effect; tungsten has high resistivity and can be heated to nearly 3400 °C", "So it glows and emits light"],
            pyqExampleId: "9aebd9c1-6b21-42cd-b9c2-ca60d6721af7",
            noteAmber: "Board 2025 asked it as an MCQ: tungsten, not nichrome, copper or aluminium.",
          },
          { cells: ["Copper or aluminium for power transmission", "By Joule's law, a wire of low resistance wastes little energy as heat", "So low resistivity copper or aluminium is used"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are the connecting wires of a circuit made of copper and not nichrome?",
        steps: [
          "Connecting wires only have to carry the current to the appliance.",
          "By \\(H = I^2 R t\\), a wire of low resistance produces little heat.",
          "Copper has low resistivity; nichrome has high resistivity and would get hot.",
        ],
        answer: "Copper has low resistivity, so it carries current with little heating",
      },
      practiceSet: [
        { prompt: "Name three appliances that use the heating effect of electric current.", answer: "Water boiler, electric cooker, electric bulb (also iron, heater, toaster)" },
        { prompt: "Name the metal used for the coil of an electric bulb, and the temperature it reaches.", answer: "Tungsten, heated to nearly 3400 °C" },
        { prompt: "What is filled in an electric bulb?", answer: "Nitrogen gas, or it is a vacuum" },
      ],
      pyqExampleId: "003a3f08-1924-45f0-b8d7-3aad7ef24bd2",
      traps: [
        {
          title: "Nichrome because it is a good conductor",
          body: "Nichrome is chosen for its high resistivity, which makes it produce a lot of heat. Low resistivity is what copper is chosen for.",
        },
        {
          title: "A reason without the principle",
          body: "Writing 'tungsten is used in bulbs' only repeats the fact. Name the principle (heating effect, high resistivity) before the conclusion.",
        },
      ],
    },
  ],
};
