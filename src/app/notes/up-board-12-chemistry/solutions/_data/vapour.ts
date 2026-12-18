import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SO_VAPOUR_NOTE: SubtopicNote = {
  subtopicName: "Vapour Pressure of Liquid Solutions",
  title: "Vapour Pressure of Solutions: Raoult's Law",
  oneLineDefinition:
    "Raoult's law for a mixture of two volatile liquids (each partial pressure equals the pure vapour pressure times the mole fraction, and the total is their sum), and the same law for a solution of a non-volatile solute.",
  whyItMatters:
    "6 questions, all from UP Board papers of 2023 to 2025. The board asks to state or explain Raoult's law (2023, and twice in 2025), the total vapour pressure of a mixture of two liquids from their pure vapour pressures (2023 from moles, 2025 from masses of chloroform and dichloromethane), and in 2024 Raoult's law for a non-volatile solute with its mathematical expression. A full answer gives the statement, the equations and one line on what they mean.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcso-two-volatile",
      name: "Raoult's law for two volatile liquids",
      intuition:
        "In a mixture of two liquids, each kind of molecule has only part of the surface to escape from. So each liquid's vapour pressure falls to its own share, its mole fraction, of what it would be if pure. Add the two shares and you have the vapour pressure over the mixture, which changes in a straight line as the mixture changes.",
      definition:
        "- **Raoult's law:** for a solution of volatile liquids, the partial vapour pressure of each component is directly proportional to its mole fraction in the solution: \\(p_1 = p_1^{\\circ} x_1\\) and \\(p_2 = p_2^{\\circ} x_2\\), where \\(p^{\\circ}\\) is the vapour pressure of the pure component at the same temperature.\n" +
        "- **Dalton's law of partial pressures** gives the total: \\(p_{\\text{total}} = p_1 + p_2 = x_1 p_1^{\\circ} + x_2 p_2^{\\circ} = p_1^{\\circ} + (p_2^{\\circ} - p_1^{\\circ})\\,x_2\\).\n" +
        "- So the total vapour pressure varies linearly with the mole fraction of either component; it lies between \\(p_1^{\\circ}\\) and \\(p_2^{\\circ}\\).\n" +
        "- **Vapour phase:** the mole fraction of a component in the vapour is \\(y_i = \\dfrac{p_i}{p_{\\text{total}}}\\). At equilibrium the vapour holds a larger share of the more volatile liquid than the solution does.\n" +
        "- A mixture that follows these equations at every composition is called ideal (next page).",
      formula: {
        label: "Raoult's law with Dalton's law",
        latex: "p_1 = p_1^{\\circ}x_1, \\quad p_2 = p_2^{\\circ}x_2, \\quad p_{\\text{total}} = p_1^{\\circ}x_1 + p_2^{\\circ}x_2",
        symbols: [
          { symbol: "\\(p_1^{\\circ}, p_2^{\\circ}\\)", meaning: "vapour pressures of the pure liquids" },
          { symbol: "\\(x_1, x_2\\)", meaning: "mole fractions in the liquid solution" },
        ],
      },
      authoredExample: {
        prompt: "At a certain temperature the vapour pressures of pure liquids P and Q are 120 mm Hg and 300 mm Hg. A solution is made from 1 mol of P and 4 mol of Q. Find the total vapour pressure and the mole fraction of Q in the vapour.",
        steps: [
          "Mole fractions: \\(x_P = \\dfrac{1}{5} = 0.2\\), \\(x_Q = \\dfrac{4}{5} = 0.8\\).",
          "Partial pressures: \\(p_P = 120 \\times 0.2 = 24\\) mm Hg; \\(p_Q = 300 \\times 0.8 = 240\\) mm Hg.",
          "Total: \\(p_{\\text{total}} = 24 + 240 = 264\\) mm Hg.",
          "Vapour: \\(y_Q = \\dfrac{240}{264} = 0.91\\).",
        ],
        answer: "264 mm Hg; Q makes up 0.91 of the vapour",
      },
      selfCheckExample: {
        prompt: "Two liquids have pure vapour pressures 200 mm Hg (liquid 1) and 500 mm Hg (liquid 2). Find the total vapour pressure of an ideal solution in which \\(x_2 = 0.4\\).",
        steps: ["\\(p_{\\text{total}} = p_1^{\\circ} + (p_2^{\\circ} - p_1^{\\circ})x_2 = 200 + 300 \\times 0.4\\)."],
        answer: "320 mm Hg",
      },
      practiceSet: [
        { prompt: "Pure liquids 1 and 2 have vapour pressures 300 and 600 mm Hg. Their ideal solution has a total vapour pressure of 450 mm Hg. Find \\(x_2\\).", answer: "\\(450 = 300 + 300\\,x_2\\), so \\(x_2 = 0.5\\)" },
        { prompt: "In the vapour above a solution of two volatile liquids, which component is present in the larger proportion?", answer: "The more volatile one, the liquid with the higher pure vapour pressure" },
        { prompt: "What shape is the graph of total vapour pressure against mole fraction for an ideal solution?", answer: "A straight line, from \\(p_1^{\\circ}\\) at one end to \\(p_2^{\\circ}\\) at the other" },
      ],
      pyqExampleId: "6f9ce3b5-cc1f-45f7-8973-9c6f14089fb2",
      traps: [
        {
          title: "Adding the pure vapour pressures",
          body: "The total is NOT \\(p_1^{\\circ} + p_2^{\\circ}\\). Multiply each by its mole fraction first; the answer must lie between the two pure values.",
        },
        {
          title: "Using masses as mole fractions",
          body: "When the paper gives grams, change them to moles before finding \\(x\\). Chloroform (119.5 g mol⁻¹) and dichloromethane (85 g mol⁻¹) have very different molar masses.",
        },
        {
          title: "A statement without 'volatile' and 'mole fraction'",
          body: "Raoult's law speaks of the PARTIAL vapour pressure of each VOLATILE component and its MOLE FRACTION. Leaving any of the three out costs the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcso-non-volatile",
      name: "Raoult's law for a non-volatile solute",
      intuition:
        "Sugar molecules do not evaporate, but they still sit on the surface and take up room. Fewer solvent molecules are at the surface, so fewer escape, and the vapour pressure falls. Only the solvent makes vapour, so the vapour pressure is the pure solvent's value times the solvent's mole fraction.",
      definition:
        "- With a non-volatile solute, only the solvent is in the vapour. Raoult's law: \\(p_1 = x_1 p_1^{\\circ}\\).\n" +
        "- **Why it falls:** some of the surface is now taken by solute particles, which leaves less room for solvent molecules to escape from. The size of the drop is set by how much solute there is, not by which solute: NCERT notes that 1.0 mol of sucrose and 1.0 mol of urea, each in 1 kg of water, lower its vapour pressure almost equally.\n" +
        "- **Derivation, one step a line:**\n" +
        "- \\(p_1 = x_1 p_1^{\\circ}\\) and \\(x_1 = 1 - x_2\\).\n" +
        "- \\(p_1 = (1 - x_2)p_1^{\\circ}\\), so \\(p_1^{\\circ} - p_1 = x_2 p_1^{\\circ}\\).\n" +
        "- \\(\\dfrac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = x_2 = \\dfrac{n_2}{n_1 + n_2}\\): the relative lowering of vapour pressure equals the mole fraction of the solute.\n" +
        "- A graph of \\(p_1\\) against \\(x_1\\) is a straight line through the origin, rising to \\(p_1^{\\circ}\\) at \\(x_1 = 1\\).",
      formula: {
        label: "Raoult's law, non-volatile solute",
        latex: "p_1 = x_1\\,p_1^{\\circ}, \\qquad \\frac{p_1^{\\circ} - p_1}{p_1^{\\circ}} = x_2",
      },
      authoredExample: {
        prompt: "1 mol of a non-volatile solute is dissolved in 19 mol of a solvent whose vapour pressure is 80.0 kPa. Find the vapour pressure of the solution and its relative lowering.",
        steps: [
          "Mole fraction of solvent: \\(x_1 = \\dfrac{19}{1 + 19} = 0.95\\).",
          "Formula: \\(p_1 = x_1 p_1^{\\circ} = 0.95 \\times 80.0 = 76.0\\) kPa.",
          "Relative lowering: \\(\\dfrac{80.0 - 76.0}{80.0} = 0.05\\), which equals \\(x_2 = \\dfrac{1}{20}\\).",
        ],
        answer: "76.0 kPa; relative lowering 0.05",
      },
      selfCheckExample: {
        prompt: "The relative lowering of vapour pressure of a solution is 0.02 and the pure solvent's vapour pressure is 50.0 kPa. What is the vapour pressure of the solution?",
        steps: ["\\(p_1 = p_1^{\\circ}(1 - x_2) = 50.0 \\times 0.98\\)."],
        answer: "49.0 kPa",
      },
      practiceSet: [
        { prompt: "Why is the vapour pressure of a solution of glucose in water lower than that of pure water?", answer: "Glucose particles occupy part of the surface, so fewer water molecules escape into the vapour" },
        { prompt: "What does the relative lowering of vapour pressure equal?", answer: "The mole fraction of the solute" },
      ],
      pyqExampleId: "c81b04fd-bff9-4692-94af-d62635fd63e6",
      traps: [
        {
          title: "Using the solute's mole fraction in p = x p°",
          body: "In \\(p_1 = x_1 p_1^{\\circ}\\) the mole fraction is that of the SOLVENT. The solute's mole fraction gives the relative LOWERING.",
        },
      ],
    },
  ],
};
