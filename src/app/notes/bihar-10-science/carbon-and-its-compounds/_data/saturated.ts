import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CC_SATURATED_NOTE: SubtopicNote = {
  subtopicName: "Saturated and Unsaturated Carbon Compounds",
  title: "Hydrocarbons, Carbon Chains and Everyday Fuels",
  oneLineDefinition:
    "A hydrocarbon has only carbon and hydrogen; with single bonds only it is saturated (an alkane), with a double or triple bond it is unsaturated, and its carbons can form straight chains, branches or rings.",
  whyItMatters:
    "6 questions, all MCQs, from 2024 to 2026. LPG's main gas came in both 2025 and 2026. The other MCQs asked which family is saturated (2025), which formula is a hydrocarbon (2026), which gas is used in welding (2024) and how many isomers pentane has (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btscc-hydrocarbons",
      name: "Hydrocarbons: saturated and unsaturated",
      intuition:
        "Think of a bus where every seat is taken: that is a saturated molecule, with every spare bond of carbon filled by a hydrogen. When two carbons use a double or triple bond between themselves, seats are left empty, and the molecule can still take in more atoms.",
      definition:
        "- A **hydrocarbon** is a compound of **carbon and hydrogen only**. Water, carbon dioxide and nitric acid are not hydrocarbons, because they contain oxygen or nitrogen.\n" +
        "- **Saturated:** the carbons are joined by **single bonds only**. Saturated hydrocarbons are the **alkanes** (methane, ethane, propane, butane).\n" +
        "- **Unsaturated:** there is at least one **double bond** (an **alkene**) or **triple bond** (an **alkyne**) between two carbons.\n" +
        "- Unsaturated hydrocarbons are more reactive. They add hydrogen in the presence of a nickel catalyst, and they burn with a yellow, sooty flame.\n" +
        "- Quick test for an open chain of n carbons: a saturated one has \\(2n + 2\\) hydrogens. Fewer hydrogens means a double or triple bond.",
      table: {
        columns: ["Point", "Saturated", "Unsaturated"],
        rows: [
          { cells: ["Bonds between carbons", "Single only", "At least one double or triple"] },
          {
            cells: ["Family", "Alkanes", "Alkenes and alkynes"],
            noteAmber: "Board 2025 MCQ: of alkane, alkene and alkyne, only alkane is saturated.",
            pyqExampleId: "3fbfe546-9edc-4bb1-950b-855c1b135d17",
          },
          { cells: ["Reactivity", "Fairly unreactive", "More reactive; take part in addition"] },
          { cells: ["Flame on burning", "Generally a clean flame", "Yellow flame with black smoke"] },
          { cells: ["Examples", "Ethane C₂H₆, hexane C₆H₁₄", "Ethene C₂H₄, ethyne C₂H₂"] },
        ],
      },
      practiceSet: [
        { prompt: "Is \\(\\text{C}_7\\text{H}_{16}\\) saturated or unsaturated?", answer: "Saturated: n = 7 gives 2n + 2 = 16 hydrogens" },
        { prompt: "Is \\(\\text{CH}_3\\text{OH}\\) a hydrocarbon?", answer: "No: it contains oxygen as well as carbon and hydrogen" },
        { prompt: "Which kind of hydrocarbon adds hydrogen when nickel is used as a catalyst?", answer: "An unsaturated one (an alkene or alkyne)" },
      ],
      pyqExampleId: "3e1477f2-2e82-45a7-bfa8-5b2b0ffb108d",
      traps: [
        {
          title: "Any carbon compound called a hydrocarbon",
          body: "Carbon dioxide and ethanol contain carbon, but they also contain oxygen. A hydrocarbon has carbon and hydrogen and nothing else.",
        },
        {
          title: "Alkene marked as saturated",
          body: "Saturated means single bonds ONLY. An alkene has a C=C double bond, so it is unsaturated, however long its chain.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btscc-chains",
      name: "Chains, branches and rings: counting isomers",
      intuition:
        "Carbon atoms can link to one another again and again, like beads on a string. The same beads can be strung in one long line or with side branches. Each different skeleton, filled up with hydrogens, is a different compound with the same formula.",
      definition:
        "- **Catenation** is carbon's power to bond with other carbon atoms and form long chains. Carbon shows it far more than any other element.\n" +
        "- The chains can be **straight**, **branched** or closed into **rings** (cyclohexane, C₆H₁₂, is a ring of six carbons).\n" +
        "- Compounds with the **same molecular formula** but **different structures** are **structural isomers**.\n" +
        "- To count isomers of an alkane, draw every different carbon skeleton. Start with the longest straight chain, then shorten the chain by one and put the spare carbon as a branch, and so on.\n" +
        "- A skeleton that is only another one turned round or flipped is the SAME compound. Count it once.\n" +
        "- Isomer counts to remember: butane 2, pentane 3, hexane 5.",
      formula: {
        label: "Same formula, different structure",
        latex: "\\text{isomers: same molecular formula} \\;+\\; \\text{different arrangement of carbon atoms}",
      },
      authoredExample: {
        prompt: "Find the structural isomers of hexane, \\(\\text{C}_6\\text{H}_{14}\\), by drawing the carbon skeletons.",
        steps: [
          "Six carbons in a straight line: n-hexane, \\(\\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3\\).",
          "Five carbons in the main chain and one branch: the branch on carbon 2 (2-methylpentane) or on carbon 3 (3-methylpentane). A branch on carbon 4 is the first one seen from the other end.",
          "Four carbons in the main chain and two branches: both on carbon 2 (2,2-dimethylbutane) or one each on carbons 2 and 3 (2,3-dimethylbutane).",
          "A three-carbon main chain cannot carry four carbons of branches without making a longer chain, so there are no more.",
          "Total: \\(1 + 2 + 2 = 5\\).",
        ],
        answer: "5 structural isomers",
      },
      selfCheckExample: {
        prompt: "A student writes \\(\\text{CH}_3\\text{CH(CH}_3)\\text{CH}_2\\text{CH}_2\\text{CH}_3\\) and \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH(CH}_3)\\text{CH}_3\\) as two different isomers of hexane. Is the student right?",
        steps: [
          "In the first, the branch is on the second carbon from the left end of a five-carbon chain.",
          "In the second, the branch is on the second carbon from the right end of a five-carbon chain.",
          "Turn the second drawing round and it is the first one. Both are 2-methylpentane.",
        ],
        answer: "No: they are the same compound, so they count as one isomer",
      },
      practiceSet: [
        { prompt: "What name is given to carbon's ability to bond with other carbon atoms in long chains?", answer: "Catenation" },
        { prompt: "Give the formula of cyclohexane, the ring of six carbons with single bonds only.", answer: "\\(\\text{C}_6\\text{H}_{12}\\)" },
        { prompt: "Which has its carbon atoms in a ring: hexane or cyclohexane?", answer: "Cyclohexane" },
      ],
      pyqExampleId: "16ae0f2f-dae0-4c73-9f1a-49bcb1668e9f",
      traps: [
        {
          title: "One skeleton counted twice",
          body: "A methyl branch on carbon 2 from the left is the same as one on carbon 2 from the right. Turn each drawing round before you count it as new.",
        },
        {
          title: "Bending the chain makes no isomer",
          body: "Drawing a straight chain with a bend in it does not change the compound. Only a real branch or a ring gives a new structure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btscc-fuels",
      name: "Hydrocarbons in daily life: LPG, CNG and welding gas",
      intuition:
        "The gases we burn at home and in factories are small hydrocarbons. Which one is used where depends on how easily it can be stored and how hot its flame is.",
      definition:
        "- **LPG** (liquefied petroleum gas, the kitchen cylinder) is mainly **butane**, C₄H₁₀, with some propane. It is stored as a liquid under pressure.\n" +
        "- **CNG** (compressed natural gas) and **biogas** are mainly **methane**, CH₄.\n" +
        "- **Ethyne** (acetylene), C₂H₂, burnt in **pure oxygen** gives a very hot flame used for **welding** metals. With air it burns incompletely with a sooty flame that is not hot enough.\n" +
        "- Saturated hydrocarbons such as methane and butane burn with a clean flame in enough air. That is why they make good household fuels.",
      table: {
        columns: ["Gas or fuel", "Main hydrocarbon", "Use"],
        rows: [
          { cells: ["LPG", "Butane, C₄H₁₀", "Cooking gas in cylinders"] },
          { cells: ["CNG", "Methane, CH₄", "Fuel for buses and cars"] },
          { cells: ["Biogas", "Methane, CH₄", "Village cooking fuel"] },
          {
            cells: ["Oxy-acetylene", "Ethyne, C₂H₂, with oxygen", "Welding and cutting metals"],
            noteAmber: "Board 2024 MCQ: the gas used in welding is ethyne.",
            pyqExampleId: "4d83a0d8-74f9-437a-80a4-16ab0b7a6703",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which hydrocarbon is the main part of CNG?", answer: "Methane" },
        { prompt: "Why is a mixture of ethyne and air not used for welding?", answer: "Ethyne burns incompletely in air, giving a sooty flame that is not hot enough" },
        { prompt: "Which hydrocarbon is the main part of biogas?", answer: "Methane" },
      ],
      pyqExampleId: "1da8c0f5-7e58-448d-80ed-0ef7b71374d0",
      traps: [
        {
          title: "LPG and CNG mixed up",
          body: "LPG is mainly BUTANE. CNG and biogas are mainly METHANE. The MCQ lists all four small alkanes, so this is the slip it is set to catch.",
        },
        {
          title: "Ethene picked for welding",
          body: "The welding gas is ethyNe (acetylene, triple bond), not ethEne. Read the middle letter of the name.",
        },
      ],
    },
  ],
};
