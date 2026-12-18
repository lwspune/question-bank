import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_CC_HYDROCARBONS_NOTE: SubtopicNote = {
  subtopicName: "Saturated and Unsaturated Hydrocarbons",
  title: "Hydrocarbons: Saturated and Unsaturated, Chains and Rings",
  oneLineDefinition:
    "Hydrocarbons contain only carbon and hydrogen; they are saturated (alkanes, single bonds only) or unsaturated (alkenes with a C=C double bond, alkynes with a C≡C triple bond), in straight chains, branched chains or rings.",
  whyItMatters:
    "13 questions, six of them from board papers. The board asked the correlation alkene : C=C :: alkyne (2020), to define hydrocarbons and name their types (2020), a table of straight-chain alkanes (2020), to tell a saturated from an unsaturated hydrocarbon (2022), the combustible component of L.P.G. (2022) and a passage on hydrocarbons, alkenes and alkynes (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-cc-saturated",
      name: "Saturated and unsaturated: alkanes, alkenes and alkynes",
      intuition:
        "A saturated hydrocarbon is full: every carbon already has four single bonds and cannot take more atoms. An unsaturated one has a double or triple bond, which can open up and take in more atoms, so it is more reactive.",
      definition:
        "- **Hydrocarbons:** compounds that contain carbon and hydrogen as the only two elements. They are the simplest, fundamental organic compounds. The smallest is **methane**, CH₄.\n" +
        "- **Saturated compounds:** all valencies satisfied by single bonds. Saturated hydrocarbons are called **alkanes** (ethane, propane).\n" +
        "- **Unsaturated compounds:** a double or triple bond between two carbon atoms. Hydrocarbons with a C=C double bond are **alkenes**; with a C≡C triple bond, **alkynes**.\n" +
        "- Generally, unsaturated compounds are **more reactive** than saturated compounds.\n" +
        "- To classify a molecular formula, compare it with the general formulae: \\(\\text{C}_n\\text{H}_{2n+2}\\) alkane, \\(\\text{C}_n\\text{H}_{2n}\\) alkene, \\(\\text{C}_n\\text{H}_{2n-2}\\) alkyne.",
      table: {
        columns: ["Feature", "Alkane", "Alkene", "Alkyne"],
        rows: [
          {
            cells: ["Bond between carbon atoms", "Single bonds only", "One C=C double bond", "One C≡C triple bond"],
            pyqExampleId: "51853e9b-5880-405b-8255-63738cae6dde",
            noteAmber: "Board 2020 asked the correlation alkene : C=C :: alkyne : C≡C.",
          },
          {
            cells: ["Saturated or unsaturated", "Saturated", "Unsaturated", "Unsaturated"],
            pyqExampleId: "c2d85e43-5572-4de7-92fb-34f56cdafaf6",
            noteAmber: "Board 2022 asked to identify the saturated and the unsaturated hydrocarbon from two structures.",
          },
          { cells: ["General formula", "CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂"] },
          {
            cells: ["First member", "Methane, CH₄", "Ethene, C₂H₄ (CH₂=CH₂)", "Ethyne, C₂H₂ (CH≡CH)"],
            pyqExampleId: "d44152c0-8e18-46da-9b3b-44713f77f5ae",
            noteAmber: "Board 2024 gave a passage and asked to differentiate between alkene and alkyne.",
          },
          { cells: ["Reactivity", "Less reactive", "More reactive", "More reactive"] },
        ],
      },
      selfCheckExample: {
        prompt: "Classify C₅H₁₂ and C₄H₆ as alkane, alkene or alkyne, and say which is saturated.",
        steps: [
          "\\(\\text{C}_5\\text{H}_{12}\\): \\(n = 5\\) and \\(2n + 2 = 12\\), so it fits \\(\\text{C}_n\\text{H}_{2n+2}\\). It is an alkane, saturated.",
          "\\(\\text{C}_4\\text{H}_6\\): \\(n = 4\\) and \\(2n - 2 = 6\\), so it fits \\(\\text{C}_n\\text{H}_{2n-2}\\). It is an alkyne, unsaturated.",
        ],
        answer: "C₅H₁₂ is an alkane (saturated); C₄H₆ is an alkyne (unsaturated)",
      },
      practiceSet: [
        { prompt: "Define hydrocarbons.", answer: "Compounds that contain carbon and hydrogen as the only two elements" },
        { prompt: "Which is more reactive, propane or propene?", answer: "Propene, because it is unsaturated" },
        { prompt: "Write the molecular formula of the second member of the alkyne series.", answer: "C₃H₄ (propyne)" },
      ],
      pyqExampleId: "c2d85e43-5572-4de7-92fb-34f56cdafaf6",
      traps: [
        {
          title: "Unsaturated means less hydrogen, not 'no hydrogen'",
          body: "An unsaturated hydrocarbon still has hydrogen atoms. It is unsaturated because it has a double or triple bond between two carbons.",
        },
        {
          title: "A one-sided 'differentiate'",
          body: "When asked to differentiate alkene and alkyne, give each point for both: the bond, the general formula and an example of each.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-cc-alkanes",
      name: "Straight-chain alkanes from methane to decane",
      intuition:
        "Draw the carbon chain, then hang hydrogens on it until every carbon has four bonds. The two end carbons take three hydrogens each and every middle carbon takes two.",
      definition:
        "- Join the carbon atoms in a straight chain with single bonds, then fill the remaining valencies with hydrogen.\n" +
        "- Names in order: **methane, ethane, propane, butane, pentane, hexane, heptane, octane, nonane, decane** (1 to 10 carbon atoms).\n" +
        "- The molecular formula follows \\(\\text{C}_n\\text{H}_{2n+2}\\).\n" +
        "- **From the book:** natural gas is mainly methane. Crude oil, formed from dead organisms buried under the sea floor over millions of years, is a mixture of thousands of compounds, mainly hydrocarbons. CNG, LPG, petrol, kerosene, diesel and lubricants are separated from it by fractional distillation.\n" +
        "- Cooking gas (L.P.G.) is a mixture of **propane** (C₃H₈) and **butane** (C₄H₁₀).",
      formula: {
        label: "General formula of alkanes",
        latex: "\\text{C}_n\\text{H}_{2n+2}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of carbon atoms" },
          { symbol: "\\(2n+2\\)", meaning: "number of hydrogen atoms" },
        ],
      },
      authoredExample: {
        prompt: "Write the molecular formula and the condensed structural formula of heptane.",
        steps: [
          "Heptane has 7 carbon atoms, so n = 7.",
          "Hydrogen atoms: \\(2n + 2 = 2 \\times 7 + 2 = 16\\).",
          "Molecular formula: \\(\\text{C}_7\\text{H}_{16}\\).",
          "Structure: two end carbons with 3 H each and five middle carbons with 2 H each: \\(\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-\\text{CH}_3\\) (3 + 10 + 3 = 16 H).",
        ],
        answer: "C₇H₁₆; CH₃-CH₂-CH₂-CH₂-CH₂-CH₂-CH₃",
      },
      selfCheckExample: {
        prompt: "A straight-chain alkane has 22 hydrogen atoms. How many carbon atoms does it have, and what is its name?",
        steps: [
          "\\(2n + 2 = 22\\), so \\(2n = 20\\) and \\(n = 10\\).",
          "The alkane with ten carbon atoms is decane.",
        ],
        answer: "10 carbon atoms; decane, C₁₀H₂₂",
      },
      practiceSet: [
        { prompt: "Write the molecular formula of pentane.", answer: "C₅H₁₂" },
        { prompt: "Name the alkane C₈H₁₈.", answer: "Octane" },
        { prompt: "Name the main component of natural gas.", answer: "Methane" },
      ],
      pyqExampleId: "a9fc0b90-8246-4b0a-9903-38fd8841fb39",
      traps: [
        {
          title: "Two hydrogens on every carbon",
          body: "Only the middle carbons carry two hydrogens. The end carbons carry three each, which is where the extra 2 in 2n + 2 comes from.",
        },
        {
          title: "Ethane or ethene",
          body: "Ethane is C₂H₆ (single bond). C₂H₄ is ethene, an alkene. One letter changes the compound.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-cc-chains",
      name: "Straight chains, branched chains and rings",
      intuition:
        "The carbon atoms form the skeleton of the molecule and the hydrogens sit on the outside. The skeleton can be a line, a line with a branch, or a closed ring.",
      definition:
        "- The bonded carbon atoms lie at the core of the molecule like a **skeleton**; the hydrogen atoms are on the periphery. The carbon skeleton decides the **shape** of the molecule.\n" +
        "- **Straight chain:** carbon atoms joined one next to the other.\n" +
        "- **Branched chain:** a chain with a carbon attached as a side branch.\n" +
        "- **Closed chain (ring):** the carbon atoms form a ring, as in cyclohexane, C₆H₁₂, a ring of six carbon atoms.\n" +
        "- Each type can be **saturated or unsaturated**.\n" +
        "- **Benzene**, C₆H₆, is a cyclic unsaturated hydrocarbon with three alternate double bonds in its six-membered ring. Compounds with this unit are called **aromatic compounds**.",
      table: {
        columns: ["Type of chain", "Saturated example", "Unsaturated examples"],
        rows: [
          {
            cells: ["Straight chain", "Propane, C₃H₈", "Propene, C₃H₆; propyne, C₃H₄"],
            pyqExampleId: "d88eb825-8011-4f90-98d4-37126f9509e4",
          },
          { cells: ["Branched chain", "Isobutane, C₄H₁₀", "Isobutylene, C₄H₈"] },
          { cells: ["Ring (cyclic)", "Cyclopentane, C₅H₁₀; cyclohexane, C₆H₁₂", "Benzene, C₆H₆; cyclohexene, C₆H₁₀"] },
        ],
      },
      selfCheckExample: {
        prompt: "Cyclohexane has a ring of carbon atoms. Is it saturated or unsaturated? Give the reason.",
        steps: [
          "In cyclohexane every carbon of the ring is joined to its neighbours by single bonds and carries two hydrogen atoms.",
          "All valencies are satisfied by single bonds.",
        ],
        answer: "Saturated, because it has only single bonds, even though it is a ring",
      },
      practiceSet: [
        { prompt: "Give one example of an unsaturated branched-chain hydrocarbon.", answer: "Isobutylene, C₄H₈" },
        { prompt: "What decides the shape of a molecule of a carbon compound?", answer: "Its carbon skeleton" },
        { prompt: "Write the molecular formula of benzene and say why it is called aromatic.", answer: "C₆H₆; it has a six-membered ring with three alternate double bonds" },
      ],
      pyqExampleId: "d88eb825-8011-4f90-98d4-37126f9509e4",
      traps: [
        {
          title: "Every ring is unsaturated",
          body: "Cyclopentane and cyclohexane are rings with single bonds only, so they are saturated. Benzene and cyclohexene are the unsaturated rings.",
        },
        {
          title: "Three types of saturated hydrocarbons",
          body: "The three types are by the shape of the chain: straight, branched and cyclic. Alkane, alkene and alkyne are not the answer here.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-cc-hcreactions",
      name: "Telling substitution, addition and combustion apart",
      intuition:
        "Look at what happened to the molecule. One atom swapped for another: substitution. Everything joined into one product: addition. Burnt to carbon dioxide and water: combustion.",
      definition:
        "- **Saturated hydrocarbons** are not reactive because their C-H and C-C single bonds are very strong. But in **sunlight** they react rapidly with chlorine, and the chlorine atoms replace the hydrogen atoms one by one: a **substitution reaction**.\n" +
        "- Chlorination of methane gives four products: \\(\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{\\text{sunlight}} \\text{CH}_3\\text{Cl} + \\text{HCl}\\), then \\(\\text{CH}_2\\text{Cl}_2\\), \\(\\text{CHCl}_3\\) and \\(\\text{CCl}_4\\) in turn.\n" +
        "- **Unsaturated hydrocarbons** have a multiple bond as their functional group. They undergo **addition**: the product contains all the atoms of both reactants and is saturated.\n" +
        "- **Combustion:** a hydrocarbon burns in oxygen to give carbon dioxide and water, with heat and light.",
      table: {
        columns: ["Reaction type", "Clue in the equation", "Example"],
        rows: [
          { cells: ["Substitution", "One atom of the reactant is replaced; a small molecule such as HCl also forms", "Ethane and chlorine give chloroethane and HCl"] },
          {
            cells: ["Addition", "Two reactants give one product; a double or triple bond disappears", "Ethene and bromine give CH₂Br-CH₂Br, one product"],
            pyqExampleId: "8e3c5a7c-fc55-428e-823e-0f84cacd7114",
          },
          { cells: ["Combustion", "Products are CO₂ and H₂O", "Propane burns to carbon dioxide and water"] },
        ],
      },
      selfCheckExample: {
        prompt: "Identify the type of reaction: CH₂=CH₂ + H₂ gives CH₃-CH₃ in the presence of nickel.",
        steps: [
          "Two reactants give a single product.",
          "The double bond has disappeared and the product is saturated.",
        ],
        answer: "Addition reaction (addition of hydrogen)",
      },
      practiceSet: [
        { prompt: "Why do saturated hydrocarbons remain inert with most reagents?", answer: "Their C-H and C-C single bonds are very strong" },
        { prompt: "In the presence of which condition does methane react rapidly with chlorine?", answer: "Sunlight" },
        { prompt: "What are the products of complete combustion of a hydrocarbon?", answer: "Carbon dioxide and water, with heat and light" },
      ],
      pyqExampleId: "8e3c5a7c-fc55-428e-823e-0f84cacd7114",
      traps: [
        {
          title: "Chlorination called addition",
          body: "In chlorination of an alkane a hydrogen atom is replaced and HCl leaves. Atoms are swapped, not added, so it is substitution.",
        },
        {
          title: "Addition on an alkane",
          body: "Only unsaturated compounds can undergo addition, because the multiple bond is what opens up. An alkane reacts by substitution.",
        },
      ],
    },
  ],
};
