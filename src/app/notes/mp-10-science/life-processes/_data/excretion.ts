import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LP_EXCRETION_NOTE: SubtopicNote = {
  subtopicName: "Excretion",
  title: "Excretion: Kidneys and Nephrons",
  oneLineDefinition:
    "Excretion removes harmful nitrogen wastes: two kidneys filter the blood through their nephrons, and the urine formed flows down the ureters to the bladder and out through the urethra.",
  whyItMatters:
    "3 questions, all long answers. The labelled diagram of the human excretory system was asked in 2024 and again in 2026 (with a one-mark part on normal blood pressure), and 2025 asked the structure and working of a nephron with a diagram.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtslp-urinary-organs",
      name: "The human excretory system",
      intuition:
        "The cells' chemistry leaves behind nitrogen wastes such as urea, which are poisonous if they build up. The kidneys clean the blood of them, and the rest of the system is a drain: a pipe from each kidney, a tank to hold the urine, and an outlet.",
      definition:
        "- **Excretion:** the biological process of removing harmful nitrogenous wastes, made by the body's reactions, from the body.\n" +
        "- The system has **a pair of kidneys**, **a pair of ureters**, **a urinary bladder** and **a urethra**.\n" +
        "- The kidneys lie in the abdomen, one on each side of the backbone. The **renal artery** brings blood to each kidney, and the **renal vein** takes the cleaned blood away.\n" +
        "- Urine made in the kidneys flows down the ureters into the bladder, is stored there, and leaves through the urethra.\n" +
        "- In the diagram, draw the two bean-shaped kidneys with the aorta and vena cava between them, and label kidney, renal artery, renal vein, ureter, urinary bladder and urethra.",
      table: {
        columns: ["Organ", "Number", "Job"],
        rows: [
          { cells: ["Kidney", "Two", "Filters blood and makes urine"] },
          { cells: ["Ureter", "Two", "Carries urine from a kidney to the bladder"] },
          { cells: ["Urinary bladder", "One", "Stores urine"] },
          { cells: ["Urethra", "One", "Lets urine out of the body"] },
        ],
      },
      practiceSet: [
        { prompt: "Which vessel brings blood to a kidney?", answer: "The renal artery" },
        { prompt: "Where in the body are the kidneys?", answer: "In the abdomen, one on each side of the backbone" },
        { prompt: "Which tube carries urine out of the body?", answer: "The urethra" },
      ],
      pyqExampleId: "fd4c9a7d-f978-4d24-a61b-77aa4df3f59b",
      traps: [
        {
          title: "Ureter and urethra mixed up",
          body: "There are TWO ureters, one from each kidney to the bladder, and ONE urethra, from the bladder to the outside.",
        },
        {
          title: "A diagram with half the labels",
          body: "Most of the marks are for labels. Name all four organs and both blood vessels of the kidney.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtslp-nephron-work",
      name: "The nephron: filtration and reabsorption",
      intuition:
        "A nephron works like a sieve followed by a sorting belt. The sieve lets almost everything small out of the blood, good and bad together. Along the belt the useful things are picked back up, and what is left over at the end is urine.",
      definition:
        "- The **nephron** is the basic filtering unit of the kidney. Each kidney has a very large number of nephrons packed close together.\n" +
        "- **Structure:** a cup-shaped **Bowman's capsule** holds a cluster of very thin-walled blood capillaries, the **glomerulus**. From the capsule runs a long, coiled **tubule**, which opens into a **collecting duct**.\n" +
        "- **1. Filtration:** blood from a branch of the renal artery enters the glomerulus. Water, glucose, amino acids, salts and urea are filtered into Bowman's capsule.\n" +
        "- **2. Selective reabsorption:** as the filtrate flows along the tubule, glucose, amino acids, salts and much of the water are taken back into the capillaries around it. How much water is taken back depends on how much extra water is in the body.\n" +
        "- **3. Urine:** the fluid left, with urea and extra water, passes to the collecting duct, then the ureter, and on to the bladder.\n" +
        "- Label in the diagram: Bowman's capsule, glomerulus, tubule, capillaries around the tubule, collecting duct, and the artery and vein branches.",
      authoredExample: {
        prompt: "A person drinks a lot of water on a cool day and passes large amounts of pale urine. Explain this using the working of the nephron.",
        steps: [
          "Water, glucose, salts and urea are filtered from the glomerulus into Bowman's capsule.",
          "Along the tubule, useful substances and water are reabsorbed into the blood.",
          "The amount of water reabsorbed depends on how much extra water the body has. Here there is a lot of extra water, so less is reabsorbed.",
          "More water stays in the tubule, so a large volume of dilute (pale) urine is made.",
        ],
        answer: "Less water is reabsorbed in the tubules when the body has extra water, so more dilute urine is made",
      },
      selfCheckExample: {
        prompt: "Glucose is filtered into Bowman's capsule, yet the urine of a healthy person has no glucose. Why?",
        steps: [
          "Glucose is small, so it passes into the filtrate with water and salts.",
          "Glucose is useful to the body, so it is taken back into the blood as the filtrate moves along the tubule.",
          "None is left in the fluid that becomes urine.",
        ],
        answer: "All the glucose is reabsorbed in the tubule",
      },
      practiceSet: [
        { prompt: "What is the cluster of capillaries inside Bowman's capsule called?", answer: "The glomerulus" },
        { prompt: "Name the basic filtering unit of the kidney.", answer: "The nephron" },
        { prompt: "Name two useful substances reabsorbed in the tubule.", answer: "Any two of glucose, amino acids, salts, water" },
      ],
      pyqExampleId: "05a155ae-2d08-4bfd-8ad7-d776e95680f5",
      traps: [
        {
          title: "Neuron for nephron",
          body: "A NEPHRON filters blood in the kidney; a NEURON is a nerve cell. The words look alike, so read them twice.",
        },
        {
          title: "Structure without working",
          body: "\"Structure and functioning\" has two halves. Name the parts, then explain filtration and reabsorption in order; a diagram alone does not answer the working.",
        },
        {
          title: "Only wastes are filtered",
          body: "Filtration is not choosy: useful glucose and salts are filtered too. They are saved later, by reabsorption in the tubule.",
        },
      ],
    },
  ],
};
