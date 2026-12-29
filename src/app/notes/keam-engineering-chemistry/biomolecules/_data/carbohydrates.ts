import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_BI_CARBOHYDRATES_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates",
  title: "Carbohydrates",
  oneLineDefinition:
    "Two forms of glucose, what each disaccharide is made of, and starch and glycogen.",
  whyItMatters:
    "14 questions: 6 from KEAM Pharmacy and 8 from KEAM Engineering (4 from 2024). Reducing or not is the key property.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecbi-glucose",
      name: "Glucose and its anomers",
      intuition:
        "Glucose closes into a ring. The new OH on C1 can point down or up, and this gives two forms.",
      definition:
        "- **Anomers**: \\(\\alpha\\) and \\(\\beta\\) forms, different only at C1.\n" +
        "- Melting points: \\(\\alpha\\) 419 K, \\(\\beta\\) 423 K.\n" +
        "- **Epimers**: different at one other carbon. Glucose and galactose: C4.\n" +
        "- HI and heat: n-hexane, so six carbons in a line. Bromine water: gluconic acid, so an aldehyde group. Nitric acid: saccharic acid.\n" +
        "- The ring explains why glucose gives no Schiff test and no \\(\\mathrm{NaHSO_3}\\) product.",
      visualizationSlug: "cet-glucose-ring-closure",
      formula: {
        label: "Change in solution",
        latex: "\\alpha\\text{-D-glucose}\\rightleftharpoons\\text{open chain}\\rightleftharpoons\\beta\\text{-D-glucose}",
      },
      authoredExample: {
        prompt: "Glucose and mannose differ only at C2. What are they called?",
        steps: [
          "One carbon, but not C1.",
        ],
        answer: "Epimers",
      },
      selfCheckExample: {
        prompt: "Which product does glucose give with acetic anhydride, and what does it show?",
        steps: [
          "Five OH groups react.",
        ],
        answer: "Glucose pentaacetate; five OH groups",
      },
      practiceSet: [
        { prompt: "Anomeric carbon of glucose?", answer: "C1" },
        { prompt: "Anomeric carbon of fructose?", answer: "C2" },
        { prompt: "Glucose with bromine water?", answer: "gluconic acid" },
        { prompt: "Class of glucose: aldose or ketose?", answer: "aldose" },
      ],
      pyqExampleId: "e0976a69-cbb7-4918-8844-eb7d4f32104c",
      traps: [
        {
          title: "Anomers and enantiomers",
          body: "Enantiomers are mirror images and differ at every chiral carbon. Anomers differ at one.",
        },
        {
          title: "Two close melting points",
          body: "The \\(\\beta\\) form melts 4 K higher. Read which form is asked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecbi-disaccharide",
      name: "Disaccharides",
      intuition:
        "Two sugar units join through oxygen. If both use their reducing carbon, the sugar can no longer reduce Fehling's solution.",
      definition:
        "- **Sucrose**: \\(\\alpha\\)-D-glucose C1 and \\(\\beta\\)-D-fructose C2. **Non-reducing**. Dextrorotatory.\n" +
        "- On hydrolysis it gives equal parts of D(+)-glucose and D(-)-fructose, a laevorotatory mixture: **invert sugar**.\n" +
        "- **Maltose**: two \\(\\alpha\\)-D-glucose, C1 to C4. Reducing.\n" +
        "- **Lactose** (milk): \\(\\beta\\)-D-galactose C1 to \\(\\beta\\)-D-glucose C4. Reducing.",
      formula: {
        label: "Hydrolysis of sucrose",
        latex: "C_{12}H_{22}O_{11}+H_2O\\rightarrow C_6H_{12}O_6+C_6H_{12}O_6",
      },
      authoredExample: {
        prompt: "Why is the product of hydrolysis of cane sugar called invert sugar?",
        steps: [
          "Sucrose turns light to the right.",
          "Fructose turns it more strongly to the left than glucose to the right.",
        ],
        answer: "The sign of rotation changes from + to −",
      },
      selfCheckExample: {
        prompt: "Which of maltose, lactose and sucrose does not reduce Tollens' reagent?",
        steps: [
          "In it both reducing carbons are bonded.",
        ],
        answer: "Sucrose",
      },
      practiceSet: [
        { prompt: "Units of maltose?", answer: "two glucose units" },
        { prompt: "Sugar in milk?", answer: "lactose" },
        { prompt: "Is fructose a disaccharide?", answer: "no" },
        { prompt: "Bond between two sugar units?", answer: "glycosidic linkage" },
      ],
      pyqExampleId: "39453cee-b6b5-4696-a6be-55554d034dfa",
      traps: [
        {
          title: "Before and after hydrolysis",
          body: "Sucrose itself is dextrorotatory. Only the mixture after hydrolysis is laevorotatory.",
        },
        {
          title: "Alpha or beta in lactose",
          body: "Both units are \\(\\beta\\). An option changes galactose to the \\(\\alpha\\) form.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecbi-poly",
      name: "Polysaccharides",
      intuition:
        "Hundreds of glucose units make a store of food or a strong fibre. The way they are linked decides which.",
      definition:
        "- **Starch**: amylose 15 to 20% (soluble in water, unbranched) and amylopectin 80 to 85% (branched). \\(\\alpha\\)-glucose.\n" +
        "- **Cellulose**: \\(\\beta\\)-glucose, straight chain, plant cell walls.\n" +
        "- **Glycogen**: \"animal starch\", in liver, muscles and brain, also in yeast and fungi. More branched than amylopectin.\n" +
        "- Iodine gives a blue colour with starch.",
      formula: {
        label: "All three",
        latex: "(C_6H_{10}O_5)_n",
      },
      authoredExample: {
        prompt: "Which part of starch dissolves in water?",
        steps: [
          "It is the smaller, unbranched part.",
        ],
        answer: "Amylose",
      },
      selfCheckExample: {
        prompt: "Humans digest starch but not cellulose. What is the difference?",
        steps: [
          "Compare the glucose units.",
        ],
        answer: "Starch has \\(\\alpha\\)-links, cellulose \\(\\beta\\)-links",
      },
      practiceSet: [
        { prompt: "Units of cellulose?", answer: "\\(\\beta\\)-D-glucose" },
        { prompt: "Branched part of starch?", answer: "amylopectin" },
        { prompt: "Storage carbohydrate of animals?", answer: "glycogen" },
        { prompt: "Which is the most abundant polysaccharide in plants?", answer: "cellulose" },
      ],
      pyqExampleId: "099fc1ff-abf6-4c3f-9a3d-5154ff0049c8",
      traps: [
        {
          title: "Two percentages",
          body: "80 to 85% is amylopectin. It stands among the options when amylose is asked.",
        },
        {
          title: "Yeast is not a plant",
          body: "Its carbohydrate is glycogen, although starch is the first idea.",
        },
      ],
    },
  ],
};
