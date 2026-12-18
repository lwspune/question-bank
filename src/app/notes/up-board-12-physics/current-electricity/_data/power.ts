import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_CE_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electrical Energy and Power",
  title: "Electrical Energy and Power",
  oneLineDefinition:
    "Electric power is VI = I²R = V²/R, the kilowatt-hour is 3.6 × 10⁶ J, and resistors in parallel heat in the inverse ratio of their resistances.",
  whyItMatters:
    "4 questions, three of them two-markers from the 2024 paper: 1 kWh in joules (twice) and the units of electric power. The fourth (2026) asks the ratio of the heat produced in R and 2R joined in parallel.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppce-energy-units",
      name: "Electrical energy, power and their units",
      intuition:
        "A battery does work pushing charge through a potential difference: V joules for every coulomb. Power is how fast it does that work, V times the coulombs per second, which is VI. The electricity bill counts energy in a bigger unit, the kilowatt-hour.",
      definition:
        "- **Energy** given to a resistor in time t: \\(W = VIt\\). **Power:** \\(P = VI = I^2R = \\dfrac{V^2}{R}\\).\n" +
        "- **Unit of power:** watt (W) = J/s = V × A, the same in SI and MKS. Larger units: 1 kW = 1000 W; 1 horsepower = 746 W.\n" +
        "- **Kilowatt-hour** (kWh, the commercial \"unit\"): a unit of ENERGY, \\(1\\ \\text{kWh} = 1000\\ \\text{W} \\times 3600\\ \\text{s} = 3.6 \\times 10^6\\) J.\n" +
        "- **Joule heating:** \\(H = I^2Rt\\) joules, all the electrical energy turned into heat in a resistor.",
      formula: {
        label: "Power and the kilowatt-hour",
        latex: "P = VI = I^{2}R = \\frac{V^{2}}{R}, \\qquad 1\\ \\text{kWh} = 3.6 \\times 10^{6}\\ \\text{J}",
      },
      authoredExample: {
        prompt: "A 1500 W heater runs for 4 hours a day for 30 days. Find the energy used in kWh and in joules, and the cost at ₹6 per unit.",
        steps: [
          "Energy \\(= 1.5\\ \\text{kW} \\times 4 \\times 30\\ \\text{h} = 180\\) kWh.",
          "In joules: \\(180 \\times 3.6 \\times 10^6 = 6.48 \\times 10^8\\) J.",
          "Cost \\(= 180 \\times 6 = ₹1080\\).",
        ],
        answer: "180 kWh = 6.48 × 10⁸ J; ₹1080",
      },
      selfCheckExample: {
        prompt: "A lamp takes 0.5 A from a 220 V supply. Find its power.",
        steps: ["\\(P = VI = 220 \\times 0.5 = 110\\) W."],
        answer: "110 W",
      },
      practiceSet: [
        { prompt: "Kilowatt-hour is the unit of which quantity?", answer: "Energy" },
        { prompt: "How many watts make one horsepower?", answer: "746 W" },
      ],
      pyqExampleId: "41477e5d-d96b-4d6d-86f3-d2d039bdb3d9",
      traps: [
        {
          title: "kWh taken as a unit of power",
          body: "The kilowatt-hour is power × time, so it measures ENERGY. The kilowatt measures power.",
        },
        {
          title: "Hours left as hours",
          body: "To change kWh to joules use 1000 W and 3600 s: 3.6 × 10⁶ J. Using 60 instead of 3600 is a common slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppce-heating",
      name: "Heat in resistors in series and in parallel",
      intuition:
        "In series the current is the same, so the bigger resistor takes the bigger share of the heat. In parallel the voltage is the same, so the SMALLER resistor, carrying more current, heats more.",
      definition:
        "- **Series** (same I): \\(H = I^2Rt\\), so \\(H \\propto R\\).\n" +
        "- **Parallel** (same V): \\(H = \\dfrac{V^2t}{R}\\), so \\(H \\propto \\dfrac{1}{R}\\).\n" +
        "- **Rated appliances** (P at V): resistance \\(R = \\dfrac{V^2}{P}\\). The lower-power bulb has the higher resistance, so in series it glows brighter.",
      formula: {
        label: "Heat ratio in series and in parallel",
        latex: "\\text{series: } \\frac{H_1}{H_2} = \\frac{R_1}{R_2}, \\qquad \\text{parallel: } \\frac{H_1}{H_2} = \\frac{R_2}{R_1}",
      },
      authoredExample: {
        prompt: "Resistors of 3 Ω and 6 Ω are joined first in series and then in parallel across the same supply. Find the ratio of the heat produced in them in each case.",
        steps: [
          "Series, same current: \\(H_3 : H_6 = 3 : 6 = 1 : 2\\).",
          "Parallel, same voltage: \\(H_3 : H_6 = \\dfrac{1}{3} : \\dfrac{1}{6} = 2 : 1\\).",
        ],
        answer: "1 : 2 in series; 2 : 1 in parallel",
      },
      selfCheckExample: {
        prompt: "Find the resistance of a bulb rated 100 W, 220 V.",
        steps: ["\\(R = \\dfrac{V^2}{P} = \\dfrac{220^2}{100} = 484\\ \\Omega\\)."],
        answer: "484 Ω",
      },
      practiceSet: [
        { prompt: "In parallel, which resistor produces more heat: the larger or the smaller?", answer: "The smaller" },
        { prompt: "A 40 W and a 100 W bulb (both 220 V) are in series. Which glows brighter?", answer: "The 40 W bulb" },
      ],
      pyqExampleId: "c863ea4b-330d-4927-9a35-804464907604",
      traps: [
        {
          title: "Using I²R in parallel",
          body: "In parallel the currents differ, so use V²/R with the common V. I²R with one current gives the inverse ratio.",
        },
        {
          title: "Higher rating, brighter in series",
          body: "In series the HIGHER resistance (the lower-watt bulb) takes more power and glows brighter.",
        },
      ],
    },
  ],
};
