import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LP_EXCRETION_NOTE: SubtopicNote = {
  subtopicName: "Excretion",
  title: "Excretion in Humans and Plants",
  oneLineDefinition:
    "Excretion removes the harmful wastes of the body's chemistry: in humans the kidneys filter urea out of the blood as urine, and plants store or shed their wastes as gums, resins, latex and old leaves.",
  whyItMatters:
    "11 questions. Short answers asked to define excretion and name its main parts (2025) and to define excretion and an excretory substance (2026). The MCQs cover the forms of nitrogen waste (2024), where urea enters the blood and where glucose is reabsorbed (2025), the main job of the kidney and the waste formed from amino acids (2026), and plant wastes: latex (2024), and what plants store and where (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btslp-waste-removal",
      name: "Excretion and excretory substances",
      intuition:
        "Every kitchen makes rubbish while cooking. The body's chemistry is the same: breaking down food leaves waste, and some of it, such as the nitrogen from proteins, turns poisonous if it stays. Excretion is the body taking out that rubbish.",
      definition:
        "- **Excretion:** the biological process by which the **harmful wastes of metabolism** are removed from the body.\n" +
        "- **Excretory substance:** a waste product of metabolism that the body throws out. In animals: urea, uric acid, ammonia; in plants: gums, resins, tannins, latex, and extra oxygen and water.\n" +
        "- **Nitrogenous wastes** come in three forms: **ammonia** (many water animals), **urea** (humans and other mammals) and **uric acid** (birds and reptiles).\n" +
        "- **The human excretory system:** a pair of **kidneys**, a pair of **ureters**, a **urinary bladder** and a **urethra**.\n" +
        "- Urine is made in the kidneys, carried by the ureters to the bladder, stored there, and passed out through the urethra.\n" +
        "- If the kidneys fail, an **artificial kidney** removes nitrogenous wastes from the blood by **dialysis**.",
      table: {
        columns: ["Organ", "Job"],
        rows: [
          { cells: ["Kidneys", "Filter nitrogenous wastes out of the blood and make urine"] },
          { cells: ["Ureters", "Carry urine from the kidneys to the bladder"] },
          { cells: ["Urinary bladder", "Stores urine"] },
          { cells: ["Urethra", "Passes urine out of the body"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student writes: \"Passing out undigested food through the anus is excretion.\" Is this right? Correct it.",
        steps: [
          "Undigested food was never made by the body's chemistry; it only passed through the gut.",
          "Throwing it out is called egestion.",
          "Excretion removes wastes made by metabolism, such as urea, which the kidneys remove in urine.",
        ],
        answer: "No: that is egestion; excretion removes metabolic wastes such as urea",
      },
      practiceSet: [
        { prompt: "Which tube carries urine from a kidney to the bladder?", answer: "The ureter" },
        { prompt: "In what form do birds excrete nitrogen?", answer: "Uric acid" },
        { prompt: "How are wastes removed from the blood when both kidneys fail?", answer: "By dialysis in an artificial kidney" },
      ],
      pyqExampleId: "23d00f7a-eca4-4f13-9706-c8a95ad81e2d",
      traps: [
        {
          title: "Ureter and urethra mixed up",
          body: "There are two URETERS, one from each kidney to the bladder. The single URETHRA carries urine from the bladder out of the body.",
        },
        {
          title: "Only one form of nitrogen waste",
          body: "Ammonia, urea and uric acid are all nitrogenous wastes, each excreted by different animals. When all three are options with \"all of these\", that is the answer.",
        },
        {
          title: "Excretory system named as another system",
          body: "The system that removes harmful wastes is the EXCRETORY system. Digestive, circulatory and nervous systems do other jobs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-urea-trail",
      name: "From amino acid to urine: the nephron",
      intuition:
        "Follow the nitrogen. It starts in the amino acids of protein, is cut off as ammonia, made safer as urea in the liver, carried in the blood, and finally sieved out in the kidneys, which keep back everything useful.",
      definition:
        "- When **amino acids** are broken down, their nitrogen is removed as **ammonia** (\\(\\text{NH}_3\\)), which is very poisonous.\n" +
        "- The **liver** turns ammonia into **urea**, which is less harmful. Urea enters the **blood from the liver**.\n" +
        "- The **kidneys** filter urea out of the blood. Their filtering units are **nephrons**, packed close in each kidney.\n" +
        "- **Nephron:** a cluster of thin-walled blood capillaries (the glomerulus) sits in the cup-shaped **Bowman's capsule**, which collects the filtrate.\n" +
        "- As the filtrate flows along the tubule, useful substances (**glucose, amino acids, salts** and most of the water) are **reabsorbed** into the blood. Glucose and amino acids are taken back almost fully in the first coiled part, the **proximal convoluted tubule (PCT)**.\n" +
        "- What is left is urine. How much water is reabsorbed depends on how much extra water the body has.",
      table: {
        columns: ["Stage", "Where", "What happens"],
        rows: [
          { cells: ["Amino acid broken down", "Body cells and liver", "Nitrogen removed as ammonia"] },
          { cells: ["Urea made", "Liver", "Ammonia turned into urea, which enters the blood"] },
          { cells: ["Filtration", "Bowman's capsule of the nephron", "Blood is filtered; filtrate collected"] },
          { cells: ["Reabsorption", "Tubule (glucose in the PCT)", "Glucose, amino acids, salts, water taken back"] },
          { cells: ["Urine leaves", "Ureter, bladder, urethra", "Stored, then passed out"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the cup-shaped part of a nephron that collects the filtrate.", answer: "Bowman's capsule" },
        { prompt: "Which organ filters urea out of the blood?", answer: "The kidneys" },
        { prompt: "Name two substances reabsorbed from the filtrate in the nephron.", answer: "Glucose and amino acids (also salts and water)" },
      ],
      pyqExampleId: "6fb7b2d9-08e9-4569-b99d-9d0109b5b6d6",
      traps: [
        {
          title: "Urea made in the kidney",
          body: "The kidney only FILTERS urea out. Urea is MADE in the liver and enters the blood from there.",
        },
        {
          title: "Carbon dioxide from amino acids",
          body: "Breaking down an amino acid frees its nitrogen as ammonia, \\(\\text{NH}_3\\). Carbon dioxide is the main waste of glucose breakdown in respiration.",
        },
        {
          title: "Glucose reabsorbed in Henle's loop",
          body: "Glucose is taken back in the proximal convoluted tubule (PCT), the first coiled part of the tubule, before the filtrate reaches Henle's loop.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-plant-wastes",
      name: "How plants get rid of wastes",
      intuition:
        "A plant has no kidneys, but it has two tricks. Much of its body is dead tissue where waste can be parked safely, and it can drop whole parts, such as old leaves and bark, taking the waste with them.",
      definition:
        "- **Oxygen** made in photosynthesis and **carbon dioxide** from respiration leave through the stomata; extra **water** is lost by transpiration.\n" +
        "- Many wastes are stored in **cell vacuoles**.\n" +
        "- Some are stored in **leaves that fall off** later, and in the **bark**, which peels off.\n" +
        "- Others are stored as **gums and resins**, especially in **old xylem**.\n" +
        "- Some plants give out a milky **latex**; Nerium (kaner) is a common example.\n" +
        "- Plants also pass some wastes into the **soil** around them.",
      table: {
        columns: ["Waste", "Where it goes or is kept", "Example"],
        rows: [
          { cells: ["Gum", "Old xylem, oozes out of the stem", "Babool (acacia)"] },
          { cells: ["Resin", "Old xylem", "Pinus"] },
          { cells: ["Tannin", "Bark", "Bark of many trees"] },
          { cells: ["Latex", "Milky juice in stems and leaves", "Nerium (kaner)"] },
          { cells: ["Other wastes", "Cell vacuoles and leaves that fall", "Most plants"] },
        ],
      },
      practiceSet: [
        { prompt: "In which part of the stem are gums and resins mainly stored?", answer: "In old xylem" },
        { prompt: "How does a plant get rid of extra water?", answer: "By transpiration" },
        { prompt: "Name one plant whose stem gives a milky latex.", answer: "Nerium (kaner)" },
      ],
      pyqExampleId: "bedf925c-e7b2-4255-9b18-9f505b8cc8fb",
      traps: [
        {
          title: "One store picked out of many",
          body: "Plants keep waste in vacuoles, leaves AND bark, and they store gum, tannin and resin. When the options list several such places or wastes, \"all of these\" is right.",
        },
        {
          title: "Pinus picked for latex",
          body: "Pinus gives RESIN, a sticky waste of old xylem. The milky latex in an MCQ is from Nerium.",
        },
      ],
    },
  ],
};
