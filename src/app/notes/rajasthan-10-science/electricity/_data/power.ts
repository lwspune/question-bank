import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EL_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electric Power and Energy",
  title: "Electric Power, the Kilowatt Hour and the Electricity Bill",
  oneLineDefinition:
    "Electric power is the rate at which electrical energy is used, P = VI in watt; the energy sold to homes is counted in kilowatt hours, the units on the bill.",
  whyItMatters:
    "2 questions. A 2023 MCQ asked which quantity has the kWh as its unit (electric energy). The 2026 written numerical gave a refrigerator's power and daily hours and asked the cost of running it for a whole month at a given rate per kWh.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsel-watt-and-kwh",
      name: "Power in watt, energy in kilowatt hour",
      intuition:
        "Power tells you how fast an appliance eats energy, the way speed tells you how fast a bus covers distance. A geyser and a night lamp may both run for an hour, but the geyser uses far more energy because its power is far higher.",
      definition:
        "- **Electric power (P):** the rate at which electrical energy is used up. \\(P = VI\\).\n" +
        "- Using \\(V = IR\\), it can also be written \\(P = I^2R\\) or \\(P = \\frac{V^2}{R}\\).\n" +
        "- SI unit: the **watt (W)**. 1 W is the power of a device that carries 1 A at 1 V. 1 kW = 1000 W.\n" +
        "- **Energy = power × time.** The commercial unit of electrical energy is the **kilowatt hour (kWh)**, the energy used in one hour at a power of 1 kW. One kWh is one \"unit\" on the electricity bill.\n" +
        "- 1 kWh = 1000 W × 3600 s = \\(3.6 \\times 10^6\\) J.\n" +
        "- The kWh is a unit of **energy**, not of power. The watt is the unit of power.",
      formula: {
        label: "Power and the kilowatt hour",
        latex: "P = VI = I^2R = \\frac{V^2}{R} \\qquad 1\\ \\text{kWh} = 3.6 \\times 10^6\\ \\text{J}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power, in watt" },
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
        ],
      },
      authoredExample: {
        prompt: "A bulb on the 220 V mains draws 0.5 A. Find its power, and the energy it uses in 10 hours in kWh and in joule.",
        steps: [
          "\\(P = VI = 220 \\times 0.5 = 110\\) W = 0.11 kW.",
          "Energy = power × time = 0.11 kW × 10 h = 1.1 kWh.",
          "In joule: \\(1.1 \\times 3.6 \\times 10^6 = 3.96 \\times 10^6\\) J.",
        ],
        answer: "110 W; 1.1 kWh, which is \\(3.96 \\times 10^6\\) J",
      },
      selfCheckExample: {
        prompt: "An appliance of resistance 50 Ω is joined to the 220 V mains. Find its power.",
        steps: [
          "Use \\(P = \\frac{V^2}{R}\\).",
          "\\(P = \\frac{220^2}{50} = \\frac{48400}{50} = 968\\) W.",
        ],
        answer: "968 W",
      },
      practiceSet: [
        { prompt: "What is the SI unit of electric power?", answer: "The watt (W)" },
        { prompt: "How many joules make one kilowatt hour?", answer: "\\(3.6 \\times 10^6\\) J" },
        { prompt: "A heater carries 5 A on a 220 V line. Find its power.", answer: "1100 W", method: "\\(P = VI = 220 \\times 5\\)" },
      ],
      pyqExampleId: "b5d6bde8-babb-41f2-9549-8b52042101c3",
      traps: [
        {
          title: "kWh taken as a unit of power",
          body: "The \"kW\" in kWh makes it look like power, but kW × h is power × time, which is ENERGY. The watt and kilowatt are the units of power.",
        },
        {
          title: "Watt and kilowatt mixed in one sum",
          body: "Turn watt into kilowatt (divide by 1000) before multiplying by hours, or the energy comes out 1000 times too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsel-units-and-bill",
      name: "Working out the electricity bill",
      intuition:
        "The electricity board charges you like a shop that sells by weight: it counts the units you used and multiplies by the price of one unit. Your job is only to count the units correctly.",
      definition:
        "- **Step 1:** change the power into kilowatt (divide watt by 1000).\n" +
        "- **Step 2:** energy used in one day = power in kW × hours used each day, in kWh.\n" +
        "- **Step 3:** multiply by the number of days. Use the real days of the month: 30 for April, June, September and November; 31 for the other months except February.\n" +
        "- **Step 4:** cost = total kWh × rate per kWh.\n" +
        "- For several appliances, add their kWh before multiplying by the rate.",
      formula: {
        label: "Cost of electrical energy",
        latex: "\\text{Cost} = P\\,(\\text{kW}) \\times t\\,(\\text{h}) \\times \\text{days} \\times \\text{rate per kWh}",
      },
      authoredExample: {
        prompt: "An electric iron of 1200 W is used for 45 minutes every day. Find the cost of the energy it uses in the 31 days of July at ₹5 per kWh.",
        steps: [
          "Power: 1200 W = 1.2 kW. Time each day: 45 min = 0.75 h.",
          "Energy each day: \\(1.2 \\times 0.75 = 0.9\\) kWh.",
          "Energy in July: \\(0.9 \\times 31 = 27.9\\) kWh.",
          "Cost: \\(27.9 \\times 5 = 139.50\\). The cost is ₹139.50.",
        ],
        answer: "₹139.50",
      },
      selfCheckExample: {
        prompt: "Five 40 W bulbs are lit for 6 hours a day for one week. Find the energy used and its cost at ₹6 per kWh.",
        steps: [
          "Total power: \\(5 \\times 40 = 200\\) W = 0.2 kW.",
          "Energy each day: \\(0.2 \\times 6 = 1.2\\) kWh.",
          "Energy in a week: \\(1.2 \\times 7 = 8.4\\) kWh.",
          "Cost: \\(8.4 \\times 6 = 50.40\\), that is ₹50.40.",
        ],
        answer: "8.4 kWh, costing ₹50.40",
      },
      practiceSet: [
        { prompt: "A 1 kW heater runs for 5 hours. How many units of electricity does it use?", answer: "5 kWh (5 units)" },
        { prompt: "How many days do you take for a bill for the month of November?", answer: "30 days" },
        { prompt: "A 100 W fan runs 10 hours a day for 31 days. Find the energy used.", answer: "31 kWh", method: "\\(0.1 \\times 10 \\times 31\\)" },
      ],
      pyqExampleId: "3316db17-d3e7-4b32-8f62-bdd9223f6041",
      traps: [
        {
          title: "Forgetting the number of days",
          body: "A monthly bill needs the energy of ONE day multiplied by the days in that month. Stopping at one day's cost loses most of the marks.",
        },
        {
          title: "Using watt in place of kilowatt",
          body: "The rate is per kWh, so the power must be in kW. Multiplying a value in watt by hours gives watt hours, a thousand times the number of units.",
        },
      ],
    },
  ],
};
