import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_SN_CONC_NOTE: SubtopicNote = {
  subtopicName: "Concentration and Henry's Law",
  title: "Concentration and Henry's Law",
  oneLineDefinition:
    "Mass percentage, molality, changing molarity to molality, and gases dissolved in liquids.",
  whyItMatters:
    "10 questions: 4 from KEAM Pharmacy and 6 from KEAM Engineering (3 from 2026). Molality uses kilograms of solvent.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecsn-molal",
      name: "Mass percentage, molality and molarity",
      intuition:
        "Molality uses the mass of the solvent, which does not change with temperature. Molarity uses the volume of the solution, which does.",
      definition:
        "- \\(m=\\dfrac{\\text{moles of solute}}{\\text{kg of solvent}}\\).\n" +
        "- Mass % \\(=\\dfrac{\\text{mass of solute}}{\\text{mass of solution}}\\times100\\).\n" +
        "- From molarity: take 1 L, find the mass of solution from the density, and subtract the mass of the solute.\n" +
        "- \\(m=\\dfrac{c}{\\rho-\\dfrac{cM_2}{1000}}\\), with \\(\\rho\\) in g/mL.\n" +
        "- Mole fraction in water: \\(x\\approx\\dfrac{m}{55.5}\\) for dilute solutions.",
      formula: {
        label: "Molarity to molality",
        latex: "m=\\dfrac{1000\\,c}{1000\\rho-cM_2}",
      },
      authoredExample: {
        prompt: "A 2 M solution of a solute of 100 g/mol has density 1.2 g/mL. Find the molality.",
        steps: [
          "1 L weighs 1200 g and holds 200 g of solute.",
          "Solvent: 1000 g \\(=1\\) kg.",
        ],
        answer: "2 m",
      },
      selfCheckExample: {
        prompt: "150 g of a solution contains 30 g of glucose (180 g/mol). Find the molality to two decimals.",
        steps: [
          "\\(\\dfrac{30}{180}=0.167\\) mol in 0.12 kg.",
        ],
        answer: "1.39 m",
      },
      practiceSet: [
        { prompt: "0.2 mol in 500 g of water: molality?", answer: "0.4 m" },
        { prompt: "10 g of salt in 90 g of water: mass %?", answer: "10%" },
        { prompt: "Does molality change with temperature?", answer: "no" },
        { prompt: "Moles in 250 g of water for 2 m?", answer: "0.5" },
      ],
      pyqExampleId: "122a5dc7-4eff-416f-a4fc-3f00261caba8",
      traps: [
        {
          title: "Solution or solvent",
          body: "When the mass of the solution is given, subtract the solute first. Dividing by the whole mass gives a smaller molality.",
        },
        {
          title: "Mass % uses the total",
          body: "For mass percentage it is the other way: add the solute to the solvent.",
        },
        {
          title: "Density per mL",
          body: "Multiply by 1000 to get the mass of one litre.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecsn-henry",
      name: "Henry's law",
      intuition:
        "More pressure pushes more gas into a liquid. A diver breathes gas at high pressure, so more of it dissolves in the blood.",
      definition:
        "- \\(p=K_Hx\\). A larger \\(K_H\\) means a less soluble gas.\n" +
        "- Solubility falls when temperature rises.\n" +
        "- **Scuba tank**: 11.7% helium, 56.2% nitrogen, 32.1% oxygen. Helium is less soluble than nitrogen, so there is less risk of **bends**.\n" +
        "- Soda water is sealed under high pressure of \\(\\mathrm{CO_2}\\).\n" +
        "- Climbers get **anoxia** because the pressure of oxygen is low.\n" +
        "- \\(K_H\\) in kbar: argon 40.3, \\(\\mathrm{CO_2}\\) 1.67, methane 0.413, formaldehyde \\(1.83\\times10^{-5}\\). So argon is the least soluble and formaldehyde the most.",
      formula: {
        label: "Henry's law",
        latex: "p=K_H\\,x",
      },
      authoredExample: {
        prompt: "\\(K_H\\) of a gas is \\(5\\times10^4\\) bar. Find its mole fraction in water at 2 bar.",
        steps: [
          "\\(\\dfrac{2}{5\\times10^4}\\).",
        ],
        answer: "\\(4\\times10^{-5}\\)",
      },
      selfCheckExample: {
        prompt: "Gas A has \\(K_H=40\\) kbar and gas B has 80 kbar. Which is more soluble at the same pressure?",
        steps: [
          "\\(x=\\dfrac{p}{K_H}\\).",
        ],
        answer: "A",
      },
      practiceSet: [
        { prompt: "Pressure doubled: dissolved gas?", answer: "doubled" },
        { prompt: "Water heated: gas dissolved?", answer: "less" },
        { prompt: "Percentage of oxygen in the diver's mixture?", answer: "32.1%" },
        { prompt: "Condition of climbers with little oxygen?", answer: "anoxia" },
      ],
      pyqExampleId: "88737e92-efe3-47a4-98cb-b700dbbaf0f6",
      traps: [
        {
          title: "Three percentages",
          body: "The values for helium, nitrogen and oxygen are all printed as options. Helium is the smallest.",
        },
        {
          title: "Large \\(K_H\\)",
          body: "A large constant means low solubility, not high.",
        },
      ],
    },
  ],
};
