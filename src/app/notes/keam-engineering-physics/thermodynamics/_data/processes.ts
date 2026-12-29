import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_TD_PROCESSES_NOTE: SubtopicNote = {
  subtopicName: "Thermodynamic Processes",
  title: "Thermodynamic Processes",
  oneLineDefinition:
    "Which quantity is constant or zero in each process, and pressure and volume in an adiabatic change.",
  whyItMatters:
    "16 questions: 3 from KEAM Pharmacy and 13 from KEAM Engineering (5 from 2024). Write what is zero: heat, work or change of internal energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keptd-types",
      name: "The four basic processes",
      intuition:
        "Each process keeps one thing fixed. Put this into the first law and one term disappears.",
      definition:
        "- Isochoric: \\(V\\) fixed, \\(W=0\\), all the heat raises \\(U\\) and the temperature.\n" +
        "- Isobaric: \\(P\\) fixed, \\(W=P\\Delta V\\).\n" +
        "- Isothermal: \\(T\\) fixed, \\(\\Delta U=0\\) for an ideal gas, so \\(Q=W\\).\n" +
        "- Adiabatic: \\(Q=0\\), so \\(W=-\\Delta U\\).\n" +
        "- Work done by a gas \\(=\\) area under the P-V curve.\n" +
        "- A system at constant temperature that takes \\(Q_1\\) and gives out \\(Q_2\\) does the work \\(Q_1-Q_2\\).",
      visualizationSlug: "ht-pv-process-diagram",
      formula: {
        label: "First law",
        latex: "\\Delta Q=\\Delta U+P\\,\\Delta V",
      },
      authoredExample: {
        prompt: "Three moles of a gas are heated from 10 °C to 60 °C in a closed rigid vessel. Write the heat and the work in terms of \\(C_V\\).",
        steps: [
          "\\(\\Delta T=50\\) K and \\(W=0\\).",
          "\\(Q=nC_V\\Delta T\\).",
        ],
        answer: "\\(Q=150C_V\\) and \\(W=0\\)",
      },
      selfCheckExample: {
        prompt: "An ideal gas takes 500 J in an isothermal expansion. How much work does it do?",
        steps: [
          "\\(\\Delta U=0\\).",
        ],
        answer: "500 J",
      },
      practiceSet: [
        { prompt: "Work done in an isochoric process?", answer: "zero" },
        { prompt: "Heat exchanged in an adiabatic process?", answer: "zero" },
        { prompt: "Gas expands by 2 litres at 10⁵ Pa: work?", answer: "200 J" },
        { prompt: "Heat becomes only work: process?", answer: "isothermal expansion" },
      ],
      pyqExampleId: "998842d4-230a-4c2d-8fb7-c3b8b9020f54",
      traps: [
        {
          title: "Adiabatic and heat",
          body: "\"Adiabatic: heat exchange\" is the standard false pair. The temperature may change, but no heat passes.",
        },
        {
          title: "Only is a strong word",
          body: "At constant volume both the internal energy and the temperature rise. An option that names only one of them is not complete.",
        },
        {
          title: "Isothermal does not mean no heat",
          body: "Heat does flow in an isothermal process. It keeps the temperature constant while the gas works.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keptd-adiabatic",
      name: "Adiabatic change and free expansion",
      intuition:
        "A sudden change gives no time for heat to pass, so it is adiabatic. When the gas is compressed, the work done on it makes it hot.",
      definition:
        "- \\(PV^\\gamma\\), \\(TV^{\\gamma-1}\\) and \\(P^{1-\\gamma}T^\\gamma\\) are constant.\n" +
        "- \\(\\gamma\\): monoatomic \\(\\dfrac53\\), diatomic \\(\\dfrac75\\).\n" +
        "- Compression: \\(P\\), \\(T\\) and \\(U\\) rise. Expansion: they fall.\n" +
        "- Slope of an adiabatic curve \\(=\\gamma\\times\\) slope of the isothermal at the same point, so it is steeper.\n" +
        "- Free expansion into vacuum: \\(Q=0\\), \\(W=0\\), and \\(T\\) of an ideal gas is unchanged.\n" +
        "- With \\(\\gamma=1\\) the equation becomes \\(PV=\\) constant, an isothermal process.\n" +
        "- From \\(P\\propto T^n\\): \\(\\dfrac{\\gamma}{\\gamma-1}=n\\).",
      formula: {
        label: "Adiabatic law",
        latex: "P_2=P_1\\left(\\dfrac{V_1}{V_2}\\right)^\\gamma",
      },
      authoredExample: {
        prompt: "A gas with \\(\\gamma=1.5\\) at pressure \\(P\\) is suddenly compressed to \\(\\dfrac14\\) of its volume. Find the new pressure.",
        steps: [
          "\\(4^{1.5}=2^3\\).",
        ],
        answer: "\\(8P\\)",
      },
      selfCheckExample: {
        prompt: "A diatomic gas is suddenly compressed to \\(\\dfrac{1}{32}\\) of its volume. By what factor does its temperature rise?",
        steps: [
          "\\(\\dfrac{T_2}{T_1}=32^{\\gamma-1}=32^{2/5}\\).",
        ],
        answer: "4 times",
      },
      practiceSet: [
        { prompt: "Slow compression in a conducting vessel: process?", answer: "isothermal" },
        { prompt: "Gas expands suddenly: temperature?", answer: "falls" },
        { prompt: "\\(PV^\\gamma\\): value of \\(\\gamma\\) for oxygen?", answer: "1.4" },
        { prompt: "Free expansion to double the volume, ideal gas: pressure?", answer: "halved" },
      ],
      pyqExampleId: "dca14299-3fc7-4412-92d3-3b40b191e7b4",
      traps: [
        {
          title: "Isothermal answer",
          body: "Boyle's law gives a smaller pressure for the same compression. This value is always one of the options, so look for the word suddenly.",
        },
        {
          title: "Insulated vessel",
          body: "An insulated vessel means no heat. It does not mean constant temperature.",
        },
        {
          title: "Work in free expansion",
          body: "Nothing pushes back in a vacuum, so no work is done. Volume rises and pressure falls, but the temperature stays.",
        },
      ],
    },
  ],
};
