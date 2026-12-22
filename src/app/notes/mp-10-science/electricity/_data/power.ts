import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_EL_POWER_NOTE: SubtopicNote = {
  subtopicName: "Electric Power and Energy",
  title: "Electric Power, the Watt and the Kilowatt Hour",
  oneLineDefinition:
    "Electric power is the rate at which electrical energy is used, P = VI, measured in watts; energy is power times time, and its commercial unit is the kilowatt hour.",
  whyItMatters:
    "5 questions, all from board papers of 2023 to 2026. A 2024 blank asks for the SI unit of power, 2023 asked how many watts make one horsepower, 2024 and 2025 asked for the commercial unit (the kilowatt hour), and 2026 asked for the power of a bulb from its voltage and current.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsel-power-watt",
      name: "Electric power and the watt",
      intuition:
        "Power tells how fast a device uses electrical energy. A 1000 W heater uses energy ten times as fast as a 100 W bulb, so it runs up the bill ten times as fast.",
      definition:
        "- **Electric power (P):** the rate at which electrical energy is used (consumed) in a circuit.\n" +
        "- \\(P = VI\\). Using Ohm's law it can also be written \\(P = I^2R\\) or \\(P = \\frac{V^2}{R}\\).\n" +
        "- SI unit: the **watt (W)**. One watt is the power used by a device that carries 1 A at a potential difference of 1 V: 1 W = 1 V × 1 A = 1 J/s.\n" +
        "- The watt is a small unit, so a bigger one is used in practice: **1 kilowatt (kW) = 1000 W**.\n" +
        "- An older unit of power is the **horsepower (hp)**: 1 hp = 746 W. MP Board 2023 asked it; the present NCERT book does not cover it, so learn just this one line.",
      formula: {
        label: "Electric power",
        latex: "P = V I = I^2 R = \\frac{V^2}{R}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power, in watt" },
          { symbol: "\\(V\\)", meaning: "potential difference, in volt" },
          { symbol: "\\(I\\)", meaning: "current, in ampere" },
          { symbol: "\\(R\\)", meaning: "resistance, in ohm" },
        ],
      },
      authoredExample: {
        prompt: "An electric kettle is rated 1150 W, 230 V. What current does it draw when it works at its rated voltage?",
        steps: [
          "Given: \\(P = 1150\\) W, \\(V = 230\\) V.",
          "Formula: \\(P = VI\\), so \\(I = \\frac{P}{V}\\).",
          "Substitution: \\(I = \\frac{1150}{230}\\).",
          "\\(I = 5\\) A.",
        ],
        answer: "5 ampere",
      },
      selfCheckExample: {
        prompt: "A lamp of resistance 240 Ω is joined to a 120 V supply. Find the power it uses.",
        steps: [
          "Given: \\(V = 120\\) V, \\(R = 240\\) Ω.",
          "Formula: \\(P = \\frac{V^2}{R}\\).",
          "\\(P = \\frac{120 \\times 120}{240} = \\frac{14400}{240} = 60\\) W.",
        ],
        answer: "60 watt",
      },
      practiceSet: [
        { prompt: "1 kW is equal to how many watts?", answer: "1000 W" },
        { prompt: "Write electric power in terms of current and resistance.", answer: "\\(P = I^2R\\)" },
        { prompt: "A water pump is rated 2 hp. What is its power in watts?", answer: "1492 W", method: "2 × 746 W" },
      ],
      pyqExampleId: "1a1eb986-0ba2-4a20-b7de-48cd8984dcab",
      traps: [
        {
          title: "Horsepower taken as 1000 W",
          body: "1 hp = 746 W. A thousand watts is one kilowatt, a different unit.",
        },
        {
          title: "V²R in place of V²/R",
          body: "Power is V squared divided by R. Multiplying V squared by R gives a wrong answer with wrong units.",
        },
        {
          title: "Answer with no unit",
          body: "A power answer ends with W (or kW). A bare number loses the unit mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsel-kilowatt-hour",
      name: "Electrical energy and the kilowatt hour",
      intuition:
        "The meter at home counts energy, not power. One unit on the bill is a 1000 W device running for one full hour.",
      definition:
        "- **Electrical energy used = power × time**, \\(E = P\\,t\\).\n" +
        "- SI unit of energy: the **joule (J)**. One watt used for one hour is one **watt hour (W h)**.\n" +
        "- **Commercial unit of electrical energy:** the **kilowatt hour (kW h)**, called one **unit**. 1 kW h = 1000 W × 3600 s = 3.6 × 10⁶ J.\n" +
        "- The kilowatt hour measures **energy**, not power; the bigger unit of power is the kilowatt. If a question says \"commercial unit of power\", write the kilowatt hour and add that it is a unit of energy.\n" +
        "- For units used: change watts to kilowatts (divide by 1000) and time to hours, then multiply.",
      formula: {
        label: "Energy and the kilowatt hour",
        latex: "E = P \\times t \\qquad 1\\ \\text{kW h} = 3.6 \\times 10^{6}\\ \\text{J}",
      },
      authoredExample: {
        prompt: "A 2 kW geyser runs for 45 minutes a day. How many units of electrical energy does it use in 20 days?",
        steps: [
          "Time each day: 45 minutes = 0.75 h.",
          "Energy each day: \\(2 \\times 0.75 = 1.5\\) kW h.",
          "In 20 days: \\(1.5 \\times 20 = 30\\) kW h.",
        ],
        answer: "30 units",
      },
      selfCheckExample: {
        prompt: "Express 5 kW h in joules.",
        steps: [
          "1 kW h \\(= 3.6 \\times 10^6\\) J.",
          "5 kW h \\(= 5 \\times 3.6 \\times 10^6\\) J.",
          "\\(= 1.8 \\times 10^7\\) J.",
        ],
        answer: "\\(1.8 \\times 10^7\\) joule",
      },
      practiceSet: [
        { prompt: "How many joules make one watt hour?", answer: "3600 J", method: "1 W × 3600 s" },
        { prompt: "Three 40 W bulbs glow for 5 hours a day for 30 days. How many units do they use?", answer: "18 units", method: "0.12 kW × 150 h" },
        { prompt: "Is the kilowatt hour a unit of power or of energy?", answer: "Energy" },
      ],
      pyqExampleId: "a17b958d-51c9-4c9a-87b0-422f0e415f9a",
      traps: [
        {
          title: "Kilowatt hour called a unit of power",
          body: "The kilowatt hour is power × time, so it measures energy. The units of power are the watt and the kilowatt.",
        },
        {
          title: "Minutes not changed to hours",
          body: "For kilowatt hours the time must be in hours: 30 minutes is 0.5 h, not 30.",
        },
        {
          title: "Watts not changed to kilowatts",
          body: "Divide watts by 1000 before multiplying by hours. 500 W for 4 h is 2 kW h, not 2000.",
        },
      ],
    },
  ],
};
