import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_BM_CARBOHYDRATES_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates",
  title: "Carbohydrates: Glucose, Fructose and Their Structures",
  oneLineDefinition:
    "How carbohydrates are sorted on hydrolysis, the reactions that build the open-chain formula of glucose, the facts that force its ring form, how fructose differs, and the disaccharides and polysaccharides.",
  whyItMatters:
    "41 questions, from every UP paper of 2023 to 2026 (eleven in 2023, ten in 2024, twelve in 2025, eight in 2026), and nine of them are one-mark MCQs. Each year the paper asks you to write a reaction of glucose (bromine water, HI, hydroxylamine, HCN, nitric acid or acetic anhydride) and say what it proves. The 2026 papers turned to the ring structure, anomers and Haworth forms; 2023 to 2025 asked how glucose and fructose differ and why fructose, a ketone, still reduces Tollens' reagent and Fehling's solution.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcbm-classes",
      name: "Classes of carbohydrates and reducing sugars",
      intuition:
        "Put a carbohydrate in acid and watch what water does to it. A single unit stays as it is. A small sugar splits into two or a few units. A giant one like starch falls apart into hundreds of glucose units. Whether a sugar is reducing is a separate question: can it hand electrons to Tollens' reagent or Fehling's solution? Every single unit can.",
      definition:
        "- **Carbohydrates** are optically active **polyhydroxy aldehydes or ketones**, or compounds that give such units on hydrolysis. They are also called saccharides; the sweet ones are called sugars.\n" +
        "- **Monosaccharides** cannot be hydrolysed into a simpler polyhydroxy aldehyde or ketone. With a CHO group a monosaccharide is an **aldose**; with a keto group, a **ketose**. Carbon count goes in the name: glucose is an **aldohexose**, fructose a **ketohexose**, ribose an **aldopentose**.\n" +
        "- **Oligosaccharides** give **two to ten** monosaccharide units on hydrolysis; the commonest are **disaccharides** (sucrose, maltose, lactose).\n" +
        "- **Polysaccharides** give a large number of units (starch, cellulose, glycogen, gums). They are not sweet, so they are called **non-sugars**.\n" +
        "- **Reducing sugars** reduce Fehling's solution and Tollens' reagent. **All monosaccharides, aldoses and ketoses alike, are reducing sugars.** A disaccharide is reducing only when a CHO or keto group is left free: maltose and lactose are reducing, sucrose is not.\n" +
        "- **Why fructose reduces these reagents:** fructose has a CH₂OH group next to its C=O. Fehling's solution and Tollens' reagent are alkaline, and in alkali fructose changes (through an enediol) into aldoses that carry a free CHO group. A simple ketone such as acetone cannot do this, and these mild reagents cannot break its carbon-carbon bond, so it is not oxidised.",
      table: {
        columns: ["Sugar", "Class", "Key fact"],
        rows: [
          { cells: ["Glucose", "Monosaccharide, aldohexose", "Yes: red Cu₂O with Fehling's solution, silver mirror with Tollens' reagent"],
            noteAmber: "A 2025 MCQ asked which gives a positive Fehling's test: glucose, not sucrose, fat or protein.",
            pyqExampleId: "c24acba1-d208-4957-8643-8fbeccf3b86e",
          },
          {
            cells: ["Fructose", "Monosaccharide, ketohexose", "Yes, although its carbonyl is a keto group"],
            noteAmber: "Asked in 2023 and again in 2025: why fructose reduces Fehling's solution and Tollens' reagent when other ketones do not.",
            pyqExampleId: "ec7972b0-ad6b-4582-b245-8e6c70ab3238",
          },
          { cells: ["Maltose, lactose", "Disaccharides", "Yes: a free CHO can form at C-1 of one glucose unit"] },
          { cells: ["Sucrose", "Disaccharide", "No: both reducing groups are used in the glycosidic bond"] },
          { cells: ["Starch, cellulose, glycogen", "Polysaccharides", "Not sweet, so called non-sugars"] },
        ],
      },
      selfCheckExample: {
        prompt: "Ribose has five carbon atoms and a CHO group. Classify it in two ways, and say whether it reduces Tollens' reagent.",
        steps: [
          "It cannot be hydrolysed further, so it is a monosaccharide.",
          "CHO group makes it an aldose; five carbons make it a pentose: an aldopentose.",
          "Every monosaccharide is a reducing sugar, so it gives a silver mirror.",
        ],
        answer: "Monosaccharide, aldopentose; yes, it reduces Tollens' reagent",
      },
      practiceSet: [
        { prompt: "Define an oligosaccharide and name its most common type.", answer: "A carbohydrate that gives two to ten monosaccharide units on hydrolysis; disaccharides" },
        { prompt: "Why is sucrose a non-reducing sugar while maltose is a reducing sugar?", answer: "In sucrose the reducing groups of both glucose and fructose are tied up in the glycosidic bond; in maltose a free CHO can form at C-1 of the second glucose unit" },
        { prompt: "Acetone does not reduce Tollens' reagent. Give the reason in one line.", answer: "A simple ketone has no free CHO and cannot change into an aldose, and the mild reagent cannot break its carbon-carbon bond" },
      ],
      pyqExampleId: "c338d7c5-b75c-4894-b91f-19fbd2bae370",
      traps: [
        {
          title: "\"A ketose cannot be a reducing sugar\"",
          body: "All monosaccharides reduce Fehling's solution and Tollens' reagent. Fructose is a ketose and a reducing sugar; say why: in the alkaline reagent it changes into an aldose.",
        },
        {
          title: "Classes need an example each",
          body: "\"Explain mono, di and polysaccharides with examples\" is a 5-mark part. Write the hydrolysis definition of each class and name at least two examples, with the products of one disaccharide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcbm-glucose",
      name: "Glucose: preparation and the reactions behind its open-chain formula",
      intuition:
        "Nobody could look at a glucose molecule, so chemists questioned it with reagents. HI strips every oxygen and leaves a straight chain of six carbons. Reagents that only a carbonyl group answers get an answer. A mild oxidant that touches only an aldehyde turns it into an acid of six carbons. Acetylation counts five OH groups, and nitric acid shows one of them sits on a CH₂ at the end. Put the clues together and you get CHO(CHOH)₄CH₂OH.",
      definition:
        "**Preparation**\n" +
        "- **From sucrose:** boil with dilute HCl or \\(\\text{H}_2\\text{SO}_4\\) in alcoholic solution: glucose and fructose form in equal amounts.\n" +
        "- **From starch (commercial):** boil with dilute \\(\\text{H}_2\\text{SO}_4\\) at 393 K under pressure: \\((\\text{C}_6\\text{H}_{10}\\text{O}_5)_n + n\\,\\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+,\\ 393\\ \\text{K}} n\\,\\text{C}_6\\text{H}_{12}\\text{O}_6\\)\n" +
        "**Reactions and what each proves** (glucose, also called dextrose, is \\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\)):\n" +
        "- **HI, prolonged heating:** n-hexane, so the six carbons form a **straight chain**.\n" +
        "- **Hydroxylamine:** oxime, \\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} + \\text{NH}_2\\text{OH} \\rightarrow \\text{CH(=NOH)(CHOH)}_4\\text{CH}_2\\text{OH} + \\text{H}_2\\text{O}\\). **HCN:** cyanohydrin, \\(\\text{CH(OH)(CN)(CHOH)}_4\\text{CH}_2\\text{OH}\\). Both prove a **carbonyl group**.\n" +
        "- **Bromine water** (mild oxidant): gluconic acid, a six-carbon acid, so the carbonyl is an **aldehyde group**.\n" +
        "- **Acetic anhydride:** \\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} + 5(\\text{CH}_3\\text{CO})_2\\text{O} \\rightarrow \\text{CHO(CHOCOCH}_3)_4\\text{CH}_2\\text{OCOCH}_3 + 5\\text{CH}_3\\text{COOH}\\). Glucose pentaacetate shows **five OH groups**; it is stable, so they sit on **five different carbons**.\n" +
        "- **Nitric acid:** glucose and gluconic acid both give saccharic acid, \\(\\text{COOH(CHOH)}_4\\text{COOH}\\), so glucose has a **primary alcoholic (CH₂OH) group**. It is the only primary OH; the other four OH groups are secondary.\n" +
        "- **Tollens' reagent** (ammoniacal silver nitrate) is reduced to a silver mirror, and **Fehling's solution** to red \\(\\text{Cu}_2\\text{O}\\): glucose is a reducing sugar.\n" +
        "- IUPAC name of open-chain glucose: **2,3,4,5,6-pentahydroxyhexanal**.",
      formula: {
        label: "Oxidation of glucose by bromine water",
        latex: "\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} + [\\text{O}] \\xrightarrow{\\text{Br}_2\\ \\text{water}} \\text{COOH(CHOH)}_4\\text{CH}_2\\text{OH}",
        symbols: [
          { symbol: "\\([\\text{O}]\\)", meaning: "oxygen supplied by the oxidising agent" },
          { symbol: "\\(\\text{COOH(CHOH)}_4\\text{CH}_2\\text{OH}\\)", meaning: "gluconic acid, still six carbons long" },
        ],
      },
      authoredExample: {
        prompt: "Write equations for the reaction of glucose with (i) Tollens' reagent and (ii) nitric acid. State what each reaction tells us about glucose.",
        steps: [
          "(i) Tollens' reagent is ammoniacal silver nitrate, \\([\\text{Ag(NH}_3)_2]^+\\). The CHO group of glucose reduces it to metallic silver:",
          "\\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\text{OH}^- \\rightarrow \\text{COO}^-\\text{(CHOH)}_4\\text{CH}_2\\text{OH} + 2\\text{Ag}\\downarrow + 4\\text{NH}_3 + 2\\text{H}_2\\text{O}\\)",
          "Silver deposits on the wall of the test tube as a mirror: glucose is a reducing sugar with a CHO group.",
          "(ii) Nitric acid oxidises both ends of the chain:",
          "\\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} + 3[\\text{O}] \\xrightarrow{\\text{HNO}_3} \\text{COOH(CHOH)}_4\\text{COOH} + \\text{H}_2\\text{O}\\)",
          "The product, saccharic acid, is a dicarboxylic acid, so glucose must carry a primary alcoholic (CH₂OH) group at the other end.",
        ],
        answer: "(i) silver mirror, gluconate formed: glucose is a reducing sugar; (ii) saccharic acid: glucose has a primary alcoholic group",
      },
      selfCheckExample: {
        prompt: "Glucose is treated with hydroxylamine. Name the product, write its formula and say which group the reaction proves.",
        steps: [
          "Hydroxylamine condenses with the C=O group and a water molecule is lost.",
          "Product: glucose oxime, \\(\\text{CH(=NOH)(CHOH)}_4\\text{CH}_2\\text{OH}\\).",
          "Only a carbonyl group forms an oxime, so glucose has a C=O group.",
        ],
        answer: "Glucose oxime; it proves a carbonyl group",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of open-chain glucose.", answer: "2,3,4,5,6-Pentahydroxyhexanal" },
        { prompt: "How many secondary alcoholic groups does open-chain glucose have?", answer: "Four (on C-2 to C-5)" },
        { prompt: "How is glucose made commercially?", answer: "By boiling starch with dilute H₂SO₄ at 393 K under pressure" },
        { prompt: "Which reaction of glucose shows that its six carbon atoms form a straight chain?", answer: "Prolonged heating with HI, which gives n-hexane" },
      ],
      pyqExampleId: "6e371d68-36eb-40c7-9a34-c1e2a959e06f",
      traps: [
        {
          title: "Gluconic acid and saccharic acid are not the same",
          body: "Bromine water oxidises only the CHO and gives the monocarboxylic gluconic acid. Nitric acid oxidises the CHO and the CH₂OH and gives the dicarboxylic saccharic acid.",
        },
        {
          title: "Oxime and cyanohydrin prove a carbonyl, not an aldehyde",
          body: "A ketone forms them too. Only the bromine-water oxidation to a six-carbon acid shows the carbonyl is an aldehyde.",
        },
        {
          title: "\"What happens when\" wants three things",
          body: "Write the equation, name the product, and add one line on what it proves. An equation alone in a 2024-style \"what happens when D-glucose reacts with\" question leaves marks on the table.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcbm-ring",
      name: "Ring structure of glucose, anomers and the Haworth form",
      intuition:
        "The open chain has a CHO group, yet glucose ignores some tests that every aldehyde passes. The answer is that the chain bends round on itself: an OH near the far end bites the CHO and closes a ring. With the CHO hidden inside the ring, the aldehyde tests fail. Closing the ring also makes a new chiral carbon, so the ring comes in two forms.",
      definition:
        "**Facts the open chain cannot explain**\n" +
        "- Glucose has a CHO group, yet it **does not give Schiff's test** and **does not form the hydrogensulphite addition product with NaHSO₃**.\n" +
        "- **Glucose pentaacetate does not react with hydroxylamine**, so it has no free CHO group.\n" +
        "- Glucose exists in **two crystalline forms**: α (m.p. 419 K, crystallised from a concentrated solution at 303 K) and β (m.p. 423 K, from a hot saturated solution at 371 K).\n" +
        "**The ring**\n" +
        "- The **OH at C-5 adds to the CHO group**, giving a six-membered **cyclic hemiacetal** of five carbons and one oxygen. It is called the **pyranose** form, after pyran.\n" +
        "- C-1, the aldehyde carbon before ring closure, becomes a new chiral centre called the **anomeric carbon**. The two forms, α-D-(+)-glucopyranose and β-D-(+)-glucopyranose, differ only in the configuration of the OH at C-1: they are **anomers**.\n" +
        "- **Haworth form:** a flat six-membered ring with the ring oxygen at the back right. In D-glucose the CH₂OH on C-5 points up. The α-form has the C-1 OH **down**, on the opposite side to CH₂OH; the β-form has it **up**, on the same side.\n" +
        "- A 5-mark \"discuss the structure of glucose\" answer gives the open-chain evidence first, then these facts, then the ring with its two anomers.",
      table: {
        columns: ["Observation", "What the open chain predicts", "How the ring explains it"],
        rows: [
          {
            cells: ["Schiff's test", "Positive, like any aldehyde", "No free CHO: the CHO is locked in the hemiacetal ring"],
            noteAmber: "A 2025 MCQ asked which test the CHO of glucose does not give: Schiff's test (Tollens' and Fehling's are positive).",
            pyqExampleId: "4fdc3a26-f42c-494d-adb0-0c741f948251",
          },
          {
            cells: ["NaHSO₃", "Addition product forms", "No addition product, for the same reason"],
            noteAmber: "A 2026 MCQ asked which reagent glucose does not react with: NaHSO₃.",
            pyqExampleId: "5ebca547-998d-4db7-8965-6fce8010611c",
          },
          { cells: ["Pentaacetate with NH₂OH", "Oxime forms", "No reaction: the acetylated ring has no free CHO"] },
          {
            cells: ["Two crystalline forms", "Only one compound", "α and β anomers, differing at C-1"],
            noteAmber: "A 2026 MCQ: α-D-(+)-glucose and β-D-(+)-glucose are anomers, not enantiomers, epimers or geometrical isomers.",
            pyqExampleId: "cf23d29d-4bc4-4e31-99d8-e1db46282535",
          },
          {
            cells: ["Haworth drawing", "Not needed", "Six-membered ring; C-1 OH down in α, up in β, CH₂OH up in both"],
            noteAmber: "2026 asked for the Haworth structures of both glucopyranose anomers.",
            pyqExampleId: "da192cb2-8e31-4ee4-9ae5-0dfc398735a6",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the ring form of glucose called a pyranose, and which carbon atom is its anomeric carbon?",
        steps: [
          "The ring has five carbon atoms and one oxygen atom, like the compound pyran, so it is a pyranose.",
          "The anomeric carbon is C-1, the aldehyde carbon before the ring closed; it becomes a new chiral centre.",
        ],
        answer: "The ring of five C and one O resembles pyran; C-1 is the anomeric carbon",
      },
      practiceSet: [
        { prompt: "Which OH group of glucose adds to the CHO group to close the ring?", answer: "The OH on C-5" },
        { prompt: "In the Haworth form of α-D-glucopyranose, where is the OH on C-1?", answer: "Below the ring, on the side opposite the CH₂OH group" },
        { prompt: "How is the α-form of glucose crystallised?", answer: "From a concentrated solution of glucose at 303 K" },
      ],
      pyqExampleId: "d6ead7fa-bfdd-4e32-93c7-b4792ee2838c",
      traps: [
        {
          title: "Anomers are not enantiomers",
          body: "α and β glucose differ only at C-1, so they are anomers. Enantiomers are mirror images differing at every chiral centre.",
        },
        {
          title: "Say which OH closes the ring",
          body: "Write that the OH on C-5 adds to the CHO on C-1. \"An OH group joins the aldehyde\" does not show you know which ring forms.",
        },
        {
          title: "List the failed tests before the ring",
          body: "A ring-structure answer starts with why the open chain fails (Schiff's test, NaHSO₃, pentaacetate, two forms). Drawing the ring alone earns only part of the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcbm-fructose",
      name: "Fructose, and D and L configuration",
      intuition:
        "Glucose and fructose have the same formula, C₆H₁₂O₆, and differ in where the carbonyl sits. In glucose it is a CHO at the end of the chain; in fructose it is a C=O on the second carbon. That one shift changes the ring size, the number of chiral carbons and even the direction in which they turn light.",
      definition:
        "- **Fructose** is a **ketohexose**: C₆H₁₂O₆ with the keto group at **C-2**, open chain \\(\\text{CH}_2\\text{OH}{-}\\text{CO}{-}(\\text{CHOH})_3{-}\\text{CH}_2\\text{OH}\\). It is found in fruits, honey and vegetables, and with glucose it comes from the hydrolysis of sucrose. It is the sweetest common sugar and is used as a sweetener.\n" +
        "- **Ring:** the OH at C-5 adds to the C=O at C-2, giving a **five-membered furanose** ring (four carbons and one oxygen), named after furan.\n" +
        "- **D and L** give the configuration compared with glyceraldehyde: if the OH on the **lowest asymmetric carbon** (C-5 in both sugars) is on the **right** in the Fischer projection, as in (+)-glyceraldehyde, the sugar is D; on the left, L.\n" +
        "- **D and L have no link with the sign of rotation.** D-glucose is dextrorotatory, D-(+); D-fructose is laevorotatory, D-(−).\n" +
        "- **Fischer projections** (C-1 at top): in D-glucose the OH groups on C-2, C-4 and C-5 are on the right and the one on C-3 on the left. D-fructose has C=O at C-2, and the OH on C-3 left, C-4 and C-5 right.",
      table: {
        columns: ["Point", "D-Glucose", "D-Fructose"],
        rows: [
          {
            cells: ["Class", "Aldohexose", "Ketohexose"],
            noteAmber: "2023 asked to differentiate the structures of D-glucose and D-fructose.",
            pyqExampleId: "3bdada26-9179-4265-93f4-31d3e269b4e5",
          },
          { cells: ["Carbonyl group", "CHO at C-1", "C=O at C-2"] },
          { cells: ["Chiral carbons in the open chain", "Four (C-2 to C-5)", "Three (C-3 to C-5)"] },
          { cells: ["Usual ring", "Six-membered pyranose", "Five-membered furanose"] },
          { cells: ["Specific rotation (NCERT)", "+52.5°, dextrorotatory", "−92.4°, laevorotatory"] },
          { cells: ["Bromine water", "Oxidised to gluconic acid", "Not oxidised"] },
          {
            cells: ["Sweetness", "Less sweet than sucrose", "The sweetest common sugar"],
            noteAmber: "A 2025 MCQ asked for the sweetest sugar: fructose.",
            pyqExampleId: "5acc907e-da51-4474-b5ed-212fde74dc63",
          },
          {
            cells: ["Configuration", "D: OH on C-5 on the right", "D: OH on C-5 on the right"],
            noteAmber: "2023 asked what D and L mean, with the formulas of D-glucose and D-fructose.",
            pyqExampleId: "39332844-6775-458b-bd52-4716eb1d197b",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In the Fischer projection of L-glucose, on which side is the OH group of C-5? Does the letter L tell you that L-glucose is laevorotatory?",
        steps: [
          "L means the OH on the lowest asymmetric carbon (C-5) is on the left, the mirror of D-glucose.",
          "D and L describe configuration only; the sign of rotation is found by experiment and written separately as (+) or (−).",
        ],
        answer: "On the left; no, L says nothing about the direction of rotation",
      },
      practiceSet: [
        { prompt: "Why does a five-membered ring form in fructose and not a six-membered one?", answer: "The ring forms when the C-5 OH adds to the C=O at C-2, giving four carbons and one oxygen in the ring" },
        { prompt: "Which test tells glucose from fructose using bromine water?", answer: "Bromine water oxidises glucose to gluconic acid (decolourised); fructose is not oxidised" },
        { prompt: "Write the open-chain formula of fructose.", answer: "\\(\\text{CH}_2\\text{OH}{-}\\text{CO}{-}(\\text{CHOH})_3{-}\\text{CH}_2\\text{OH}\\)" },
      ],
      pyqExampleId: "3bdada26-9179-4265-93f4-31d3e269b4e5",
      traps: [
        {
          title: "D does not mean dextrorotatory",
          body: "D-fructose turns light to the left. D and L compare configuration with glyceraldehyde; (+) and (−) give the sign of rotation.",
        },
        {
          title: "Fructose is not oxidised by bromine water",
          body: "Bromine water works only on a CHO group, so it tells glucose from fructose. Tollens' reagent does not, because both reduce it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcbm-glycosidic",
      name: "Disaccharides, polysaccharides and invert sugar",
      intuition:
        "Two sugar units join by losing a water molecule between them, leaving an oxygen bridge: the glycosidic linkage. Acid or an enzyme puts the water back and splits them. Which carbons the bridge uses decides whether the sugar is still reducing and what shape a long chain takes.",
      definition:
        "- **Glycosidic linkage:** the oxide linkage through an oxygen atom that joins two monosaccharide units, formed with loss of a water molecule.\n" +
        "- **Sucrose** (cane sugar, C₁₂H₂₂O₁₁): C-1 of α-D-glucose joined to C-2 of β-D-fructose; **non-reducing**. Hydrolysis gives equal amounts of D-(+)-glucose and D-(−)-fructose.\n" +
        "- **Invert sugar:** sucrose is dextrorotatory, but its hydrolysis mixture is laevorotatory, because fructose (−92.4°) turns light more than glucose (+52.5°). The sign of rotation is inverted.\n" +
        "- **Maltose:** two α-D-glucose units, C-1 of one to C-4 of the other; reducing. **Lactose** (milk sugar): β-D-galactose and β-D-glucose, C-1 of galactose to C-4 of glucose; reducing.\n" +
        "- **Polysaccharides** give many units on hydrolysis and are not sweet. **Starch** (plants' storage polysaccharide) is a polymer of α-glucose: amylose (15 to 20%, water soluble, unbranched) and amylopectin (80 to 85%, insoluble, branched through C-1 to C-6 links). **Cellulose** is a straight chain of β-D-glucose units (C-1 to C-4), the main part of plant cell walls. **Glycogen**, animal starch, is like amylopectin but more branched, stored in the liver, muscles and brain.\n" +
        "- **Inulin** was asked in 2025: it is a polysaccharide of fructose units, so its hydrolysis gives only fructose. The present NCERT book does not cover inulin, so give it little time.",
      formula: {
        label: "Hydrolysis of sucrose",
        latex: "\\underset{\\text{sucrose}}{\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\underset{\\text{D-(+)-glucose}}{\\text{C}_6\\text{H}_{12}\\text{O}_6} + \\underset{\\text{D-(-)-fructose}}{\\text{C}_6\\text{H}_{12}\\text{O}_6}",
      },
      authoredExample: {
        prompt: "Write the equation for the hydrolysis of maltose. Name the product, the linkage that breaks, and say whether maltose is a reducing sugar.",
        steps: [
          "Maltose is made of two α-D-glucose units joined C-1 to C-4 by a glycosidic linkage.",
          "\\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} 2\\,\\text{C}_6\\text{H}_{12}\\text{O}_6\\) (both molecules glucose).",
          "The C-1 to C-4 glycosidic linkage breaks as water adds.",
          "A free CHO can form at C-1 of the second glucose unit, so maltose is a reducing sugar.",
        ],
        answer: "Two molecules of glucose; the C-1 to C-4 glycosidic linkage; yes, maltose is reducing",
      },
      selfCheckExample: {
        prompt: "Name the two units of lactose and the carbon atoms its glycosidic linkage joins.",
        steps: [
          "Lactose, milk sugar, is built from β-D-galactose and β-D-glucose.",
          "The linkage runs from C-1 of galactose to C-4 of glucose.",
        ],
        answer: "β-D-galactose and β-D-glucose; C-1 of galactose to C-4 of glucose",
      },
      practiceSet: [
        { prompt: "Which component of starch dissolves in water, and about what share of starch is it?", answer: "Amylose, about 15 to 20%" },
        { prompt: "How does cellulose differ from starch in its glucose units?", answer: "Cellulose has only β-D-glucose units in a straight chain; starch is a polymer of α-glucose" },
        { prompt: "Why is glycogen called animal starch?", answer: "It is how animals store carbohydrate, and its structure is like amylopectin, only more branched" },
      ],
      pyqExampleId: "b557d5d8-6a23-4f8a-9c60-d1d2a02fb6c0",
      traps: [
        {
          title: "Cellulose is not a disaccharide",
          body: "A 2024 MCQ listed sucrose, lactose, maltose and cellulose. Cellulose gives a large number of glucose units, so it is the polysaccharide.",
        },
        {
          title: "Invert sugar: name both rotations",
          body: "Say that sucrose is dextrorotatory, the mixture is laevorotatory, and why: fructose's laevorotation is larger than glucose's dextrorotation.",
        },
        {
          title: "Starch and cellulose differ in α and β",
          body: "Both are polymers of glucose. Starch uses α-glucose; cellulose uses β-D-glucose. Writing \"both are made of glucose\" without this is not a difference.",
        },
      ],
    },
  ],
};
