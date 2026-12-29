import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_SN_VAPOUR_NOTE: SubtopicNote = {
  subtopicName: "Vapour Pressure and Boiling Point",
  title: "Vapour Pressure and Boiling Point",
  oneLineDefinition:
    "How a solute lowers the vapour pressure and raises the boiling point.",
  whyItMatters:
    "4 questions, with glucose or urea as the solute. Neither splits into ions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccsn-rlvp",
      name: "Relative lowering of vapour pressure",
      intuition:
        "Some of the surface is taken by solute particles that do not evaporate. So fewer solvent molecules leave.",
      definition:
        "- Raoult: \\(p=p^0x_{solvent}\\).\n" +
        "- \\(\\dfrac{p^0-p}{p^0}=x_{solute}=\\dfrac{n_2}{n_1+n_2}\\).\n" +
        "- For a dilute solution: \\(\\approx\\dfrac{n_2}{n_1}\\).\n" +
        "- It has no unit, and it does not depend on temperature.\n" +
        "- Water boils at 100 °C because its vapour pressure is then 760 torr.",
      formula: {
        label: "Raoult's law, non-volatile solute",
        latex: "\\dfrac{p^0-p}{p^0}=x_2",
      },
      authoredExample: {
        prompt: "0.5 mol of sugar is dissolved in 9.5 mol of water. The vapour pressure of pure water is 24 mm Hg. Find that of the solution.",
        steps: [
          "\\(x_{water}=\\dfrac{9.5}{10}=0.95\\).",
          "\\(0.95\\times24\\).",
        ],
        answer: "22.8 mm Hg",
      },
      selfCheckExample: {
        prompt: "A solution has a vapour pressure of 98 torr and the pure solvent 100 torr. Find the mole fraction of solute.",
        steps: [
          "\\(\\dfrac{100-98}{100}\\).",
        ],
        answer: "0.02",
      },
      practiceSet: [
        { prompt: "Moles in 18 g of glucose?", answer: "0.1" },
        { prompt: "Moles in 178.2 g of water?", answer: "9.9" },
        { prompt: "Moles in 12 g of urea?", answer: "0.2" },
        { prompt: "1% solute by moles: vapour pressure falls by?", answer: "1%" },
      ],
      pyqExampleId: "0f8be9a7-e511-4d53-b6cb-8d4275e19aee",
      traps: [
        {
          title: "Lowering or vapour pressure",
          body: "The lowering is 7.6 torr, and the vapour pressure of the solution is 752 torr. Both were printed.",
        },
        {
          title: "Dilute formula for a strong solution",
          body: "\\(\\dfrac{0.3}{5.56}=0.054\\) is not the exact value. With the full bottom, 5.86, it is 0.051.",
        },
        {
          title: "Same mass, other solute",
          body: "18 g is 0.1 mol of glucose but 0.3 mol of urea.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccsn-bp",
      name: "Elevation of boiling point",
      intuition:
        "The solution has a lower vapour pressure, so it must be heated more before its vapour pressure equals that of the air.",
      definition:
        "- \\(\\Delta T_b=K_b\\,m\\), with \\(m\\) = molality.\n" +
        "- \\(T_b=T_b^0+\\Delta T_b\\). For freezing: \\(T_f=T_f^0-\\Delta T_f\\).\n" +
        "- \\(K_b\\) of water: 0.52 K kg/mol. \\(K_f\\) of water: 1.86 K kg/mol.\n" +
        "- Molar mass: \\(M_2=\\dfrac{1000\\,K_b\\,w_2}{\\Delta T_b\\,w_1}\\), masses in g.\n" +
        "- \\(K_b\\) belongs to the **solvent** only.\n" +
        "- A change of 0.1 °C is a change of 0.1 K.",
      visualizationSlug: "cet-boiling-point-elevation",
      formula: {
        label: "Boiling point elevation",
        latex: "\\Delta T_b=K_b\\,m",
      },
      authoredExample: {
        prompt: "6 g of urea is dissolved in 200 g of water. Find the boiling point. The boiling constant is 0.52 K kg/mol, and pure water boils at 373.15 K.",
        steps: [
          "\\(m=\\dfrac{0.1}{0.2}=0.5\\).",
          "\\(0.52\\times0.5=0.26\\) K.",
        ],
        answer: "373.41 K",
      },
      selfCheckExample: {
        prompt: "2 g of a solute in 100 g of a solvent (boiling constant 2.5 K kg/mol) raises the boiling point by 0.5 K. Find its molar mass.",
        steps: [
          "\\(\\dfrac{1000\\times2.5\\times2}{0.5\\times100}\\).",
        ],
        answer: "100 g/mol",
      },
      practiceSet: [
        { prompt: "Molality of 1.8 g of glucose in 100 g of water?", answer: "0.1" },
        { prompt: "Rise for a 2 m solution in water?", answer: "1.04 K" },
        { prompt: "Unit of the boiling constant?", answer: "K kg/mol" },
        { prompt: "Molality doubled: elevation?", answer: "doubled" },
      ],
      pyqExampleId: "f8c8b355-3da1-4f12-be43-6c2a826900a2",
      traps: [
        {
          title: "A decimal place lost",
          body: "373.15 + 0.52 = 373.67. The option 373.202 adds 0.052.",
        },
        {
          title: "Mass of solvent in g",
          body: "100 g is 0.1 kg. Without this step \\(K_b\\) comes out as 1000 times too big.",
        },
        {
          title: "Elevation given as answer",
          body: "Read whether the question asks for the rise or for the new boiling point.",
        },
      ],
    },
  ],
};
