import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EL_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electric Power and Energy",
  title: "Electric Power, Energy and the Electricity Bill",
  oneLineDefinition:
    "Electric power is the rate of using electrical energy, P = VI; the energy used is power times time, and the bill is counted in kilowatt hours, or units.",
  whyItMatters:
    "7 questions. Three are electricity-bill numericals: a fridge or bulbs running so many hours a day for so many days. The rest ask for the power formula in terms of V and R, the units of power and energy, and the current a bulb draws.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsel-power",
      name: "Electric power and its formulas",
      intuition:
        "Power is how fast energy is used. A 100 W bulb eats 100 joules every second. Because current, voltage and resistance are tied by Ohm's law, the same power can be written three ways.",
      definition:
        "- **Electric power (P):** the rate at which electrical energy is used, the work done per second.\n" +
        "- \\(P = VI\\). With \\(V = IR\\): \\(P = I^2R\\); with \\(I = \\frac{V}{R}\\): \\(P = \\frac{V^2}{R}\\).\n" +
        "- SI unit: the **watt (W)**; 1 W = 1 V × 1 A = 1 J/s. A larger unit is the kilowatt, 1 kW = 1000 W.\n" +
        "- Electrical **energy**: SI unit the **joule**; commercial unit the **kilowatt hour (kWh)**.\n" +
        "- A bulb marked 110 W, 220 V draws \\(I = \\frac{P}{V}\\) when joined to 220 V.",
      formula: {
        label: "Electric power",
        latex: "P = VI = I^2R = \\frac{V^2}{R}",
      },
      authoredExample: {
        prompt: "A bulb is rated 60 W, 240 V. Find the current it draws and its resistance.",
        steps: [
          "\\(I = \\frac{P}{V} = \\frac{60}{240} = 0.25\\) A.",
          "\\(R = \\frac{V^2}{P} = \\frac{240^2}{60} = \\frac{57600}{60}\\).",
          "\\(R = 960\\) Ω.",
        ],
        answer: "0.25 A; 960 Ω",
      },
      practiceSet: [
        { prompt: "Write electric power in terms of I and R.", answer: "P = I²R" },
        { prompt: "What is 1 watt in joules per second?", answer: "1 J/s" },
        { prompt: "Which of these is not a power formula: VI, I²R, V²R?", answer: "V²R" },
      ],
      pyqExampleId: "9bc16810-5d3f-4e70-9384-f52737848906",
      traps: [
        {
          title: "V²R in place of V²/R",
          body: "Power is V squared divided by R. V²R has the wrong units and appears in MCQs as the odd one out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsel-energy-cost",
      name: "Energy in kilowatt hours and the cost of electricity",
      intuition:
        "The electricity company counts energy in big chunks: one unit is a 1000 W appliance running for one hour. Turn watts into kilowatts, multiply by hours, and you have units to multiply by the rate.",
      definition:
        "- **Energy = power × time.** With power in kW and time in hours, energy comes out in **kWh**.\n" +
        "- **1 kWh = 1 unit** of electricity \\(= 1000\\ \\text{W} \\times 3600\\ \\text{s} = 3.6 \\times 10^6\\) J.\n" +
        "- **Method:** (1) total power in kW (divide watts by 1000; multiply by the number of appliances); (2) hours a day × days; (3) energy = kW × hours; (4) cost = units × rate.",
      formula: {
        label: "Energy and cost",
        latex: "E\\,(\\text{kWh}) = P\\,(\\text{kW}) \\times t\\,(\\text{h}) \\qquad 1\\ \\text{kWh} = 3.6 \\times 10^6\\ \\text{J}",
      },
      authoredExample: {
        prompt: "An electric heater of 1500 W runs 2 hours a day for 30 days. Find the cost at ₹ 8 per unit.",
        steps: [
          "\\(P = 1500\\) W \\(= 1.5\\) kW; time \\(= 2 \\times 30 = 60\\) h.",
          "Energy \\(= 1.5 \\times 60 = 90\\) kWh \\(= 90\\) units.",
          "Cost \\(= 90 \\times 8 = 720\\) rupees.",
        ],
        answer: "₹ 720",
      },
      practiceSet: [
        { prompt: "How many joules are there in 1 kWh?", answer: "\\(3.6 \\times 10^6\\) J" },
        { prompt: "A 100 W bulb burns for 10 hours. How many units does it use?", answer: "1 unit (1 kWh)" },
        { prompt: "What is the commercial unit of electrical energy?", answer: "The kilowatt hour" },
      ],
      pyqExampleId: "ea6878f3-cf85-48d2-809c-c39841ce0383",
      traps: [
        {
          title: "Watts multiplied straight by hours",
          body: "Convert watts to kilowatts first. 200 W for 10 h is 2 kWh, not 2000.",
        },
        {
          title: "Forgetting the number of appliances",
          body: "Four fans of 75 W each means 300 W in all. Multiply by the number before working out the energy.",
        },
      ],
    },
  ],
};
