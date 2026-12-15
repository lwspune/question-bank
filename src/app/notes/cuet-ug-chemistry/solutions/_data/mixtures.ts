import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_SO_MIXTURES_NOTE: SubtopicNote = {
  subtopicName: "Concentration, Solubility and Raoult's Law",
  title: "Concentration, Solubility and Raoult's Law",
  oneLineDefinition:
    "What a solution is made of and how much of each part it holds: the types of solution, molarity, molality and mole fraction, how pressure and temperature change solubility, Raoult's law, and the solutions that deviate from it.",
  whyItMatters:
    "This page has 10 of the chapter's 19 questions, at least one every year. Three are concentration sums (molarity of a weighed solute, ranking molarities, molality from a percentage), two name a type of solution, two are on solubility and Henry's law, one uses Raoult's law, and two sort solutions into ideal, positive and negative deviation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcso-types",
      name: "Types of solutions",
      intuition:
        "A solution is a mixture that is the same all through. The part present in the larger amount is the solvent and decides the physical state; the other part is the solute. Either can be a gas, a liquid or a solid, which gives nine kinds.",
      definition:
        "- Name a solution as solute in solvent: glucose dissolved in water is solid in liquid.\n" +
        "- A **binary** solution has two components.\n" +
        "- **Saturated**: holds the most solute that will dissolve at that temperature; **unsaturated**: can take more.\n" +
        "- **Isotonic** solutions have the same osmotic pressure; the one with the higher osmotic pressure is **hypertonic**, the lower one **hypotonic**.",
      table: {
        columns: ["Solvent", "Solute", "Example"],
        rows: [
          { cells: ["Gas", "Gas", "Oxygen and nitrogen (air)"] },
          { cells: ["Gas", "Liquid", "Chloroform mixed with nitrogen"] },
          { cells: ["Gas", "Solid", "Iodine vapour in air"] },
          { cells: ["Liquid", "Gas", "Oxygen dissolved in water"] },
          { cells: ["Liquid", "Liquid", "Ethanol in water"] },
          { cells: ["Liquid", "Solid", "Glucose in water"] },
          { cells: ["Solid", "Gas", "Hydrogen in palladium"] },
          { cells: ["Solid", "Liquid", "Amalgam of mercury with sodium"] },
          { cells: ["Solid", "Solid", "Copper in gold (alloy)"] },
        ],
      },
      selfCheckExample: {
        prompt: "What type of solution is chloroform vapour mixed with nitrogen?",
        steps: ["The solvent, nitrogen, is a gas; the solute, chloroform, is a liquid."],
        answer: "Liquid in gas (gaseous solution)",
      },
      practiceSet: [
        { prompt: "What type of solution is an amalgam of mercury with sodium?", answer: "Liquid in solid" },
        { prompt: "Two solutions have the same osmotic pressure at a given temperature. What are they called?", answer: "Isotonic" },
        { prompt: "How many components does a binary solution have?", answer: "Two" },
        { prompt: "Which part of a solution decides its physical state?", answer: "The solvent" },
      ],
      pyqExampleId: "5d546ac4-05b7-4527-9e59-ade8a1d1bd5e",
      traps: [
        {
          title: "Solute first, then solvent",
          body: "Hydrogen in palladium is gas in solid, not solid in gas. The solvent is the one in larger amount and it sets the state of the whole solution.",
        },
        {
          title: "Hypertonic means higher osmotic pressure",
          body: "A hypertonic solution has the HIGHER osmotic pressure of the two; water flows into it. Do not swap it with hypotonic.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcso-concentration",
      name: "Molarity, molality and mole fraction",
      intuition:
        "Each measure of concentration divides the amount of solute by something different: molarity by the volume of solution, molality by the mass of solvent, mole fraction by the total moles. Molarity changes with temperature because volume does; molality and mole fraction do not.",
      definition:
        "- **Molarity** \\(M = \\dfrac{n_{\\text{solute}}}{V_{\\text{solution}}\\ (\\text{L})}\\), unit mol L\\(^{-1}\\).\n" +
        "- **Molality** \\(m = \\dfrac{n_{\\text{solute}}}{\\text{mass of solvent (kg)}}\\), unit mol kg\\(^{-1}\\).\n" +
        "- **Mole fraction** \\(x_A = \\dfrac{n_A}{n_A + n_B}\\); the fractions add up to 1.\n" +
        "- Mass percentage: grams of solute in 100 g of solution, so the solvent is 100 minus that.\n" +
        "- Same mass of solute in the same volume: molarity is inversely proportional to molar mass.\n" +
        "- Density is needed only to turn a mass of solution into a volume (for molarity), never for molality.",
      formula: {
        label: "Concentration",
        latex: "M = \\frac{n}{V\\,(\\text{L})}, \\qquad m = \\frac{n}{w_{\\text{solvent}}\\,(\\text{kg})}, \\qquad x_A = \\frac{n_A}{n_A + n_B}",
      },
      authoredExample: {
        prompt: "A solution is 10% urea by mass (molar mass 60 g mol⁻¹). Find its molality.",
        steps: [
          "In 100 g of solution: 10 g urea and 90 g water.",
          "Moles of urea \\(= 10/60 = 0.167\\).",
          "\\(m = 0.167/0.090 = 1.85\\ \\text{mol kg}^{-1}\\).",
        ],
        answer: "1.85 mol kg⁻¹",
      },
      selfCheckExample: {
        prompt: "Find the molarity of a solution with 9 g of glucose (molar mass 180 g mol⁻¹) in 500 mL of solution.",
        steps: ["Moles \\(= 9/180 = 0.05\\); \\(M = 0.05/0.5 = 0.1\\ \\text{M}\\)."],
        answer: "0.1 M",
      },
      practiceSet: [
        { prompt: "Which concentration term changes with temperature: molarity or molality?", answer: "Molarity" },
        { prompt: "2 g each of NaOH and glucose are dissolved separately to 1 L. Which solution has the higher molarity?", answer: "NaOH (smaller molar mass)" },
        { prompt: "The mole fraction of ethanol in a mixture with water is 0.2. What is the mole fraction of water?", answer: "0.8" },
        { prompt: "How many moles of KOH (molar mass 56 g mol⁻¹) are in 2.8 g?", answer: "0.05 mol" },
      ],
      pyqExampleId: "dbaaa8e3-f330-4f59-851c-8542ac8a8fdc",
      traps: [
        {
          title: "Molality divides by the SOLVENT",
          body: "In a 10% solution the solvent is 90 g, not 100 g. Dividing by the mass of the whole solution gives a wrong answer that is usually among the options.",
        },
        {
          title: "Grams to kilograms",
          body: "Molality needs the solvent in kilograms: 90 g is 0.090 kg. Leaving it in grams makes the answer 1000 times too small.",
        },
        {
          title: "Density is a decoy for molality",
          body: "A question that gives a density and asks for molality does not need it. Density turns a mass into a volume, which only molarity uses.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcso-solubility",
      name: "Solubility, temperature and Henry's law",
      intuition:
        "How much of a substance dissolves depends on temperature and, for a gas, on pressure. Pressing a gas onto a liquid pushes more of it in; heating a gas solution drives it out. For a solid, it depends on whether dissolving takes in heat or gives it out.",
      definition:
        "- **Henry's law**: the partial pressure of a gas over a solution is proportional to its mole fraction in the solution, \\(p = K_H\\,x\\).\n" +
        "- The larger \\(K_H\\), the LESS soluble the gas at a given pressure.\n" +
        "- A gas dissolves less as temperature rises (dissolving a gas gives out heat).\n" +
        "- For a solid in a nearly saturated solution (Le Chatelier): if dissolving is endothermic, solubility rises with temperature; if exothermic, it falls.\n" +
        "- Pressure has almost no effect on solids and liquids dissolving.\n" +
        "- Everyday cases: soda bottles sealed under high carbon dioxide pressure; **bends** in divers (nitrogen bubbles out of blood on surfacing fast); **anoxia** at high altitude (low oxygen pressure, low oxygen in blood).",
      formula: {
        label: "Henry's law",
        latex: "p = K_H\\, x",
      },
      authoredExample: {
        prompt: "At 298 K the Henry's law constant of a gas in water is 2 × 10⁵ bar. Find its mole fraction in water when its partial pressure is 1 bar.",
        steps: ["\\(x = \\dfrac{p}{K_H} = \\dfrac{1}{2 \\times 10^{5}} = 5 \\times 10^{-6}\\)."],
        answer: "5 × 10⁻⁶",
      },
      selfCheckExample: {
        prompt: "Why do divers breathing compressed air risk the bends when they come up too fast?",
        steps: ["At depth the high pressure dissolves more nitrogen in the blood (Henry's law). On a fast rise the pressure falls and the nitrogen comes out as bubbles."],
        answer: "Dissolved nitrogen bubbles out as the pressure falls",
      },
      practiceSet: [
        { prompt: "Gas X has a larger K_H than gas Y in water at the same temperature. Which is more soluble?", answer: "Y" },
        { prompt: "Does a gas dissolve more in cold water or in hot water?", answer: "Cold water" },
        { prompt: "Dissolving a salt absorbs heat. Does its solubility rise or fall when warmed?", answer: "It rises" },
        { prompt: "Why are soft drink bottles sealed under high pressure?", answer: "To dissolve more carbon dioxide (Henry's law)" },
      ],
      pyqExampleId: "b605c54b-9d85-47cc-9c7e-16f667f3bb1b",
      traps: [
        {
          title: "Bigger K_H, lower solubility",
          body: "Since \\(x = p/K_H\\), a gas with a larger Henry's constant dissolves less. Reading \\(K_H\\) as a solubility gets the order backwards.",
        },
        {
          title: "Pressure barely moves a solid's solubility",
          body: "Henry's law is for gases. Solids and liquids are almost incompressible, so raising the pressure hardly changes how much of them dissolves.",
        },
        {
          title: "Endothermic dissolving: more when hot",
          body: "If dissolving absorbs heat, heating favours it. Pairing 'endothermic' with 'solubility decreases' is the usual wrong statement.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcso-raoult",
      name: "Raoult's law and vapour pressure",
      intuition:
        "In a mixture of two volatile liquids each one evaporates only from its share of the surface. So each part's vapour pressure is its pure vapour pressure scaled by its mole fraction, and the total is the sum of the two parts.",
      definition:
        "- For volatile A and B: \\(p_A = p_A^{\\circ}x_A\\), \\(p_B = p_B^{\\circ}x_B\\), \\(p_{\\text{total}} = p_A^{\\circ}x_A + p_B^{\\circ}x_B\\).\n" +
        "- With \\(x_A = 1 - x_B\\) the total is a straight line between the two pure vapour pressures.\n" +
        "- A liquid boils when its vapour pressure equals the outside pressure, so 'boils at pressure P' means \\(p_{\\text{total}} = P\\).\n" +
        "- A non-volatile solute lowers the solvent's vapour pressure: \\(\\dfrac{p^{\\circ} - p}{p^{\\circ}} = x_{\\text{solute}}\\) (relative lowering).\n" +
        "- The vapour is richer in the more volatile liquid (the one with the higher pure vapour pressure).",
      formula: {
        label: "Raoult's law",
        latex: "p_{\\text{total}} = p_A^{\\circ}x_A + p_B^{\\circ}x_B, \\qquad \\frac{p^{\\circ} - p}{p^{\\circ}} = x_{\\text{solute}}",
      },
      authoredExample: {
        prompt: "Pure liquids P and Q have vapour pressures 200 mm Hg and 600 mm Hg. A mixture of them has a total vapour pressure of 300 mm Hg. Find the mole fraction of Q.",
        steps: [
          "\\(200(1 - x_Q) + 600\\,x_Q = 300\\).",
          "\\(400\\,x_Q = 100\\), so \\(x_Q = 0.25\\).",
        ],
        answer: "0.25",
      },
      selfCheckExample: {
        prompt: "A mixture has equal moles of liquids with pure vapour pressures 300 mm Hg and 100 mm Hg. Find its total vapour pressure.",
        steps: ["\\(p = 300(0.5) + 100(0.5) = 200\\ \\text{mm Hg}\\)."],
        answer: "200 mm Hg",
      },
      practiceSet: [
        { prompt: "What does the total vapour pressure of a mixture equal at its boiling point?", answer: "The outside pressure" },
        { prompt: "A non-volatile solute has mole fraction 0.1. By what fraction does the solvent's vapour pressure fall?", answer: "0.1 (10%)" },
        { prompt: "In the vapour over a mixture, which liquid is in excess: the more or the less volatile?", answer: "The more volatile" },
      ],
      pyqExampleId: "71b95b41-7aa9-4608-af42-41d4511a236e",
      traps: [
        {
          title: "Mole fraction, then percentage",
          body: "Solve for the mole fraction first; the mole percentage is that times 100. Options often list both the fraction of one liquid and of the other, so check which one is asked.",
        },
        {
          title: "Relative lowering equals the SOLUTE's fraction",
          body: "\\((p^{\\circ} - p)/p^{\\circ}\\) is the mole fraction of the solute, not of the solvent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcso-deviation",
      name: "Ideal and non-ideal solutions",
      intuition:
        "Raoult's law holds exactly when the two kinds of molecule attract each other just as they attract their own kind. If the mixed attractions are weaker, molecules escape more easily and the vapour pressure rises above the law; if they are stronger, it falls below.",
      definition:
        "- **Ideal**: obeys Raoult's law at all compositions; mixing changes neither the volume nor the heat (both zero). Solutions that deviate are non-ideal, that is, real solutions.\n" +
        "- **Positive deviation**: A-B attractions weaker than A-A and B-B; vapour pressure higher than Raoult's law; mixing expands and absorbs heat.\n" +
        "- **Negative deviation**: A-B attractions stronger; vapour pressure lower; mixing contracts and gives out heat.\n" +
        "- **Azeotrope**: a mixture that boils at a constant temperature with vapour of the same composition, so distillation cannot separate it. Positive deviation gives a minimum-boiling azeotrope (about 95% ethanol by volume); negative deviation a maximum-boiling one (nitric acid and water).",
      table: {
        columns: ["Type", "Vapour pressure", "Examples"],
        rows: [
          { cells: ["Ideal", "Follows Raoult's law", "Bromoethane and chloroethane; benzene and toluene; n-hexane and n-heptane"] },
          { cells: ["Positive deviation", "Higher than Raoult's law", "Ethanol and acetone; carbon disulphide and acetone"] },
          { cells: ["Negative deviation", "Lower than Raoult's law", "Phenol and aniline; chloroform and acetone; nitric acid and water"] },
        ],
      },
      selfCheckExample: {
        prompt: "Chloroform and acetone form hydrogen bonds with each other. Which deviation do they show?",
        steps: ["The mixed attraction is stronger than either liquid's own, so fewer molecules escape: the vapour pressure falls below Raoult's law."],
        answer: "Negative deviation",
      },
      practiceSet: [
        { prompt: "Is benzene with toluene ideal or non-ideal?", answer: "Nearly ideal" },
        { prompt: "Does mixing two liquids that show positive deviation absorb or give out heat?", answer: "It absorbs heat" },
        { prompt: "What kind of azeotrope does a solution with negative deviation form?", answer: "Maximum boiling" },
        { prompt: "What is a solution that does not obey Raoult's law called?", answer: "Non-ideal (real) solution" },
      ],
      pyqExampleId: "ba5837e4-c03b-4131-a946-c45a9dd55f0c",
      traps: [
        {
          title: "Weaker mixed attraction means HIGHER vapour pressure",
          body: "Positive deviation comes from weaker A-B attractions: molecules escape more easily. It is the stronger attraction (hydrogen bonds between the two) that gives negative deviation.",
        },
        {
          title: "An azeotrope is a mixture, not a pure liquid",
          body: "It boils at one temperature like a pure liquid, but it is a mixture of fixed composition that distillation cannot separate further.",
        },
      ],
    },
  ],
};
