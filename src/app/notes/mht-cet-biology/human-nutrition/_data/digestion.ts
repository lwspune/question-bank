import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HN_DIGESTION_NOTE: SubtopicNote = {
  subtopicName: "Physiology of Digestion",
  title: "Digestion from mouth to large intestine",
  oneLineDefinition:
    "What each enzyme digests and where, the pH each one needs, how trypsinogen and the other inactive enzymes are switched on, the end products of each food, the gut hormones and the work of bacteria in the large intestine.",
  whyItMatters:
    "24 questions, four from the 2025 papers and twenty from 2026: the biggest page of the chapter. Eight ask about the mouth and stomach (salivary amylase and its 30 per cent of starch, pepsin in acid and trypsin in alkali, rennin for curdling milk). Eight ask about the intestine, above all enterokinase, which comes from the intestinal juice and switches on trypsinogen only. Five test the gut hormones, mostly that secretin inhibits gastric juice, and three the bacteria of the large intestine.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhndg-mouth-stomach",
      name: "Digestion in the mouth and the stomach",
      intuition:
        "Every enzyme works best at one pH. Salivary amylase likes the nearly neutral mouth, so it stops as soon as acid gastric juice soaks the food. Pepsin is the opposite: it works only in strong acid, which is why it acts in the stomach and not in the alkaline duodenum. In a baby, rennin first curdles milk so that pepsin can work on it.",
      definition:
        "In the mouth:\n" +
        "- **Salivary amylase** works at about **pH 6.8**. It turns about **30 per cent of the starch** into **maltose**, a disaccharide.\n" +
        "- **Lysozyme** kills bacteria. Mucus lubricates the bolus.\n" +
        "- Amylase **stops in the stomach** because the acid gastric juice changes the pH.\n\n" +
        "In the stomach:\n" +
        "- **HCl** makes the gastric juice strongly acid (pH about 1.8 to 2), kills microbes and turns inactive **pepsinogen** into active **pepsin**.\n" +
        "- **Pepsin** turns proteins into **proteoses and peptones**.\n" +
        "- **Rennin**, in the gastric juice of **infants**, curdles milk: it turns the milk protein **casein** into paracasein, which pepsin then digests.\n" +
        "- A small amount of **gastric lipase** acts on fats.\n" +
        "- The food leaves the stomach as an acid paste called **chyme**.",
      table: {
        columns: ["Enzyme", "Where it acts and its pH", "Acts on and gives"],
        rows: [
          {
            cells: ["Salivary amylase", "Mouth, about pH 6.8", "Starch into maltose (about 30 per cent of it)"],
            pyqExampleId: "7e142834-22f6-4f0a-a119-006f1fbd65a6",
            noteAmber: "9 April 2025, Shift I: about 30 per cent of starch becomes maltose in the mouth.",
          },
          {
            cells: ["Pepsin", "Stomach, acid medium (about pH 2)", "Proteins into proteoses and peptones"],
            pyqExampleId: "6477f7d2-a842-42dc-929f-9b5882535c68",
          },
          {
            cells: ["Rennin", "Stomach of infants", "Casein into paracasein (curdling of milk)"],
            pyqExampleId: "e47f4b6a-1b55-4dc5-a36c-ad8774b3a38e",
            noteAmber: "23 April 2026, Shift II: rennin, with a double n, is the infant's milk enzyme. Renin, with one n, is from the kidney.",
          },
          { cells: ["Gastric lipase", "Stomach", "A little fat into fatty acids and glycerol"] },
          { cells: ["Trypsin (for comparison)", "Duodenum, alkaline medium", "Proteins into smaller peptides"] },
        ],
      },
      pyqExampleId: "13125e5d-1a75-49db-b91c-4fb7582098dc",
      selfCheckExample: {
        prompt: "A test tube of starch and salivary amylase is kept at body temperature. A few drops of strong acid are added after a minute. What happens to starch digestion, and why?",
        steps: [
          "Salivary amylase works best near pH 6.8.",
          "Strong acid drops the pH far below that.",
          "The enzyme stops working, so starch is no longer turned into maltose.",
        ],
        answer: "Starch digestion stops, because the acid changes the pH away from what amylase needs.",
      },
      practiceSet: [
        { prompt: "What converts inactive pepsinogen into active pepsin?", answer: "Hydrochloric acid of the gastric juice" },
        { prompt: "What does pepsin turn proteins into?", answer: "Proteoses and peptones" },
        { prompt: "Which milk protein does rennin act on?", answer: "Casein" },
        { prompt: "What is the acid paste of food that leaves the stomach called?", answer: "Chyme" },
      ],
      traps: [
        {
          title: "Rennin is not renin",
          body: "**Rennin** curdles milk in an infant's stomach. **Renin** is an enzyme of the kidney that has nothing to do with digestion. Read the spelling in every option.",
        },
        {
          title: "Enterokinase does not make pepsin",
          body: "**HCl** turns pepsinogen into pepsin. **Enterokinase** turns trypsinogen into trypsin. A statement linking pepsinogen with enterokinase is false.",
        },
        {
          title: "pH decides where, not temperature",
          body: "Pepsin acts in the stomach and trypsin in the duodenum because of **pH**: acid for pepsin, alkaline for trypsin. Options about the stomach being hotter or colder are wrong; body temperature is the same in both.",
        },
        {
          title: "Pepsin in acid, trypsin in alkali",
          body: "Swap the two and you get the distractor. Pepsin acts in the **acid** stomach; trypsin in the **alkaline** duodenum.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhndg-intestine",
      name: "Digestion in the small intestine and its end products",
      intuition:
        "The small intestine finishes the job with three juices: bile from the liver, pancreatic juice and the intestinal juice. The protein enzymes of the pancreas are sent out inactive, so they do not digest the pancreas itself. In the duodenum, enterokinase of the intestinal juice switches on trypsinogen; trypsin then switches on the rest. The intestinal juice finally breaks every disaccharide and dipeptide into units small enough to absorb.",
      definition:
        "The activation chain:\n" +
        "- **Enterokinase** is in the **intestinal juice** (succus entericus), not in pancreatic juice.\n" +
        "- Enterokinase turns **trypsinogen into trypsin**.\n" +
        "- **Trypsin** then turns **chymotrypsinogen into chymotrypsin** and procarboxypeptidase into carboxypeptidase. Enterokinase does not activate chymotrypsinogen directly.\n\n" +
        "Pancreatic juice:\n" +
        "- Trypsin, chymotrypsin and carboxypeptidase break proteins, proteoses and peptones into dipeptides and small peptides.\n" +
        "- Pancreatic amylase breaks polysaccharides into disaccharides.\n" +
        "- **Lipases** break emulsified fats into fatty acids and glycerol (with monoglycerides).\n" +
        "- Nucleases break nucleic acids into nucleotides.\n\n" +
        "Intestinal juice (succus entericus = mucus + the intestinal enzymes):\n" +
        "- Dipeptidases, **maltase, sucrase and lactase**, lipase and the nucleotidases and nucleosidases.\n" +
        "- **Disaccharides** are broken here, in the **small intestine**. They are soluble in water.",
      table: {
        columns: ["Food", "Final end products"],
        rows: [
          { cells: ["Carbohydrates", "Monosaccharides: glucose, fructose, galactose"] },
          { cells: ["Proteins", "Amino acids"] },
          {
            cells: ["Fats", "Fatty acids and glycerol (with monoglycerides)"],
            pyqExampleId: "92248c54-de34-4c9c-8e62-80ef5fc419ff",
          },
          {
            cells: ["Nucleic acids", "Pentose sugars, nitrogenous bases and phosphates"],
            pyqExampleId: "31aa50d8-e60e-4cd7-9adf-5202753e7219",
          },
        ],
      },
      pyqExampleId: "b8e5df0a-e3a8-4c48-b5e0-a88ce3817bf1",
      selfCheckExample: {
        prompt: "A child is born unable to make enterokinase. Which pancreatic enzymes stay inactive in the duodenum, and why more than one?",
        steps: [
          "Enterokinase turns trypsinogen into trypsin, so trypsin is not formed.",
          "Trypsin is what switches on chymotrypsinogen and procarboxypeptidase.",
          "So those two also stay inactive.",
        ],
        answer: "Trypsinogen, chymotrypsinogen and procarboxypeptidase all stay inactive, because the chain starts with trypsin.",
      },
      practiceSet: [
        { prompt: "Which enzyme of the intestinal juice digests milk sugar?", answer: "Lactase" },
        { prompt: "Which enzyme activates chymotrypsinogen?", answer: "Trypsin" },
        { prompt: "In which part of the canal are disaccharides broken down?", answer: "The small intestine" },
        { prompt: "What is the intestinal juice also called?", answer: "Succus entericus" },
      ],
      traps: [
        {
          title: "Enterokinase is in the intestinal juice",
          body: "Enterokinase comes from the **intestinal mucosa**, not the pancreas. A statement that it is in pancreatic juice is false, even though it acts on a pancreatic enzyme.",
        },
        {
          title: "Enterokinase activates trypsinogen only",
          body: "It is **trypsin**, not enterokinase, that activates chymotrypsinogen. A statement giving enterokinase that job is false.",
        },
        {
          title: "Disaccharides go no further than the small intestine",
          body: "Disaccharides are split by maltase, sucrase and lactase in the **small intestine**, and they are **soluble** in water. Both halves of a statement that says large intestine and insoluble are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhndg-hormones",
      name: "The gut hormones",
      intuition:
        "The gut controls its own juices with hormones from its lining. Gastrin from the stomach says more gastric juice. When acid chyme reaches the duodenum, the duodenum answers with secretin and its partners: send pancreatic juice and bile, and slow the stomach down. So the hormones of the duodenum inhibit gastric juice, and only gastrin from the stomach itself stimulates it.",
      definition:
        "- **Gastrin** (from the stomach mucosa): **stimulates** the secretion of gastric juice and the movement of the stomach.\n" +
        "- **Secretin** (from the intestinal mucosa): **stimulates** pancreatic juice rich in bicarbonate, **bile** from the liver and the intestinal juice; it **inhibits** gastric secretion.\n" +
        "- **Cholecystokinin, CCK** (also called **pancreozymin**): makes the gall bladder contract to release bile and the pancreas release its enzymes; it also gives the feeling of fullness (**satiety**).\n" +
        "- **GIP** (gastric inhibitory peptide): **inhibits** gastric secretion and the movement of the stomach.\n" +
        "- **Enterogastrone:** slows the contractions of the stomach and inhibits gastric secretion.",
      table: {
        columns: ["Hormone", "Made in", "Gastric juice", "Other action"],
        rows: [
          {
            cells: ["Gastrin", "Stomach mucosa", "Stimulates", "Stomach movements"],
          },
          {
            cells: ["Secretin", "Intestinal mucosa", "Inhibits", "Stimulates pancreatic juice, bile and intestinal juice"],
            pyqExampleId: "160a7906-2068-49c9-ae77-41fcefc99dd3",
            noteAmber: "22 April 2026, Shift I: secretin does not stimulate gastric juice, but it does stimulate bile.",
          },
          {
            cells: ["CCK (pancreozymin)", "Intestinal mucosa", "No main effect", "Gall bladder contraction, pancreatic enzymes, satiety"],
            pyqExampleId: "602f429e-b3ee-453a-959a-7b586f3f242e",
          },
          {
            cells: ["GIP", "Intestinal mucosa", "Inhibits", "Slows the stomach"],
            pyqExampleId: "3d6dd3e5-356b-4378-b05c-fc875d671ced",
          },
          { cells: ["Enterogastrone", "Intestinal mucosa", "Inhibits", "Slows gastric contractions"] },
        ],
      },
      pyqExampleId: "86dcf04e-d6e4-4c83-955c-37d1f6c79e6f",
      selfCheckExample: {
        prompt: "A meal of fried food reaches the duodenum. Which hormone makes the gall bladder squeeze bile into the duodenum, and which of the hormones named on this page would make the stomach secrete more?",
        steps: [
          "Fat in the duodenum calls for bile, and CCK is the hormone that contracts the gall bladder.",
          "Of the five hormones, only gastrin stimulates gastric juice.",
          "Secretin, GIP and enterogastrone all inhibit it.",
        ],
        answer: "CCK empties the gall bladder; gastrin is the one that stimulates gastric juice.",
      },
      practiceSet: [
        { prompt: "What is another name for cholecystokinin?", answer: "Pancreozymin" },
        { prompt: "Which hormone gives the feeling of fullness after a meal?", answer: "CCK" },
        { prompt: "Which hormone from the stomach stimulates gastric juice?", answer: "Gastrin" },
        { prompt: "Name two duodenal hormones that inhibit gastric juice.", answer: "Secretin and GIP (enterogastrone also does)" },
      ],
      traps: [
        {
          title: "Secretin inhibits gastric juice",
          body: "Secretin **stimulates** bile, pancreatic juice and intestinal juice, but **inhibits** gastric juice. In an EXCEPT question about what secretin stimulates, gastric juice is the answer.",
        },
        {
          title: "Pancreozymin is CCK",
          body: "**Pancreozymin** and **CCK** are one hormone, and it does not inhibit gastric juice. An option pairing GIP with pancreozymin is the trap; the inhibiting pair is **secretin and GIP**.",
        },
        {
          title: "Secretin does not control insulin",
          body: "It is **somatostatin** of the pancreatic islets that inhibits insulin and glucagon. A pair that gives secretin this job is the mismatched one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhndg-large-intestine",
      name: "Bacteria and the large intestine",
      intuition:
        "By the time food reaches the large intestine almost all of it is digested and absorbed. The large intestine makes no enzymes of its own. What digestion happens there is done by bacteria: they ferment leftover carbohydrates into gases, rot leftover proteins into smelly compounds, and make a few vitamins for us.",
      definition:
        "- The mucosa of the large intestine produces **no digestive enzyme**; it secretes mucus.\n" +
        "- Bacteria **ferment carbohydrates**, producing gases such as **methane**, carbon dioxide and hydrogen.\n" +
        "- Bacteria break down (putrefy) **proteins**, producing **indole, skatole and hydrogen sulphide**, which give faeces their smell.\n" +
        "- Bacteria synthesise **vitamin K** and some **B vitamins**.\n" +
        "- **Vitamin D** is not made by gut bacteria: it is made in the skin in sunlight.\n" +
        "- Water and some minerals are absorbed here, and the faeces are formed.",
      table: {
        columns: ["Bacterial action", "Acts on", "Gives"],
        rows: [
          {
            cells: ["Fermentation", "Carbohydrates", "Gases such as methane, CO₂ and H₂"],
            pyqExampleId: "1d4d6d91-187e-4d60-95b5-5bd8e30523e4",
            noteAmber: "26 April 2026, Shift I: indole, skatole and H₂S come from proteins, not from carbohydrate fermentation.",
          },
          { cells: ["Putrefaction", "Proteins", "Indole, skatole and H₂S"] },
          {
            cells: ["Synthesis", "Raw materials in the gut", "Vitamin K and some B vitamins"],
            pyqExampleId: "03ae01e3-8f30-4300-a2ae-517973db69ed",
          },
        ],
      },
      pyqExampleId: "ccb09f12-88ee-40c5-884e-0561a33c9f31",
      selfCheckExample: {
        prompt: "A patient on a long course of strong antibiotics bruises and bleeds easily. Which vitamin made in the gut may be running short, and why?",
        steps: [
          "Strong antibiotics kill many bacteria of the large intestine.",
          "These bacteria synthesise vitamin K.",
          "Vitamin K is needed for blood clotting, so a shortage shows as easy bleeding.",
        ],
        answer: "Vitamin K, because the gut bacteria that make it have been killed.",
      },
      practiceSet: [
        { prompt: "Which gas is produced when bacteria ferment carbohydrates in the colon?", answer: "Methane (with CO₂ and H₂)" },
        { prompt: "Name two substances formed when bacteria act on proteins in the large intestine.", answer: "Indole and skatole (also H₂S)" },
        { prompt: "Does the mucosa of the large intestine secrete any digestive enzyme?", answer: "No, only mucus" },
        { prompt: "Where in the body is vitamin D made?", answer: "In the skin, in sunlight" },
      ],
      traps: [
        {
          title: "Indole and skatole come from proteins",
          body: "**Putrefaction of proteins** gives indole, skatole and H₂S. **Fermentation of carbohydrates** gives gases like methane. A statement mixing the two is false.",
        },
        {
          title: "Gut bacteria make K and B, not D or C",
          body: "The large intestine's bacteria make **vitamin K and some B vitamins**. Vitamin D is made in the skin and vitamin C comes from food.",
        },
      ],
    },
  ],
};
