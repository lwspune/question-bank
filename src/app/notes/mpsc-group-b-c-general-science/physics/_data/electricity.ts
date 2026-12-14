import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PH_ELECTRICITY_NOTE: SubtopicNote = {
  subtopicName: "Electricity and Magnetism",
  title: "Electricity and Magnetism",
  oneLineDefinition:
    "The units of electricity, the scientists behind them, resistors in series and parallel, heat from a current, the electricity bill, eddy currents and the solar cell.",
  whyItMatters:
    "Fourteen questions in the bank, five of them short calculations of heat, resistance or energy. Learn two formulas and the unit table and most of the page is done.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgphel-units",
      name: "Units and the scientists",
      intuition:
        "Each electrical quantity has its own unit, and most units are named after the scientist who studied it.",
      definition:
        "- **Potential difference**: volt. **Current**: ampere, that is coulomb per second. **Charge**: coulomb. **Resistance**: ohm. **Conductance**: mho.\n" +
        "- One unit on the electricity bill is **1 kWh = \\(36 \\times 10^5\\) J**.\n" +
        "- **C.V. Raman**: scattering of light. **Ohm**: resistance in a circuit. **Oersted**: magnetism from a current. **Faraday**: the electric motor.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Potential difference, current, charge, conductance", "Volt, ampere, coulomb, mho"], pyqExampleId: "7260ff33-ccab-486b-9f3b-671e104a70c1" },
          { cells: ["Gravity, current, velocity, resistance", "m/s², coulomb/s, m/s, ohm"], pyqExampleId: "5bc62337-5366-448f-b0a9-8b0fbf9b51c4" },
          { cells: ["Raman, Ohm, Oersted, Faraday", "Scattering, resistance, magnetism from current, motor"], pyqExampleId: "2aa274c2-a640-401f-bf17-7988efdd3f3c" },
          { cells: ["One kWh in joules", "\\(36 \\times 10^5\\) J"], pyqExampleId: "edd13743-c2d3-4cf7-a4a9-e7e8b0745ec0" },
        ],
      },
      pyqExampleId: "7260ff33-ccab-486b-9f3b-671e104a70c1",
      selfCheckExample: {
        prompt: "How many joules are 2 units on an electricity bill?",
        steps: ["One unit is 1 kWh, that is \\(1000 \\times 3600 = 3.6 \\times 10^6\\) J.", "Two units are \\(7.2 \\times 10^6\\) J."],
        answer: "\\(7.2 \\times 10^6\\) J.",
      },
      practiceSet: [
        { prompt: "What is the unit of conductance?", answer: "Mho" },
        { prompt: "Who showed that a current produces magnetism?", answer: "Hans Oersted" },
      ],
      traps: [
        {
          title: "Current is coulomb per second",
          body: "Ampere and **coulomb per second** are the same unit. Coulomb alone is the unit of charge.",
        },
        {
          title: "Oersted and Faraday are easy to swap",
          body: "**Oersted** found magnetism from a current; **Faraday** made the electric motor. The wrong options give Oersted the motor.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgphel-resistance-heat",
      name: "Resistance, heat and power",
      intuition:
        "Resistors add up in series and share the current in parallel, and a current through a resistance turns energy into heat at a rate set by \\(I^2R\\).",
      definition:
        "- **Series**: \\(R = R_1 + R_2\\). **Parallel**: \\(R = \\frac{R_1 R_2}{R_1 + R_2}\\).\n" +
        "- **Colour code**: the first two bands are digits and the third is the power of ten (orange 3, blue 6, yellow \\(10^4\\)); gold is a 5% tolerance.\n" +
        "- **Heat from a current**: \\(H = I^2 R t\\) joules; divide by 4.18 for calories.\n" +
        "- **Energy used** in kWh = watts \\(\\times\\) hours \\(\\div\\) 1000; the bill is units times the rate.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Series 45 Ω, parallel 10 Ω", "15 Ω and 30 Ω"], pyqExampleId: "95e43d77-33f2-4978-a7ec-ab910afb9127" },
          { cells: ["Orange, blue, yellow, gold", "\\(36 \\times 10^4\\) Ω"], pyqExampleId: "6f7dc997-5431-4c7d-a987-b7337c2f7373" },
          { cells: ["0.2 A through 100 Ω for 1 minute", "240 J"], pyqExampleId: "a1b56f8f-7f70-4ffe-bc6a-77016ce3bcc8" },
          { cells: ["0.3 A through 418 Ω for 1 minute", "540 cal"], pyqExampleId: "17ee7792-8156-41dd-86bf-383e38a0de0e" },
          { cells: ["100 W fan 10 h and two 50 W bulbs 5 h a day, 30 days at ₹5", "₹225"], pyqExampleId: "5285e908-6900-4c6b-8cb1-09ce9486c7c0" },
        ],
      },
      pyqExampleId: "a1b56f8f-7f70-4ffe-bc6a-77016ce3bcc8",
      selfCheckExample: {
        prompt: "A current of 2 A flows through a 5 Ω heater for 10 s. How much heat is produced?",
        steps: ["\\(H = I^2 R t\\).", "\\(H = 2^2 \\times 5 \\times 10 = 200\\) J."],
        answer: "200 J.",
      },
      practiceSet: [
        { prompt: "Two 10 Ω resistors are joined in parallel. What is the result?", answer: "5 Ω" },
        { prompt: "A 1000 W heater runs 2 hours. How many units does it use?", answer: "2 units" },
      ],
      traps: [
        {
          title: "Square the current",
          body: "Heat goes as **\\(I^2\\)**, so 0.2 A becomes 0.04, and one minute is **60 s**. The options 24, 2400 and 24000 J are the same digits with the point moved; only 240 J fits.",
        },
        {
          title: "The third band is a power of ten",
          body: "Yellow is the **multiplier \\(10^4\\)**, not a third digit. Options with \\(10^3\\) or a first digit 4 misread the bands.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgphel-devices",
      name: "Eddy currents and the solar cell",
      intuition:
        "A moving magnet stirs currents in nearby metal, and light falling on a junction can push a current out of it.",
      definition:
        "- **Eddy currents** (चक्राकार प्रवाह) in a metal disc turned by a magnet drive a vehicle's **speedometer**.\n" +
        "- A **solar cell** works on the **photovoltaic effect**: a **photovoltaic diode** turns light energy into electrical energy.\n" +
        "- A **photodiode** only detects light, and an **LED** turns electricity into light.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Used to know the speed of a vehicle", "Eddy currents"], pyqExampleId: "79c676c9-c21b-4448-bcb9-7f999ee235b7" },
          { cells: ["Working of a solar cell", "Photovoltaic effect"], pyqExampleId: "b0708812-a324-414a-9cef-b4455537afd6" },
          { cells: ["Device that turns light into electric energy", "Photovoltaic diode"], pyqExampleId: "27e661a0-147e-4427-bdd6-38ed5cff4dd7" },
        ],
      },
      pyqExampleId: "b0708812-a324-414a-9cef-b4455537afd6",
      selfCheckExample: {
        prompt: "Which device turns electric energy into light: a solar cell or an LED?",
        steps: ["A solar cell turns light into electricity.", "An LED does the reverse."],
        answer: "An LED.",
      },
      practiceSet: [{ prompt: "What drives a vehicle's speedometer?", answer: "Eddy currents" }],
      traps: [
        {
          title: "Photodiode is not the power source",
          body: "A **photodiode** only senses light, with the energy coming from a battery. The device that **produces** electric energy from light is the **photovoltaic diode**.",
        },
        {
          title: "Stark and Zeeman are spectral effects",
          body: "The Stark and Zeeman effects split spectral lines in electric and magnetic fields. A solar cell works on the **photovoltaic** effect.",
        },
      ],
    },
  ],
};
