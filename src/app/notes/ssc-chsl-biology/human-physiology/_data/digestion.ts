import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_BHP_DIGESTION_NOTE: SubtopicNote = {
  subtopicName: "Digestive and Excretory Systems",
  title: "Digestive and Excretory Systems",
  oneLineDefinition:
    "The food tube from mouth to anus, the enzymes that break food down, the path urine takes out of the body, and the organs a living person can donate.",
  whyItMatters:
    "Five questions in the bank, all from the 2025 shifts and all easy. Two ask about parts of the food tube (the longest one, the one highest in the body), one asks what enzymes are, one asks which tubes belong to the excretory system and one asks which organs a living donor can give. Each is a single fact, so a clear picture of the order of the organs settles all five.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslbhpdi-canal",
      name: "The food tube from mouth to anus",
      intuition:
        "The alimentary canal is one long tube, and food meets its parts in the same order as they sit from head to hip. Glands such as the liver and pancreas sit beside the tube and pour juices into it, but food never passes through them.",
      definition:
        "- **Order of the canal:** mouth (**buccal cavity**), pharynx, **oesophagus** (food pipe), **stomach**, **small intestine**, **large intestine**, rectum, **anus**.\n" +
        "- The **small intestine** is the **longest** part, about 6 to 7 metres, coiled in the abdomen. Its three parts, from the stomach on, are the **duodenum**, **jejunum** and **ileum**. Finger-like **villi** on its wall give a large area to absorb digested food.\n" +
        "- The **large intestine** is wider but shorter, about 1.5 metres. It absorbs **water** from what is left. Its first pouch, the caecum, carries the small **appendix** in the lower right abdomen.\n" +
        "- **Glands outside the tube:** salivary glands (mouth), the **liver** (the largest gland, upper right abdomen, makes **bile**), the **gall bladder** (stores bile) and the **pancreas**. The **bile duct** takes bile into the **duodenum**.\n" +
        "- **Speed move:** first strike any option that is a gland or a duct, since it is not a part of the canal. Then place the rest in the order above.",
      table: {
        columns: ["Part", "Where it sits", "What it does"],
        rows: [
          { cells: ["Buccal cavity (mouth)", "Head, the first part of the tube", "Chews food; saliva starts starch digestion"], pyqExampleId: "535fc9ac-b013-4b04-9790-e681df8649b4" },
          { cells: ["Oesophagus", "Neck and chest", "Pushes food down to the stomach by waves of muscle (peristalsis)"] },
          { cells: ["Stomach", "Upper left abdomen", "Churns food with acid and the enzyme pepsin"] },
          { cells: ["Small intestine", "Middle of the abdomen, coiled", "Longest part (about 6 to 7 m); finishes digestion and absorbs food"], pyqExampleId: "4954af62-e585-4c3a-9502-ace26bf429ac" },
          { cells: ["Large intestine", "Around the small intestine", "Absorbs water; about 1.5 m long"] },
          { cells: ["Appendix", "Lower right abdomen, on the caecum", "Small pouch with no digestive job in humans"] },
          { cells: ["Rectum and anus", "End of the tube, lowest", "Hold and pass out undigested waste"] },
          { cells: ["Liver (a gland)", "Upper right abdomen, outside the tube", "Largest gland; makes bile"] },
        ],
      },
      pyqExampleId: "4954af62-e585-4c3a-9502-ace26bf429ac",
      selfCheckExample: {
        prompt: "Put these in the order food meets them, starting from the mouth: stomach, large intestine, oesophagus, small intestine.",
        steps: [
          "From the mouth, food goes down the food pipe, the oesophagus.",
          "The oesophagus opens into the stomach, the stomach into the small intestine, and that into the large intestine.",
        ],
        answer: "Oesophagus, stomach, small intestine, large intestine",
      },
      practiceSet: [
        { prompt: "Which part of the alimentary canal carries food from the mouth to the stomach?", answer: "The oesophagus" },
        { prompt: "Which is the largest gland in the human body?", answer: "The liver" },
        { prompt: "Which part of the alimentary canal mainly absorbs water from the leftover food?", answer: "The large intestine" },
        { prompt: "Name the three parts of the small intestine, in order from the stomach.", answer: "Duodenum, jejunum, ileum" },
        { prompt: "Into which part of the small intestine does the bile duct open?", answer: "The duodenum" },
        { prompt: "Where is bile stored before it is sent into the intestine?", answer: "The gall bladder" },
      ],
      traps: [
        {
          title: "The liver is beside the tube, not in it",
          body: "Food never passes through the liver. It is a gland that sends bile into the duodenum through the bile duct, so it is never a part of the alimentary canal.",
        },
        {
          title: "Wider does not mean longer",
          body: "The large intestine is wider, but it is only about 1.5 metres long. The small intestine is narrow and about 6 to 7 metres long, so it is the longest part.",
        },
        {
          title: "The canal runs from top to bottom",
          body: "The mouth is the first part and sits highest, in the head. The anus is the last part and sits lowest. The appendix is low too, in the lower right abdomen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslbhpdi-enzymes",
      name: "Digestive enzymes and juices",
      intuition:
        "Big food molecules are too large to pass into the blood, so the body cuts them into small ones. Enzymes do the cutting. Each enzyme works on one kind of food, so the quick check is to match the enzyme to its food: starch, protein or fat.",
      definition:
        "- **Enzymes** are **biological catalysts**: proteins made by the body that speed up a reaction and come out of it unchanged.\n" +
        "- **Starch:** salivary **amylase** in the mouth starts it; the pancreas and intestine finish it as **glucose**.\n" +
        "- **Protein:** **pepsin** in the stomach starts it (it works only in the acid made by the stomach wall, **hydrochloric acid**); **trypsin** from the pancreas continues it; the end product is **amino acids**.\n" +
        "- **Fat:** **bile** from the liver breaks fat into tiny droplets (**emulsification**) but contains **no enzyme**; **lipase** from the pancreas then turns fat into **fatty acids and glycerol**.\n" +
        "- Juices that are not enzymes: **mucus** protects the stomach wall from its own acid; **lymph** is a body fluid, not a digestive juice.",
      table: {
        columns: ["Enzyme or juice", "Made in", "Acts on", "End result"],
        rows: [
          { cells: ["Any enzyme", "Glands along the canal", "One kind of food each", "Speeds the breakdown, is not used up"], pyqExampleId: "dbc4beb6-4160-4585-94bc-6a8228fb21a2" },
          { cells: ["Salivary amylase", "Salivary glands", "Starch", "Maltose, a simpler sugar"] },
          { cells: ["Pepsin", "Stomach wall", "Protein", "Smaller pieces of protein"] },
          { cells: ["Hydrochloric acid (not an enzyme)", "Stomach wall", "Food in the stomach", "Acid medium for pepsin; kills germs"] },
          { cells: ["Bile (not an enzyme)", "Liver, stored in the gall bladder", "Fat", "Tiny fat droplets"] },
          { cells: ["Trypsin", "Pancreas", "Protein", "Smaller pieces of protein"] },
          { cells: ["Lipase", "Pancreas", "Fat", "Fatty acids and glycerol"] },
          { cells: ["Intestinal juice", "Wall of the small intestine", "All three foods", "Glucose, amino acids, fatty acids and glycerol"] },
        ],
      },
      pyqExampleId: "dbc4beb6-4160-4585-94bc-6a8228fb21a2",
      selfCheckExample: {
        prompt: "A juice made by the liver breaks fat into tiny droplets but contains no enzyme. What is it called?",
        steps: [
          "The liver makes one digestive juice, and it is stored in the gall bladder.",
          "That juice emulsifies fat without any enzyme in it: it is bile.",
        ],
        answer: "Bile",
      },
      practiceSet: [
        { prompt: "Which enzyme in saliva starts the digestion of starch?", answer: "Salivary amylase" },
        { prompt: "Which enzyme of the stomach starts the digestion of protein?", answer: "Pepsin" },
        { prompt: "Which organ makes the enzymes trypsin and lipase?", answer: "The pancreas" },
        { prompt: "Into which two products does lipase break fat?", answer: "Fatty acids and glycerol" },
        { prompt: "Which acid is made by the wall of the stomach?", answer: "Hydrochloric acid" },
        { prompt: "Into which simple sugar is starch finally broken down?", answer: "Glucose" },
      ],
      traps: [
        {
          title: "Bile carries no enzyme",
          body: "Bile only breaks fat into droplets so that lipase can work on it. It digests nothing by itself, so it is never the answer for an enzyme.",
        },
        {
          title: "Pepsin needs the stomach's acid",
          body: "Pepsin works only in the acid made by the stomach wall. Protein digestion is carried on in the small intestine by trypsin from the pancreas.",
        },
        {
          title: "Mucus protects, it does not digest",
          body: "Mucus coats the stomach wall so that its own acid does not harm it. It breaks down no food.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslbhpdi-excretion",
      name: "The path of urine",
      intuition:
        "The kidneys clean the blood, and the urine they make leaves by one fixed path of tubes. Count the organs: two kidneys and two ureters, but only one bladder and one urethra.",
      definition:
        "- The **excretory system** is a pair of **kidneys**, a pair of **ureters**, one **urinary bladder** and one **urethra**.\n" +
        "- The **kidneys** filter waste, mainly **urea**, and extra water out of the blood. Each kidney holds about a million tiny filtering units called **nephrons**.\n" +
        "- Path of urine: **kidney**, then **ureter**, then **urinary bladder** (stores it), then **urethra** (takes it out of the body).\n" +
        "- Other organs remove waste too: the **lungs** breathe out carbon dioxide and the **skin** loses salts and water in **sweat**.",
      table: {
        columns: ["Organ", "How many", "Job"],
        rows: [
          { cells: ["Kidney", "Two", "Filters blood and makes urine; its unit is the nephron"] },
          { cells: ["Ureter", "Two, one from each kidney", "Carries urine down to the bladder"], pyqExampleId: "3cdb0d20-822d-4862-b665-9b3c36f72f68" },
          { cells: ["Urinary bladder", "One", "Stores urine until it is passed"] },
          { cells: ["Urethra", "One", "Carries urine out of the body"] },
          { cells: ["Lungs", "Two", "Remove carbon dioxide"] },
          { cells: ["Skin", "Covers the body", "Removes salts and water in sweat"] },
        ],
      },
      pyqExampleId: "3cdb0d20-822d-4862-b665-9b3c36f72f68",
      selfCheckExample: {
        prompt: "Trace urine from the organ that makes it to the point where it leaves the body.",
        steps: [
          "Urine is made in the kidney and runs down the ureter.",
          "It is stored in the urinary bladder and leaves through the urethra.",
        ],
        answer: "Kidney, ureter, urinary bladder, urethra",
      },
      practiceSet: [
        { prompt: "What is the filtering unit of the kidney called?", answer: "The nephron" },
        { prompt: "Which organ stores urine until it is passed out?", answer: "The urinary bladder" },
        { prompt: "How many ureters does a human body have?", answer: "Two" },
        { prompt: "Which tube carries urine from the bladder out of the body?", answer: "The urethra" },
        { prompt: "Which main waste do the kidneys remove from the blood?", answer: "Urea" },
      ],
      traps: [
        {
          title: "Ureter and urethra are two different tubes",
          body: "There are two ureters, one from each kidney to the bladder. There is only one urethra, from the bladder to the outside. Both belong to the excretory system.",
        },
        {
          title: "Sweat and urine are both excretion",
          body: "The kidneys are the main excretory organs, but the skin also removes salts and water in sweat and the lungs remove carbon dioxide.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslbhpdi-donation",
      name: "Organs a living person can donate",
      intuition:
        "A living donor can give only what the body can spare: one of a pair, a piece of an organ that grows back, or a tissue that refills itself. Anything a person cannot live without is given only after death.",
      definition:
        "- **Kidney:** a living donor can give **one**; the other kidney does the work of both.\n" +
        "- **Liver:** a living donor can give **a part**; the liver **regrows** in both the donor and the receiver.\n" +
        "- **Blood** and **bone marrow** are given by living donors and are made again by the body.\n" +
        "- The **heart** and the **corneas** (eye donation) are given only **after death**.",
      table: {
        columns: ["Organ or tissue", "Living donor?", "Why"],
        rows: [
          { cells: ["Kidney", "Yes, one of the two", "One healthy kidney does the work of two"], pyqExampleId: "2f5025ee-fa40-40d0-821f-6e5bae9876b8" },
          { cells: ["Liver", "Yes, a part of it", "The liver grows back in donor and receiver"] },
          { cells: ["Blood", "Yes", "The body makes new blood in a few weeks"] },
          { cells: ["Bone marrow", "Yes", "The marrow refills itself"] },
          { cells: ["Heart", "No, only after death", "No one can live without it"] },
          { cells: ["Cornea", "No, only after death", "Eyes are donated after death"] },
        ],
      },
      pyqExampleId: "2f5025ee-fa40-40d0-821f-6e5bae9876b8",
      selfCheckExample: {
        prompt: "Can a living person donate the heart?",
        steps: [
          "A living donor gives only what the body can spare.",
          "There is only one heart and no one lives without it, so it is donated only after death.",
        ],
        answer: "No, the heart is donated only after death",
      },
      practiceSet: [
        { prompt: "Which organ grows back after a part of it is donated?", answer: "The liver" },
        { prompt: "When can a person donate the corneas of the eyes?", answer: "Only after death" },
        { prompt: "How many kidneys can a living donor give?", answer: "One" },
        { prompt: "Which soft tissue inside the bones can a living donor give, since the body refills it?", answer: "Bone marrow" },
      ],
      traps: [
        {
          title: "Only part of the liver",
          body: "A living donor never gives the whole liver. A part is removed, and the liver grows back in both people.",
        },
        {
          title: "Eye donation happens after death",
          body: "Corneas are taken from the eyes of a person who has died. A living person does not donate them.",
        },
      ],
    },
  ],
};
