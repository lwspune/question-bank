import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CC_SATURATION_NOTE: SubtopicNote = {
  subtopicName: "Saturated and Unsaturated Carbon Compounds",
  title: "Saturated, Unsaturated and Structural Isomers",
  oneLineDefinition:
    "A saturated compound has only single bonds between its carbon atoms; an unsaturated one has at least one double or triple bond; compounds with the same molecular formula but different structures are structural isomers.",
  whyItMatters:
    "1 question: in 2025 a long question asked two differences between saturated and unsaturated compounds, the structural isomers of butane, and the electron dot structure of methane.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktscc-sat-unsat",
      name: "Saturated and unsaturated compounds",
      intuition:
        "Saturated means full: every carbon already holds as many hydrogen atoms as it can, so there is nothing more to add. An unsaturated compound has a double or triple bond that can open up and take in more atoms.",
      definition:
        "- **Saturated compounds:** carbon atoms joined by **single bonds only**. The alkanes, such as methane and ethane.\n" +
        "- **Unsaturated compounds:** at least one **double or triple bond** between carbon atoms. Alkenes have a double bond (ethene), alkynes a triple bond (ethyne).\n" +
        "- Saturated hydrocarbons are fairly unreactive; unsaturated ones are more reactive and take part in addition reactions.\n" +
        "- Saturated hydrocarbons generally burn with a clean flame; unsaturated ones give a yellow flame with lots of black smoke.\n" +
        "- **Structural isomers:** compounds with the **same molecular formula** but **different structures**. Butane, C₄H₁₀, has two: a straight chain and a branched chain.",
      table: {
        columns: ["Feature", "Saturated", "Unsaturated"],
        rows: [
          { cells: ["Bond between carbons", "Single bonds only", "At least one double or triple bond"] },
          { cells: ["Example", "Propane, CH₃-CH₂-CH₃", "Propene, CH₃-CH=CH₂"] },
          { cells: ["General formula", "Alkanes CₙH₂ₙ₊₂", "Alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂"] },
          { cells: ["Reactivity", "Fairly unreactive; substitution in sunlight", "More reactive; addition reactions"] },
          { cells: ["Flame on burning", "Clean, blue flame", "Yellow, sooty flame"] },
        ],
      },
      practiceSet: [
        { prompt: "Is propyne, CH₃-C≡CH, saturated or unsaturated?", answer: "Unsaturated: it has a triple bond" },
        { prompt: "How many hydrogen atoms does an alkane with six carbon atoms have?", answer: "Fourteen (C₆H₁₄)" },
        { prompt: "Which kind of hydrocarbon leaves black soot on a metal plate held over its flame?", answer: "An unsaturated hydrocarbon" },
      ],
      pyqExampleId: "d0d74176-4e67-4e4a-88ff-05865f47856f",
      traps: [
        {
          title: "A ring taken as unsaturated",
          body: "A ring is not a double bond. Cyclohexane, C₆H₁₂, is a ring of single bonds, so it is saturated even though it has fewer hydrogens than hexane.",
        },
        {
          title: "Differences that cover one side",
          body: "Each difference must say what the saturated compound does AND what the unsaturated one does: single bonds against double or triple bonds, clean flame against sooty flame.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktscc-isomers",
      name: "Drawing structural isomers",
      intuition:
        "Take the same set of atoms and join the carbons in a different pattern. If you have to break a bond to turn one drawing into the other, they are different compounds.",
      definition:
        "- Keep the **molecular formula fixed** and change only how the carbons are joined.\n" +
        "- Start with the **longest straight chain**. Then shorten the chain by one carbon and hang that carbon on an inner carbon as a branch.\n" +
        "- Fill each carbon up to four bonds with hydrogen at the end.\n" +
        "- Bending a chain on paper does not make a new isomer: the same atoms are still joined in the same order.\n" +
        "- Butane has 2 isomers: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_3\\) and \\(\\text{CH}_3\\text{CH}(\\text{CH}_3)\\text{CH}_3\\).",
      authoredExample: {
        prompt: "Draw the structural isomers of pentane, C₅H₁₂, as condensed formulas.",
        steps: [
          "Straight chain of five carbons: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_3\\).",
          "Chain of four with one branch on the second carbon: \\(\\text{CH}_3\\text{CH}(\\text{CH}_3)\\text{CH}_2\\text{CH}_3\\).",
          "Chain of three with two branches on the middle carbon: \\(\\text{C}(\\text{CH}_3)_4\\).",
          "Each formula has 5 carbons and 12 hydrogens, so each is C₅H₁₂. A branch on the third carbon of the four-chain is the same as the second, so there is no fourth isomer.",
        ],
        answer: "Three isomers: a straight chain, one branch, two branches",
      },
      practiceSet: [
        { prompt: "What do structural isomers have in common?", answer: "The same molecular formula" },
        { prompt: "How many structural isomers does pentane have?", answer: "Three" },
        { prompt: "Can propane, C₃H₈, have a branched isomer?", answer: "No: three carbons can only be joined in one chain" },
      ],
      traps: [
        {
          title: "A bent chain counted as a new isomer",
          body: "Drawing the same straight chain with a turn in it is not a new compound. Check the order in which the carbons are joined, not the shape on paper.",
        },
      ],
    },
  ],
};
