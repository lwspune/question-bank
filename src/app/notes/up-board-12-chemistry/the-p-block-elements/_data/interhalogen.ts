import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_INTERHALOGEN_NOTE: SubtopicNote = {
  subtopicName: "Interhalogen Compounds",
  title: "Interhalogen Compounds",
  oneLineDefinition:
    "Compounds formed between two different halogens, XX′, XX′₃, XX′₅ and XX′₇, how they are made, and why they are more reactive than the halogens.",
  whyItMatters:
    "1 question, a \"what happens when\" equation in the 2023 UP Board paper: chlorine with fluorine. Give the product at the lower temperature and, for the last mark, the one with excess fluorine.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-interhalogen",
      name: "Formation of interhalogen compounds",
      intuition:
        "Two different halogens can share electrons with each other, the larger one in the middle and the smaller ones around it. The bond between two unlike halogens is weaker than the bond in a halogen molecule, which is why these compounds are even more reactive than the halogens themselves.",
      definition:
        "- **Interhalogen compounds:** compounds of two different halogens, of the types XX′, XX′₃, XX′₅ and XX′₇, where X is the larger halogen.\n" +
        "- Made by direct combination under set conditions: \\(\\text{Cl}_2 + \\text{F}_2 \\xrightarrow{437\\,\\text{K}} 2\\text{ClF}\\); with excess fluorine \\(\\text{Cl}_2 + 3\\text{F}_2 \\xrightarrow{573\\,\\text{K}} 2\\text{ClF}_3\\); \\(\\text{I}_2 + 3\\text{Cl}_2 \\rightarrow 2\\text{ICl}_3\\); \\(\\text{Br}_2 + 5\\text{F}_2 \\rightarrow 2\\text{BrF}_5\\).\n" +
        "- They are covalent and more reactive than the halogens (except F₂), because the X-X′ bond is weaker than the X-X bond.\n" +
        "- Shapes follow VSEPR: ClF₃ is bent T-shaped, BrF₅ square pyramidal, IF₇ pentagonal bipyramidal.",
      formula: {
        label: "Chlorine with fluorine",
        latex: "\\text{Cl}_2 + \\text{F}_2 \\xrightarrow{437\\,\\text{K}} 2\\text{ClF}",
      },
      authoredExample: {
        prompt: "What is formed when iodine reacts with excess chlorine?",
        steps: ["Excess chlorine gives the XX′₃ type.", "\\(\\text{I}_2 + 3\\text{Cl}_2 \\rightarrow 2\\text{ICl}_3\\)."],
        answer: "Iodine trichloride, ICl₃",
      },
      selfCheckExample: {
        prompt: "Why are interhalogen compounds more reactive than halogens other than fluorine?",
        steps: ["The bond between two different halogens is weaker than the bond in a halogen molecule."],
        answer: "The X-X′ bond is weaker than the X-X bond, so it breaks more easily",
      },
      practiceSet: [
        { prompt: "Give the shape of ClF₃.", answer: "Bent T-shaped" },
        { prompt: "What product forms when chlorine reacts with excess fluorine at 573 K?", answer: "ClF₃" },
        { prompt: "Which halogen is the central atom in an interhalogen compound?", answer: "The larger one" },
      ],
      pyqExampleId: "cc378712-d40d-45c5-b310-6a6da1bd6790",
      traps: [
        {
          title: "FCl₃",
          body: "The larger halogen is the central atom: the compound is ClF₃, never FCl₃.",
        },
        {
          title: "One product only",
          body: "The product depends on the amount of fluorine and the temperature. Name both ClF (437 K) and ClF₃ (excess F₂, 573 K) when the question gives no condition.",
        },
      ],
    },
  ],
};
