import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EL_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electric Power and Energy",
  title: "Electric Power and Energy",
  oneLineDefinition:
    "Electric power is the rate at which electrical energy is used, P = VI = I²R = V²/R, measured in watts; energy is power times time, and the bill counts it in kilowatt hours, 1 kWh = 3.6 × 10⁶ J.",
  whyItMatters:
    "39 questions, twenty-eight of them from the board papers. Power was asked every year from 2022 to 2026: define it, find the current or resistance from a rating such as 220 V, 100 W, compare two lamps, and find the power at a different voltage. Energy in kWh and its cost are the other half.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsel-power",
      name: "Electric power and appliance ratings",
      intuition:
        "Power is how fast an appliance uses energy. A 2000 W heater gulps energy twenty times as fast as a 100 W bulb, which is why it needs a thicker cable and a bigger fuse.",
      definition:
        "- **Electric power** is the rate at which electrical energy is consumed: \\(P = \\dfrac{W}{t} = VI\\). With Ohm's law, \\(P = I^2R = \\dfrac{V^2}{R}\\). (IR² is not power.)\n" +
        "- SI unit: the **watt (W)**. **1 W** is the power consumed by a device that carries **1 A** at **1 V**: 1 W = 1 J/s. 1 kW = 1000 W.\n" +
        "- A **rating** such as 220 V, 100 W tells you the working current, \\(I = \\dfrac{P}{V}\\), and the resistance, \\(R = \\dfrac{V^2}{P}\\).\n" +
        "- At a **different voltage** the resistance stays the same, so \\(P' = \\dfrac{V'^2}{R}\\). A 220 V, 100 W bulb on 110 V uses a quarter: **25 W**.\n" +
        "- At the **same rated voltage**, \\(R \\propto \\dfrac{1}{P}\\): a 50 W lamp has **twice** the resistance of a 100 W lamp.\n" +
        "- In **parallel** on the mains each lamp draws its rated power, and the currents add; doubling the current through a resistor makes the power four times.",
      formula: {
        label: "Electric power",
        latex: "P = VI = I^2 R = \\dfrac{V^2}{R}, \\qquad I = \\dfrac{P}{V}, \\qquad R = \\dfrac{V^2}{P}",
      },
      authoredExample: {
        prompt: "Two lamps rated 100 W, 220 V and 40 W, 220 V are connected in parallel to a 220 V supply. Find the current drawn from the supply.",
        steps: [
          "Each lamp gets 220 V, so each uses its rated power.",
          "Total power \\(= 100 + 40 = 140\\) W.",
          "\\(I = \\dfrac{P}{V} = \\dfrac{140}{220} \\approx 0.64\\) A.",
        ],
        answer: "About 0.64 A",
      },
      selfCheckExample: {
        prompt: "An electric bulb is rated 220 V, 40 W. Find the resistance of its filament when it glows.",
        steps: [
          "\\(R = \\dfrac{V^2}{P} = \\dfrac{220 \\times 220}{40}\\).",
          "\\(R = 1210\\ \\Omega\\).",
        ],
        answer: "1210 Ω",
      },
      practiceSet: [
        { prompt: "A bulb on a 220 V supply draws 0.50 A. Find its power.", answer: "110 W" },
        { prompt: "A heater is rated 220 V, 11 A. Find the power it uses at 200 V.", answer: "2000 W (R = 20 Ω)" },
        { prompt: "Find the ratio of the resistances of lamps rated 50 W, 220 V and 100 W, 220 V.", answer: "2 : 1" },
        { prompt: "Which of I²R, IR², VI and V²/R does not represent power?", answer: "IR²" },
      ],
      pyqExampleId: "82019635-fd2e-4bd1-9035-2441b755803e",
      traps: [
        {
          title: "Keeping the rated power at a lower voltage",
          body: "The resistance is fixed, not the power: at half the voltage a lamp uses a quarter of its rated power.",
        },
        {
          title: "Higher wattage, higher resistance",
          body: "At the same rated voltage R = V²/P, so the 100 W lamp has the smaller resistance (board 2025 and 2026).",
        },
        {
          title: "A 100% rise in current gives 200% more power",
          body: "Power goes as I²: doubling I makes it four times, a 300% increase (board 2023).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsel-energy",
      name: "Electrical energy and the kilowatt hour",
      intuition:
        "The joule is far too small for a household bill, so the meter counts in units: one unit is what a 1000 W heater uses running for one hour.",
      definition:
        "- **Electrical energy** used = power × time: \\(E = Pt\\).\n" +
        "- The **commercial unit** is the **kilowatt hour (kWh)**, called **1 unit**: the energy used by a **1 kW** appliance in **1 hour**.\n" +
        "- \\(1\\ \\text{kWh} = 1000\\ \\text{W} \\times 3600\\ \\text{s} = 3.6 \\times 10^6\\) J.\n" +
        "- For a bill: energy in kWh = (power in kW) × (hours per day) × (days); cost = energy × rate per unit.\n" +
        "- To compare appliances, compare **power × time**, not power alone: a 250 W TV for 1 hour uses 250 W h, a 1200 W toaster for 10 minutes uses 200 W h.",
      formula: {
        label: "Energy and the commercial unit",
        latex: "E = P\\,t, \\qquad 1\\ \\text{kWh} = 3.6 \\times 10^{6}\\ \\text{J}",
      },
      authoredExample: {
        prompt: "A refrigerator rated 300 W runs 10 hours a day. Find the cost of running it for 30 days at ₹5.00 per kWh.",
        steps: [
          "Energy per day \\(= 0.3\\ \\text{kW} \\times 10\\ \\text{h} = 3\\) kWh.",
          "In 30 days: \\(3 \\times 30 = 90\\) kWh.",
          "Cost \\(= 90 \\times 5 = ₹450\\).",
        ],
        answer: "₹450",
      },
      selfCheckExample: {
        prompt: "An electric kettle of 1.5 kW is used for 3 hours. Find the energy in kWh and in joules.",
        steps: [
          "\\(E = 1.5 \\times 3 = 4.5\\) kWh.",
          "\\(4.5 \\times 3.6 \\times 10^6 = 1.62 \\times 10^7\\) J.",
        ],
        answer: "4.5 kWh = 1.62 × 10⁷ J",
      },
      practiceSet: [
        { prompt: "Define the commercial unit of electrical energy and express it in joules.", answer: "1 kWh, the energy a 1 kW appliance uses in 1 hour; 3.6 × 10⁶ J" },
        { prompt: "Which uses more energy: a 250 W TV for 1 hour or a 1200 W toaster for 10 minutes?", answer: "The TV (250 W h against 200 W h)" },
        { prompt: "A motor takes 5 A from 220 V. Find the energy used in 2 hours.", answer: "2.2 kWh (7.92 × 10⁶ J)" },
        { prompt: "Two 50 W bulbs run 6 hours a day for 30 days. How many units do they use?", answer: "18 kWh" },
      ],
      pyqExampleId: "65fb936c-cc9b-4e9b-82c0-41f807464524",
      traps: [
        {
          title: "Using watts and seconds for a bill",
          body: "For kWh, use kilowatts and hours: 400 W for 8 hours is 3.2 kWh, not 3200.",
        },
        {
          title: "1 kWh = 3600 J",
          body: "1 kWh is 1000 W × 3600 s = 3.6 × 10⁶ J.",
        },
      ],
    },
  ],
};
