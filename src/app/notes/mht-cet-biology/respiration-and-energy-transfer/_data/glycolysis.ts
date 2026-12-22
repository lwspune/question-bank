import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RA_GLYCOLYSIS_NOTE: SubtopicNote = {
  subtopicName: "Glycolysis",
  title: "Glycolysis",
  oneLineDefinition:
    "Where glycolysis happens and what it makes, its ten steps with their enzymes, the metal ion each enzyme needs, and how to count glucose, pyruvic acid and ATP.",
  whyItMatters:
    "21 questions, five from 2025 and sixteen from 2026, the biggest page of the chapter. Seven ask which step does what (the step that removes water, the one that uses inorganic phosphate, the one that makes ATP), seven ask the basics (where, what it ends with, no CO₂), four ask the metal activator of an enzyme, and three are counts. Learn the ten steps as a table and most of these become one-line answers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbragl-basics",
      name: "Glycolysis at a glance",
      intuition:
        "Glycolysis is the first part of respiration in every living cell. It needs no oxygen and no mitochondria, which is why both aerobic and anaerobic respiration begin with it. One six-carbon glucose is split into two three-carbon pyruvic acid molecules, and a little ATP is gained on the way.",
      definition:
        "What every shift expects you to know:\n" +
        "- Glycolysis is also called the **EMP pathway**, after Embden, Meyerhof and Parnas.\n" +
        "- It takes place in the **cytoplasm** and needs **no oxygen**.\n" +
        "- It is **common to aerobic and anaerobic respiration**.\n" +
        "- One **glucose (6C)** gives **two pyruvic acid (3C)**. No carbon is lost, so **no CO₂** is released.\n" +
        "- It **spends 2 ATP**, **forms 4 ATP** and **2 NADH + H⁺**. Its ATP is made by **substrate-level phosphorylation**.\n" +
        "- Its rate is controlled by ATP use and regeneration, by enzymes such as **hexokinase, phosphofructokinase and pyruvate kinase**, and by the hormones **glucagon, epinephrine and insulin**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Where", "Cytoplasm"],
            noteAmber: "24 April 2026, Shift I offered mitochondrion, peroxisome, cytoplasm and nucleus.",
            pyqExampleId: "3f06e80b-6dc1-48b3-b184-ab305ee9993c",
          },
          {
            cells: ["Shared by", "Aerobic and anaerobic respiration"],
            noteAmber: "9 April 2025, Shift I: both statements (cytoplasm, and common to both kinds of respiration) were correct.",
            pyqExampleId: "f19502dd-393a-4518-ad85-b10953d3eb4b",
          },
          {
            cells: ["Ends with", "Two molecules of pyruvic acid"],
            pyqExampleId: "17f12514-77f2-4b5f-9a5c-1c58dc9f0d52",
          },
          {
            cells: ["CO₂ released", "None"],
            noteAmber: "25 April 2026, Shift II: formation of CO₂ was the incorrect statement about glycolysis.",
            pyqExampleId: "5d15c991-fd92-43d8-9350-9740390323b9",
          },
          {
            cells: ["How ATP is made", "Substrate-level phosphorylation"],
            pyqExampleId: "11378afe-c0e7-4787-b8d4-834540a2112c",
          },
          {
            cells: ["Controlled by", "ATP use and regeneration, enzymes such as hexokinase and pyruvate kinase, and the hormones glucagon, epinephrine and insulin"],
            noteAmber: "22 April 2026, Shift I: both statements, the enzymes and the hormones, were correct.",
            pyqExampleId: "b8957182-5a2b-49a1-92e7-e1436fcd2417",
          },
          { cells: ["Oxygen needed", "No"] },
        ],
      },
      pyqExampleId: "ec704083-d40b-4507-a7ab-7821672732ef",
      selfCheckExample: {
        prompt: "Yeast in a sealed jar and a sprinter's muscle short of oxygen both keep running glycolysis. Why can glycolysis go on without oxygen?",
        steps: [
          "None of the ten steps of glycolysis uses oxygen.",
          "Its one oxidation step needs NAD⁺, and fermentation hands NAD⁺ back by passing the hydrogen of NADH + H⁺ to pyruvic acid.",
        ],
        answer: "No step of glycolysis uses oxygen; fermentation keeps it supplied with NAD⁺.",
      },
      practiceSet: [
        { prompt: "Glycolysis is also called the EMP pathway. Whose names do the letters stand for?", answer: "Embden, Meyerhof and Parnas" },
        { prompt: "How many carbon atoms does one molecule of pyruvic acid have?", answer: "3" },
        { prompt: "Name the three hormones that control the rate of glycolysis.", answer: "Glucagon, epinephrine and insulin" },
        { prompt: "What is the net gain of ATP in glycolysis of one glucose?", answer: "2" },
        { prompt: "How many NADH + H⁺ does glycolysis of one glucose produce?", answer: "2" },
      ],
      traps: [
        {
          title: "No CO₂ in glycolysis",
          body: "Glucose (6C) becomes two pyruvic acid (3C), so every carbon is kept. The **first CO₂** is lost only when pyruvic acid becomes **acetyl CoA**, inside the mitochondrion.",
        },
        {
          title: "Cytoplasm, not mitochondria",
          body: "A statement that glycolysis occurs in mitochondria is a regular **false** option. Glycolysis is in the **cytoplasm**; the Krebs cycle and ETS are in the mitochondrion.",
        },
        {
          title: "Substrate-level, not oxidative",
          body: "The ATP of glycolysis is made by **substrate-level phosphorylation**. **Oxidative phosphorylation** belongs to the ETS, so a statement giving it to glycolysis is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbragl-steps",
      name: "The ten steps and what each one does",
      intuition:
        "Read glycolysis in two halves. In the first half the cell spends two ATP to put a phosphate on each end of the sugar, then cuts it into two three-carbon pieces. In the second half each piece is oxidised once, picks up a free phosphate, and passes both phosphates to ADP, ending as pyruvic acid. The CET asks you to spot one step by what it does.",
      definition:
        "Ways the CET points at one step:\n" +
        "- **ATP used**: glucose to glucose-6-phosphate, and fructose-6-phosphate to fructose-1,6-bisphosphate.\n" +
        "- **ATP made**: 1,3-bisphosphoglycerate to 3-phosphoglycerate, and phosphoenolpyruvate to pyruvic acid.\n" +
        "- **Oxidised and phosphorylated together, with inorganic phosphate (Pi), no ATP**: 3-phosphoglyceraldehyde (3-PGAL) to 1,3-bisphosphoglycerate. NAD⁺ becomes NADH + H⁺ here.\n" +
        "- **Water removed**: 2-phosphoglycerate to phosphoenolpyruvate, by **enolase**.\n" +
        "- **Six carbons split into two threes**: fructose-1,6-bisphosphate, by **aldolase**.",
      table: {
        columns: ["Step", "Enzyme", "What happens"],
        rows: [
          {
            cells: ["Glucose → glucose-6-phosphate", "Hexokinase", "Phosphorylation by ATP (1 ATP used)"],
            pyqExampleId: "c8e15fcf-8d3c-4a6b-9277-67c116fd6c85",
          },
          { cells: ["Glucose-6-phosphate → fructose-6-phosphate", "Phosphohexose isomerase", "Rearranged into an isomer, no ATP"] },
          {
            cells: ["Fructose-6-phosphate → fructose-1,6-bisphosphate", "Phosphofructokinase", "Second phosphorylation by ATP (1 ATP used)"],
            noteAmber: "9 April 2025, Shift II: a statement giving this step to an isomerase was false.",
            pyqExampleId: "f60eaf36-4c0e-4e25-8819-6de230f7e4fa",
          },
          { cells: ["Fructose-1,6-bisphosphate → DHAP + 3-PGAL", "Aldolase", "The 6C sugar splits into two 3C molecules"] },
          { cells: ["DHAP → 3-PGAL", "Triose phosphate isomerase", "DHAP is changed to 3-PGAL, so both halves go on"] },
          {
            cells: ["3-PGAL → 1,3-bisphosphoglycerate", "Glyceraldehyde-3-phosphate dehydrogenase", "Oxidation (NAD⁺ to NADH + H⁺) and phosphorylation by Pi, no ATP"],
            noteAmber: "23 April 2026, Shift II and 22 April 2026, Shift II: the step that uses inorganic phosphate and not ATP.",
            pyqExampleId: "e9f2f367-67de-488a-bc59-59b35e7a32cb",
          },
          { cells: ["1,3-bisphosphoglycerate → 3-phosphoglycerate", "Phosphoglycerate kinase", "ATP made"] },
          { cells: ["3-phosphoglycerate → 2-phosphoglycerate", "Phosphoglyceromutase", "The phosphate moves from carbon 3 to carbon 2"] },
          {
            cells: ["2-phosphoglycerate → phosphoenolpyruvate", "Enolase", "A molecule of water is removed"],
            noteAmber: "26 April 2026, Shift I asked which conversion forms water from the substrate.",
            pyqExampleId: "dd89d781-bc56-4bdd-a465-1832ea4ea5e4",
          },
          {
            cells: ["Phosphoenolpyruvate → pyruvic acid", "Pyruvate kinase", "ATP made"],
            noteAmber: "9 April 2025, Shift I asked which conversion shows ATP formation.",
            pyqExampleId: "9d047146-b351-437a-b8c4-efd05eb57f7f",
          },
        ],
        caption: "From 3-PGAL onwards each step runs twice for every glucose.",
      },
      pyqExampleId: "61893dd7-7752-40d8-967c-309ab91cc7b9",
      selfCheckExample: {
        prompt: "At which two steps of glycolysis is ADP turned into ATP, and how many ATP do those steps make for one whole glucose?",
        steps: [
          "ATP is made when 1,3-bisphosphoglycerate gives up a phosphate (to 3-phosphoglycerate) and when phosphoenolpyruvate gives up its phosphate (to pyruvic acid).",
          "Both steps come after the split, so each runs twice for one glucose.",
          "\\(2 + 2 = 4\\) ATP.",
        ],
        answer: "1,3-bisphosphoglycerate to 3-phosphoglycerate, and phosphoenolpyruvate to pyruvic acid; 4 ATP in all.",
      },
      practiceSet: [
        { prompt: "Which enzyme splits fructose-1,6-bisphosphate into two three-carbon molecules?", answer: "Aldolase" },
        { prompt: "Which enzyme puts the second phosphate on, turning fructose-6-phosphate into fructose-1,6-bisphosphate?", answer: "Phosphofructokinase" },
        { prompt: "Which enzyme moves the phosphate of 3-phosphoglycerate from carbon 3 to carbon 2?", answer: "Phosphoglyceromutase" },
        { prompt: "Into which compound is dihydroxyacetone phosphate (DHAP) changed so that it can continue down glycolysis?", answer: "3-phosphoglyceraldehyde (3-PGAL)" },
        { prompt: "Which enzyme changes glucose-6-phosphate into fructose-6-phosphate?", answer: "Phosphohexose isomerase" },
      ],
      traps: [
        {
          title: "One phosphorylation uses no ATP",
          body: "Glucose to glucose-6-phosphate and fructose-6-phosphate to fructose-1,6-bisphosphate both spend ATP. **3-PGAL to 1,3-bisphosphoglycerate** takes **inorganic phosphate** instead, while being oxidised by NAD⁺.",
        },
        {
          title: "Isomerase or kinase",
          body: "**Phosphohexose isomerase** only rearranges glucose-6-phosphate into fructose-6-phosphate. Adding the second phosphate is **phosphofructokinase**. An option giving that step to an isomerase is false.",
        },
        {
          title: "Enolase removes water; pyruvate kinase makes ATP",
          body: "These two steps sit next to each other and get swapped. **2-phosphoglycerate to phosphoenolpyruvate** loses **water**. **Phosphoenolpyruvate to pyruvic acid** makes **ATP**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbragl-activators",
      name: "Glycolysis enzymes and their metal activators",
      intuition:
        "A kinase moves a phosphate group between ATP and a sugar, and ATP works with a magnesium ion bound to it. So every kinase of glycolysis needs Mg²⁺. The one enzyme the CET pairs with a different metal is aldolase, the enzyme that splits the sugar, which needs Zn²⁺.",
      definition:
        "The rule for the activator questions:\n" +
        "- The **kinases** (hexokinase, phosphofructokinase, phosphoglycerate kinase, pyruvate kinase) need **Mg²⁺**. **Pyruvate kinase** also needs **K⁺**.\n" +
        "- **Enolase**, which removes water, also needs **Mg²⁺**.\n" +
        "- **Aldolase**, which splits fructose-1,6-bisphosphate, needs **Zn²⁺**.\n" +
        "- The other ions offered as options (Mn²⁺, Ca²⁺, Mo²⁺) are distractors here.",
      table: {
        columns: ["Enzyme", "Step it runs", "Activator"],
        rows: [
          {
            cells: ["Hexokinase", "Glucose → glucose-6-phosphate", "Mg²⁺"],
            pyqExampleId: "d554cf4a-47d8-44d8-be3c-420b8358076d",
          },
          { cells: ["Phosphofructokinase", "Fructose-6-phosphate → fructose-1,6-bisphosphate", "Mg²⁺"] },
          { cells: ["Aldolase", "Fructose-1,6-bisphosphate → DHAP + 3-PGAL", "Zn²⁺"] },
          { cells: ["Phosphoglycerate kinase", "1,3-bisphosphoglycerate → 3-phosphoglycerate", "Mg²⁺"] },
          {
            cells: ["Enolase", "2-phosphoglycerate → phosphoenolpyruvate", "Mg²⁺"],
            noteAmber: "9 April 2025, Shift II offered Mn²⁺, Mg²⁺, Ca²⁺ and Zn²⁺.",
            pyqExampleId: "29fff5f8-aca3-4eb4-8359-934420ba4c95",
          },
          {
            cells: ["Pyruvate kinase", "Phosphoenolpyruvate → pyruvic acid", "Mg²⁺ (with K⁺)"],
            pyqExampleId: "6320aeab-cfb7-4bfd-bc97-0d9dd47b4bba",
          },
        ],
      },
      pyqExampleId: "d693d380-5695-4c51-b968-5a5ec45d6d36",
      selfCheckExample: {
        prompt: "An option list reads Mn²⁺, Mg²⁺, Ca²⁺, Zn²⁺, and the question asks for the activator of phosphofructokinase. Which do you choose, and what tells you?",
        steps: [
          "Phosphofructokinase is a kinase: it puts a phosphate from ATP on fructose-6-phosphate.",
          "Kinases work with ATP bound to magnesium, so they need Mg²⁺.",
        ],
        answer: "Mg²⁺, because it is a kinase.",
      },
      practiceSet: [
        { prompt: "Which metal ion activates phosphoglycerate kinase?", answer: "Mg²⁺" },
        { prompt: "Besides Mg²⁺, which ion does pyruvate kinase need?", answer: "K⁺" },
        { prompt: "Which metal ion activates enolase?", answer: "Mg²⁺" },
        { prompt: "Name two glycolysis enzymes, other than enolase, whose activator is Mg²⁺.", answer: "Any two of hexokinase, phosphofructokinase, phosphoglycerate kinase and pyruvate kinase" },
      ],
      traps: [
        {
          title: "Zinc belongs to aldolase alone",
          body: "Zn²⁺ and Mn²⁺ are offered under hexokinase and enolase to catch a guess. Only **aldolase** takes **Zn²⁺**; hexokinase and enolase need **Mg²⁺**.",
        },
        {
          title: "Pyruvate kinase needs two ions",
          body: "Mg²⁺ is the answer offered among the options, but **pyruvate kinase** needs **K⁺** as well. If a question asks for both, pick the pair.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbragl-count",
      name: "Counting glucose, pyruvic acid and ATP",
      intuition:
        "Every glucose that goes through glycolysis does exactly the same thing: it splits into two pyruvic acid, spends two ATP and forms four. So any count is one glucose's numbers multiplied up, and if you are given pyruvic acid you divide by two to get back to glucose.",
      definition:
        "For **n** glucose molecules in glycolysis:\n" +
        "- Pyruvic acid formed = **2n**. Given pyruvic acid, glucose = pyruvic acid ÷ 2.\n" +
        "- ATP used = **2n**; ATP formed = **4n**; net ATP = **2n**.\n" +
        "- NADH + H⁺ formed = **2n**.",
      formula: {
        label: "Glycolysis of n glucose",
        latex: "\\text{pyruvic acid} = 2n, \\qquad \\text{ATP used} = 2n, \\qquad \\text{ATP net} = 4n-2n = 2n",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the number of glucose molecules" },
          { symbol: "\\(4n\\)", meaning: "ATP formed directly" },
        ],
      },
      authoredExample: {
        prompt: "A culture of cells forms 90 molecules of pyruvic acid by glycolysis. How many glucose molecules were used, how many ATP were spent, how many formed, and what was the net gain?",
        steps: [
          "Each glucose gives 2 pyruvic acid, so glucose \\(= 90 \\div 2 = 45\\).",
          "ATP spent \\(= 45 \\times 2 = 90\\).",
          "ATP formed \\(= 45 \\times 4 = 180\\).",
          "Net gain \\(= 180-90 = 90\\).",
        ],
        answer: "45 glucose; 90 ATP spent, 180 formed, a net gain of 90.",
      },
      pyqExampleId: "8a7f3c96-bec3-4133-b180-2504e8951885",
      selfCheckExample: {
        prompt: "15 glucose molecules go through glycolysis. How many ATP are spent and how many NADH + H⁺ are formed?",
        steps: [
          "Each glucose spends 2 ATP: \\(15 \\times 2 = 30\\).",
          "Each glucose forms 2 NADH + H⁺: \\(15 \\times 2 = 30\\).",
        ],
        answer: "30 ATP spent and 30 NADH + H⁺ formed.",
      },
      practiceSet: [
        { prompt: "How many pyruvic acid molecules come from 40 glucose molecules in glycolysis?", answer: "80", method: "\\(40 \\times 2\\)" },
        { prompt: "A cell makes 120 pyruvic acid molecules by glycolysis. How many glucose molecules did it use?", answer: "60", method: "\\(120 \\div 2\\)" },
        { prompt: "How many ATP are spent when 9 glucose molecules go through glycolysis?", answer: "18", method: "\\(9 \\times 2\\)" },
        { prompt: "What is the net gain of ATP when 11 glucose molecules go through glycolysis?", answer: "22", method: "\\(11 \\times 2\\)" },
      ],
      traps: [
        {
          title: "Given pyruvic acid, divide by two",
          body: "When the question gives the pyruvic acid count, the option with the **same number** is a trap, and so is the one divided by four. One glucose gives **two** pyruvic acid, so **halve** it.",
        },
        {
          title: "2 used, 4 formed",
          body: "A question on ATP **utilised** wants **2** per glucose. **4** is the ATP **formed**, and it sits among the options to catch a hurried reader.",
        },
      ],
    },
  ],
};
