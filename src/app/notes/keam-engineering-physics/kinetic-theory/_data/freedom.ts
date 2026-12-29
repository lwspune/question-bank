import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_KT_FREEDOM_NOTE: SubtopicNote = {
  subtopicName: "Degrees of Freedom and Specific Heats",
  title: "Degrees of Freedom and Specific Heats",
  oneLineDefinition:
    "Independent ways of moving, energy for each of them, and the ratio of the specific heats.",
  whyItMatters:
    "11 questions: 2 from KEAM Pharmacy and 9 from KEAM Engineering (4 from 2024). Find the number of degrees of freedom first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepkt-equipartition",
      name: "Equipartition of energy",
      intuition:
        "At thermal equilibrium the energy is shared equally. Each way of moving gets the same average part.",
      definition:
        "- Each degree of freedom has \\(\\dfrac12k_BT\\) for a molecule and \\(\\dfrac12RT\\) for a mole.\n" +
        "- Monoatomic: 3 (translation). Diatomic, rigid: 5 (3 + 2 rotations). Non-linear polyatomic: 6.\n" +
        "- A mode of vibration counts as 2, because it has kinetic and potential energy.\n" +
        "- Energy of a mixture \\(=\\dfrac{f_1}{2}\\mu_1RT+\\dfrac{f_2}{2}\\mu_2RT\\).",
      formula: {
        label: "Internal energy",
        latex: "U=\\dfrac f2\\,\\mu RT",
      },
      authoredExample: {
        prompt: "Find the energy of a mixture of 2 moles of nitrogen and 2 moles of helium at \\(T\\), without vibration.",
        steps: [
          "Nitrogen: \\(2\\times\\dfrac52RT=5RT\\).",
          "Helium: \\(2\\times\\dfrac32RT=3RT\\).",
        ],
        answer: "\\(8RT\\)",
      },
      selfCheckExample: {
        prompt: "How many moles of helium have the same energy as 6 moles of hydrogen at the same temperature (no vibration)?",
        steps: [
          "\\(3n=5\\times6\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Degrees of freedom of argon?", answer: "3" },
        { prompt: "Degrees of freedom of rigid CO (diatomic)?", answer: "5" },
        { prompt: "Energy of 1 mole of a diatomic gas at T?", answer: "\\(\\dfrac52RT\\)" },
        { prompt: "Rotational energy of one rigid diatomic molecule?", answer: "\\(k_BT\\)" },
      ],
      pyqExampleId: "c7e3dbba-1145-4617-ada6-c95bacfec7b4",
      traps: [
        {
          title: "Rotation is not special",
          body: "Translation and rotation both have \\(\\dfrac12k_BT\\) for each degree of freedom. \\(k_BT\\) belongs to one mode of vibration.",
        },
        {
          title: "Which gas is monoatomic",
          body: "Helium, neon, argon and krypton are monoatomic. Oxygen, nitrogen and hydrogen are diatomic.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepkt-heats",
      name: "Specific heats and their ratio",
      intuition:
        "The molar heat at constant volume is half of \\(R\\) for each degree of freedom. At constant pressure one more \\(R\\) is needed for the work.",
      definition:
        "- \\(C_V=\\dfrac f2R\\), \\(C_P=C_V+R\\), \\(\\gamma=1+\\dfrac2f\\).\n" +
        "- \\(C_V=\\dfrac{R}{\\gamma-1}\\) and \\(C_P=\\dfrac{\\gamma R}{\\gamma-1}\\).\n" +
        "- \\(\\gamma\\): monoatomic \\(\\dfrac53\\), rigid diatomic \\(\\dfrac75\\), diatomic with one vibration \\(\\dfrac97\\).\n" +
        "- Polyatomic with \\(f\\) modes of vibration: \\(C_V=(3+f)R\\), \\(C_P=(4+f)R\\).\n" +
        "- Diatomic: rigid \\(C_V=\\dfrac52R\\), with one vibration \\(\\dfrac72R\\).",
      formula: {
        label: "Ratio of specific heats",
        latex: "\\gamma=\\dfrac{C_P}{C_V}=1+\\dfrac2f",
      },
      authoredExample: {
        prompt: "A gas has \\(\\gamma=\\dfrac43\\). Find its degrees of freedom and \\(C_V\\).",
        steps: [
          "\\(\\dfrac2f=\\dfrac13\\), so \\(f=6\\).",
          "\\(C_V=\\dfrac62R\\).",
        ],
        answer: "6 and \\(3R\\)",
      },
      selfCheckExample: {
        prompt: "Find the ratio of \\(C_V\\) for a monoatomic and a rigid diatomic gas.",
        steps: [
          "\\(\\dfrac32R:\\dfrac52R\\).",
        ],
        answer: "\\(3:5\\)",
      },
      practiceSet: [
        { prompt: "\\(C_P-C_V\\)?", answer: "\\(R\\)" },
        { prompt: "\\(C_V=\\dfrac{R}{0.4}\\): \\(\\gamma\\)?", answer: "1.4" },
        { prompt: "More degrees of freedom: larger or smaller ratio?", answer: "smaller" },
        { prompt: "\\(C_P\\) of a monoatomic gas?", answer: "\\(\\dfrac52R\\)" },
      ],
      pyqExampleId: "4351bf12-c614-41cd-b3cd-ad223da6dda8",
      traps: [
        {
          title: "A sign in the denominator",
          body: "\\(C_V=\\dfrac{R}{\\gamma-1}\\) is positive because \\(\\gamma>1\\). The option \\(\\dfrac{R}{1-\\gamma}\\) would be negative.",
        },
        {
          title: "What f means",
          body: "In the polyatomic formula of the textbook, \\(f\\) counts only the vibrations. With \\(f\\) as all degrees of freedom the ratio is \\(\\dfrac{f+2}{f}\\).",
        },
        {
          title: "Order of the ratio",
          body: "The monoatomic gas has the larger \\(\\gamma\\). If the diatomic gas is named first, the ratio is less than 1.",
        },
      ],
    },
  ],
};
