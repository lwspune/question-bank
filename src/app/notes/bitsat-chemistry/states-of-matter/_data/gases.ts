import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_SM_GASES_NOTE: SubtopicNote = {
  subtopicName: "Gas Laws, Real Gases and Liquids",
  title: "Gas Laws, Real Gases and Liquids",
  oneLineDefinition:
    "Ideal gas relations, how real gases differ and how viscosity behaves.",
  whyItMatters:
    "5 questions, 3 of them EASY. Several need a graph to be read carefully.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcsm-laws",
      name: "Ideal gas laws and their graphs",
      intuition:
        "All the gas laws are one equation with some quantities held fixed.",
      definition:
        "- \\(pV=nRT\\), with \\(n=w/M\\).\n" +
        "- At the same \\(V\\) and \\(T\\), \\(p\\) is proportional to **moles**.\n" +
        "- Charles: at fixed \\(p\\), \\(V\\propto T\\). Its \\(V\\) against \\(T\\) line passes through 0 K with slope \\(nR/p\\).\n" +
        "- So a **steeper** \\(V\\)-\\(T\\) line means **lower** pressure.\n" +
        "- Boyle: at fixed \\(T\\), \\(pV\\) is constant.",
      visualizationSlug: "imat-boyle-curve",
      formula: {
        label: "Pressure ratio at fixed volume and temperature",
        latex: "\\dfrac{p_1}{p_2}=\\dfrac{n_1}{n_2}=\\dfrac{w_1/M_1}{w_2/M_2}",
      },
      authoredExample: {
        prompt: "Equal masses of \\(\\mathrm{H_2}\\) and \\(\\mathrm{He}\\) are in equal vessels at the same temperature. Find \\(p_{H_2}:p_{He}\\).",
        steps: [
          "Moles go as \\(1/M\\): \\(\\dfrac12\\) and \\(\\dfrac14\\).",
        ],
        answer: "2 : 1",
      },
      selfCheckExample: {
        prompt: "On a \\(p\\) against \\(T\\) graph at fixed volume, which line is steeper: a gas in a smaller or a larger volume, same moles?",
        steps: [
          "Slope \\(=nR/V\\).",
        ],
        answer: "The smaller volume",
      },
      practiceSet: [
        { prompt: "Moles in 8 g of \\(\\mathrm{O_2}\\)?", answer: "0.25" },
        { prompt: "Volume of 1 mol of ideal gas at STP (1 atm, 273 K)?", answer: "22.4 L" },
        { prompt: "If \\(T\\) doubles at fixed \\(V\\), what happens to \\(p\\)?", answer: "doubles" },
        { prompt: "Slope of \\(V\\) against \\(T\\)?", answer: "\\(nR/p\\)" },
      ],
      pyqExampleId: "175a7ea4-3d28-4112-b693-d8db094e8d9f",
      traps: [
        {
          title: "Mass ratio for mole ratio",
          body: "Equal masses do not give equal moles. Divide each mass by its molar mass.",
        },
        {
          title: "Ratio upside down",
          body: "The lighter gas has more moles and more pressure. Do not put the molar masses in the same order as the pressures.",
        },
        {
          title: "Steeper line, higher pressure",
          body: "The slope is inversely related to pressure, so the steepest line has the least pressure.",
        },
        {
          title: "Celsius on a straight line",
          body: "The line goes to zero volume at 0 K, not at 0 °C. Use kelvin.",
        },
        {
          title: "Labels are not order",
          body: "Read the slopes from the graph. The numbers in the labels do not tell the order.",
        },
        {
          title: "Grams used as moles",
          body: "Convert each mass to moles before using \\(pV=nRT\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcsm-real",
      name: "Real gases, compressibility factor and viscosity",
      intuition:
        "Real molecules take up space and attract each other. Attraction lowers \\(Z\\) and size raises it. The same attraction affects how liquids flow.",
      definition:
        "- \\(Z=\\dfrac{pV}{nRT}\\). Ideal gas: \\(Z=1\\).\n" +
        "- **\\(a\\)** measures attraction, **\\(b\\)** measures size.\n" +
        "- \\(a=0\\): \\(Z=1+\\dfrac{pb}{RT}\\), a **straight line** above 1 (near \\(\\mathrm{H_2}\\), \\(\\mathrm{He}\\)).\n" +
        "- \\(b=0\\): \\(Z<1\\), and the line is **not** straight at all pressures.\n" +
        "- A deeper dip means stronger attraction and easier liquefaction (\\(\\mathrm{CO_2}\\) deeper than \\(\\mathrm{N_2}\\)).\n" +
        "- **Viscosity**: in **liquids** falls with heating; in **gases** rises.",
      formula: {
        label: "van der Waals equation for one mole",
        latex: "\\left(p+\\dfrac{a}{V^2}\\right)(V-b)=RT",
      },
      authoredExample: {
        prompt: "A gas has \\(b=0.04\\) L/mol and negligible \\(a\\). Find \\(Z\\) at 100 atm and 300 K (\\(R=0.082\\)).",
        steps: [
          "\\(Z=1+\\dfrac{pb}{RT}=1+\\dfrac{4}{24.6}\\).",
        ],
        answer: "About 1.16",
      },
      selfCheckExample: {
        prompt: "At low pressure, is \\(Z\\) above or below 1 for a gas with strong attractions?",
        steps: [
          "Attraction pulls molecules together.",
        ],
        answer: "Below 1",
      },
      practiceSet: [
        { prompt: "\\(Z\\) of an ideal gas?", answer: "1" },
        { prompt: "Which is easier to liquefy, \\(\\mathrm{CO_2}\\) or \\(\\mathrm{H_2}\\)?", answer: "\\(\\mathrm{CO_2}\\)" },
        { prompt: "Honey flows faster when warm: why?", answer: "viscosity of liquid falls" },
        { prompt: "Effect of heating on viscosity of air?", answer: "rises" },
      ],
      pyqExampleId: "c1a926cb-42f2-4449-9466-3c3d5e4ac95e",
      traps: [
        {
          title: "Both viscosities fall",
          body: "Heating a gas makes it more viscous. Only liquids get thinner.",
        },
        {
          title: "Liquid and gas swapped",
          body: "Liquid viscosity comes from attraction, gas viscosity from moving molecules. Heating has opposite effects.",
        },
        {
          title: "Deepest dip",
          body: "A gas with a deep minimum has strong attraction. It is not the one that behaves like \\(\\mathrm{H_2}\\).",
        },
        {
          title: "Line above one",
          body: "A curve that stays above 1 at all pressures has almost no attraction term.",
        },
        {
          title: "Straight is not the same as ideal",
          body: "A straight line can still differ from \\(Z=1\\). Only \\(Z=1\\) at all pressures is ideal.",
        },
        {
          title: "Slope at high pressure",
          body: "At high pressure repulsion dominates, so real gases show a rising curve.",
        },
      ],
    },
  ],
};
