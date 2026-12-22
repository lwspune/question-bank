import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_CE_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature Dependence of Resistivity",
  title: "Temperature Dependence of Resistivity",
  oneLineDefinition:
    "Heating raises the resistivity of a metal such as copper, nearly in a straight line over ordinary temperatures, but lowers the resistivity of a semiconductor; alloys like nichrome, manganin and constantan hardly change.",
  whyItMatters:
    "2 questions, both short Section A parts. 2023 set a blank on semiconductors (on heating their resistivity is decreased), and 2026 asked for the graph of resistivity against absolute temperature for copper. Know which way each material goes and why, and the shape of the copper graph.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpce-copper-rho-graph",
      name: "Resistivity of a metal and the copper graph",
      intuition:
        "A hotter metal lattice shakes harder, so its free electrons are knocked off course more often. Their drift is cut short sooner, and the metal resists more. Over everyday temperatures the rise is steady, so the graph is close to a straight line.",
      definition:
        "- Over a limited range of temperature, \\(\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]\\), where \\(\\rho_0\\) is the resistivity at a reference temperature \\(T_0\\).\n" +
        "- α is the **temperature coefficient of resistivity**; its dimension is (temperature)⁻¹. **For metals α is positive.**\n" +
        "- **The copper graph** (board one-mark answer): resistivity ρ on the vertical axis, absolute temperature T on the horizontal. Over a wide range it is a rising, nearly straight line.\n" +
        "- At temperatures much lower than 0 °C the graph bends away from the straight line, so the straight-line formula holds only near the reference temperature.\n" +
        "- The same form holds for resistance: \\(R_T = R_0[1 + \\alpha(T - T_0)]\\).",
      formula: {
        label: "Resistivity of a metal with temperature",
        latex: "\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]",
      },
      authoredExample: {
        prompt: "A metal has a resistivity of \\(1.70 \\times 10^{-8}\\ \\Omega\\,\\text{m}\\) at 20 °C, and its temperature coefficient of resistivity is \\(4.0 \\times 10^{-3}\\) per °C. Find its resistivity at 70 °C.",
        steps: [
          "Given: \\(\\rho_0 = 1.70 \\times 10^{-8}\\ \\Omega\\,\\text{m}\\), \\(T - T_0 = 50\\) °C, \\(\\alpha = 4.0 \\times 10^{-3}\\) per °C.",
          "Formula: \\(\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]\\).",
          "\\(\\alpha(T - T_0) = 4.0 \\times 10^{-3} \\times 50 = 0.2\\).",
          "\\(\\rho_T = 1.70 \\times 10^{-8} \\times 1.2 = 2.04 \\times 10^{-8}\\ \\Omega\\,\\text{m}\\).",
        ],
        answer: "\\(2.04 \\times 10^{-8}\\ \\Omega\\,\\text{m}\\)",
      },
      selfCheckExample: {
        prompt: "A coil has a resistance of 25 Ω at 20 °C and 30 Ω at 120 °C. Find the temperature coefficient of resistance of its metal.",
        steps: ["\\(\\alpha = \\dfrac{R_T - R_0}{R_0(T - T_0)} = \\dfrac{30 - 25}{25 \\times 100} = 2 \\times 10^{-3}\\) per °C."],
        answer: "\\(2 \\times 10^{-3}\\) per °C",
      },
      practiceSet: [
        { prompt: "What is the sign of the temperature coefficient of resistivity of copper?", answer: "Positive" },
        { prompt: "Over ordinary temperatures, what shape is the graph of resistivity against temperature for copper?", answer: "A rising, nearly straight line" },
        { prompt: "The resistivity of a metal rises by 12% when it is heated through 30 °C. Find α.", answer: "\\(4 \\times 10^{-3}\\) per °C" },
      ],
      pyqExampleId: "a2b77c84-ded4-430b-9e76-3eb2895a0350",
      traps: [
        {
          title: "Line drawn through the origin",
          body: "Copper keeps a resistivity of its own even when cold, so the line does not start from the origin. Label the axes ρ and T, and bend the line at the low-temperature end.",
        },
        {
          title: "Falling graph drawn for a metal",
          body: "A falling curve is the semiconductor graph. For copper, a metal, the graph rises with temperature.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpce-heating-by-material",
      name: "Heating and resistivity in different materials",
      intuition:
        "Resistivity has two controls: how many carriers there are, n, and how long each runs between collisions, τ. Heating always shortens τ. What decides the answer is whether heating also frees many more carriers.",
      definition:
        "- \\(\\rho = \\dfrac{m}{ne^2\\tau}\\): resistivity falls when n rises and rises when τ falls.\n" +
        "- **Metals:** n hardly changes with temperature, so the fall in τ wins and ρ **increases**.\n" +
        "- **Semiconductors and insulators:** heating frees many more carriers, and the rise in n more than makes up for the fall in τ, so ρ **decreases**. Their temperature coefficient is negative.\n" +
        "- **Nichrome, manganin, constantan:** very weak change with temperature, so they are used in wire-bound standard resistors.",
      table: {
        columns: ["Material", "Resistivity on heating", "Reason"],
        rows: [
          { cells: ["Metals (copper, silver)", "Increases", "τ falls while n stays almost the same"] },
          {
            cells: ["Semiconductors (silicon, germanium)", "Decreases", "Many more charge carriers are set free, so n rises"],
            noteAmber: "Board 2023 set this as a blank: on heating, the resistivity of semiconductors is decreased.",
            pyqExampleId: "8433a927-3e20-4201-850e-d36dd9315b62",
          },
          { cells: ["Insulators", "Decreases", "n rises with temperature, as in a semiconductor"] },
          { cells: ["Nichrome, manganin, constantan", "Changes very little", "A very weak dependence on temperature, useful for standard resistors"] },
        ],
      },
      practiceSet: [
        { prompt: "What happens to the relaxation time of the electrons in a metal when it is heated?", answer: "It decreases" },
        { prompt: "What is the sign of the temperature coefficient of resistivity of a semiconductor?", answer: "Negative" },
        { prompt: "Why are wire-bound standard resistors made of manganin?", answer: "Its resistivity changes very little with temperature" },
      ],
      pyqExampleId: "8433a927-3e20-4201-850e-d36dd9315b62",
      traps: [
        {
          title: "The metal answer given for a semiconductor",
          body: "Heating raises the resistivity of a metal but lowers that of a semiconductor. Read which material the blank names before you fill it.",
        },
        {
          title: "A reason with no n or τ",
          body: "'Because the temperature rises' is not a reason. Name the carriers: in a semiconductor n rises on heating; in a metal τ falls while n stays nearly fixed.",
        },
      ],
    },
  ],
};
