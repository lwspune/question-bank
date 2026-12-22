import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_SE_SPECIAL_NOTE: SubtopicNote = {
  subtopicName: "Special Purpose p-n Junction Diodes",
  title: "The Zener Diode as a Voltage Regulator",
  oneLineDefinition:
    "A Zener diode is a heavily doped p-n junction used in reverse breakdown, where its voltage stays at VZ over a wide range of current; with a series resistor RS and the load in parallel with it, it holds the load voltage steady while the input changes.",
  whyItMatters:
    "1 question, a long answer in the 2020 paper, set on the old RBSE syllabus: what a p-n junction diode is, and the circuit and working of the Zener diode as a voltage regulator. The present NCERT book no longer teaches the Zener diode, so give it less time than the rest of the chapter; 2023 asked only for its symbol, on the junction page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpse-zener",
      name: "Zener diode as a voltage regulator",
      intuition:
        "Think of an overflow pipe near the top of a water tank. However hard the tap runs, the level cannot climb above the pipe, because any extra water spills away through it. A Zener diode is that overflow: any extra input current flows through it, and the voltage across it stays fixed.",
      definition:
        "- **p-n junction diode:** a single crystal doped p-type on one side and n-type on the other, with a depletion layer at the junction. It conducts easily in forward bias and hardly at all in reverse bias.\n" +
        "- **Zener diode:** heavily doped on both sides, so its depletion layer is very thin. In reverse bias, at the **Zener voltage** \\(V_Z\\), the current rises sharply while the voltage stays almost constant (breakdown).\n" +
        "- **Circuit:** the unregulated dc input is joined through a series resistor \\(R_S\\) to the Zener, which is **reverse biased** (its n-side to the positive end). The load \\(R_L\\) is joined **in parallel** with the Zener, and the output is taken across \\(R_L\\).\n" +
        "- **Working:** if the input rises, the current through \\(R_S\\) and the Zener rises, the extra voltage drops across \\(R_S\\), and the output stays at \\(V_Z\\). If the input falls, the Zener current falls and the output again stays at \\(V_Z\\).\n" +
        "- The Zener works this way only while the input is above \\(V_Z\\).",
      formula: {
        label: "Currents in a Zener regulator",
        latex: "I_S = \\frac{V_{in} - V_Z}{R_S}, \\qquad I_L = \\frac{V_Z}{R_L}, \\qquad I_Z = I_S - I_L",
        symbols: [
          { symbol: "\\(I_S\\)", meaning: "current through the series resistor" },
          { symbol: "\\(I_L\\)", meaning: "current through the load" },
          { symbol: "\\(I_Z\\)", meaning: "current through the Zener diode" },
        ],
      },
      authoredExample: {
        prompt: "A 9 V Zener diode is used with a series resistor of 200 Ω and a load of 1.5 kΩ. The unregulated input is 15 V. Find the load voltage, the load current, the current through the series resistor and the Zener current.",
        steps: [
          "Given: \\(V_{in} = 15\\) V, \\(V_Z = 9\\) V, \\(R_S = 200\\ \\Omega\\), \\(R_L = 1500\\ \\Omega\\).",
          "Load voltage \\(= V_Z = 9\\) V.",
          "\\(I_L = \\dfrac{9}{1500} = 0.006\\) A \\(= 6\\) mA.",
          "\\(I_S = \\dfrac{15 - 9}{200} = \\dfrac{6}{200} = 0.03\\) A \\(= 30\\) mA.",
          "\\(I_Z = I_S - I_L = 30 - 6 = 24\\) mA.",
        ],
        answer: "9 V; 6 mA; 30 mA; 24 mA",
      },
      selfCheckExample: {
        prompt: "A 5.6 V Zener regulator is fed an input that changes from 10 V to 12 V. What is the output voltage across the load in each case?",
        steps: ["Both inputs are above \\(V_Z\\), so the Zener holds the load at its own voltage; the extra drops across the series resistor."],
        answer: "5.6 V both times",
      },
      practiceSet: [
        { prompt: "In which bias is a Zener diode used as a voltage regulator?", answer: "Reverse bias (at breakdown)" },
        { prompt: "How is the load connected with respect to the Zener diode?", answer: "In parallel with it" },
        { prompt: "Why is a Zener diode heavily doped?", answer: "So the depletion layer is very thin and even a small reverse voltage sets up a very strong field there, giving breakdown" },
      ],
      pyqExampleId: "c86cf7e4-93f7-4374-b84a-45bf81cbdb91",
      traps: [
        {
          title: "Zener drawn in forward bias",
          body: "In forward bias a Zener acts like an ordinary diode and regulates nothing. Join its n-side to the positive end of the supply so it is reverse biased.",
        },
        {
          title: "No series resistor",
          body: "Without \\(R_S\\) there is nowhere for the extra input voltage to drop, and the Zener current can grow until the diode is damaged. Draw \\(R_S\\) and say what it does.",
        },
      ],
    },
  ],
};
