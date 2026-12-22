import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EL_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electric Power and Energy",
  title: "Electric Power, Energy Used and the Electricity Bill",
  oneLineDefinition:
    "Electric power is the rate of using electrical energy, P = VI = I²R = V²/R, in watts; energy used is power × time, and the bill counts it in kilowatt hours, called units.",
  whyItMatters:
    "2 questions. A 2024 numerical asked the cost of running a refrigerator for a month at a given rate per kilowatt hour. In 2026 two equal resistors were joined first in series and then in parallel to the same supply, and the power was asked in each case.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsel-power",
      name: "Electric power and its three forms",
      intuition:
        "Power says how fast a device uses energy. On the same supply, a smaller resistance lets more current flow, so it uses energy faster and takes more power.",
      definition:
        "- **Electric power (P):** the rate at which electrical energy is used or dissipated in a circuit.\n" +
        "- \\(P = VI\\). With Ohm's law this becomes \\(P = I^2R\\) or \\(P = \\frac{V^2}{R}\\).\n" +
        "- Pick the form that uses what is given: \\(\\frac{V^2}{R}\\) when the voltage is fixed, \\(I^2R\\) when the current is known.\n" +
        "- SI unit: the **watt (W)**. 1 W is the power used when 1 A flows at a potential difference of 1 V. 1 kilowatt (kW) = 1000 W.\n" +
        "- On the same supply, joining resistors in **parallel** lowers the total resistance, so the circuit takes **more power** than the same resistors in series.",
      formula: {
        label: "Electric power",
        latex: "P = VI = I^2 R = \\frac{V^2}{R}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power, in watt" },
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
        ],
      },
      authoredExample: {
        prompt: "A lamp marked 40 W, 200 V works at its marked voltage. Find the current through it and its resistance.",
        steps: [
          "Given: \\(P = 40\\) W, \\(V = 200\\) V.",
          "Current: \\(I = \\frac{P}{V} = \\frac{40}{200} = 0.2\\) A.",
          "Resistance: \\(R = \\frac{V}{I} = \\frac{200}{0.2} = 1000\\) Ω.",
          "Check: \\(\\frac{V^2}{P} = \\frac{40000}{40} = 1000\\) Ω.",
        ],
        answer: "0.2 A and 1000 Ω",
      },
      selfCheckExample: {
        prompt: "A heater coil of resistance 55 Ω is joined to a 220 V supply. Find the power it uses.",
        steps: [
          "Given: \\(V = 220\\) V, \\(R = 55\\) Ω.",
          "Formula: \\(P = \\frac{V^2}{R}\\).",
          "\\(P = \\frac{48400}{55} = 880\\) W.",
        ],
        answer: "880 watt",
      },
      practiceSet: [
        { prompt: "A current of 5 A flows through an 8 Ω resistor. Find the power.", answer: "200 W", method: "P = I²R = 25 × 8" },
        { prompt: "On the same supply, which uses more power: a 100 Ω coil or a 50 Ω coil?", answer: "The 50 Ω coil, because P = V²/R is larger for smaller R" },
        { prompt: "Fill in the blank: 1 watt = 1 volt × 1 ________.", answer: "ampere" },
      ],
      pyqExampleId: "078797f0-37e7-433f-9790-b8f6732d7962",
      traps: [
        {
          title: "Series taken to give more power",
          body: "On a fixed voltage the larger resistance takes less power. Series has the larger total resistance, so it gives the smaller power.",
        },
        {
          title: "I²R used before finding I",
          body: "When only V and R are given, use V²/R directly, or find I = V/R first. Do not guess the current.",
        },
        {
          title: "Power written without its unit",
          body: "Every power answer ends with W or kW. A bare number loses the unit mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsel-kilowatt-hour",
      name: "Energy used, the kilowatt hour and the bill",
      intuition:
        "The meter at home counts energy, not power. A 1 kW device running for one hour uses one unit, and the bill is the units multiplied by the rate per unit.",
      definition:
        "- **Electrical energy used = power × time**, \\(E = P\\,t\\).\n" +
        "- One **watt hour (W h)** is the energy used when 1 W runs for 1 hour.\n" +
        "- The **commercial unit** of electrical energy is the **kilowatt hour (kW h)**, called one **unit**: 1 kW h = 1000 W × 3600 s = 3.6 × 10⁶ J.\n" +
        "- Steps for a bill: change watts to kilowatts, time to hours, find the units for one day, multiply by the number of days, then multiply by the rate.",
      formula: {
        label: "Energy and cost",
        latex: "E = P \\times t \\qquad \\text{Cost} = E\\ (\\text{kW h}) \\times \\text{rate per unit}",
        symbols: [
          { symbol: "\\(E\\)", meaning: "energy used, in kilowatt hour" },
          { symbol: "\\(P\\)", meaning: "power, in kilowatt" },
          { symbol: "\\(t\\)", meaning: "time, in hour" },
        ],
      },
      authoredExample: {
        prompt: "A 1.5 kW geyser runs for 40 minutes every day. Find the cost of the energy it uses in 20 days at Rs 8 per kW h.",
        steps: [
          "Time each day: 40 minutes \\(= \\frac{40}{60} = \\frac{2}{3}\\) h.",
          "Energy each day: \\(1.5 \\times \\frac{2}{3} = 1\\) kW h.",
          "Energy in 20 days: \\(1 \\times 20 = 20\\) kW h.",
          "Cost: \\(20 \\times 8 = \\text{Rs } 160\\).",
        ],
        answer: "Rs 160",
      },
      selfCheckExample: {
        prompt: "Five 20 W LED tubes glow for 4 hours a day. How many units do they use in 10 days?",
        steps: [
          "Total power: \\(5 \\times 20 = 100\\) W \\(= 0.1\\) kW.",
          "Each day: \\(0.1 \\times 4 = 0.4\\) kW h.",
          "In 10 days: \\(0.4 \\times 10 = 4\\) kW h.",
        ],
        answer: "4 units",
      },
      practiceSet: [
        { prompt: "Express 2.5 kW h in joules.", answer: "\\(9 \\times 10^6\\) J", method: "2.5 × 3.6 × 10⁶" },
        { prompt: "A 2 kW air conditioner runs for 4 hours. How many units does it use?", answer: "8 units" },
        { prompt: "Name the commercial unit of electrical energy.", answer: "The kilowatt hour (kW h)" },
      ],
      pyqExampleId: "88805f15-2f9a-4760-a869-6ba4e0f280fb",
      traps: [
        {
          title: "Watts not changed to kilowatts",
          body: "Divide the power in watts by 1000 before you multiply by hours. Otherwise the answer is in watt hours and the cost comes out a thousand times too large.",
        },
        {
          title: "Kilowatt hour called a unit of power",
          body: "The kilowatt hour is power × time, so it measures energy. Power is measured in watts and kilowatts.",
        },
        {
          title: "Days left out",
          body: "Find the units for one day first, then multiply by the number of days the question gives. Missing this step gives the cost of one day only.",
        },
      ],
    },
  ],
};
