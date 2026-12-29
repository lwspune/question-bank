import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_BI_CARBS_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates",
  title: "Carbohydrates",
  oneLineDefinition:
    "What the reactions of glucose prove, and how sugars are joined.",
  whyItMatters:
    "5 questions: 4 EASY and 1 MODERATE.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccbi-glucose",
      name: "Structure of glucose",
      intuition:
        "Each reagent reacts with one feature of glucose. Together they prove the open chain, and the ring explains what is left.",
      definition:
        "- **HI**, long heating: n-hexane. Six carbons in a **straight chain**.\n" +
        "- **\\(\\mathrm{NH_2OH}\\) or HCN**: a **carbonyl** group. **\\(\\mathrm{Br_2}\\) water**: gluconic acid, so it is an **aldehyde**.\n" +
        "- **Acetic anhydride**: pentaacetate, **five OH** groups.\n" +
        "- **\\(\\mathrm{HNO_3}\\)**: saccharic acid, so there is one primary OH.\n" +
        "- **Ring** (pyranose): explains why glucose gives no Schiff's test and has two forms, \\(\\alpha\\) and \\(\\beta\\).\n" +
        "- **Anomers** differ at C-1 only. **Epimers** differ at one other carbon, such as glucose and galactose at C-4.",
      visualizationSlug: "cet-glucose-ring-closure",
      formula: {
        label: "Four proofs",
        latex: "\\mathrm{\\begin{aligned}HI&\\to n\\text{-hexane}\\\\Br_2\\ water&\\to\\text{gluconic acid}\\\\HNO_3&\\to\\text{saccharic acid}\\\\{}(CH_3CO)_2O&\\to\\text{pentaacetate}\\end{aligned}}",
      },
      authoredExample: {
        prompt: "A sugar with six carbon atoms gives a pentaacetate and does not react with bromine water. Suggest what it is.",
        steps: [
          "Five OH groups.",
          "No aldehyde group, so it is a ketohexose.",
        ],
        answer: "Fructose",
      },
      selfCheckExample: {
        prompt: "Which carbon of fructose is the anomeric carbon?",
        steps: [
          "It is the carbon of the keto group.",
        ],
        answer: "C-2",
      },
      practiceSet: [
        { prompt: "Anomeric carbon of glucose?", answer: "C-1" },
        { prompt: "Chiral carbons in open-chain glucose?", answer: "4" },
        { prompt: "Glucose with nitric acid gives?", answer: "saccharic acid" },
        { prompt: "Size of the glucose ring?", answer: "6 atoms" },
      ],
      pyqExampleId: "b19fb4de-726f-4993-a439-6fcbd348c59b",
      traps: [
        {
          title: "Aldehyde or carbonyl",
          body: "HCN shows only that a carbonyl group is there. Bromine water shows that it is an aldehyde. The two are exchanged in a wrong option.",
        },
        {
          title: "Anomers or epimers",
          body: "Anomers are a kind of epimer at the ring-closing carbon. For the \\(\\alpha\\) and \\(\\beta\\) forms the exact word is anomers.",
        },
        {
          title: "Mirror images",
          body: "Enantiomers differ at every chiral carbon. The two forms of D-glucose differ at one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccbi-links",
      name: "Reducing sugars and glycosidic links",
      intuition:
        "A sugar reduces Tollens' reagent if one of its carbonyl carbons is still free to open.",
      definition:
        "- **Reducing**: all monosaccharides, maltose, lactose. **Non-reducing**: **sucrose**, all polysaccharides.\n" +
        "- **Sucrose**: \\(\\alpha\\)-glucose C-1 to \\(\\beta\\)-fructose C-2. **Maltose**: two \\(\\alpha\\)-glucose, 1,4. **Lactose**: \\(\\beta\\)-galactose and glucose, \\(\\beta\\)-1,4.\n" +
        "- **Amylose**: \\(\\alpha\\)-1,4, straight, 15 to 20% of starch. **Amylopectin**: \\(\\alpha\\)-1,4 with \\(\\alpha\\)-1,6 branches.\n" +
        "- **Glycogen**: like amylopectin, more branched. **Cellulose**: \\(\\beta\\)-1,4.\n" +
        "- **Invert sugar**: sucrose \\(+66.5^\\circ\\) gives glucose \\(+52.5^\\circ\\) and fructose \\(-92.4^\\circ\\).",
      formula: {
        label: "Inversion of sucrose",
        latex: "\\mathrm{C_{12}H_{22}O_{11}+H_2O\\to C_6H_{12}O_6+C_6H_{12}O_6\\quad(+52.5^\\circ,\\ -92.4^\\circ)}",
      },
      authoredExample: {
        prompt: "Find the average specific rotation of an equal mixture of glucose and fructose.",
        steps: [
          "\\(\\dfrac{52.5-92.4}2\\).",
        ],
        answer: "About −20°",
      },
      selfCheckExample: {
        prompt: "Which of amylose and cellulose can we digest, and what is the difference in the links?",
        steps: [
          "Both are glucose, joined 1,4.",
        ],
        answer: "Amylose; it has \\(\\alpha\\) links and cellulose \\(\\beta\\) links",
      },
      practiceSet: [
        { prompt: "Non-reducing disaccharide?", answer: "sucrose" },
        { prompt: "Link in cellulose?", answer: "\\(\\beta\\)-1,4" },
        { prompt: "Products of lactose with water?", answer: "glucose and galactose" },
        { prompt: "Animal starch?", answer: "glycogen" },
      ],
      pyqExampleId: "ad7a9920-9724-4beb-9ef9-b7adf5b3f2be",
      traps: [
        {
          title: "Fructose has no aldehyde group",
          body: "It is still a reducing sugar. In the alkaline reagent it changes into glucose and mannose. So Statement I is correct.",
        },
        {
          title: "Racemic mixture",
          body: "Glucose and fructose are different sugars, not mirror images. The sign changes because fructose turns the light more.",
        },
        {
          title: "One good, one bad in each pair",
          body: "Maltose and glycogen have \\(\\alpha\\) links but are paired with lactose and cellulose, which have \\(\\beta\\) links. Check both names.",
        },
      ],
    },
  ],
};
