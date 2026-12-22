import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_BM_CARBOHYDRATES_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates",
  title: "Carbohydrates: Glucose Tests, Sugar Rings and Starch",
  oneLineDefinition:
    "Carbohydrates are optically active polyhydroxy aldehydes or ketones, or compounds that give them on hydrolysis; glucose reveals its open chain through a set of reactions, disaccharides join two rings by a glycosidic oxygen, and starch, cellulose and glycogen are long chains of glucose units.",
  whyItMatters:
    "7 questions, every one from a board paper: two from 2024, one from 2025 and four from 2026. Every paper opened its 5-mark Part VI question here: the Haworth structure of sucrose (2024), amylose against amylopectin (2025), the lactose hydrolysis products (2026 Exam 1) and the reactions that show five OH groups and an aldehyde group in glucose (2026 Exam 2). The 2026 Exam 2 paper also asked the Haworth structure of maltose for 2 marks, and the one-mark part asked for animal starch (2024) and the word reducing (2026). The other parts of those 5-mark questions, on amino acids, bases and enzymes, are taught on their own pages.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacbm-glucose-evidence",
      name: "Reactions that reveal the open-chain structure of glucose",
      intuition:
        "Think of glucose as a locked box and each reagent as a key that opens one drawer. One reagent counts the OH groups, one shows the carbonyl is at the end of the chain, one proves the six carbons are in a straight line. A board answer names the key, writes what comes out, and says what the drawer held.",
      definition:
        "- Open-chain glucose is \\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH}\\), molecular formula \\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\).\n" +
        "- **Acetic anhydride** acetylates every OH group and gives **glucose pentaacetate**. Five acetyl groups go on, so glucose has **five OH groups**; the product is stable, so they sit on five different carbons.\n" +
        "- **Bromine water**, a mild oxidising agent, turns only the CHO group into COOH and gives **gluconic acid**. So the carbonyl group is an **aldehyde** group.\n" +
        "- **Hydroxylamine** gives an oxime and **HCN** gives a cyanohydrin: a carbonyl group is present.\n" +
        "- **Prolonged heating with HI** reduces glucose to **n-hexane**: all six carbons are in one straight chain.\n" +
        "- **Nitric acid** oxidises both ends and gives **saccharic acid**, \\(\\text{HOOC(CHOH)}_4\\text{COOH}\\): the other end carries a primary alcohol (CH₂OH) group.",
      table: {
        columns: ["Reagent", "Product", "What the result proves"],
        rows: [
          { cells: ["Acetic anhydride", "Glucose pentaacetate", "Five OH groups on different carbons"] },
          { cells: ["Bromine water", "Gluconic acid", "The carbonyl group is an aldehyde"] },
          { cells: ["Hydroxylamine", "Glucose oxime", "A carbonyl group is present"] },
          { cells: ["HCN", "Glucose cyanohydrin", "A carbonyl group is present"] },
          { cells: ["HI, heated for a long time", "n-Hexane", "Six carbons in a straight chain"] },
          { cells: ["Nitric acid", "Saccharic acid", "A primary alcohol group at the far end"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Write the reactions of glucose with (a) HI on prolonged heating and (b) nitric acid. State what each tells us about the structure of glucose.",
        steps: [
          "(a) HI reduces glucose completely: \\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} \\xrightarrow{\\text{HI},\\ \\Delta} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_3\\).",
          "The product is n-hexane, an unbranched chain, so the six carbons of glucose are joined in a straight line.",
          "(b) Nitric acid oxidises the CHO end and the CH₂OH end: \\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} \\xrightarrow{\\text{HNO}_3} \\text{HOOC(CHOH)}_4\\text{COOH}\\).",
          "The product is saccharic acid. Bromine water stops at gluconic acid, so the extra COOH must come from a primary alcohol group at the other end.",
        ],
        answer: "(a) n-Hexane: a straight chain of six carbons. (b) Saccharic acid: a primary alcohol group is present besides the aldehyde.",
      },
      practiceSet: [
        { prompt: "Which reagent converts glucose into a cyanohydrin?", answer: "Hydrogen cyanide (HCN)" },
        { prompt: "Name the dicarboxylic acid formed when glucose is oxidised by nitric acid.", answer: "Saccharic acid" },
        { prompt: "Which hydrocarbon does glucose give on prolonged heating with HI?", answer: "n-Hexane" },
      ],
      pyqExampleId: "e2e8682d-1f09-4c45-8c7f-fda5c3e55d1c",
      traps: [
        {
          title: "Bromine water and nitric acid swapped",
          body: "Bromine water is mild and changes only the CHO group, giving gluconic acid. Nitric acid is stronger and oxidises the CH₂OH end too, giving saccharic acid. Writing saccharic acid for bromine water loses the mark.",
        },
        {
          title: "Six OH groups counted",
          body: "Glucose has six carbons but only five OH groups: the sixth carbon is the CHO group. The acetylation product is a PENTAacetate.",
        },
        {
          title: "A reaction answer with no reaction",
          body: "When the question says 'write the reactions', a sentence such as 'glucose gives gluconic acid' earns half at best. Write the equation with the reagent over the arrow, then one line on what it shows.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacbm-reducing-pairs",
      name: "Reducing sugars and the units a disaccharide gives on hydrolysis",
      intuition:
        "A sugar can reduce Fehling's solution or Tollens' reagent only if it still has a free aldehyde or ketone group. When two sugar units join, look at which carbons the oxygen bridge used. If the bridge ties up both reducing ends, as in sucrose, nothing is left free and the sugar cannot reduce.",
      definition:
        "- **Reducing sugars** are carbohydrates that reduce Fehling's solution and Tollens' reagent. **All monosaccharides**, aldoses and ketoses alike, are reducing sugars.\n" +
        "- In a disaccharide the two units are held by a **glycosidic linkage**, an oxide link formed with loss of a water molecule.\n" +
        "- If the aldehyde or ketone groups of both units are used in the link, the sugar is **non-reducing** (sucrose). If one stays free, the sugar is **reducing** (maltose, lactose).\n" +
        "- **Sucrose** gives D-(+)-glucose and D-(−)-fructose in equal amounts. The mixture turns the plane of polarised light to the left, so the product is called **invert sugar**.\n" +
        "- **Lactose**, milk sugar, gives **β-D-galactose and β-D-glucose**; the link is from C1 of galactose to C4 of glucose.",
      table: {
        columns: ["Disaccharide", "Units on hydrolysis", "Carbons joined", "Reducing or not"],
        rows: [
          {
            cells: ["Sucrose", "α-D-glucose and β-D-fructose", "C1 of glucose to C2 of fructose", "Non-reducing"],
          },
          {
            cells: ["Maltose", "Two α-D-glucose units", "C1 of one glucose to C4 of the next", "Reducing"],
          },
          {
            cells: ["Lactose", "β-D-galactose and β-D-glucose", "C1 of galactose to C4 of glucose", "Reducing"],
          },
          {
            cells: ["Any monosaccharide", "Not hydrolysed further", "No link", "Reducing"],
            noteAmber: "Board 2026 (Exam 1) blank: sugars that reduce Fehling's solution and Tollens' reagent are called reducing sugars.",
            pyqExampleId: "bc3b3eb3-ee1e-4497-94e3-052c080c181f",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Maltose reduces Tollens' reagent but sucrose does not. Explain why.",
        steps: [
          "In maltose, C1 of the first glucose is joined to C4 of the second. C1 of the second glucose is not used in the link.",
          "In solution that C1 can open to a free aldehyde group, which reduces Tollens' reagent. So maltose is a reducing sugar.",
          "In sucrose the link joins C1 of glucose to C2 of fructose. These are the very carbons that carry the aldehyde and the ketone group.",
          "Both reducing groups are tied up, none can open, so sucrose is non-reducing.",
        ],
        answer: "Maltose keeps a free C1 that can give an aldehyde group; in sucrose both reducing carbons are used in the glycosidic link.",
      },
      practiceSet: [
        { prompt: "Name the mixture of glucose and fructose formed when sucrose is hydrolysed.", answer: "Invert sugar" },
        { prompt: "Is fructose, a ketose, a reducing sugar?", answer: "Yes: every monosaccharide is a reducing sugar" },
        { prompt: "Which two monosaccharides does sucrose give on hydrolysis?", answer: "D-(+)-glucose and D-(−)-fructose" },
      ],
      pyqExampleId: "f0258f7a-a4cf-4e64-85c2-a8b62859867e",
      traps: [
        {
          title: "Lactose giving two glucose units",
          body: "Two glucose units come from maltose. Lactose gives one galactose and one glucose, both in the β form.",
        },
        {
          title: "Fructose ruled out because it is a ketone",
          body: "A reducing sugar need not be an aldose. All monosaccharides, fructose included, reduce Fehling's solution and Tollens' reagent.",
        },
        {
          title: "Sucrose called a reducing sugar",
          body: "Sucrose is the common non-reducing sugar: its glycosidic link uses the reducing carbons of both glucose and fructose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacbm-haworth-rings",
      name: "Haworth structures of maltose and sucrose",
      intuition:
        "A Haworth structure is a sugar ring drawn flat, as if lying on a table, with each group pointing up or down from it. Learn the ring sizes and where the bridge oxygen goes, and the drawing follows: two six-membered rings for maltose, a six-membered and a five-membered ring for sucrose.",
      definition:
        "- A six-membered ring of five carbons and one oxygen is a **pyranose** ring (glucose). A five-membered ring of four carbons and one oxygen is a **furanose** ring (fructose).\n" +
        "- In α-D-glucose drawn as a Haworth ring, the CH₂OH (C6) points **up** from C5, the OH at C1 points **down** (α), and the ring OH groups go C2 down, C3 up, C4 down.\n" +
        "- **Maltose:** two α-D-glucopyranose rings. The oxygen hangs down from C1 of the left ring and joins C4 of the right ring. The right ring keeps a free OH at C1, so maltose is reducing.\n" +
        "- **Sucrose:** α-D-glucopyranose on the left, β-D-fructofuranose on the right. The oxygen joins C1 of glucose to C2 of fructose; the fructose ring carries CH₂OH groups at C1 and C6.\n" +
        "- Label each ring and the glycosidic oxygen. A drawing with no labels or the wrong ring size loses its marks.",
      table: {
        columns: ["Feature", "Maltose", "Sucrose"],
        rows: [
          { cells: ["Rings drawn", "Two pyranose rings", "One pyranose ring and one furanose ring"] },
          { cells: ["Units", "Two α-D-glucose", "α-D-glucose and β-D-fructose"] },
          {
            cells: ["Glycosidic link", "C1 of the left ring to C4 of the right ring", "C1 of glucose to C2 of fructose"],
            noteAmber: "Board 2024 opened its 5-mark question with the Haworth structure of sucrose for 2 marks.",
            pyqExampleId: "0be21cc4-5c2f-4660-a230-631e8888737c",
          },
          { cells: ["Free reducing carbon", "C1 of the right ring", "None"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "How many carbon atoms are in the ring of α-D-glucopyranose and of β-D-fructofuranose? Which atom closes each ring?",
        steps: [
          "Glucopyranose is a six-membered ring. One member is the ring oxygen, so five ring members are carbons (C1 to C5); C6 sits outside as CH₂OH.",
          "Fructofuranose is a five-membered ring. One member is the ring oxygen, so four ring members are carbons (C2 to C5); C1 and C6 sit outside as CH₂OH groups.",
          "In both rings an oxygen atom closes the ring.",
        ],
        answer: "Glucopyranose: five ring carbons; fructofuranose: four ring carbons. An oxygen atom closes each ring.",
      },
      practiceSet: [
        { prompt: "What name is given to a five-membered sugar ring with one oxygen atom?", answer: "Furanose" },
        { prompt: "In the Haworth ring of α-D-glucose, does the C1 OH point up or down?", answer: "Down" },
        { prompt: "Which carbon of fructose takes part in the glycosidic link of sucrose?", answer: "C2" },
      ],
      pyqExampleId: "bd83c493-4d42-466c-b4e3-880bdb924d36",
      traps: [
        {
          title: "Fructose drawn as a six-membered ring",
          body: "In sucrose the fructose unit is a furanose, a five-membered ring. Only the glucose unit is a six-membered pyranose ring.",
        },
        {
          title: "Maltose linked C1 to C6",
          body: "The maltose link is from C1 of one glucose to C4 of the next. A C1 to C6 link belongs to the branch points of amylopectin.",
        },
        {
          title: "Forgetting the free C1 of maltose",
          body: "Draw the right-hand ring of maltose with OH and H on C1. That free C1 is the reason maltose is a reducing sugar, and an examiner looks for it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacbm-glucose-chains",
      name: "Starch, cellulose and glycogen",
      intuition:
        "All three are chains of glucose, and they differ in two ways only: which form of glucose (α or β) and whether the chain branches. Starch is the plant's food store, cellulose is the plant's building material, and glycogen is the animal's food store.",
      definition:
        "- **Starch** is the main storage polysaccharide of plants and the most important dietary source for human beings. It is a polymer of α-glucose with two parts.\n" +
        "- **Amylose** is water soluble, about 15 to 20% of starch: a long unbranched chain of 200 to 1000 α-D-(+)-glucose units joined by C1 to C4 glycosidic links.\n" +
        "- **Amylopectin** is insoluble in water, about 80 to 85% of starch: a branched chain, with C1 to C4 links along the chain and C1 to C6 links at the branches.\n" +
        "- **Cellulose** occurs only in plants and is the most abundant organic substance in the plant kingdom: a straight chain of β-D-glucose units joined C1 to C4. It forms plant cell walls.\n" +
        "- **Glycogen** is how the animal body stores carbohydrate. It is called **animal starch** because its structure is like amylopectin, more highly branched. It is found in the liver, muscles and brain; when the body needs glucose, enzymes break glycogen down to glucose.",
      table: {
        columns: ["Polysaccharide", "Glucose form", "Chain", "Role"],
        rows: [
          { cells: ["Amylose", "α-D-glucose", "Unbranched, C1 to C4 links", "Water-soluble part of starch"] },
          { cells: ["Amylopectin", "α-D-glucose", "Branched, C1 to C4 and C1 to C6 links", "Insoluble part of starch"] },
          { cells: ["Cellulose", "β-D-glucose", "Straight, C1 to C4 links", "Cell walls of plants"] },
          {
            cells: ["Glycogen", "α-D-glucose", "Like amylopectin, more highly branched", "Animal starch: liver, muscles, brain"],
            noteAmber: "Board 2024 MCQ: the carbohydrate called animal starch and stored in the animal body is glycogen.",
            pyqExampleId: "d70e6987-d518-4c08-9525-da3ff52b1cc3",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Give two differences between cellulose and amylose.",
        steps: [
          "Glucose form: cellulose is built from β-D-glucose units, amylose from α-D-glucose units.",
          "Role: cellulose is a structural material of plant cell walls, amylose is part of starch, the food store of plants.",
          "Both are unbranched chains with C1 to C4 links, so the chain shape is not a difference.",
        ],
        answer: "Cellulose has β-D-glucose units and builds cell walls; amylose has α-D-glucose units and stores food as part of starch.",
      },
      practiceSet: [
        { prompt: "Which polysaccharide is the most abundant organic substance in the plant kingdom?", answer: "Cellulose" },
        { prompt: "Name the main dietary source of carbohydrate for human beings.", answer: "Starch" },
        { prompt: "Which form of glucose makes up cellulose?", answer: "β-D-glucose" },
      ],
      pyqExampleId: "fd691454-1d59-4f85-932f-15f571cef912",
      traps: [
        {
          title: "Amylose and amylopectin given the wrong shares",
          body: "Amylose is the smaller part, about 15 to 20% of starch; amylopectin is about 80 to 85%. Swapping them is a common slip.",
        },
        {
          title: "A one-sided difference",
          body: "Each difference must name both sides on the same feature: 'amylose is water soluble, amylopectin is insoluble'. Saying only 'amylose is soluble' earns half.",
        },
        {
          title: "Starch picked for animal starch",
          body: "Starch is the store of plants. The animal store is glycogen, which is only called animal starch because it is built like amylopectin.",
        },
      ],
    },
  ],
};
