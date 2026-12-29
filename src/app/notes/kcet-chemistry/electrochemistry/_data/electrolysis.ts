import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_EC_ELECTROLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Electrolysis and Faraday's Laws",
  title: "Electrolysis and Faraday's Laws",
  oneLineDefinition:
    "How much is set free by a given charge, and which ion goes first.",
  whyItMatters:
    "5 questions, at least one in every year from 2023 to 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccec-faraday",
      name: "Faraday's laws in sums",
      intuition:
        "Electrons are a reactant. Count moles of electrons, and the rest is like any other mole sum.",
      definition:
        "- \\(Q=It\\), with \\(t\\) in seconds. 1 F = 96500 C = 1 mol of electrons.\n" +
        "- Moles of product \\(=\\dfrac{Q}{nF}\\), where \\(n\\) = electrons for one mole.\n" +
        "- Ag 1, Mg and Ca 2, Al 3, Ti (from \\(+4\\)) 4.\n" +
        "- \\(\\mathrm{2H_2O}\\rightarrow \\mathrm{O_2}+\\mathrm{4H^+}+\\mathrm{4e^-}\\): 4 F for 1 mol of \\(\\mathrm{O_2}\\), **2 F for 1 mol of water**.\n" +
        "- \\(\\mathrm{2H^+}+\\mathrm{2e^-}\\rightarrow \\mathrm{H_2}\\): 2 F for 1 mol of \\(\\mathrm{H_2}\\). So \\(\\mathrm{H_2}\\) : \\(\\mathrm{O_2}\\) = 2 : 1 by volume.\n" +
        "- Same charge through cells in series: masses are in the ratio of equivalent masses.",
      formula: {
        label: "Mass deposited",
        latex: "m=\\dfrac{M\\,I\\,t}{n\\,F}",
      },
      authoredExample: {
        prompt: "2 A flows for 965 s through copper(II) sulphate. Find the mass of copper (63.5 g/mol).",
        steps: [
          "\\(Q=1930\\) C \\(=0.02\\) F.",
          "\\(\\dfrac{0.02}2\\times63.5\\).",
        ],
        answer: "0.635 g",
      },
      selfCheckExample: {
        prompt: "How many coulombs are needed to get 5.4 g of aluminium (27 g/mol)?",
        steps: [
          "\\(\\dfrac{5.4}{27}=0.2\\) mol.",
          "\\(0.2\\times3\\times96500\\).",
        ],
        answer: "57 900 C",
      },
      practiceSet: [
        { prompt: "Charge for 1 mol of silver?", answer: "96 500 C" },
        { prompt: "Moles of electrons for 11.2 L of hydrogen at STP?", answer: "1" },
        { prompt: "1 h 40 min in seconds?", answer: "6000 s" },
        { prompt: "Volume of oxygen at STP from 4 F?", answer: "22.4 L" },
      ],
      pyqExampleId: "3b9debe5-8dbf-4e0f-a465-90ddaa4258da",
      traps: [
        {
          title: "n for calcium",
          body: "0.2 mol of electrons gives 0.1 mol of Ca, since each ion needs 2. Forgetting this gives 8 g, which was an option.",
        },
        {
          title: "Water, not oxygen",
          body: "For 0.1 mol of **oxygen** you need 0.4 F, or 38600 C. The question gave 0.1 mol of water, which needs half.",
        },
        {
          title: "Equal volumes",
          body: "16 g of \\(\\mathrm{O_2}\\) is 11.2 L. The hydrogen has twice that volume, 22.4 L.",
        },
        {
          title: "Time in hours and minutes",
          body: "1 h 47 min 13 s is \\(3600+2820+13=6433\\) s. The odd time is chosen so that \\(3\\times6433\\) is very near to 19300 C.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccec-brine",
      name: "Products of electrolysis",
      intuition:
        "Several ions wait at each electrode, but only one is discharged. Potential decides first, and then overpotential.",
      definition:
        "- **Brine**, inert electrodes: \\(\\mathrm{Cl_2}\\) at the anode, \\(\\mathrm{H_2}\\) at the cathode, NaOH left in solution.\n" +
        "- By potential, oxygen should form at the anode. It needs a large **overpotential**, so chlorine wins.\n" +
        "- **Molten NaCl**: Na at the cathode, \\(\\mathrm{Cl_2}\\) at the anode.\n" +
        "- Dilute \\(\\mathrm{H_2SO_4}\\): \\(\\mathrm{H_2}\\) and \\(\\mathrm{O_2}\\).\n" +
        "- \\(\\mathrm{CuSO_4}\\) with Pt: Cu and \\(\\mathrm{O_2}\\). With Cu electrodes: the anode dissolves.",
      visualizationSlug: "jee-brine-electrolysis",
      formula: {
        label: "Brine",
        latex: "\\mathrm{2NaCl+2H_2O\\to2NaOH+H_2+Cl_2}",
      },
      authoredExample: {
        prompt: "What forms at each electrode when a concentrated KCl solution is electrolysed with graphite?",
        steps: [
          "Potassium ions are harder to reduce than water, so hydrogen forms.",
          "Chlorine forms at the anode, as in brine.",
        ],
        answer: "Hydrogen at the cathode, chlorine at the anode",
      },
      selfCheckExample: {
        prompt: "What happens to the pH of brine during electrolysis?",
        steps: [
          "Sodium hydroxide is left in the solution.",
        ],
        answer: "It rises",
      },
      practiceSet: [
        { prompt: "Gas at the cathode from brine?", answer: "hydrogen" },
        { prompt: "Metal at the cathode from molten sodium chloride?", answer: "sodium" },
        { prompt: "Copper sulphate with copper electrodes: mass of the anode?", answer: "falls" },
        { prompt: "Base made from brine?", answer: "sodium hydroxide" },
      ],
      pyqExampleId: "61816c66-419a-4211-a8b0-df4d2041c41a",
      traps: [
        {
          title: "Sodium from a solution",
          body: "Water is reduced more easily than \\(\\mathrm{Na^+}\\), so sodium metal forms only from the molten salt.",
        },
        {
          title: "Hydrogen at the anode",
          body: "\\(\\mathrm{H^+}\\) is positive and goes to the cathode. The anode takes negative ions.",
        },
        {
          title: "Oxygen by the table",
          body: "The table of potentials favours oxygen. In real brine the overpotential changes the winner.",
        },
      ],
    },
  ],
};
