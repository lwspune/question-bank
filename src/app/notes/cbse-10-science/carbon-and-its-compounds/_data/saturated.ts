import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CC_SATURATED_NOTE: SubtopicNote = {
  subtopicName: "Saturated and Unsaturated Carbon Compounds",
  title: "Catenation, Saturated and Unsaturated Compounds, and Isomers",
  oneLineDefinition:
    "Carbon links to itself in chains, branches and rings (catenation); compounds with only single bonds are saturated, those with double or triple bonds unsaturated, and compounds with one molecular formula but different structures are structural isomers.",
  whyItMatters:
    "29 questions, twenty-four of them from the board papers. The board asks how many single and double bonds benzene has, which hydrocarbon in a list is the odd one out, the two isomers of butane, and three assertion-reason items in 2026 alone on catenation and the strength of the C–C bond.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctscc-catenation",
      name: "Why carbon forms so many compounds",
      intuition:
        "Most elements can join only a few atoms of their own kind together. Carbon links to itself again and again, in long chains, branches and rings, and each carbon still has bonds left over for hydrogen, oxygen or nitrogen. That is why there are millions of carbon compounds.",
      definition:
        "- **Catenation:** the unique ability of carbon to form bonds with other carbon atoms, giving **long chains, branched chains and rings**. The C–C bond is **very strong** and stable.\n" +
        "- **Tetravalency:** with a valency of four, each carbon can bond with four other atoms of carbon or of other elements (H, O, N, S, Cl and others).\n" +
        "- Silicon also catenates, but its compounds are very reactive and its chains reach only about seven or eight atoms.",
      table: {
        columns: ["Property", "What it gives"],
        rows: [
          {
            cells: ["Catenation, from the strong C–C bond", "Chains, branches and rings of carbon atoms"],
            noteAmber: "Board 2026: one Reason said the C–C bond is weak because carbon is small. It is strong, so that Reason is false.",
            pyqExampleId: "6eeea08e-8f98-48ab-a92d-4db4f25e371e",
          },
          { cells: ["Tetravalency", "Bonds to four other atoms, of many elements"] },
          { cells: ["Small size", "Strong bonds with most elements, so stable compounds"] },
        ],
      },
      practiceSet: [
        { prompt: "What are the two properties of carbon which lead to the huge number of carbon compounds?", answer: "Catenation and tetravalency" },
        { prompt: "What is catenation?", answer: "The ability of carbon to form bonds with other carbon atoms, giving chains, branches and rings" },
        { prompt: "Why do carbon compounds form chains, branches and rings?", answer: "Because carbon shows catenation" },
      ],
      pyqExampleId: "f4ecea27-4d35-4004-8d0f-79b8408a30cd",
      traps: [
        {
          title: "Calling the C–C bond weak",
          body: "Catenation happens because the C–C bond is strong and stable.",
        },
        {
          title: "Naming only one property",
          body: "Two properties are asked for: catenation and tetravalency.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscc-sat-unsat",
      name: "Saturated and unsaturated hydrocarbons",
      intuition:
        "If every carbon in a chain is joined to its neighbours by single bonds, the molecule holds as much hydrogen as it can: it is saturated. A double or triple bond means fewer hydrogens and room for more, so the molecule is unsaturated and reacts more readily.",
      definition:
        "- **Hydrocarbons** are compounds of carbon and hydrogen only.\n" +
        "- **Saturated** hydrocarbons (**alkanes**, CₙH₂ₙ₊₂) have only **single bonds**: methane, ethane, propane, butane.\n" +
        "- **Unsaturated** hydrocarbons have a **double bond** (**alkenes**, CₙH₂ₙ: ethene, propene) or a **triple bond** (**alkynes**, CₙH₂ₙ₋₂: ethyne, propyne).\n" +
        "- Carbon atoms can also form **rings**: **cyclohexane** C₆H₁₂ is a saturated ring; **benzene** C₆H₆ is a ring with alternate single and double bonds.\n" +
        "- **Test:** unsaturated compounds burn with a **yellow, sooty flame**; saturated ones with a **clean blue flame**. Only unsaturated compounds take part in addition reactions.",
      formula: {
        label: "General formulas",
        latex: "\\text{Alkane } \\text{C}_n\\text{H}_{2n+2};\\quad \\text{Alkene } \\text{C}_n\\text{H}_{2n};\\quad \\text{Alkyne } \\text{C}_n\\text{H}_{2n-2}",
      },
      authoredExample: {
        prompt: "Classify C₃H₆, C₃H₈, C₄H₆ and C₆H₁₂ (a ring) as saturated or unsaturated, and name the series of each open-chain compound.",
        steps: [
          "C₃H₈ fits CₙH₂ₙ₊₂: propane, an alkane, saturated.",
          "C₃H₆ fits CₙH₂ₙ: propene, an alkene, unsaturated.",
          "C₄H₆ fits CₙH₂ₙ₋₂: butyne, an alkyne, unsaturated.",
          "C₆H₁₂ as a ring is cyclohexane, all single bonds: saturated.",
        ],
        answer: "Saturated: C₃H₈, cyclohexane; unsaturated: C₃H₆, C₄H₆",
      },
      selfCheckExample: {
        prompt: "How many single and double bonds are there in a molecule of benzene?",
        steps: [
          "Six C–H single bonds.",
          "The ring has alternate bonds: three C–C single and three C=C double.",
        ],
        answer: "9 single and 3 double",
      },
      practiceSet: [
        { prompt: "Which hydrocarbon is different from the others: C₄H₁₀, C₇H₁₄, C₅H₁₂, C₂H₆?", answer: "C₇H₁₄ (the others are alkanes)" },
        { prompt: "Which of C₂H₆, C₃H₈, C₃H₆, C₂H₂ and CH₄ undergo addition reactions?", answer: "C₃H₆ and C₂H₂" },
        { prompt: "Name a hydrocarbon with one C–C bond and one C≡C bond.", answer: "Propyne, CH₃–C≡CH" },
      ],
      pyqExampleId: "e79cb61c-bb98-4458-969d-5724aaec9f1c",
      traps: [
        {
          title: "Calling cyclohexane unsaturated",
          body: "Cyclohexane C₆H₁₂ has the alkene formula but only single bonds: it is a saturated ring.",
        },
        {
          title: "Forgetting the C–H bonds in benzene",
          body: "Benzene has six C–H bonds besides the three single C–C bonds, so nine single bonds in all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscc-isomers",
      name: "Structural isomers",
      intuition:
        "Four carbon atoms can sit in a straight line or three in a line with one hanging off the middle. Both arrangements carry ten hydrogens: the same formula, C₄H₁₀, but two different compounds.",
      definition:
        "- **Structural isomers** are compounds with the **same molecular formula** but **different structures**.\n" +
        "- Butane C₄H₁₀ has two: **n-butane** (straight chain) and **isobutane** (2-methylpropane, branched).\n" +
        "- **Propane** has no isomer: three carbons can be arranged in one way only.\n" +
        "- **Pentane** C₅H₁₂ has three isomers.\n" +
        "- Isomers can also differ in functional group: **propanal** and **propanone** are both C₃H₆O.",
      formula: {
        label: "Isomers of butane",
        latex: "\\text{CH}_3\\text{-CH}_2\\text{-CH}_2\\text{-CH}_3 \\quad\\text{and}\\quad \\text{CH}_3\\text{-CH(CH}_3\\text{)-CH}_3",
      },
      authoredExample: {
        prompt: "Draw the structural isomers of pentane, C₅H₁₂.",
        steps: [
          "Straight chain: \\(\\text{CH}_3\\text{-CH}_2\\text{-CH}_2\\text{-CH}_2\\text{-CH}_3\\) (n-pentane).",
          "Four in a line, one branch on the second carbon: \\(\\text{CH}_3\\text{-CH(CH}_3\\text{)-CH}_2\\text{-CH}_3\\).",
          "Three in a line, two branches on the middle carbon: \\(\\text{C(CH}_3\\text{)}_4\\).",
        ],
        answer: "Three isomers",
      },
      practiceSet: [
        { prompt: "What are structural isomers?", answer: "Compounds with the same molecular formula but different structures" },
        { prompt: "Why does propane have no structural isomers?", answer: "Its three carbon atoms can be arranged in only one way" },
        { prompt: "Are propanal and propanone isomers? Why?", answer: "Yes: both have the formula C₃H₆O but different structures" },
      ],
      pyqExampleId: "d1b7656a-ba21-4dc1-929a-1f7cb1ce034c",
      traps: [
        {
          title: "Drawing a bent chain as a new isomer",
          body: "A straight chain drawn with a bend is the same compound. An isomer needs a different branching or a different functional group.",
        },
        {
          title: "Calling isomers homologues",
          body: "Homologues differ by CH₂ in formula; isomers have the same formula (board 2026).",
        },
      ],
    },
  ],
};
