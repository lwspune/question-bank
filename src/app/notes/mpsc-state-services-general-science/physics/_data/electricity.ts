import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PH_ELECTRICITY_NOTE: SubtopicNote = {
  subtopicName: "Electricity and Magnetism",
  title: "Electricity and Magnetism",
  oneLineDefinition:
    "Ohm's law, resistors in series and parallel, internal resistance, a balanced bridge, the cost of electricity, superconductors, the angle of dip and lodestone.",
  whyItMatters:
    "Ten questions in the bank, five of them circuit calculations. Ohm's law and the two resistor rules solve every one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsphel-circuits",
      name: "Circuits and electrical energy",
      intuition:
        "Current is charge flowing per second; resistance holds it back, and the energy used is power times time.",
      definition:
        "- **Current** is charge per unit time: \\(I = \\frac{q}{t}\\). **Ohm's law**: \\(V = IR\\).\n" +
        "- Series: \\(R = R_1 + R_2\\). Parallel: \\(R = \\frac{R_1 R_2}{R_1 + R_2}\\).\n" +
        "- A cell with internal resistance \\(r\\): \\(E = I(R + r)\\).\n" +
        "- In a **balanced bridge** no current flows through the middle resistor.\n" +
        "- One **unit** of electricity is **1 kWh**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Charge passing a surface per unit time", "Electric current"], pyqExampleId: "be259e54-270d-4678-93f2-5af6724e8882" },
          { cells: ["Same current: 33 V across 110 Ω, what across 500 Ω?", "150 V"], pyqExampleId: "1a2706ab-d0b2-4b61-b468-375a0637fc5f" },
          { cells: ["Series 45 Ω, parallel 10 Ω: the resistors", "15 Ω and 30 Ω"], pyqExampleId: "12d1b646-901d-454e-9ffb-12997afb6049" },
          { cells: ["10 Ω on a 12 V cell draws 1.1 A: internal resistance", "0.91 Ω"], pyqExampleId: "a4b56e32-5a89-4d1a-8ed5-080cc963286b" },
          { cells: ["Balanced resistor network on 2 V: current from the battery", "1.0 A"], pyqExampleId: "b26feb61-f9a7-4eff-be11-be9de958f1af" },
          { cells: ["300 W machine, 1 h a day, March, ₹3 a unit", "₹27.90"], pyqExampleId: "45092113-e535-4717-99f4-dbd7cde83d8a" },
        ],
      },
      pyqExampleId: "1a2706ab-d0b2-4b61-b468-375a0637fc5f",
      selfCheckExample: {
        prompt: "A 20 Ω resistor carries a current of 0.5 A. What is the voltage across it?",
        steps: ["\\(V = IR\\).", "\\(0.5 \\times 20 = 10\\)."],
        answer: "10 V.",
      },
      practiceSet: [
        { prompt: "How much energy is one unit of electricity?", answer: "1 kWh" },
        { prompt: "Write the formula for two resistors in parallel.", answer: "\\(R = \\frac{R_1 R_2}{R_1 + R_2}\\)" },
      ],
      traps: [
        {
          title: "March has 31 days",
          body: "\\(0.3 \\times 31 = 9.3\\) units, so ₹27.90. Using 30 days gives the ₹27.00 option.",
        },
        {
          title: "Count the cell's own resistance",
          body: "With \\(E = I(R + r)\\), \\(10 + r = \\frac{12}{1.1} = 10.91\\), so \\(r = 0.91\\) Ω. The 10.9 Ω option is the whole \\(R + r\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsphel-materials",
      name: "Superconductors and magnetism",
      intuition:
        "Some materials lose all resistance when cold; some rocks are magnets by nature; the Earth's field dips into the ground.",
      definition:
        "- **Superconductors** (अतिवाहक): resistivity becomes **zero** below a critical temperature.\n" +
        "- **Lodestone**, \\(\\mathrm{Fe_3O_4}\\), is a **natural magnet**.\n" +
        "- The horizontal component of the Earth's field: \\(B_H = B\\cos\\delta\\), where \\(\\delta\\) is the angle of dip.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Resistivity zero below a critical temperature", "Superconductors"], pyqExampleId: "61517306-1621-4664-ad46-a4152107ac0b" },
          { cells: ["\\(B_H = 0.26\\) units, dip 60°: total field", "0.52 units"], pyqExampleId: "315a89de-c759-4f89-bfac-8267a351e21f" },
          { cells: ["A natural magnet", "Lodestone (\\(\\mathrm{Fe_3O_4}\\))"], pyqExampleId: "733c28ef-40b7-4989-a322-76fa78aae40f" },
        ],
      },
      pyqExampleId: "733c28ef-40b7-4989-a322-76fa78aae40f",
      selfCheckExample: {
        prompt: "A steel needle becomes a magnet after it is stroked with a bar magnet. Is it a natural or an artificial magnet?",
        steps: ["A natural magnet is found magnetised in nature, like lodestone.", "The needle was magnetised by people."],
        answer: "Artificial.",
      },
      practiceSet: [{ prompt: "What is the chemical formula of lodestone?", answer: "\\(\\mathrm{Fe_3O_4}\\)" }],
      traps: [
        {
          title: "Divide by the cosine",
          body: "\\(B = \\frac{B_H}{\\cos\\delta} = \\frac{0.26}{0.5} = 0.52\\). Multiplying instead gives the 0.13 option.",
        },
        {
          title: "Zero, not just low",
          body: "A good conductor has low resistivity. Only a **superconductor** has **zero** resistivity, and only below its critical temperature.",
        },
      ],
    },
  ],
};
