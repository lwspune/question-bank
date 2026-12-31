import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_BI_CARBS_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates",
  title: "Carbohydrates",
  oneLineDefinition:
    "How sugars react and how close stereoisomers are named.",
  whyItMatters:
    "3 questions, 3 of them EASY. All are direct facts about simple sugars.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcbi-react",
      name: "Reactions and tests of sugars",
      intuition:
        "A sugar has many OH groups and one carbonyl group. Each reagent attacks one of these parts.",
      definition:
        "- **Reducing sugars** reduce Benedict's, Fehling's and Tollens' reagents. All **monosaccharides** are reducing.\n" +
        "- **Phenylhydrazine** in excess turns an aldose or ketose into an **osazone**: it works on C-1 and C-2 only.\n" +
        "- The reagent first forms a hydrazone, then oxidises the neighbouring CHOH and reacts again with the new carbonyl group.\n" +
        "- Sugars that differ only at C-1 or C-2 give the **same osazone**.\n" +
        "- **Ninhydrin** tests for amino acids and proteins, not sugars.",
      formula: {
        label: "Osazone formation",
        latex: "\\begin{aligned}&\\text{aldose}+\\text{excess }C_6H_5NHNH_2\\\\&\\to\\text{osazone (C-1 and C-2)}\\end{aligned}",
      },
      authoredExample: {
        prompt: "A solution turns Benedict's reagent red and gives no colour with ninhydrin. Which could it be: glycine, lactose or albumin?",
        steps: [
          "No ninhydrin colour rules out the amino acid and the protein.",
          "Lactose has a free anomeric carbon.",
        ],
        answer: "Lactose",
      },
      selfCheckExample: {
        prompt: "Does fructose give the same osazone as glucose?",
        steps: [
          "They differ only at C-1 and C-2.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is sucrose reducing?", answer: "no" },
        { prompt: "Which reagent gives a silver mirror with glucose?", answer: "Tollens' reagent" },
        { prompt: "Does glucose give a purple colour with ninhydrin?", answer: "no" },
        { prompt: "Which carbons of an aldose take part in osazone formation?", answer: "C-1 and C-2" },
      ],
      pyqExampleId: "5ef43dde-73f0-46e9-86ad-e8198b3bc5ce",
      traps: [
        {
          title: "Counting the carbons attacked",
          body: "Two carbons end up carrying nitrogen, but that is not the number of reagent molecules used. One molecule is spent on oxidation.",
        },
        {
          title: "Lipid and protein",
          body: "A positive Benedict's test points to a reducing sugar. Lipids and proteins do not reduce the reagent.",
        },
        {
          title: "Ninhydrin result",
          body: "A negative ninhydrin test removes amino acids and proteins from the list before you look further.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcbi-isomers",
      name: "Epimers and anomers",
      intuition:
        "Sugars with the same formula can differ at just one carbon. The name of the pair tells which carbon.",
      definition:
        "- **Epimers**: differ in configuration at **one** chiral carbon other than the anomeric one.\n" +
        "- Example: glucose and galactose differ at **C-4**.\n" +
        "- **Anomers**: differ only at the **anomeric** carbon, formed when the ring closes (C-1 in aldoses).\n" +
        "- \\(\\alpha\\)-D-glucose and \\(\\beta\\)-D-glucose are anomers.\n" +
        "- **Enantiomers** are mirror images and differ at every chiral carbon.",
      visualizationSlug: "cet-glucose-ring-closure",
      formula: {
        label: "Number of aldose stereoisomers",
        latex: "2^n\\quad(n=\\text{chiral carbons})",
      },
      authoredExample: {
        prompt: "How many stereoisomers does an open chain aldohexose have?",
        steps: [
          "It has 4 chiral carbons.",
          "\\(2^4=16\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "What is the relation between \\(\\alpha\\)-D-glucose and \\(\\beta\\)-D-glucose?",
        steps: [
          "Only C-1 differs, and it is the ring-closing carbon.",
        ],
        answer: "They are anomers",
      },
      practiceSet: [
        { prompt: "Carbon where glucose and galactose differ?", answer: "C-4" },
        { prompt: "Chiral carbons in an open chain aldopentose?", answer: "3" },
        { prompt: "Anomeric carbon of fructose?", answer: "C-2" },
        { prompt: "Is D-glucose the mirror image of L-glucose?", answer: "yes" },
      ],
      pyqExampleId: "f048baef-47be-4a0b-b344-6936238173c4",
      traps: [
        {
          title: "Anomer for any one change",
          body: "The word anomer is kept for the ring-closing carbon. A change at another carbon gives a different name.",
        },
        {
          title: "Same class of sugar",
          body: "Two sugars with an aldehyde group are aldoses, not ketohexoses, even though fructose has the same formula.",
        },
      ],
    },
  ],
};
