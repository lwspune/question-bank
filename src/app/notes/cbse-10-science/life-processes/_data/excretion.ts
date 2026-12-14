import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LP_EXCRETION_NOTE: SubtopicNote = {
  subtopicName: "Excretion",
  title: "Excretion in Humans and Plants",
  oneLineDefinition:
    "Excretion removes harmful nitrogenous wastes: in humans the kidneys filter blood in millions of nephrons, reabsorb what is useful and pass urine through the ureters to the bladder; plants lose wastes through leaves, bark, resins and the soil.",
  whyItMatters:
    "27 questions, twenty-two of them from the board papers. The nephron was asked every year from 2023 to 2026: its structure and labelled diagram, the glomerulus and Bowman's capsule, selective reabsorption, and why only a litre or two of urine comes from about 180 litres of filtrate. The board also asks for the ways plants get rid of wastes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslp-nephron",
      name: "The human excretory system and the nephron",
      intuition:
        "The kidneys filter the whole blood supply many times a day, a bit like sieving: first everything small goes through, then the useful bits (glucose, salts, most of the water) are picked back out, and what is left is urine.",
      definition:
        "- The **excretory system** is a pair of **kidneys**, a pair of **ureters**, a **urinary bladder** and a **urethra**.\n" +
        "- The **renal artery** brings blood to the kidney. Urine formed in the kidneys passes through the **ureters** to the **urinary bladder**, where it is **stored**, and out through the **urethra**. The bladder is muscular and under **nervous control**.\n" +
        "- The **nephron** is the **basic filtration unit** of the kidney. Its cup-shaped **Bowman's capsule** holds the **glomerulus**, a cluster of thin-walled capillaries, where blood is **filtered**.\n" +
        "- In the **tubular part**, useful substances (**glucose, amino acids, salts** and a major amount of **water**) are **selectively reabsorbed** into the surrounding capillaries.\n" +
        "- The amount of water reabsorbed depends on **how much excess water** there is in the body and **how much dissolved waste** must be excreted.\n" +
        "- Nitrogenous wastes such as **urea** and **uric acid** leave in the urine.",
      formula: {
        label: "Path of urine",
        latex: "\\text{Kidney (nephrons)} \\rightarrow \\text{Ureter} \\rightarrow \\text{Urinary bladder} \\rightarrow \\text{Urethra}",
      },
      authoredExample: {
        prompt: "List the two major steps in the formation of urine and state their functions.",
        steps: [
          "Filtration: in the glomerulus inside Bowman's capsule, blood is filtered and the filtrate (water, glucose, salts, urea) enters the tubule.",
          "Selective reabsorption: in the tubular part, glucose, amino acids, salts and much of the water are taken back into the blood.",
          "What remains in the tubule, with the wastes, is urine.",
        ],
        answer: "Filtration in the glomerulus; selective reabsorption in the tubule",
      },
      selfCheckExample: {
        prompt: "The kidneys filter about 180 L of fluid a day, but only a litre or two of urine is passed. Why?",
        steps: [
          "Most of the filtrate is not waste.",
          "The tubular part of the nephron reabsorbs most of the water, along with glucose, amino acids and salts.",
        ],
        answer: "Most of the water is reabsorbed in the tubules",
      },
      practiceSet: [
        { prompt: "Name the organ that stores urine. Is it under hormonal or nervous control?", answer: "Urinary bladder; nervous control" },
        { prompt: "On what factors does the amount of water reabsorbed depend?", answer: "The amount of excess water in the body and the amount of dissolved waste to be excreted" },
        { prompt: "Name the cluster of capillaries inside Bowman's capsule.", answer: "Glomerulus" },
      ],
      pyqExampleId: "ff15bfe7-880b-49fb-9dbc-07abca2b7dfa",
      traps: [
        {
          title: "Calling the neuron the filtration unit",
          body: "The nephron filters blood; a neuron is a nerve cell (board 2025).",
        },
        {
          title: "Reabsorption in the glomerulus",
          body: "The glomerulus filters; selective reabsorption happens in the tubular part of the nephron.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslp-plant-excretion",
      name: "Excretion in plants",
      intuition:
        "Plants have no kidneys, so they hide their wastes or shed them. They breathe out the gases, drop leaves and bark carrying stored wastes, lock some away as resins and gums, and leak some into the soil.",
      definition:
        "- **Oxygen** from photosynthesis and **CO₂** from respiration leave through the stomata; **excess water** is lost by **transpiration**.\n" +
        "- Many tissues are made of **dead cells**, and plants can lose parts such as **leaves** and **bark**.\n" +
        "- Waste products are stored in **cellular vacuoles**, in **leaves that fall off**, and as **resins and gums** in **old xylem**.\n" +
        "- Some wastes are **excreted into the soil** around the roots.",
      table: {
        columns: ["Method", "Wastes removed"],
        rows: [
          { cells: ["Stomata", "O₂, CO₂, excess water (transpiration)"] },
          { cells: ["Falling leaves and peeling bark", "Wastes stored in them"] },
          { cells: ["Resins and gums in old xylem", "Stored wastes"] },
          {
            cells: ["Roots", "Some wastes released into the soil"],
            noteAmber: "Board 2026: storing wastes in flowers is not one of the methods. Board 2025: starch is food, not a waste.",
            pyqExampleId: "9d66b8ae-e020-4d9d-91da-7150fcaa6efa",
          },
        ],
      },
      practiceSet: [
        { prompt: "What are the methods used by plants to get rid of excretory products?", answer: "Transpiration and gas exchange through stomata, shedding leaves and bark, storing resins and gums, releasing wastes into the soil" },
        { prompt: "Which is not an excretory product of plants: CO₂, starch, resins and gums, dead cells?", answer: "Starch" },
        { prompt: "How do leaves help in excretion?", answer: "They release gases and water vapour through stomata, and carry stored wastes away when they fall" },
      ],
      pyqExampleId: "867d8855-c213-4650-b193-100636bac445",
      traps: [
        {
          title: "Naming starch as a waste",
          body: "Starch is the plant's stored food, not a waste (board 2025).",
        },
        {
          title: "Saying plants have no excretion",
          body: "Plants have no excretory organs, but they do excrete, through the methods in the table.",
        },
      ],
    },
  ],
};
