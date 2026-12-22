import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_BM_CARBOHYDRATES_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates",
  title: "Carbohydrates: Common Sugars and the Reactions of Glucose",
  oneLineDefinition:
    "Carbohydrates are polyhydroxy aldehydes or ketones, or compounds that give them on hydrolysis; glucose (C₆H₁₂O₆) occurs free and combined, and its reactions with reagents such as HI, bromine water and nitric acid reveal its open-chain structure.",
  whyItMatters:
    "4 questions, one from 2025 and three from 2026. The 2026 paper set a 3-mark OR on what D-glucose gives with HI, bromine water and nitric acid, and its objective part put glycogen in a match the column and asked true or false on the sugar used in homes. A 2025 blank asked the form in which glucose occurs besides the free state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcbm-sugar-homes",
      name: "Classes of carbohydrates and where each is found",
      intuition:
        "Ask two things of any carbohydrate: how many sugar units water splits it into, and where in nature you meet it. One unit is a monosaccharide, two a disaccharide, many a polysaccharide; and each common one has a home you can picture, from the sugar bowl to a potato to your own liver.",
      definition:
        "- **Carbohydrates:** optically active polyhydroxy aldehydes or ketones, or compounds that give these on hydrolysis. Most fit the formula Cₓ(H₂O)ᵧ.\n" +
        "- **Monosaccharides** cannot be hydrolysed further. Glucose is an aldohexose; fructose, with the same formula C₆H₁₂O₆, is a ketohexose.\n" +
        "- **Disaccharides** give two monosaccharide units on hydrolysis: sucrose gives glucose and fructose, maltose gives two glucose, lactose gives glucose and galactose.\n" +
        "- **Polysaccharides** are made of very many units: starch, cellulose and glycogen.\n" +
        "- **Glucose occurs freely in nature as well as in the combined form:** free in sweet fruits, honey and ripe grapes; combined in sucrose, starch and cellulose.\n" +
        "- **The most common sugar used in our homes is sucrose** (cane sugar). The sugar in milk is lactose.",
      table: {
        columns: ["Carbohydrate", "Class", "Where it is found"],
        rows: [
          {
            cells: ["Glucose", "Monosaccharide (aldohexose)", "Free in fruits, honey, grapes; combined in sucrose, starch, cellulose"],
            noteAmber: "Board 2025 blank: glucose occurs freely in nature as well as in the combined form.",
            pyqExampleId: "231be56c-bd71-487a-91a8-dffc3351d2a2",
          },
          { cells: ["Fructose", "Monosaccharide (ketohexose)", "Fruits, honey, vegetables"] },
          { cells: ["Sucrose", "Disaccharide (glucose + fructose)", "Cane sugar and beet sugar, the sugar used at home"] },
          { cells: ["Lactose", "Disaccharide (glucose + galactose)", "Milk"] },
          { cells: ["Starch", "Polysaccharide", "Food store of plants: cereals, potatoes"] },
          {
            cells: ["Glycogen", "Polysaccharide", "Animal starch, stored in liver, muscles and brain"],
            noteAmber: "Board 2026 match the column: glycogen pairs with animal starch.",
            pyqExampleId: "a6a8bc43-5d32-4c09-83ec-06b650e29ef6",
          },
          { cells: ["Cellulose", "Polysaccharide", "Plant cell walls; the most abundant organic substance in plants"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Write True or False and correct the false statement: (a) Glycogen is the food store of plants. (b) Lactose gives glucose and galactose on hydrolysis.",
        steps: [
          "(a) Plants store their food as starch. Glycogen is the store of the animal body, kept in the liver, muscles and brain, which is why it is called animal starch.",
          "So (a) is False. Correct form: glycogen is the food store of animals.",
          "(b) Lactose is a disaccharide; water splits it into one glucose and one galactose unit. So (b) is True.",
        ],
        answer: "(a) False: glycogen is stored in animals (plants store starch). (b) True.",
      },
      practiceSet: [
        { prompt: "Which sugar is present in milk?", answer: "Lactose" },
        { prompt: "Name the two monosaccharides that sucrose gives on hydrolysis.", answer: "Glucose and fructose" },
        { prompt: "Is fructose an aldose or a ketose?", answer: "A ketose (ketohexose)" },
      ],
      pyqExampleId: "c68739ad-ddb5-4547-846d-0185be61ebde",
      traps: [
        {
          title: "Household sugar called glucose",
          body: "The sugar in the kitchen is sucrose (cane sugar). Glucose is the sugar of grapes, honey and blood, so a true or false calling household sugar glucose is False.",
        },
        {
          title: "Glucose found only free",
          body: "Glucose occurs both free (fruits, honey) and combined (inside sucrose, starch and cellulose). The blank after 'freely in nature as well as in the' wants the word combined.",
        },
        {
          title: "Glycogen placed in plants",
          body: "Glycogen is the animal store, in liver, muscles and brain. Plants store starch, and their cell walls are cellulose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcbm-glucose-reagents",
      name: "Reactions of glucose that reveal its structure",
      intuition:
        "Each reagent is a question put to the glucose molecule. HI asks whether the carbons form a straight chain, hydroxylamine asks whether there is a C=O group, bromine water asks whether that C=O is an aldehyde, acetic anhydride counts the OH groups, and nitric acid looks for the CH₂OH at the far end.",
      definition:
        "- Open-chain glucose: \\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH}\\).\n" +
        "- **Prolonged heating with HI** reduces it to n-hexane, so all six carbons are in a straight chain: \\(\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{HI},\\ \\Delta} \\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3\\).\n" +
        "- **Hydroxylamine** gives an oxime and **HCN** adds to give a cyanohydrin: a carbonyl group is present.\n" +
        "- **Bromine water**, a mild oxidising agent, turns only the CHO into COOH, giving gluconic acid: the carbonyl is an aldehyde group. \\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Br}_2\\ \\text{water}} \\text{COOH(CHOH)}_4\\text{CH}_2\\text{OH}\\).\n" +
        "- **Acetic anhydride** gives glucose pentaacetate: five OH groups, on different carbons since the compound is stable.\n" +
        "- **Nitric acid** oxidises both ends, giving the dicarboxylic acid saccharic acid, \\(\\text{COOH(CHOH)}_4\\text{COOH}\\): a primary alcohol group is present.",
      table: {
        columns: ["Reagent", "Product", "What it shows"],
        rows: [
          { cells: ["HI, prolonged heating", "n-Hexane", "Six carbons in a straight chain"] },
          { cells: ["Hydroxylamine (NH₂OH)", "Oxime", "A carbonyl group is present"] },
          { cells: ["HCN", "Cyanohydrin", "A carbonyl group is present"] },
          { cells: ["Bromine water", "Gluconic acid", "The carbonyl group is an aldehyde (CHO)"] },
          { cells: ["Acetic anhydride", "Glucose pentaacetate", "Five OH groups"] },
          { cells: ["Nitric acid", "Saccharic acid", "A primary alcohol (CH₂OH) group"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "What happens when glucose is treated with (a) hydroxylamine and (b) acetic anhydride? Say what each result tells us about glucose.",
        steps: [
          "(a) The CHO group condenses with hydroxylamine and water is lost: \\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} + \\text{NH}_2\\text{OH} \\rightarrow \\text{CH(=NOH)(CHOH)}_4\\text{CH}_2\\text{OH} + \\text{H}_2\\text{O}\\).",
          "The product is glucose oxime. Only a carbonyl compound forms an oxime, so glucose has a C=O group.",
          "(b) Acetic anhydride acetylates every OH group, giving glucose pentaacetate.",
          "Five acetyl groups go on, so glucose has five OH groups; the product is stable, so they sit on five different carbons.",
        ],
        answer: "(a) An oxime: glucose has a carbonyl group. (b) Glucose pentaacetate: glucose has five OH groups.",
      },
      practiceSet: [
        { prompt: "Which reagent adds to glucose to give a cyanohydrin?", answer: "Hydrogen cyanide (HCN)" },
        { prompt: "How many OH groups does the pentaacetate show glucose to have?", answer: "Five" },
        { prompt: "Write the molecular formula of glucose.", answer: "C₆H₁₂O₆" },
      ],
      pyqExampleId: "f5638b49-b357-48be-9f72-c7008c2a6434",
      traps: [
        {
          title: "Bromine water giving saccharic acid",
          body: "Bromine water is a mild oxidant and changes only the CHO group, giving gluconic acid. Nitric acid is stronger and oxidises the CH₂OH end too, giving saccharic acid.",
        },
        {
          title: "HI taken as an oxidising agent",
          body: "HI on prolonged heating REDUCES glucose to n-hexane. The result proves a straight carbon chain, not a carbonyl group.",
        },
        {
          title: "Naming the product and stopping",
          body: "A 'what happens when' answer earns its marks in three pieces for each reagent: the product's name, its formula or equation, and the one line on what it proves about glucose.",
        },
      ],
    },
  ],
};
