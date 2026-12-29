import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_MM_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Materials",
  title: "Magnetic Materials",
  oneLineDefinition:
    "How diamagnetic, paramagnetic and ferromagnetic materials differ, and what temperature does to them.",
  whyItMatters:
    "6 questions, 2 from 2026. Look at the sign and the size of the susceptibility.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpmm-types",
      name: "Dia, para and ferro",
      intuition:
        "Every material answers a magnet. Some push it away a little, some are drawn a little, and iron is drawn strongly. The number \\(\\chi\\) tells you which kind it is.",
      definition:
        "- Dia: \\(-1\\le\\chi<0\\), \\(\\mu_r\\) just below 1, pushed away weakly. Copper, water, bismuth.\n" +
        "- Para: \\(\\chi\\) small and positive, attracted weakly. Aluminium, oxygen.\n" +
        "- Ferro: \\(\\chi\\gg1\\) and \\(\\mu_r\\gg1\\), attracted strongly. Iron, cobalt, nickel.\n" +
        "- \\(\\mu_r=1+\\chi\\).\n" +
        "- Only ferromagnetic materials show hysteresis.\n" +
        "- Superconductor: \\(\\chi=-1\\), perfect diamagnet.",
      formula: {
        label: "Permeability and susceptibility",
        latex: "\\mu_r=1+\\chi",
      },
      authoredExample: {
        prompt: "Three materials have \\(\\mu_r=0.99998\\), \\(1.0003\\) and \\(2000\\). Name the kind of each.",
        steps: [
          "\\(\\chi=-2\\times10^{-5}\\), \\(3\\times10^{-4}\\) and about 2000.",
        ],
        answer: "Dia, para, ferro",
      },
      selfCheckExample: {
        prompt: "A rod is pushed away weakly by both poles of a magnet. What kind of material is it?",
        steps: [
          "Pushed away means \\(\\chi<0\\).",
        ],
        answer: "Diamagnetic",
      },
      practiceSet: [
        { prompt: "μᵣ of a superconductor?", answer: "0" },
        { prompt: "Aluminium: which kind?", answer: "Paramagnetic" },
        { prompt: "Material for a permanent magnet: large or small coercivity?", answer: "Large" },
        { prompt: "Does the χ of a diamagnet depend on temperature?", answer: "No" },
      ],
      pyqExampleId: "e3a93958-956f-444a-a108-4e67816729f3",
      traps: [
        {
          title: "Attracted by both poles",
          body: "A paramagnetic bar gets its magnetism from the magnet itself. So the near end is always the opposite pole, and both poles attract it.",
        },
        {
          title: "Much more than 1",
          body: "\\(\\chi\\gg1\\) is ferro, not para. Statements II and III in 2026 only exchanged these two.",
        },
        {
          title: "Minus one is the limit",
          body: "Statement I, \\(-1\\le\\chi<0\\), is right. \\(\\chi\\) cannot go below \\(-1\\).",
        },
        {
          title: "Permeability above 1000",
          body: "That is iron. A diamagnet has a permeability slightly below 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpmm-curie",
      name: "Effect of temperature",
      intuition:
        "Heat shakes the small magnets inside a material and disturbs their order. So a hot material is magnetised less. Above a certain temperature even iron loses its strong magnetism.",
      definition:
        "- Paramagnet (Curie's law): \\(\\chi=\\dfrac CT\\), so \\(\\chi_1T_1=\\chi_2T_2\\).\n" +
        "- Ferromagnet above its Curie temperature: \\(\\chi=\\dfrac C{T-T_C}\\).\n" +
        "- Above \\(T_C\\) it behaves like a paramagnet.\n" +
        "- \\(T\\) is in kelvin.\n" +
        "- Diamagnets do not change with temperature.",
      formula: {
        label: "Above the Curie temperature",
        latex: "\\chi=\\dfrac{C}{T-T_C}",
      },
      authoredExample: {
        prompt: "A ferromagnet has \\(T_C=600\\) K. Its susceptibility at 700 K is \\(\\chi\\). Find it at 1100 K.",
        steps: [
          "\\(T-T_C\\) is 100 K, then 500 K.",
        ],
        answer: "\\(\\dfrac\\chi5\\)",
      },
      selfCheckExample: {
        prompt: "A paramagnetic salt has \\(\\chi=6\\times10^{-4}\\) at 100 K. Find \\(\\chi\\) at 400 K.",
        steps: [
          "\\(\\chi\\propto\\dfrac1T\\).",
        ],
        answer: "\\(1.5\\times10^{-4}\\)",
      },
      practiceSet: [
        { prompt: "Iron above 1043 K is?", answer: "Paramagnetic" },
        { prompt: "Paramagnet cooled to half of T: χ?", answer: "Doubled" },
        { prompt: "27 °C in kelvin?", answer: "300 K" },
        { prompt: "Unit of χ?", answer: "None" },
      ],
      pyqExampleId: "cefc6e80-2b66-458b-9cbc-66073917eb4b",
      traps: [
        {
          title: "Two laws, two formulas",
          body: "Use \\(\\dfrac CT\\) for a paramagnet such as magnesium, and \\(\\dfrac{C}{T-T_C}\\) for iron or cobalt when they are hot.",
        },
        {
          title: "Subtract the Curie temperature",
          body: "\\(\\dfrac75\\) and \\(\\dfrac57\\) come from \\(\\dfrac00\\). The law needs \\(T-T_C\\): 200 K for cobalt and 600 K for iron.",
        },
        {
          title: "Nearer means larger",
          body: "1600 K is nearer to the Curie temperature of cobalt. So cobalt has the larger susceptibility, 3 and not \\(\\dfrac13\\).",
        },
        {
          title: "Which power of ten",
          body: "In the 2024 question \\(1.2\\times\\dfrac{300}{200}=1.8\\), and the power \\(10^{-5}\\) stays. The options change only the point. KEA left this question out of the marks, as outside the syllabus.",
        },
      ],
    },
  ],
};
