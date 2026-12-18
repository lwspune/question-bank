import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SO_CONCENTRATION_NOTE: SubtopicNote = {
  subtopicName: "Expressing Concentration of Solutions",
  title: "Expressing Concentration: Percentages, Mole Fraction, Molality and Molarity",
  oneLineDefinition:
    "Seven ways NCERT states the amount of solute in a solution (three percentages, parts per million, mole fraction, molality and molarity) and which of them shift with temperature.",
  whyItMatters:
    "40 questions, all from UP Board papers, between 7 and 12 in each year from 2023 to 2026. Thirteen are one-mark MCQs: moles in 180 g of water, the molarity of pure water, the unit that does not change with temperature, what 3.5 ppm means, the mass of sodium carbonate for a 0.2 M solution. Every year the board asks a mole fraction (glycerol, ethanol and water, benzene in carbon tetrachloride, urea, ethylene glycol) and a molality. It asks molarity from a mass in a volume (2024, 2025, 2026), the difference between molarity and molality with the effect of temperature (2024, 2025, 2026), and a 10% glucose solution for molality, molarity and mole fraction (2023, and again in 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcso-percent",
      name: "Mass percentage, volume percentage, mass by volume and ppm",
      intuition:
        "A percentage tells you how many parts of the solute sit in 100 parts of the solution. Which parts you count, grams or millilitres, gives the three kinds. When the solute is only a trace, 100 parts is too coarse, so you count it per million parts instead.",
      definition:
        "- **Mass percentage (w/w)** = (mass of the component ÷ total mass of the solution) × 100. A 10% glucose solution by mass is 10 g of glucose in 90 g of water, making 100 g of solution.\n" +
        "- **Volume percentage (V/V)** = (volume of the component ÷ total volume of the solution) × 100. Car engines use an antifreeze that is 35% (v/v) ethylene glycol.\n" +
        "- **Mass by volume percentage (w/V):** the mass of solute dissolved in 100 mL of the solution; used in medicine and pharmacy.\n" +
        "- **Parts per million (ppm)** = (parts of the component ÷ total parts of all components) × \\(10^6\\), for solutes present in trace amounts; it can be mass to mass, volume to volume or mass to volume.\n" +
        "- The other ways are mole fraction, molality and molarity (next cards). Of all these, only molarity (built on a volume) shifts with temperature, since a liquid expands when warmed; mass %, ppm, mole fraction and molality stay put.",
      formula: {
        label: "Mass percentage and parts per million",
        latex: "\\text{Mass percent} = \\frac{\\text{mass of component}}{\\text{total mass of solution}} \\times 100, \\qquad \\text{ppm} = \\frac{\\text{parts of component}}{\\text{total parts}} \\times 10^{6}",
      },
      authoredExample: {
        prompt: "18 g of glucose is dissolved in 132 g of water. Find the mass percentage of glucose in the solution.",
        steps: [
          "Given: mass of glucose = 18 g, mass of water = 132 g.",
          "Total mass of solution = 18 + 132 = 150 g.",
          "Formula: mass % = \\(\\dfrac{\\text{mass of glucose}}{\\text{mass of solution}} \\times 100\\).",
          "Substitution: mass % = \\(\\dfrac{18}{150} \\times 100 = 12\\).",
        ],
        answer: "12% glucose by mass",
      },
      selfCheckExample: {
        prompt: "A 1500 g sample of water contains 0.006 g of lead. Express the lead content in ppm.",
        steps: [
          "ppm = \\(\\dfrac{\\text{mass of lead}}{\\text{mass of sample}} \\times 10^6\\).",
          "ppm = \\(\\dfrac{0.006}{1500} \\times 10^6 = 4\\).",
        ],
        answer: "4 ppm",
      },
      practiceSet: [
        { prompt: "What does a 5% (w/V) glucose solution contain?", answer: "5 g of glucose in every 100 mL of solution" },
        { prompt: "How much salt is present in 400 g of a 2% (w/w) salt solution?", answer: "\\(\\dfrac{2}{100} \\times 400 = 8\\) g" },
        { prompt: "Name three ways of expressing concentration that do not change with temperature.", answer: "Any three of mass percentage, ppm, mole fraction and molality" },
      ],
      pyqExampleId: "e5479f6a-80de-4ae4-938b-ce0d2851dd55",
      traps: [
        {
          title: "Taking 100 g of solvent for a mass percentage",
          body: "A 10% (w/w) solution has 10 g of solute in 100 g of SOLUTION, so only 90 g of water. Using 100 g of water spoils every later step.",
        },
        {
          title: "Reading ppm as grams per litre",
          body: "For a dilute water solution 1 L weighs about 1 kg, that is \\(10^6\\) mg, so 1 ppm is about 1 mg per litre, not 1 g per litre.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-mole-fraction",
      name: "Mole fraction",
      intuition:
        "Count molecules, not grams. The mole fraction of a component is its share of all the moles in the solution. The shares of all the components add up to exactly 1, which gives you a free check at the end of every answer.",
      definition:
        "- **Mole fraction** of a component = number of moles of that component ÷ total number of moles of all components. Symbol \\(x\\).\n" +
        "- For a binary solution of A and B: \\(x_A = \\dfrac{n_A}{n_A + n_B}\\) and \\(x_B = \\dfrac{n_B}{n_A + n_B}\\), with \\(x_A + x_B = 1\\).\n" +
        "- It has no unit and does not change with temperature.\n" +
        "- From a mass percentage: take 100 g of solution, split it into solute and solvent, change each mass to moles (moles = mass ÷ molar mass), then divide.",
      formula: {
        label: "Mole fraction of A",
        latex: "x_A = \\frac{n_A}{n_A + n_B}, \\qquad x_A + x_B = 1",
        symbols: [
          { symbol: "\\(n_A, n_B\\)", meaning: "moles of A and of B in the solution" },
        ],
      },
      authoredExample: {
        prompt: "16 g of methanol (CH₃OH, molar mass 32 g mol⁻¹) is mixed with 90 g of water. Calculate the mole fraction of methanol and of water.",
        steps: [
          "Moles of methanol: \\(n = \\dfrac{16}{32} = 0.5\\) mol.",
          "Moles of water: \\(n = \\dfrac{90}{18} = 5\\) mol. Total = 5.5 mol.",
          "Formula: \\(x = \\dfrac{n}{n_{\\text{total}}}\\).",
          "\\(x_{\\text{methanol}} = \\dfrac{0.5}{5.5} = 0.091\\); \\(x_{\\text{water}} = \\dfrac{5}{5.5} = 0.909\\).",
          "Check: 0.091 + 0.909 = 1.",
        ],
        answer: "Methanol 0.091, water 0.909",
      },
      selfCheckExample: {
        prompt: "A mixture contains 3 mol of liquid A and 5 mol of liquid B. What is the mole fraction of B?",
        steps: ["Total moles = 3 + 5 = 8.", "\\(x_B = \\dfrac{5}{8}\\)."],
        answer: "0.625",
      },
      practiceSet: [
        { prompt: "How many moles of water are there in 72 g of water?", answer: "\\(\\dfrac{72}{18} = 4\\) mol" },
        { prompt: "In a binary solution the mole fraction of the solute is 0.2. What is the mole fraction of the solvent?", answer: "\\(1 - 0.2 = 0.8\\)" },
        { prompt: "Why does mole fraction have no unit?", answer: "It is moles divided by moles, a pure ratio" },
      ],
      pyqExampleId: "e30ea9bf-8d8d-4c07-8f31-317aa61f1b01",
      traps: [
        {
          title: "Dividing masses instead of moles",
          body: "A 30% solution does not have a mole fraction of 0.3. Change both masses to moles first; a heavy solute has far fewer moles than its mass suggests.",
        },
        {
          title: "Not checking the sum",
          body: "Find both mole fractions and add them: they must give 1. The board asks for 'each component' and gives a mark to the second value.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-molality",
      name: "Molality, and why it does not change with temperature",
      intuition:
        "In molality the moles of solute are shared out over the kilograms of SOLVENT. Masses do not change when you warm a solution, so molality stays fixed. That is why the boiling point and freezing point formulas use molality.",
      definition:
        "- **Molality (m)** = moles of solute ÷ mass of solvent in kg. Unit mol kg⁻¹ (written m, molal).\n" +
        "- With \\(w_2\\) g of solute of molar mass \\(M_2\\) in \\(w_1\\) g of solvent: \\(m = \\dfrac{w_2 \\times 1000}{M_2 \\times w_1}\\).\n" +
        "- Molality depends only on masses, so it is independent of temperature.\n" +
        "- **Molarity vs molality:** molarity uses the volume of the SOLUTION in litres and changes with temperature; molality uses the mass of the SOLVENT in kg and does not.",
      formula: {
        label: "Molality",
        latex: "m = \\frac{\\text{moles of solute}}{\\text{mass of solvent in kg}} = \\frac{w_2 \\times 1000}{M_2 \\times w_1}",
        symbols: [
          { symbol: "\\(w_2, M_2\\)", meaning: "mass in grams and molar mass of the solute" },
          { symbol: "\\(w_1\\)", meaning: "mass of the solvent in grams" },
        ],
      },
      authoredExample: {
        prompt: "A student dissolves 8.55 g of sucrose (molar mass 342 g mol⁻¹) in 250 g of water. What is the molality of the solution?",
        steps: [
          "Given: \\(w_2 = 8.55\\) g, \\(M_2 = 342\\) g mol⁻¹, \\(w_1 = 250\\) g = 0.250 kg.",
          "Moles of sucrose = \\(\\dfrac{8.55}{342} = 0.025\\) mol.",
          "Formula: \\(m = \\dfrac{\\text{moles of solute}}{\\text{mass of solvent in kg}}\\).",
          "Substitution: \\(m = \\dfrac{0.025}{0.250} = 0.1\\) mol kg⁻¹.",
        ],
        answer: "0.1 mol kg⁻¹ (0.1 m)",
      },
      selfCheckExample: {
        prompt: "0.25 mol of urea is dissolved in 500 g of water. Find the molality.",
        steps: ["Mass of water = 0.500 kg.", "\\(m = \\dfrac{0.25}{0.500}\\)."],
        answer: "0.5 mol kg⁻¹",
      },
      practiceSet: [
        { prompt: "Calculate the molality of 9.2 g of ethanol (molar mass 46 g mol⁻¹) in 200 g of water.", answer: "\\(\\dfrac{9.2/46}{0.200} = \\dfrac{0.2}{0.200} = 1.0\\) mol kg⁻¹" },
        { prompt: "A solution is warmed from 20 °C to 40 °C. Which changes, its molarity or its molality?", answer: "Molarity decreases (the volume grows); molality stays the same" },
        { prompt: "For a 10% (w/w) solution, what mass of solvent goes into the molality?", answer: "90 g per 100 g of solution, that is 0.090 kg" },
      ],
      pyqExampleId: "d25ddd03-5bc1-4ee4-89ae-10ad88568ca3",
      traps: [
        {
          title: "Using the mass of the solution",
          body: "Molality divides by the mass of the SOLVENT only. In a percentage question, subtract the solute's mass first.",
        },
        {
          title: "Forgetting to change grams to kilograms",
          body: "250 g of water is 0.250 kg. Dividing by 250 gives an answer a thousand times too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-molarity",
      name: "Molarity, and molarity from a density",
      intuition:
        "Molarity counts moles of solute in each litre of the finished SOLUTION. It is the handy unit in the laboratory, where you measure volumes, but a solution expands on warming, so its molarity falls a little as the temperature rises.",
      definition:
        "- **Molarity (M)** = moles of solute ÷ volume of solution in litres. Unit mol L⁻¹ (written M).\n" +
        "- Mass needed = molarity × volume in L × molar mass; and concentration in g L⁻¹ = molarity × molar mass.\n" +
        "- **From a mass percentage and a density:** take 100 g of solution, find the moles of solute, and get the volume of that 100 g from volume = mass ÷ density.\n" +
        "- Molarity changes with temperature, because volume does.\n" +
        "- **Normality** (asked once, in 2024) = gram equivalents of solute per litre of solution. The present NCERT book does not use normality, so give it little time.",
      formula: {
        label: "Molarity",
        latex: "M = \\frac{\\text{moles of solute}}{\\text{volume of solution in L}}",
      },
      authoredExample: {
        prompt: "A 20% (w/w) aqueous solution of urea (molar mass 60 g mol⁻¹) has a density of 1.05 g mL⁻¹. Calculate its molarity.",
        steps: [
          "Take 100 g of solution: it holds 20 g of urea. Moles of urea = \\(\\dfrac{20}{60} = 0.333\\) mol.",
          "Volume of 100 g of solution = \\(\\dfrac{100}{1.05} = 95.24\\) mL = 0.09524 L.",
          "Formula: \\(M = \\dfrac{\\text{moles of solute}}{\\text{volume in L}}\\).",
          "Substitution: \\(M = \\dfrac{0.333}{0.09524} = 3.50\\) mol L⁻¹.",
        ],
        answer: "3.50 M",
      },
      selfCheckExample: {
        prompt: "6.3 g of nitric acid (HNO₃, molar mass 63 g mol⁻¹) is dissolved to make 250 mL of solution. Find the molarity.",
        steps: ["Moles = \\(\\dfrac{6.3}{63} = 0.1\\) mol; volume = 0.250 L.", "\\(M = \\dfrac{0.1}{0.250}\\)."],
        answer: "0.4 M",
      },
      practiceSet: [
        { prompt: "What mass of glucose (molar mass 180 g mol⁻¹) is needed for 250 mL of a 0.2 M solution?", answer: "\\(0.2 \\times 0.250 \\times 180 = 9\\) g" },
        { prompt: "Why does the molarity of a solution fall slightly when it is heated?", answer: "The volume of the solution increases while the moles of solute stay the same" },
        { prompt: "A solution is 0.25 M in NaOH (molar mass 40 g mol⁻¹). Give its concentration in g L⁻¹.", answer: "\\(0.25 \\times 40 = 10\\) g L⁻¹" },
      ],
      pyqExampleId: "aa87934c-0a37-4941-b050-66a21d4e394e",
      traps: [
        {
          title: "Leaving the volume in mL",
          body: "Divide by the volume in LITRES. 450 mL is 0.450 L; using 450 gives an answer a thousand times too small.",
        },
        {
          title: "Using the volume of the solvent",
          body: "Molarity is per litre of SOLUTION. When a paper says the solute is dissolved in a volume of water, say that you take it as the volume of the solution.",
        },
        {
          title: "Using the mass of the solution as its volume",
          body: "When a density is given, 100 g of solution is NOT 100 mL. Divide the mass by the density to get the volume.",
        },
      ],
    },
  ],
};
