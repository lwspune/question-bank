import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BA_CARBOHYDRATES_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates",
  title: "Carbohydrates",
  oneLineDefinition:
    "Sugars sorted by size: monosaccharides by their carbon count, disaccharides formed by condensation, reducing and non-reducing sugars, and polysaccharides made of one kind of unit or of several.",
  whyItMatters:
    "9 questions, all EASY: two from the 2025 shifts and seven from the 2026 shifts. Three are match the columns (types of sugar with examples on 9 April 2025 Shift II and 22 April 2026 Shift I, and amylose, fructose, maltose and wax on 26 April Shift I). Glycogen was asked twice (where it is stored, and how it turns back into glucose); the rest asked for reducing sugars, a heteropolysaccharide, the reaction that forms a disaccharide, and two statements on monosaccharides and polysaccharides.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbaca-sugars",
      name: "Monosaccharides, disaccharides and reducing sugars",
      intuition:
        "Count the carbons and you can name any simple sugar: three is a triose, six a hexose. Join two simple sugars, squeezing out one water molecule, and you get a disaccharide. A sugar that still has a free aldehyde or ketone group can reduce Benedict's solution; that one test splits the sugars the CET asks about.",
      definition:
        "- **Carbohydrates** contain carbon, hydrogen and oxygen, with hydrogen and oxygen in the ratio **2 : 1**, as in water.\n" +
        "- **Monosaccharides** are the simplest sugars and cannot be broken into smaller sugars. They are named by their carbon count: **triose (3), tetrose (4), pentose (5), hexose (6)**.\n" +
        "- A sugar with an aldehyde group is an **aldose** (glucose); one with a ketone group is a **ketose** (fructose).\n" +
        "- Two monosaccharides join by a **condensation** reaction, losing one molecule of **water**, to form a **disaccharide**. The link between them is a **glycosidic bond**.\n" +
        "- **Reducing sugars** have a free aldehyde or ketone group and reduce **Benedict's** or Fehling's solution. **All monosaccharides** are reducing, and so are **maltose** and **lactose**. **Sucrose** is **non-reducing**.",
      table: {
        columns: ["Sugar", "Type", "Made of or carbons", "Reducing"],
        rows: [
          { cells: ["Glyceraldehyde", "Triose", "3 carbons", "Yes"] },
          { cells: ["Erythrose", "Tetrose", "4 carbons", "Yes"] },
          { cells: ["Ribose, deoxyribose, ribulose", "Pentose", "5 carbons", "Yes"] },
          { cells: ["Glucose, galactose", "Hexose (aldose)", "6 carbons", "Yes"] },
          { cells: ["Fructose (fruit sugar)", "Hexose (ketose)", "6 carbons", "Yes"] },
          {
            cells: ["Maltose (malt sugar)", "Disaccharide", "Glucose + glucose", "Yes"],
            noteAmber: "26 April 2026 Shift I: maltose was matched with disaccharide and fructose with fruit sugar.",
            pyqExampleId: "74342fb7-89b7-4e6b-b574-723d7689ed0f",
          },
          { cells: ["Lactose (milk sugar)", "Disaccharide", "Glucose + galactose", "Yes"] },
          {
            cells: ["Sucrose (cane sugar)", "Disaccharide", "Glucose + fructose", "No"],
            noteAmber: "23 April 2026 Shift I: only the group with no sucrose in it (glucose, lactose, maltose) was all reducing.",
            pyqExampleId: "17c8f41c-668f-4200-a144-976cff66d30d",
          },
        ],
      },
      pyqExampleId: "8e2c669a-6ad0-43d1-bea3-acbf23aa538d",
      selfCheckExample: {
        prompt: "Lactose is boiled with Benedict's solution and a brick red colour appears. Which two monosaccharides make lactose, and why does it give this result?",
        steps: [
          "Lactose, milk sugar, is a disaccharide of glucose and galactose.",
          "It keeps a free aldehyde group, so it reduces Benedict's solution and gives the coloured precipitate.",
        ],
        answer: "Glucose and galactose; lactose is a reducing sugar.",
      },
      practiceSet: [
        { prompt: "Name one hexose that is an aldose and one that is a ketose.", answer: "Glucose (aldose) and fructose (ketose)" },
        { prompt: "What is lost when two monosaccharides join to form a disaccharide?", answer: "One molecule of water (a condensation reaction)" },
        { prompt: "Which common disaccharide is not a reducing sugar?", answer: "Sucrose" },
        { prompt: "Is fructose an aldose or a ketose?", answer: "A ketose" },
      ],
      traps: [
        {
          title: "Any group with sucrose is not all reducing",
          body: "Every monosaccharide reduces Benedict's solution, and so do maltose and lactose. **Sucrose does not.** In a \"which group is all reducing sugars\" question, strike out every option that contains sucrose first.",
        },
        {
          title: "Condensation, not polymerisation",
          body: "Two sugars joining with the loss of water is **condensation**. \"Polymerisation\" describes building a long chain from many units, so it is the wrong pick for a disaccharide.",
        },
        {
          title: "Triose to hexose in carbon order",
          body: "In a match, put the examples in carbon order first: **glyceraldehyde (3), erythrose (4), ribose (5), glucose (6)**. The usual slip is pairing erythrose with the triose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbaca-polysaccharides",
      name: "Polysaccharides: homo, hetero, and glycogen as a store",
      intuition:
        "A polysaccharide is a long chain of sugar units. If every bead on the chain is the same sugar, it is a homopolysaccharide; if two or more kinds of bead alternate, it is a heteropolysaccharide. Long chains are too big to leak out of a cell, which makes starch and glycogen good food stores.",
      definition:
        "- **Homopolysaccharides** are made of **one kind** of monosaccharide unit: **starch**, **glycogen** and **cellulose** (all glucose), and **chitin**.\n" +
        "- **Starch** has two forms: **amylose** (an unbranched chain) and **amylopectin** (branched).\n" +
        "- **Heteropolysaccharides** are made of **more than one kind** of unit: **hyaluronic acid**, **heparin**, chondroitin sulphate.\n" +
        "- Polysaccharides are **too big to escape from the cell**, so they serve as **stores** that do not leak away.\n" +
        "- **Glycogen** is the storage polysaccharide of **animals**, kept mainly in the **liver and muscles**. When the body needs glucose, glycogen is broken down by **hydrolysis** (glycogenolysis).",
      table: {
        columns: ["Polysaccharide", "Kind", "Built from", "Role or place"],
        rows: [
          { cells: ["Starch (amylose, amylopectin)", "Homo", "Glucose", "Food store of plants"] },
          {
            cells: ["Glycogen", "Homo", "Glucose, highly branched", "Food store of animals, in liver and muscles"],
            noteAmber: "21 April 2026 Shift II: liver and muscles, against kidney and stomach, lungs and pancreas, intestine and heart.",
            pyqExampleId: "b14dbe6d-e41a-4254-9bbe-f4d8435f693b",
          },
          { cells: ["Cellulose", "Homo", "Glucose", "Plant cell wall"] },
          { cells: ["Chitin", "Homo", "N-acetylglucosamine", "Insect exoskeleton, fungal cell wall"] },
          {
            cells: ["Hyaluronic acid", "Hetero", "Two different sugar units", "Connective tissue, joint fluid"],
            pyqExampleId: "18f261a9-0cd7-4637-8f00-5e7c46bc7099",
          },
          { cells: ["Heparin", "Hetero", "More than one kind of unit", "Stops blood from clotting"] },
        ],
      },
      pyqExampleId: "f8e6c541-132e-40f8-bbb7-653b2d9b12f9",
      selfCheckExample: {
        prompt: "Chondroitin sulphate is built from two different kinds of sugar unit, and cellulose from glucose alone. Which of the two is a homopolysaccharide?",
        steps: [
          "A homopolysaccharide has only one kind of unit.",
          "Cellulose is all glucose; chondroitin sulphate has two kinds of unit.",
        ],
        answer: "Cellulose.",
      },
      practiceSet: [
        { prompt: "Name the two forms of starch.", answer: "Amylose (unbranched) and amylopectin (branched)" },
        { prompt: "Why are polysaccharides good for storing food in a cell?", answer: "They are too big to escape from the cell" },
        { prompt: "By which kind of reaction is glycogen broken down to glucose?", answer: "Hydrolysis (glycogenolysis)" },
        { prompt: "In which two organs do animals store most of their glycogen?", answer: "The liver and the muscles" },
      ],
      traps: [
        {
          title: "Hydrolysis frees glucose; glycolysis uses it",
          body: "Glycogen becomes glucose by **hydrolysis**. **Glycolysis** is the next step, breaking glucose down to pyruvic acid. The similar word is the hurried pick.",
        },
        {
          title: "Starch, glycogen and cellulose are all homo",
          body: "All three are chains of glucose alone. In a \"which is a heteropolysaccharide\" list, the answer is the one that is **not** a familiar glucose store: **heparin** or **hyaluronic acid**.",
        },
        {
          title: "Malt sugar is a disaccharide",
          body: "In a match of carbohydrate types, **malt sugar (maltose)** pairs with **disaccharide** and **glycogen** with **homopolysaccharide**. Pairing glycogen with heteropolysaccharide because it is branched is the slip: branching does not change the kind of unit.",
        },
      ],
    },
  ],
};
