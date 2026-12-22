import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CC_SATURATED_NOTE: SubtopicNote = {
  subtopicName: "Saturated and Unsaturated Carbon Compounds",
  title: "Saturated and Unsaturated Hydrocarbons",
  oneLineDefinition:
    "A hydrocarbon whose carbons are joined only by single bonds is saturated (an alkane); one with a carbon-carbon double bond is an alkene and one with a triple bond is an alkyne, both unsaturated.",
  whyItMatters:
    "2 questions, both from 2023: one example each of a saturated and an unsaturated compound (two marks), and the definitions of alkene and alkyne with an example of each (the OR of a four-mark question).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtscc-saturation",
      name: "Saturated or unsaturated",
      intuition:
        "Think of each carbon as having four hands. In a saturated compound every spare hand already holds a hydrogen. In an unsaturated one, two carbons hold each other with two or three hands, so fewer hydrogens fit and the compound is ready to take on more.",
      definition:
        "- A **hydrocarbon** is a compound of carbon and hydrogen only.\n" +
        "- **Saturated:** the carbon atoms are joined by **single bonds only**. These are the alkanes.\n" +
        "- **Unsaturated:** there is at least one **double or triple bond** between two carbon atoms.\n" +
        "- Unsaturated compounds are more reactive. They take part in addition reactions and usually burn with a yellow, smoky flame.\n" +
        "- Quick test for an open chain: put the number of carbons, n, into \\(2n + 2\\). If the hydrogens match, the compound is saturated; if there are fewer, it is unsaturated.",
      table: {
        columns: ["Point", "Saturated", "Unsaturated"],
        rows: [
          { cells: ["Carbon-carbon bonds", "Single bonds only", "At least one double or triple bond"] },
          { cells: ["Family", "Alkanes", "Alkenes and alkynes"] },
          { cells: ["Reactivity", "Fairly unreactive", "More reactive; add hydrogen in the presence of a nickel catalyst"] },
          { cells: ["Flame", "Generally clean", "Yellow, with black smoke"] },
          { cells: ["Examples", "Propane C₃H₈, butane C₄H₁₀", "Propene C₃H₆, propyne C₃H₄"] },
        ],
      },
      practiceSet: [
        { prompt: "Is C₆H₁₄ saturated or unsaturated?", answer: "Saturated: n = 6 gives 2n + 2 = 14 hydrogens" },
        { prompt: "Is C₅H₁₀ saturated or unsaturated?", answer: "Unsaturated: a saturated chain of five carbons would be C₅H₁₂" },
        { prompt: "Which kind of hydrocarbon takes part in addition reactions?", answer: "Unsaturated" },
      ],
      pyqExampleId: "350cb42b-8b38-4f42-9b0c-de51358d834b",
      traps: [
        {
          title: "Chain length taken as the test",
          body: "A long chain is not what makes a compound saturated. Only the bonds between the carbons decide it: single bonds only means saturated.",
        },
        {
          title: "Every ring called unsaturated",
          body: "Cyclohexane, C₆H₁₂, is a ring of six carbons with single bonds only, so it is saturated. Benzene, C₆H₆, has double bonds in its ring, so it is unsaturated.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtscc-alkenes",
      name: "Alkenes and alkynes",
      intuition:
        "Each extra bond between two carbons uses up two places where hydrogen could have sat. So moving from an alkane to an alkene to an alkyne, the formula drops two hydrogens at each step.",
      definition:
        "- **Alkene:** an unsaturated hydrocarbon with one or more carbon-carbon **double bonds**. General formula \\(\\text{C}_n\\text{H}_{2n}\\). Names end in **-ene**.\n" +
        "- **Alkyne:** an unsaturated hydrocarbon with one or more carbon-carbon **triple bonds**. General formula \\(\\text{C}_n\\text{H}_{2n-2}\\). Names end in **-yne**.\n" +
        "- The saturated alkanes, for comparison, fit \\(\\text{C}_n\\text{H}_{2n+2}\\) and end in **-ane**.\n" +
        "- A double or triple bond needs two carbons, so the smallest alkene and the smallest alkyne each have two carbon atoms.\n" +
        "- A full answer gives the definition, the general formula and one example with its formula.",
      table: {
        columns: ["Family", "Bond between carbons", "General formula", "First member", "Second member"],
        rows: [
          { cells: ["Alkane", "Single", "CₙH₂ₙ₊₂", "Methane, CH₄", "Ethane, C₂H₆"] },
          { cells: ["Alkene", "Double, C=C", "CₙH₂ₙ", "Ethene, C₂H₄", "Propene, C₃H₆"] },
          { cells: ["Alkyne", "Triple, C≡C", "CₙH₂ₙ₋₂", "Ethyne, C₂H₂", "Propyne, C₃H₄"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the formula of the alkene with four carbon atoms.", answer: "C₄H₈ (butene)" },
        { prompt: "Write the formula of the alkyne with five carbon atoms.", answer: "C₅H₈ (pentyne)" },
        { prompt: "An open-chain hydrocarbon C₄H₆ has one multiple bond. Which family is it in?", answer: "Alkyne: it fits CₙH₂ₙ₋₂ with n = 4 (butyne)" },
      ],
      pyqExampleId: "78c808dc-7a12-407b-926e-feb079893c20",
      traps: [
        {
          title: "Methene written as an alkene",
          body: "There is no alkene with one carbon. A double bond needs two carbons, so the alkene series starts at ethene, C₂H₄.",
        },
        {
          title: "The two general formulas swapped",
          body: "Alkenes are CₙH₂ₙ and alkynes are CₙH₂ₙ₋₂. The alkyne has two hydrogens fewer than the alkene with the same number of carbons.",
        },
      ],
    },
  ],
};
