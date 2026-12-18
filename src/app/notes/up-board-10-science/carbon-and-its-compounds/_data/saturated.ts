import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CC_SATURATED_NOTE: SubtopicNote = {
  subtopicName: "Saturated and Unsaturated Carbon Compounds",
  title: "Saturated and Unsaturated Hydrocarbons",
  oneLineDefinition:
    "Hydrocarbons with only single bonds are saturated (alkanes); those with a double or triple bond are unsaturated (alkenes and alkynes); benzene is a ring with alternate single and double bonds.",
  whyItMatters:
    "8 questions, six of them MCQs: pick the unsaturated or the saturated compound (2025, 2026), the alkene (2025), the alkyne formula and its general formula (2025), and the aromatic hydrocarbon (2026). A short note on saturated and unsaturated hydrocarbons came in both years.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utscc-sat-unsat",
      name: "Saturated and unsaturated hydrocarbons",
      intuition:
        "A saturated hydrocarbon has every carbon already holding as many hydrogens as it can, like a full sponge. An unsaturated one has a double or triple bond, a spot that can still soak up more atoms.",
      definition:
        "- **Hydrocarbon:** a compound of carbon and hydrogen only.\n" +
        "- **Saturated:** carbon atoms joined by **single bonds only**. These are the alkanes, \\(\\text{C}_n\\text{H}_{2n+2}\\). They are less reactive, give substitution reactions and burn with a clean blue flame.\n" +
        "- **Unsaturated:** at least one **double or triple bond** between carbon atoms. They are more reactive, give addition reactions (such as hydrogenation) and burn with a yellow, sooty flame.\n" +
        "- To test a formula, put its carbon count into \\(\\text{C}_n\\text{H}_{2n+2}\\): if the hydrogens match, an open-chain compound is saturated.",
      table: {
        columns: ["Feature", "Saturated", "Unsaturated"],
        rows: [
          { cells: ["Bonds between carbons", "Single only", "At least one double or triple"] },
          { cells: ["Families", "Alkanes", "Alkenes, alkynes"] },
          { cells: ["Typical reaction", "Substitution", "Addition"] },
          { cells: ["Flame", "Clean blue", "Yellow and sooty"] },
          { cells: ["Examples", "Methane CH₄, ethane C₂H₆", "Ethene C₂H₄, ethyne C₂H₂"] },
        ],
      },
      practiceSet: [
        { prompt: "Is C₅H₁₂ saturated or unsaturated?", answer: "Saturated: n = 5 gives 2n + 2 = 12" },
        { prompt: "Is C₄H₈ saturated or unsaturated?", answer: "Unsaturated: an alkane with 4 carbons would be C₄H₁₀" },
        { prompt: "Which type of hydrocarbon burns with a sooty flame?", answer: "Unsaturated" },
      ],
      pyqExampleId: "b39d91e3-00aa-4ca8-8457-1c4b7638fa1d",
      traps: [
        {
          title: "Benzene called saturated",
          body: "C₆H₆ has far fewer hydrogens than C₆H₁₄. Benzene has double bonds, so it is unsaturated.",
        },
        {
          title: "A note with no formulas",
          body: "The short note wants the general formula and one example for each family: CₙH₂ₙ₊₂ for alkanes, CₙH₂ₙ for alkenes, CₙH₂ₙ₋₂ for alkynes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utscc-families",
      name: "Alkanes, alkenes, alkynes and benzene",
      intuition:
        "Each extra bond between two carbons uses up two places where hydrogens could sit. So going from a single to a double to a triple bond, the formula loses two hydrogens each time.",
      definition:
        "- Names end in **-ane** (single bonds), **-ene** (a double bond) and **-yne** (a triple bond).\n" +
        "- **Benzene**, C₆H₆, is a ring of six carbons with alternate single and double bonds. Hydrocarbons with a benzene ring are called **aromatic**.",
      table: {
        columns: ["Family", "General formula", "Bond", "First members"],
        rows: [
          { cells: ["Alkane", "CₙH₂ₙ₊₂", "Single, C-C", "Methane CH₄, ethane C₂H₆, propane C₃H₈"] },
          { cells: ["Alkene", "CₙH₂ₙ", "Double, C=C", "Ethene (ethylene) C₂H₄, propene C₃H₆"] },
          { cells: ["Alkyne", "CₙH₂ₙ₋₂", "Triple, C≡C", "Ethyne (acetylene) C₂H₂, propyne C₃H₄"] },
          { cells: ["Aromatic", "Benzene ring", "Alternate single and double, in a ring", "Benzene C₆H₆"] },
        ],
      },
      practiceSet: [
        { prompt: "Give the formula of the alkyne with three carbon atoms.", answer: "C₃H₄ (propyne, CH₃C≡CH)" },
        { prompt: "What is the common name of ethene?", answer: "Ethylene" },
        { prompt: "Which family has the general formula CₙH₂ₙ?", answer: "Alkenes" },
      ],
      pyqExampleId: "dbcb5a8b-8db5-4d4b-a5b4-032071bdd6a4",
      traps: [
        {
          title: "Ethylene and acetylene swapped",
          body: "ETHYLENE is ethene, an alkene (double bond). ACETYLENE is ethyne, an alkyne (triple bond). The alkene MCQ lists both.",
        },
        {
          title: "The alkyne sign",
          body: "Alkynes lose two hydrogens compared with alkenes: CₙH₂ₙ₋₂, minus, not plus.",
        },
      ],
    },
  ],
};
