import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_SN_MIXTURES_NOTE: SubtopicNote = {
  subtopicName: "Concentration and Mixtures",
  title: "Concentration and Mixtures",
  oneLineDefinition:
    "Ways to state concentration, gases in liquids, and mixtures that differ from Raoult's law.",
  whyItMatters:
    "8 questions: 7 EASY and 1 MODERATE. Two of them need only the idea that gases dissolve better in the cold.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccsn-conc",
      name: "Mole fraction and other units",
      intuition:
        "Different units count the solute against different things: the solution, the solvent, or all the moles together.",
      definition:
        "- **Mole fraction**: \\(x_A=\\dfrac{n_A}{n_A+n_B}\\). No unit. The fractions add up to 1.\n" +
        "- **Mass percent**: \\(\\dfrac{\\text{mass of solute}}{\\text{mass of solution}}\\times100\\). No unit.\n" +
        "- **ppm**: parts per \\(10^6\\). No unit.\n" +
        "- **Molarity** \\(M\\): moles per litre of **solution**. It changes with temperature.\n" +
        "- **Molality** \\(m\\): moles per kg of **solvent**. It does not.\n" +
        "- Molar masses: water 18, ethanol 46, glucose 180, urea 60.",
      formula: {
        label: "Mole fraction",
        latex: "x_A=\\dfrac{n_A}{n_A+n_B}",
      },
      authoredExample: {
        prompt: "Find the mole fraction of methanol (32 g/mol) in a mixture of 64 g of methanol and 144 g of water.",
        steps: [
          "\\(\\dfrac{64}{32}=2\\) mol, \\(\\dfrac{144}{18}=8\\) mol.",
          "\\(\\dfrac2{10}\\).",
        ],
        answer: "0.2",
      },
      selfCheckExample: {
        prompt: "9 g of glucose is dissolved in 250 g of water. Find the molality.",
        steps: [
          "\\(\\dfrac9{180}=0.05\\) mol.",
          "\\(\\dfrac{0.05}{0.25}\\).",
        ],
        answer: "0.2 mol/kg",
      },
      practiceSet: [
        { prompt: "Mole fraction of solute if that of the solvent is 0.98?", answer: "0.02" },
        { prompt: "Does molality change with temperature?", answer: "no" },
        { prompt: "Unit of molarity?", answer: "mol/L" },
        { prompt: "Moles in 23 g of ethanol?", answer: "0.5" },
      ],
      pyqExampleId: "504d6568-c1e0-407d-9c46-f3356c240212",
      traps: [
        {
          title: "Water or alcohol",
          body: "The mole fraction of alcohol is 0.9 and that of water is 0.1. Both were options, so check which one is asked.",
        },
        {
          title: "Mole ratio",
          body: "\\(\\dfrac19=0.11\\) is the ratio of water to alcohol. In a mole fraction the bottom is the total, 10.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccsn-henry",
      name: "Henry's law and dissolved gases",
      intuition:
        "Pressure pushes a gas into the liquid. Heat gives its molecules the energy to escape again.",
      definition:
        "- \\(p=K_H\\,x\\). A larger \\(K_H\\) means a **less** soluble gas.\n" +
        "- \\(K_H\\) rises with temperature, so gases dissolve less in warm water.\n" +
        "- Dissolving a gas is **exothermic**.\n" +
        "- 1 L of water is 55.5 mol. For a slightly soluble gas: \\(n\\approx55.5\\times\\dfrac p{K_H}\\).\n" +
        "- Uses: soda bottles sealed under pressure, helium in divers' tanks, low oxygen at high places.\n" +
        "- Raoult's law, \\(p_1=p_1^0x_1\\), has the same form, with \\(p_1^0\\) in place of \\(K_H\\).",
      formula: {
        label: "Henry's law",
        latex: "p=K_H\\,x",
      },
      authoredExample: {
        prompt: "Oxygen has a Henry constant of 40 kbar at some temperature. Find the moles of oxygen in 1 L of water at a partial pressure of 0.2 bar.",
        steps: [
          "\\(x=\\dfrac{0.2}{40000}=5\\times10^{-6}\\).",
          "\\(55.5\\times5\\times10^{-6}\\).",
        ],
        answer: "\\(2.8\\times10^{-4}\\) mol",
      },
      selfCheckExample: {
        prompt: "Gas A has Henry constant 2 kbar and gas B 70 kbar. Which is more soluble?",
        steps: [
          "\\(x=\\dfrac p{K_H}\\): the smaller constant gives the larger \\(x\\).",
        ],
        answer: "Gas A",
      },
      practiceSet: [
        { prompt: "Pressure doubled: solubility of a gas?", answer: "doubled" },
        { prompt: "Fish are more comfortable in cold or warm water?", answer: "cold" },
        { prompt: "Moles of water in 1 L?", answer: "55.5" },
        { prompt: "1 kbar in bar?", answer: "1000" },
      ],
      pyqExampleId: "ddbe2b51-5d72-41b2-bca4-8ddb99e94d98",
      traps: [
        {
          title: "Henry and Raoult mixed up",
          body: "\\(K_Hx\\) is Henry's and \\(p_1^0x_1\\) is Raoult's. In the matching question this first pair leaves two options.",
        },
        {
          title: "kbar and bar",
          body: "Change 76.48 kbar to 76480 bar before you divide. The options differed by powers of ten.",
        },
        {
          title: "Rising curve",
          body: "Most solids dissolve better in hot water, so a rising graph looks natural. For a gas the curve falls.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccsn-deviation",
      name: "Deviations from Raoult's law",
      intuition:
        "If unlike molecules hold each other more loosely than like ones, they escape more easily and the vapour pressure is higher. If they hold more tightly, it is lower.",
      definition:
        "- **Positive**: A-B forces weaker. \\(\\Delta H_{mix}>0\\), \\(\\Delta V_{mix}>0\\). Minimum boiling azeotrope.\n" +
        "- Examples: ethanol + acetone, benzene + methanol, \\(\\mathrm{CS_2}\\) + acetone, ethanol + water.\n" +
        "- **Negative**: A-B forces stronger. \\(\\Delta H_{mix}<0\\), \\(\\Delta V_{mix}<0\\). Maximum boiling azeotrope.\n" +
        "- Examples: phenol + aniline, chloroform + acetone, \\(\\mathrm{HNO_3}\\) + water, HCl + water.\n" +
        "- **Ideal**: benzene + toluene, hexane + heptane.",
      visualizationSlug: "jee-raoult-deviations",
      formula: {
        label: "Sign of the deviation",
        latex: "\\text{weaker A-B forces}\\Rightarrow p>p_{\\text{Raoult}}",
      },
      authoredExample: {
        prompt: "Two liquids of 50 mL each are mixed and the volume becomes 98 mL. Which deviation is it?",
        steps: [
          "The volume shrinks, so the unlike forces are stronger.",
        ],
        answer: "Negative",
      },
      selfCheckExample: {
        prompt: "Heat is absorbed when two liquids are mixed. Which deviation is it?",
        steps: [
          "\\(\\Delta H_{mix}>0\\).",
        ],
        answer: "Positive",
      },
      practiceSet: [
        { prompt: "Chloroform with acetone?", answer: "negative" },
        { prompt: "Hexane with heptane?", answer: "ideal" },
        { prompt: "Azeotrope from 95% ethanol: minimum or maximum boiling?", answer: "minimum" },
        { prompt: "Volume change on mixing in an ideal solution?", answer: "0" },
      ],
      pyqExampleId: "6424bbba-cb13-44a6-817e-63bb4335ed11",
      traps: [
        {
          title: "Hydrogen bond inside one molecule",
          body: "Phenol and aniline are two different molecules. The new bond is between them, so it is intermolecular.",
        },
        {
          title: "Acids in water",
          body: "HCl and \\(\\mathrm{HNO_3}\\) ionise in water and are held strongly. They show negative deviation, as acetone with chloroform does.",
        },
      ],
    },
  ],
};
