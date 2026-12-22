import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_CE_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature Dependence of Resistivity",
  title: "Temperature Dependence of Resistivity",
  oneLineDefinition:
    "Heating raises a metal's resistivity, almost in a straight line, because its electrons collide more often; it lowers a semiconductor's resistivity steeply, because many more charge carriers are set free.",
  whyItMatters:
    "2 questions, both 2-mark answers from 2026 and both with a graph. The March paper asked how the resistivity of a semiconductor changes on heating, with its graph; the April paper asked the graphs of resistivity against absolute temperature for copper and for silicon. Learn the two shapes and the one-line reason for each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapce-metal-heating",
      name: "Resistivity of a metal on heating, and its graph",
      intuition:
        "Resistivity ρ = m/(ne²τ) has two knobs: the number of carriers n and the time between collisions τ. In a metal n hardly changes with temperature. Heating makes the electrons move faster, so they collide more often, τ gets shorter, and ρ goes up.",
      definition:
        "- \\(\\rho = \\dfrac{m}{ne^2\\tau}\\): ρ depends inversely on n and on τ.\n" +
        "- **Metals:** on heating τ falls and n stays almost the same, so ρ **increases**.\n" +
        "- Over a limited range of temperature, \\(\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]\\), where α, the temperature coefficient of resistivity, is **positive** for metals. Its dimension is (temperature)⁻¹.\n" +
        "- **Graph for copper:** ρ on the vertical axis, absolute temperature T on the horizontal axis. It is nearly a straight line sloping upward over the usual range, and bends away from a straight line at temperatures far below 0 °C.\n" +
        "- **Alloys** such as nichrome, manganin and constantan change their resistivity very little with temperature, so they are used in wire-bound standard resistors.",
      formula: {
        label: "Resistivity of a metal with temperature",
        latex: "\\rho_T = \\rho_0[1 + \\alpha(T - T_0)], \\qquad R_T = R_0[1 + \\alpha(T - T_0)]",
      },
      authoredExample: {
        prompt: "A copper coil has a resistance of 20 Ω at 20 °C. The temperature coefficient of resistance of copper is \\(4.0 \\times 10^{-3}\\) per °C. Find its resistance at 70 °C.",
        steps: [
          "Given: \\(R_0 = 20\\ \\Omega\\) at \\(T_0 = 20\\) °C, T = 70 °C, \\(\\alpha = 4.0 \\times 10^{-3}\\) per °C.",
          "Formula: \\(R_T = R_0[1 + \\alpha(T - T_0)]\\).",
          "\\(R_T = 20[1 + 4.0 \\times 10^{-3} \\times 50] = 20 \\times 1.2\\).",
          "\\(R_T = 24\\ \\Omega\\).",
        ],
        answer: "24 Ω",
      },
      selfCheckExample: {
        prompt: "The resistivity of a metal rises from \\(2.0 \\times 10^{-8}\\) Ω m to \\(2.5 \\times 10^{-8}\\) Ω m when it is heated through 50 °C. Find its temperature coefficient of resistivity.",
        steps: ["\\(\\alpha = \\dfrac{\\rho_T - \\rho_0}{\\rho_0(T - T_0)} = \\dfrac{0.5 \\times 10^{-8}}{2.0 \\times 10^{-8} \\times 50} = 5 \\times 10^{-3}\\) per °C."],
        answer: "\\(5 \\times 10^{-3}\\) per °C",
      },
      practiceSet: [
        { prompt: "What is the sign of the temperature coefficient of resistivity of a metal?", answer: "Positive" },
        { prompt: "Name an alloy whose resistivity changes very little with temperature.", answer: "Nichrome (or manganin, or constantan)" },
        { prompt: "In a metal, which quantity in ρ = m/(ne²τ) changes on heating?", answer: "τ, which falls; n stays almost the same" },
      ],
      pyqExampleId: "deef568b-8a63-49cb-a086-a01a6dd99e8c",
      traps: [
        {
          title: "Graph without named axes",
          body: "The graph carries the marks. Name ρ on the vertical axis and T on the horizontal axis, or the examiner cannot tell a rising curve from a falling one.",
        },
        {
          title: "Copper and silicon drawn alike",
          body: "Copper's line rises gently, almost straight; silicon's curve starts high and falls steeply. Two rising lines, or two falling ones, lose a mark each.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapce-semiconductor-heating",
      name: "Why a semiconductor's resistivity falls on heating",
      intuition:
        "Heating shortens τ in a semiconductor too. But in a semiconductor heating also frees many more charge carriers, and that rise in n is far bigger than the fall in τ. More carriers win, so the resistivity drops.",
      definition:
        "- **Semiconductors and insulators:** n increases with temperature, and this more than makes up for the fall in τ, so ρ **decreases** as T rises.\n" +
        "- **Graph:** ρ on the vertical axis against T on the horizontal axis starts very high at low temperature and falls steeply, curving down as T rises.\n" +
        "- A 'how does it vary' answer needs three things: the word **decreases**, the **reason** (more carriers), and the **graph** with named axes.",
      table: {
        columns: ["Point", "Metal (copper)", "Semiconductor (silicon)"],
        rows: [
          {
            cells: ["Effect of heating on ρ", "Increases", "Decreases"],
            noteAmber: "Board 2026 (March) asked how a semiconductor's resistivity varies on heating, with a graph.",
            pyqExampleId: "31e4ea6b-2bb7-42c5-a66f-2a114ae50fc1",
          },
          { cells: ["Number of carriers n", "Almost unchanged", "Rises sharply"] },
          { cells: ["Relaxation time τ", "Falls", "Falls"] },
          { cells: ["Which change decides ρ", "The fall in τ", "The rise in n"] },
          { cells: ["Shape of the ρ-T graph", "Nearly a straight line, rising", "A curve falling steeply from a high value"] },
          { cells: ["Resistivity at room temperature", "Low, about 10⁻⁸ to 10⁻⁶ Ω m", "Between metals and insulators"] },
        ],
      },
      practiceSet: [
        { prompt: "True or false: heating a germanium crystal raises its resistivity.", answer: "False. Heating frees more charge carriers, so its resistivity falls." },
        { prompt: "In a semiconductor, which wins on heating: the rise in n or the fall in τ?", answer: "The rise in n" },
        { prompt: "Does heating lengthen or shorten the relaxation time in a semiconductor?", answer: "It shortens it, as in a metal" },
      ],
      pyqExampleId: "31e4ea6b-2bb7-42c5-a66f-2a114ae50fc1",
      traps: [
        {
          title: "The metal rule used for a semiconductor",
          body: "Heating raises a metal's resistivity but lowers a semiconductor's. Read which material the question names before you write 'increases'.",
        },
        {
          title: "Answer with no reason",
          body: "'It decreases because of temperature' earns little. Name the cause: heating sets free many more charge carriers, so n rises.",
        },
      ],
    },
  ],
};
