import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_PC_MOLES_NOTE: SubtopicNote = {
  subtopicName: "Mole Concept and Stoichiometry",
  title: "Mole Concept and Stoichiometry",
  oneLineDefinition:
    "Changing grams into moles and using a balanced equation to find how much reacts or forms.",
  whyItMatters:
    "11 questions: 4 from KEAM Pharmacy and 7 from KEAM Engineering (3 from 2024). Balance the equation first, then work only in moles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecpc-mass",
      name: "Molar mass and reacting masses",
      intuition:
        "A balanced equation counts particles, not grams. So change grams into moles, use the numbers in the equation, and change back.",
      definition:
        "- Moles \\(n=\\dfrac{m}{M}\\), where \\(M\\) is the molar mass in g/mol.\n" +
        "- The coefficients of a balanced equation give the ratio of moles.\n" +
        "- Burning a hydrocarbon \\(\\mathrm{C_xH_y}\\) gives \\(x\\) mol of \\(\\mathrm{CO_2}\\) and \\(\\dfrac y2\\) mol of \\(\\mathrm{H_2O}\\) per mole.\n" +
        "- \\(\\mathrm{MnO_2}+\\mathrm{4HCl}\\rightarrow \\mathrm{MnCl_2}+\\mathrm{Cl_2}+\\mathrm{2H_2O}\\).\n" +
        "- For a salt with a bracket, such as \\(\\mathrm{Pb(NO_3)_2}\\), multiply everything inside by the number outside.",
      visualizationSlug: "cet-mole-chain",
      formula: {
        label: "Moles from mass",
        latex: "n=\\dfrac mM",
      },
      authoredExample: {
        prompt: "What mass of water forms when 3 g of ethane, \\(\\mathrm{C_2H_6}\\), burns completely?",
        steps: [
          "Moles of ethane \\(=\\dfrac{3}{30}=0.1\\).",
          "One mole of \\(\\mathrm{C_2H_6}\\) gives 3 mol of \\(\\mathrm{H_2O}\\), so 0.3 mol forms.",
          "\\(0.3\\times18\\).",
        ],
        answer: "5.4 g",
      },
      selfCheckExample: {
        prompt: "How many moles of \\(\\mathrm{CO_2}\\) form when 11 g of propane, \\(\\mathrm{C_3H_8}\\), burns completely?",
        steps: [
          "\\(\\dfrac{11}{44}=0.25\\) mol of propane, and each gives 3 mol of \\(\\mathrm{CO_2}\\).",
        ],
        answer: "0.75 mol",
      },
      practiceSet: [
        { prompt: "Molar mass of sodium nitrate?", answer: "85 g/mol" },
        { prompt: "Moles in 9 g of water?", answer: "0.5" },
        { prompt: "Moles of \\(\\mathrm{HCl}\\) needed for 0.5 mol of \\(\\mathrm{MnO_2}\\)?", answer: "2" },
        { prompt: "Moles of water from 1 mol of \\(\\mathrm{C_4H_{10}}\\)?", answer: "5" },
      ],
      pyqExampleId: "325f1105-46a9-40a4-a40f-3af1553430bd",
      traps: [
        {
          title: "Unbalanced equation",
          body: "One mole of methane gives two moles of water, not one. Balance the hydrogen before you use the ratio.",
        },
        {
          title: "Grams used as ratio",
          body: "The coefficients are a ratio of moles. Never put grams directly into it.",
        },
        {
          title: "Atoms inside the bracket",
          body: "\\(\\mathrm{Pb(NO_3)_2}\\) has two nitrate groups, so its molar mass is \\(208+2\\times62=332\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecpc-limit",
      name: "Impure samples and limiting reagent",
      intuition:
        "Only the pure part of a sample reacts. When two reactants are given, the one that runs out first decides how much forms.",
      definition:
        "- Pure mass \\(=\\) given mass \\(\\times\\dfrac{\\%\\text{ purity}}{100}\\).\n" +
        "- Divide the moles of each reactant by its coefficient. The smaller result belongs to the **limiting reagent**.\n" +
        "- Find the product from the limiting reagent only.\n" +
        "- Some of the other reactant is left over.",
      visualizationSlug: "jee-limiting-reagent",
      formula: {
        label: "Pure part",
        latex: "m_{pure}=m\\times\\dfrac{\\%\\,\\text{purity}}{100}",
      },
      authoredExample: {
        prompt: "4 g of \\(\\mathrm{H_2}\\) reacts with 16 g of \\(\\mathrm{O_2}\\). What mass of water forms?",
        steps: [
          "\\(\\mathrm{2H_2}+\\mathrm{O_2}\\rightarrow \\mathrm{2H_2O}\\). Moles: 2 of \\(\\mathrm{H_2}\\) and 0.5 of \\(\\mathrm{O_2}\\).",
          "\\(\\dfrac22=1\\) and \\(\\dfrac{0.5}{1}=0.5\\), so \\(\\mathrm{O_2}\\) is limiting.",
          "It gives \\(2\\times0.5=1\\) mol of water.",
        ],
        answer: "18 g",
      },
      selfCheckExample: {
        prompt: "25 g of limestone is 80% pure \\(\\mathrm{CaCO_3}\\). What mass of \\(\\mathrm{CO_2}\\) does it give with excess acid?",
        steps: [
          "Pure mass 20 g is 0.2 mol, so 0.2 mol of \\(\\mathrm{CO_2}\\) forms.",
        ],
        answer: "8.8 g",
      },
      practiceSet: [
        { prompt: "50 g of a 60% pure sample: pure mass?", answer: "30 g" },
        { prompt: "1 mol \\(\\mathrm{N_2}\\) and 2 mol \\(\\mathrm{H_2}\\): which is limiting for ammonia?", answer: "\\(\\mathrm{H_2}\\)" },
        { prompt: "Moles of \\(\\mathrm{H_2}\\) needed for 0.5 mol of \\(\\mathrm{N_2}\\) to make ammonia?", answer: "1.5" },
        { prompt: "Moles of \\(\\mathrm{CO_2}\\) from 0.3 mol of \\(\\mathrm{CaCO_3}\\)?", answer: "0.3" },
      ],
      pyqExampleId: "867e5b33-170d-4de6-bcc0-f4877f2623d7",
      traps: [
        {
          title: "Purity forgotten",
          body: "The answer for a pure sample is printed as an option. Reduce the mass before anything else.",
        },
        {
          title: "Smaller mass is not limiting",
          body: "Compare moles divided by the coefficient, not grams. A light gas such as hydrogen can be in excess with a small mass.",
        },
        {
          title: "Adding the two masses",
          body: "The mass of product equals the sum of the masses only when nothing is left over. That sum can be printed too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecpc-digits",
      name: "Significant figures",
      intuition:
        "A result cannot be more exact than the measurements behind it. Two rules tell how many digits to keep.",
      definition:
        "- Zeros at the left never count. Zeros at the right of a decimal number count: 0.0500 has three.\n" +
        "- Add or subtract: keep as many decimal places as the value with the fewest.\n" +
        "- Multiply or divide: keep as many significant figures as the value with the fewest.\n" +
        "- Counted numbers, such as 6 eggs, are exact.",
      formula: {
        label: "Standard form",
        latex: "N\\times10^{n},\\quad 1\\le N<10",
      },
      authoredExample: {
        prompt: "Add 3.52, 2.3 and 6.24 with the correct number of digits.",
        steps: [
          "The sum is 12.06. The value 2.3 has one decimal place.",
        ],
        answer: "12.1",
      },
      selfCheckExample: {
        prompt: "How many significant figures has 0.00206?",
        steps: [
          "Drop the zeros at the left.",
        ],
        answer: "Three",
      },
      practiceSet: [
        { prompt: "Significant figures in 5.200?", answer: "4" },
        { prompt: "2.5 × 1.25 with correct digits?", answer: "3.1" },
        { prompt: "Significant figures in 0.007?", answer: "1" },
        { prompt: "4.0 + 1.23 with correct digits?", answer: "5.2" },
      ],
      pyqExampleId: "df35c731-65d6-473b-ba25-b138b11ab7a8",
      traps: [
        {
          title: "Places or figures",
          body: "Addition uses decimal places. Multiplication uses significant figures. Do not mix the two rules.",
        },
        {
          title: "The unit does not matter",
          body: "0.0500 L and 50.0 mL are the same volume, and both have three significant figures.",
        },
      ],
    },
  ],
};
