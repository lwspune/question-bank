import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_EE_POWER_NOTE: SubtopicNote = {
  subtopicName: "Energy Transfer and Electric Power",
  title: "Energy Transfer, Electric Power and the Unit of Electricity",
  oneLineDefinition:
    "A cell gives energy to the charge flowing through a circuit; the energy given per second is the electric power P = V × I, measured in watt, and the energy used is measured in practice in kilowatt hour (1 unit).",
  whyItMatters:
    "8 questions, four of them from the 2016 board paper, which asked to define 1 volt and electric power, which quantity stays the same in a series circuit, and the formula for resistors in series. The four textbook items are the current drawn by two bulbs in parallel, which appliance spends more energy, a month's electricity bill and why the kWh is used instead of the joule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss1-ee-watt",
      name: "Electric power and its unit, the watt",
      intuition:
        "A cell pushes charge through a resistor, and on the way the charge does work. How fast that work is done is the power. A bulb that does more work every second glows brighter and has a bigger wattage.",
      definition:
        "- If a charge Q flows from A to B, work \\(V_{AB}Q\\) is done on it. The **cell** is the source of this energy, and the resistor turns it into **heat**.\n" +
        "- **Potential difference:** it is **1 volt** between two points when **1 joule** of work is done in moving **1 coulomb** of charge from one point to the other: \\(1\\ \\text{V} = \\dfrac{1\\ \\text{J}}{1\\ \\text{C}}\\).\n" +
        "- **Electric power** is the electrical energy given (work done) per unit time: \\(P = \\dfrac{V_{AB}Q}{t}\\). Since \\(\\dfrac{Q}{t} = I\\), \\(P = V_{AB} \\times I\\).\n" +
        "- **Unit:** \\(1\\ \\text{V} \\times 1\\ \\text{A} = \\dfrac{1\\ \\text{J}}{1\\ \\text{C}} \\times \\dfrac{1\\ \\text{C}}{1\\ \\text{s}} = 1\\ \\text{J/s} = 1\\) **watt (W)**.\n" +
        "- 1 W is a very small unit, so in practice **1 kW = 1000 W** is used.\n" +
        "- Appliances joined **in parallel** each get the full 220 V, so the current in the main wire is \\(I = \\dfrac{P_1 + P_2}{V}\\).",
      formula: {
        label: "Electric power",
        latex: "P = \\dfrac{W}{t} = V \\times I",
        symbols: [
          { symbol: "\\(P\\)", meaning: "electric power in watt" },
          { symbol: "\\(V\\)", meaning: "potential difference in volt" },
          { symbol: "\\(I\\)", meaning: "current in ampere" },
        ],
      },
      authoredExample: {
        prompt: "A mixer works on a 220 V supply and draws a current of 2 A. Find its power.",
        steps: [
          "Given: \\(V = 220\\ \\text{V}\\), \\(I = 2\\ \\text{A}\\).",
          "Formula: \\(P = V \\times I\\).",
          "Substitution: \\(P = 220\\ \\text{V} \\times 2\\ \\text{A}\\).",
          "\\(P = 440\\ \\text{W}\\).",
        ],
        answer: "440 W",
      },
      selfCheckExample: {
        prompt: "60 J of work is done in moving a charge of 12 C from one point to another. Find the potential difference between the points.",
        steps: [
          "Given: \\(W = 60\\ \\text{J}\\), \\(Q = 12\\ \\text{C}\\).",
          "Formula: \\(V = \\dfrac{W}{Q}\\).",
          "\\(V = \\dfrac{60}{12} = 5\\ \\text{V}\\).",
        ],
        answer: "5 V",
      },
      practiceSet: [
        { prompt: "A bulb of 60 W works on 220 V. How much current does it draw?", answer: "\\(I = \\dfrac{60}{220} = 0.27\\ \\text{A}\\)" },
        { prompt: "Two bulbs of 40 W and 60 W are joined in parallel on 220 V. Find the current in the main wire.", answer: "\\(I = \\dfrac{40 + 60}{220} = 0.45\\ \\text{A}\\)" },
        { prompt: "Show that 1 volt × 1 ampere is 1 watt.", answer: "\\(1\\ \\text{V} \\times 1\\ \\text{A} = 1\\ \\text{J/C} \\times 1\\ \\text{C/s} = 1\\ \\text{J/s} = 1\\ \\text{W}\\)" },
      ],
      pyqExampleId: "bc6fe6fa-7375-4267-847c-9c2e3477efb1",
      traps: [
        {
          title: "Defining power as work",
          body: "Power is work done per unit time, not the work itself. Write \\(P = \\dfrac{W}{t}\\) with the unit watt.",
        },
        {
          title: "Defining 1 volt without the charge",
          body: "1 volt needs both parts: 1 joule of work for 1 coulomb of charge. Leaving out the coulomb loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ee-kwh",
      name: "Electrical energy in kWh and the electricity bill",
      intuition:
        "The electricity bill does not count how strong your appliances are, it counts how much energy they used. A small fan left on all night can use more energy than a big heater switched on for a few minutes.",
      definition:
        "- Electrical energy used = **power × time**: \\(E = P \\times t\\).\n" +
        "- If 1 kW of power is used for 1 hour, the energy used is **1 kWh** (kilowatt hour).\n" +
        "- \\(1\\ \\text{kWh} = 1000\\ \\text{W} \\times 3600\\ \\text{s} = 3.6 \\times 10^6\\ \\text{J}\\). The joule is far too small for the energy a home uses, so **kWh** is used in practice.\n" +
        "- When 1 kWh of electrical energy is used, it is called **1 unit** of energy. The electricity bill shows the usage in units.\n" +
        "- Steps for a bill: change W to kW and minutes to hours, find kWh for one day, multiply by the number of days, then by the rate per unit.",
      formula: {
        label: "Energy and cost",
        latex: "E\\,(\\text{kWh}) = P\\,(\\text{kW}) \\times t\\,(\\text{h}), \\qquad \\text{cost} = \\text{units} \\times \\text{rate}",
      },
      authoredExample: {
        prompt: "A 2000 W geyser is used for 1.5 hours every day. Find the cost of the energy it uses in a month of 31 days at Rs 6 per unit.",
        steps: [
          "Given: \\(P = 2000\\ \\text{W} = 2\\ \\text{kW}\\), \\(t = 1.5\\ \\text{h}\\) a day, 31 days, rate Rs 6 per unit.",
          "Energy in one day: \\(E = 2 \\times 1.5 = 3\\ \\text{kWh} = 3\\) units.",
          "Energy in 31 days: \\(3 \\times 31 = 93\\) units.",
          "Cost: \\(93 \\times 6 = \\text{Rs}\\ 558\\).",
        ],
        answer: "Rs 558",
      },
      selfCheckExample: {
        prompt: "Which uses more electrical energy: a 100 W bulb kept on for 4 hours, or a 1000 W iron used for 24 minutes?",
        steps: [
          "Bulb: \\(E = 100 \\times 4 = 400\\ \\text{Wh}\\).",
          "Iron: \\(t = 24\\ \\text{min} = 0.4\\ \\text{h}\\), so \\(E = 1000 \\times 0.4 = 400\\ \\text{Wh}\\).",
          "Both are 400 Wh.",
        ],
        answer: "Both use the same energy, 400 Wh (0.4 unit)",
      },
      practiceSet: [
        { prompt: "Express 2 kWh in joule.", answer: "\\(2 \\times 3.6 \\times 10^6 = 7.2 \\times 10^6\\ \\text{J}\\)" },
        { prompt: "A 1500 W heater runs for 4 hours. How many units of electricity does it use?", answer: "\\(1.5\\ \\text{kW} \\times 4\\ \\text{h} = 6\\) units" },
        { prompt: "What is meant by 1 unit of electricity?", answer: "1 kWh of electrical energy, that is \\(3.6 \\times 10^6\\ \\text{J}\\)" },
      ],
      pyqExampleId: "76403993-3d0f-49ca-9f32-b731416c126e",
      traps: [
        {
          title: "Multiplying watts by minutes",
          body: "Units are kWh, so change the power to kW and the time to hours before you multiply. 20 minutes is \\(\\dfrac{1}{3}\\) h, not 0.2 h.",
        },
        {
          title: "Comparing power instead of energy",
          body: "An appliance of higher wattage does not always use more energy. Energy depends on power and time together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ee-series",
      name: "Resistors in series (asked only in 2016)",
      intuition:
        "Resistors joined end to end form one path, so the same charge has to pass through each of them in turn. The current is the same everywhere, and the potential difference is shared out among the resistors.",
      definition:
        "- The 2016 paper asked which quantity stays constant in a series circuit and the formula for resistors in series. The present Class 10 book does not teach this, so give it little time.\n" +
        "- In **series**, the **same current** flows through every resistor.\n" +
        "- The total potential difference is shared: \\(V = V_1 + V_2 + V_3\\). With Ohm's law \\(V = IR\\): \\(IR_s = IR_1 + IR_2 + IR_3\\), so \\(R_s = R_1 + R_2 + R_3\\).\n" +
        "- The effective resistance is **greater than** each resistance in the combination.",
      formula: {
        label: "Resistors in series",
        latex: "R_s = R_1 + R_2 + R_3 + \\cdots + R_n",
      },
      authoredExample: {
        prompt: "Resistors of 2 Ω, 3 Ω and 5 Ω are joined in series across 10 V. Find the effective resistance and the current.",
        steps: [
          "Given: \\(R_1 = 2\\ \\Omega\\), \\(R_2 = 3\\ \\Omega\\), \\(R_3 = 5\\ \\Omega\\), \\(V = 10\\ \\text{V}\\).",
          "Formula: \\(R_s = R_1 + R_2 + R_3\\), \\(I = \\dfrac{V}{R_s}\\).",
          "\\(R_s = 2 + 3 + 5 = 10\\ \\Omega\\).",
          "\\(I = \\dfrac{10\\ \\text{V}}{10\\ \\Omega} = 1\\ \\text{A}\\).",
        ],
        answer: "10 Ω and 1 A",
      },
      selfCheckExample: {
        prompt: "A 4 Ω and a 6 Ω resistor are joined in series across 5 V. Find the potential difference across the 4 Ω resistor.",
        steps: [
          "\\(R_s = 4 + 6 = 10\\ \\Omega\\), so \\(I = \\dfrac{5}{10} = 0.5\\ \\text{A}\\).",
          "\\(V_1 = IR_1 = 0.5 \\times 4 = 2\\ \\text{V}\\).",
        ],
        answer: "2 V",
      },
      practiceSet: [
        { prompt: "Is the effective resistance of resistors in series more or less than the largest of them?", answer: "More, because it is their sum" },
        { prompt: "Write the effective resistance of n resistors joined in series.", answer: "\\(R_s = R_1 + R_2 + \\cdots + R_n\\)" },
      ],
      pyqExampleId: "4d87d23b-91d6-4d84-bba3-74ddd67f4138",
      traps: [
        {
          title: "Saying the voltage stays the same in series",
          body: "In series the current is the same through every resistor; the potential difference is divided among them.",
        },
      ],
    },
  ],
};
