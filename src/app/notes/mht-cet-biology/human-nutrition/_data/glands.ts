import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HN_GLANDS_NOTE: SubtopicNote = {
  subtopicName: "Digestive Glands",
  title: "Salivary glands, gastric glands, liver and pancreas",
  oneLineDefinition:
    "Where the three pairs of salivary glands lie and what saliva holds, which cell of the stomach secretes what, the liver lobule and the jobs of bile and the liver, and the two parts of the pancreas.",
  whyItMatters:
    "16 questions, two from the 2025 papers and fourteen from 2026. The liver gave six: Glisson's capsule, what lies in the portal area, where bile is stored, what bile does not do and which liver statement is false. The salivary glands gave five, mostly where each gland lies and what saliva does not contain. The rest match stomach cells with their secretions, place pepsin, name Brunner's glands and ask whether pancreatic juice is acidic.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhngl-salivary",
      name: "The three pairs of salivary glands and saliva",
      intuition:
        "Three pairs of salivary glands pour saliva into the mouth. The CET asks two things about them: where each pair sits (ear, lower jaw, tongue), and what saliva contains. Saliva comes from two kinds of cell: serous cells make the watery, enzyme part and mucous cells make the slippery mucus.",
      definition:
        "Saliva:\n" +
        "- **Serous cells** secrete the watery part with **salivary amylase** (ptyalin), which starts starch digestion.\n" +
        "- **Mucous cells** secrete **mucus**, which lubricates and binds the food into a bolus so it slides down without scratching.\n" +
        "- It also has **lysozyme**, which kills bacteria, and electrolytes including **bicarbonates**.\n" +
        "- It has **no rennin and no pepsin**: those are enzymes of the gastric juice.",
      table: {
        columns: ["Gland", "Where it lies", "Its duct"],
        rows: [
          {
            cells: ["Parotid (the largest)", "In front of and just below the ear", "Stenson's duct"],
            pyqExampleId: "81466507-fba3-40ae-b610-841ccbbed31b",
          },
          { cells: ["Submandibular", "Below the lower jaw", "Wharton's duct"] },
          {
            cells: ["Sublingual (the smallest)", "Below the tongue", "Several small ducts"],
            pyqExampleId: "817ed8e8-6614-4f5e-9ef6-d62e327049a3",
            noteAmber: "9 April 2025, Shift II: parotid in front of the ear, submandibular below the lower jaw, sublingual below the tongue, and Brunner's glands in the submucosa of the small intestine.",
          },
        ],
      },
      pyqExampleId: "0a097d83-d12d-49ab-ae80-b9427af3f9a3",
      selfCheckExample: {
        prompt: "A patient's serous salivary cells stop working but the mucous cells are normal. Which job of saliva is lost?",
        steps: [
          "Serous cells make the watery secretion that carries salivary amylase.",
          "Mucous cells make mucus for lubrication, and they still work.",
          "So the bolus is still lubricated, but starch digestion in the mouth stops.",
        ],
        answer: "Starch digestion by salivary amylase in the mouth.",
      },
      practiceSet: [
        { prompt: "Which salivary gland is the largest?", answer: "The parotid" },
        { prompt: "Which substance in saliva kills bacteria?", answer: "Lysozyme" },
        { prompt: "Which salivary glands lie below the lower jaw?", answer: "The submandibular glands" },
        { prompt: "Which cells of the salivary glands secrete mucus?", answer: "Mucous cells" },
      ],
      traps: [
        {
          title: "Sublingual is below the tongue, submandibular below the jaw",
          body: "**Lingual** means tongue and **mandible** means lower jaw. A statement that the sublingual glands lie below the lower jaw is false.",
        },
        {
          title: "Rennin is not in saliva",
          body: "Saliva holds amylase, lysozyme, bicarbonates and mucus. **Rennin** belongs to the gastric juice of infants, so it is the odd one out in an EXCEPT question.",
        },
        {
          title: "Lost mucus means scratches, lost amylase means undigested starch",
          body: "If only the **mucous cells** fail, the bolus is not lubricated, so the mouth and food pipe get irritated and scratched. Amylase still comes from the serous cells. Pick the cause that matches the cells named.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhngl-gastric-intestinal",
      name: "Cells of the gastric glands and the glands of the intestine",
      intuition:
        "Each cell of the gut wall has one main product. In the stomach, chief cells make the enzyme precursor, parietal cells make the acid, and neck cells make mucus. In the intestine, goblet cells and Brunner's glands make mucus to shield the lining, and the crypts make the intestinal juice. Match the cell to its product and most questions are done.",
      definition:
        "- **Chief (peptic or zymogen) cells** of the gastric glands secrete the proenzyme **pepsinogen**, and in infants **prorennin**. So pepsin is secreted in the **stomach**.\n" +
        "- **Parietal (oxyntic) cells** secrete **hydrochloric acid** and the **intrinsic factor**, which is needed to absorb **vitamin B₁₂**.\n" +
        "- **Mucous neck cells** secrete mucus that protects the stomach lining from its own acid.\n" +
        "- **Goblet cells** in the mucosa all along the canal secrete mucus.\n" +
        "- **Brunner's glands** in the submucosa of the duodenum secrete mucus and help the goblet cells protect the lining.\n" +
        "- The **intestinal glands** in the crypts of Lieberkuhn add the intestinal juice.\n" +
        "- In the pancreas, **acinar cells** secrete pancreatic juice; in the liver, **hepatic cells** secrete bile.",
      table: {
        columns: ["Cell or gland", "Where", "Secretes"],
        rows: [
          {
            cells: ["Chief cells", "Gastric glands of the stomach", "Pepsinogen (and prorennin in infants)"],
            pyqExampleId: "11bced0e-4a2a-42d2-8a03-4ba919bb6957",
          },
          { cells: ["Parietal (oxyntic) cells", "Gastric glands of the stomach", "HCl and the intrinsic factor for vitamin B₁₂"] },
          { cells: ["Mucous neck cells", "Gastric glands of the stomach", "Mucus"] },
          {
            cells: ["Brunner's glands", "Submucosa of the duodenum", "Mucus that helps the goblet cells"],
            pyqExampleId: "e42f8cc8-196e-48bd-aed0-52e0dcb54906",
            noteAmber: "22 April 2026, Shift II: the glands that help the goblet cells of the mucosa are Brunner's glands.",
          },
          { cells: ["Acinar cells", "Exocrine pancreas", "Pancreatic juice"] },
          { cells: ["Hepatic cells", "Liver", "Bile"] },
        ],
      },
      pyqExampleId: "0a1c046a-1c4b-454e-8f8b-aee701589a34",
      selfCheckExample: {
        prompt: "A person's stomach lining has lost most of its oxyntic cells. Name two things the gastric juice now lacks, and one vitamin the person will fail to absorb.",
        steps: [
          "Oxyntic (parietal) cells secrete hydrochloric acid.",
          "They also secrete the intrinsic factor.",
          "Without the intrinsic factor, vitamin B₁₂ from food is not absorbed.",
        ],
        answer: "Hydrochloric acid and the intrinsic factor; vitamin B₁₂ is not absorbed.",
      },
      practiceSet: [
        { prompt: "Which cells of the gastric glands secrete pepsinogen?", answer: "Chief (peptic) cells" },
        { prompt: "In which layer of the duodenum are Brunner's glands found?", answer: "The submucosa" },
        { prompt: "Which cells of the pancreas secrete pancreatic juice?", answer: "Acinar cells" },
        { prompt: "Which cells of the stomach secrete hydrochloric acid?", answer: "Parietal (oxyntic) cells" },
      ],
      traps: [
        {
          title: "Chief cells make the enzyme, parietal cells the acid",
          body: "**Chief cells** secrete pepsinogen. **Parietal (oxyntic) cells** secrete HCl and the intrinsic factor. A match that gives the intrinsic factor to the chief cells is the swap.",
        },
        {
          title: "The intrinsic factor is in the gastric juice",
          body: "The intrinsic factor that helps vitamin B₁₂ absorption is part of the **gastric juice**. It is not in bile, pancreatic juice or the intestinal juice.",
        },
        {
          title: "Pepsin starts in the stomach, not the duodenum",
          body: "Pepsin is secreted by the stomach as **pepsinogen**. Trypsin is the protein enzyme of the duodenum, and it comes from the pancreas.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhngl-liver",
      name: "The liver, its lobules and bile",
      intuition:
        "The liver is the largest gland of the body. It is built of many small units, the hepatic lobules. Inside a lobule, rows of liver cells and blood channels run towards a central vein; at the corners where lobules meet sit the portal areas. The liver makes bile, but bile has no enzymes: it works by breaking fat into tiny droplets and by helping lipase.",
      definition:
        "Structure:\n" +
        "- The liver lies just below the diaphragm on the right side and weighs about 1.2 to 1.5 kg in an adult.\n" +
        "- Its structural and functional units are the **hepatic lobules**. Each lobule is covered by a thin connective tissue sheath, **Glisson's capsule**.\n" +
        "- Inside a lobule: **hepatic cords** of liver cells, blood spaces called **sinusoids**, and phagocytic **Kupffer cells**, around a central vein.\n" +
        "- The **portal area** is at the junction of neighbouring lobules. It holds branches of the hepatic portal vein, the hepatic artery and a bile duct.\n\n" +
        "Bile and its path:\n" +
        "- Bile is carried by the hepatic duct and **stored in the gall bladder**. The cystic duct and hepatic duct join as the common bile duct, which meets the pancreatic duct; the common hepatopancreatic duct opens into the duodenum, guarded by the **sphincter of Oddi**.\n" +
        "- Bile has **no enzymes**. Its **bile salts emulsify fats** and **activate lipases**, it makes the food alkaline, and its **bile pigments** (bilirubin and biliverdin) colour the faeces.\n\n" +
        "Other jobs of the liver:\n" +
        "- Stores extra glucose as **glycogen**.\n" +
        "- Forms **urea** from the ammonia of broken amino acids (deamination).\n" +
        "- Makes plasma proteins such as **fibrinogen, prothrombin** and albumin.\n" +
        "- Kupffer cells destroy microbes and dead or worn-out blood cells; the liver also removes toxic substances.\n" +
        "- Forms blood cells (**haemopoiesis**) only in the **foetus**; in an adult that is done by the red bone marrow.",
      table: {
        columns: ["Part or product", "What it is or does"],
        rows: [
          {
            cells: ["Glisson's capsule", "Connective tissue covering of each hepatic lobule"],
            pyqExampleId: "44c0b65c-2270-41b2-acec-119c8b254430",
          },
          {
            cells: ["Portal area", "At the junction of lobules: branches of portal vein, hepatic artery and bile duct"],
            pyqExampleId: "0e8b74ff-a180-4bab-82ad-d4a840ff89af",
            noteAmber: "24 April 2026, Shift I: hepatic cords, sinusoids and Kupffer cells lie inside the lobule, not in the portal area.",
          },
          { cells: ["Kupffer cells", "Phagocytic cells in the sinusoids"] },
          {
            cells: ["Gall bladder", "Sac that stores bile"],
            pyqExampleId: "e3fd0eda-3f19-4069-8b1d-18d137e0fbaf",
          },
          {
            cells: ["Bile", "No enzymes; emulsifies fat, activates lipase, colours faeces"],
            pyqExampleId: "7ece2816-da4a-4f78-85ff-e8c8df00b48a",
          },
          {
            cells: ["Plasma proteins", "Fibrinogen and prothrombin are made in the liver"],
            pyqExampleId: "2a71487f-d13b-4dd1-9a30-654a3dbac0a4",
          },
        ],
      },
      pyqExampleId: "10695474-ac2c-4afb-b434-2c81f0b5f705",
      selfCheckExample: {
        prompt: "A patient's gall bladder is removed. Which product of the liver now reaches the duodenum without first being stored, and does the patient lose any digestive enzyme?",
        steps: [
          "The gall bladder only stores bile; the liver still makes it.",
          "So bile now trickles straight down the ducts into the duodenum.",
          "Bile contains no enzymes, so no enzyme is lost.",
        ],
        answer: "Bile; no enzyme is lost, because bile has none.",
      },
      practiceSet: [
        { prompt: "What are the phagocytic cells of the liver sinusoids called?", answer: "Kupffer cells" },
        { prompt: "In what form does the liver store extra glucose?", answer: "Glycogen" },
        { prompt: "Which sphincter guards the opening of the common hepatopancreatic duct into the duodenum?", answer: "The sphincter of Oddi" },
        { prompt: "Name the two bile pigments.", answer: "Bilirubin and biliverdin" },
      ],
      traps: [
        {
          title: "The liver forms blood cells only in the foetus",
          body: "The liver is **haemopoietic in the foetus**. A statement that it forms blood cells in adults is false: in adults, the red bone marrow does it.",
        },
        {
          title: "Bile has no enzyme",
          body: "Bile **activates** lipase but contains none. **Trypsinogen** comes from the pancreas. Any option that gives bile an enzyme is the one to pick in a NOT question.",
        },
        {
          title: "The portal area is between lobules",
          body: "Hepatic cords, sinusoids and Kupffer cells are **inside** a lobule. The **portal area** sits at the corner where lobules meet. A statement putting the cords in the portal area is false.",
        },
        {
          title: "Bile is stored in the gall bladder, not made there",
          body: "The **liver** makes bile; the **gall bladder** stores it. The urinary bladder, colon and caecum are distractors with similar sounding roles.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhngl-pancreas",
      name: "The pancreas: an exocrine and an endocrine gland",
      intuition:
        "The pancreas does two jobs in one organ, so it is called a heterocrine (mixed) gland. Most of it is exocrine: its acini make the digestive pancreatic juice and send it down a duct to the duodenum. Scattered among them are small endocrine groups, the islets of Langerhans, which release hormones into the blood.",
      definition:
        "- The pancreas is the second largest gland, lying in the loop of the duodenum.\n" +
        "- **Exocrine part:** the acinar cells secrete **pancreatic juice**, which is **alkaline** (pH about 8.4) because of its **bicarbonates**. It neutralises the acid chyme from the stomach.\n" +
        "- Pancreatic juice carries the inactive **trypsinogen, chymotrypsinogen and procarboxypeptidase**, and also **pancreatic amylase, lipase and nucleases**.\n" +
        "- The pancreatic duct joins the common bile duct; their common duct opens into the duodenum, guarded by the **sphincter of Oddi**.\n" +
        "- **Endocrine part:** the **islets of Langerhans**. Alpha cells secrete **glucagon**, beta cells **insulin**, and delta cells **somatostatin**.",
      table: {
        columns: ["Part", "Product", "Role"],
        rows: [
          { cells: ["Acinar cells (exocrine)", "Alkaline pancreatic juice", "Digest all major foods and neutralise chyme"] },
          { cells: ["Alpha cells of the islets", "Glucagon", "Raise blood glucose"] },
          { cells: ["Beta cells of the islets", "Insulin", "Lower blood glucose"] },
          { cells: ["Delta cells of the islets", "Somatostatin", "Inhibits the release of insulin and glucagon"] },
        ],
      },
      pyqExampleId: "42a4b4c7-3c9f-4de2-9841-31f489cb5975",
      selfCheckExample: {
        prompt: "A disease destroys the beta cells of a person's islets of Langerhans but spares the acini. Which hormone is lost, and does fat digestion in the duodenum stop?",
        steps: [
          "Beta cells of the islets secrete insulin, so insulin is lost.",
          "Fat is digested by pancreatic lipase, which comes from the acinar cells.",
          "The acini are spared, so pancreatic juice and its lipase still reach the duodenum.",
        ],
        answer: "Insulin is lost; fat digestion goes on, because the acini still make lipase.",
      },
      practiceSet: [
        { prompt: "Why is the pancreas called a heterocrine gland?", answer: "It has both an exocrine part and an endocrine part" },
        { prompt: "Which hormone do the delta cells of the islets secrete?", answer: "Somatostatin" },
        { prompt: "Name two inactive protein-digesting enzymes of pancreatic juice.", answer: "Trypsinogen and chymotrypsinogen" },
        { prompt: "Which hormone do the alpha cells of the islets secrete?", answer: "Glucagon" },
      ],
      traps: [
        {
          title: "Pancreatic juice is alkaline",
          body: "Gastric juice is the acid one. **Pancreatic juice is alkaline** because of its bicarbonates. A statement calling it acidic is false.",
        },
        {
          title: "Islets are endocrine, acini exocrine",
          body: "The **islets of Langerhans** release hormones into the blood. The **acini** release pancreatic juice into a duct. Do not give insulin to the exocrine part.",
        },
      ],
    },
  ],
};
