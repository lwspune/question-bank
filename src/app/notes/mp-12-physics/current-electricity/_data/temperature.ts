import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_CE_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature Dependence of Resistivity",
  title: "Temperature Dependence of Resistivity",
  oneLineDefinition:
    "On heating, a metal's resistivity rises because its electrons collide more often, while a semiconductor's resistivity falls because many more charge carriers are set free; alloys such as nichrome, manganin and constantan change very little.",
  whyItMatters:
    "2 questions, both one-mark parts. 2023 asked in one sentence how temperature changes the drift velocity: it falls, because the relaxation time falls. 2024 set a true or false that said the resistivity of semiconductors increases with temperature. It is false, and a student should be able to say why: heating sets free more charge carriers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppce-heating-resistivity",
      name: "Metals and semiconductors on heating",
      intuition:
        "The resistivity ρ = m/(ne²τ) has two knobs: the number of carriers n and the time between collisions τ. Heating always shortens τ. In a metal n hardly changes, so only τ moves and ρ goes up. In a semiconductor heating raises n a great deal, and that wins, so ρ goes down.",
      definition:
        "- \\(\\rho = \\dfrac{m}{ne^2\\tau}\\): resistivity depends inversely on the number of free electrons per unit volume n and on the relaxation time τ.\n" +
        "- Heating raises the average speed of the electrons, so they collide more often and τ falls. So at a fixed field the **drift velocity** \\(v_d = \\dfrac{eE\\tau}{m}\\) also **falls** on heating.\n" +
        "- **Metals:** n hardly changes with temperature, so the fall in τ makes ρ **increase**. Over a limited range \\(\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]\\), and α, the temperature coefficient of resistivity, is **positive**.\n" +
        "- **Semiconductors and insulators:** n increases with temperature, more than making up for the fall in τ, so ρ **decreases**.\n" +
        "- **Nichrome, manganin and constantan** change their resistivity very little with temperature, so they are used in wire-bound standard resistors.\n" +
        "- The dimension of α is (temperature)⁻¹.",
      formula: {
        label: "Resistivity of a metal with temperature",
        latex: "\\rho_T = \\rho_0[1 + \\alpha(T - T_0)], \\qquad \\rho = \\frac{m}{ne^2\\tau}",
      },
      authoredExample: {
        prompt: "A metal wire has a resistance of 8 Ω at 0 °C, and the temperature coefficient of resistance of the metal is \\(3.9 \\times 10^{-3}\\) per °C. Find its resistance at 100 °C.",
        steps: [
          "Given: \\(R_0\\) = 8 Ω, \\(T - T_0\\) = 100 °C, \\(\\alpha = 3.9 \\times 10^{-3}\\) per °C.",
          "Formula: \\(R_T = R_0[1 + \\alpha(T - T_0)]\\).",
          "\\(R_T = 8[1 + 3.9 \\times 10^{-3} \\times 100] = 8 \\times 1.39\\).",
          "\\(R_T = 11.12\\ \\Omega\\).",
        ],
        answer: "11.12 Ω",
      },
      selfCheckExample: {
        prompt: "A coil's resistance rises from 40 Ω at 10 °C to 46 Ω at 60 °C. Find the temperature coefficient of resistance of its metal.",
        steps: ["\\(\\alpha = \\dfrac{R_T - R_0}{R_0(T - T_0)} = \\dfrac{46 - 40}{40 \\times 50} = 3 \\times 10^{-3}\\) per °C."],
        answer: "\\(3 \\times 10^{-3}\\) per °C",
      },
      practiceSet: [
        { prompt: "What is the sign of the temperature coefficient of resistivity of a metal?", answer: "Positive" },
        { prompt: "Why are standard resistors made of manganin or constantan?", answer: "Their resistivity changes very little with temperature" },
        { prompt: "True or false: the resistivity of a metal decreases on heating.", answer: "False. It increases, because the relaxation time falls while n stays almost the same." },
      ],
      pyqExampleId: "3781a0c9-cc72-4398-9bb9-71993e1ee068",
      traps: [
        {
          title: "The metal rule used for a semiconductor",
          body: "Heating raises a metal's resistivity but lowers a semiconductor's. Check which material a true-or-false line names before you mark it.",
        },
        {
          title: "No reason with the answer",
          body: "To say WHY, name n and τ: in a semiconductor n rises on heating; in a metal τ falls while n stays almost the same. 'Because of temperature' earns nothing.",
        },
      ],
    },
  ],
};
