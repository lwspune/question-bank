import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LP_EXCRETION_NOTE: SubtopicNote = {
  subtopicName: "Excretion",
  title: "Excretion: Kidneys, Dialysis and Plant Wastes",
  oneLineDefinition:
    "Excretion removes harmful nitrogen wastes made by the body's reactions: in humans the kidneys filter them out as urine, and plants store or shed theirs.",
  whyItMatters:
    "3 questions, all one-mark Section A items. A 2025 MCQ asked which system the kidney belongs to, a 2024 blank asked how an artificial kidney cleans the blood (dialysis), and a 2024 one-line answer asked where a plant stores its resins and gums (old xylem).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtslp-kidney-and-dialysis",
      name: "The kidneys and the artificial kidney",
      intuition:
        "A kidney works like a tea strainer that is also careful. It lets almost everything out of the blood into its tubes, then takes back what the body still needs, and lets only the waste and extra water drain away as urine.",
      definition:
        "- **Excretion:** the removal of harmful metabolic wastes, such as urea and uric acid, from the body.\n" +
        "- **Human excretory system:** a pair of **kidneys**, a pair of **ureters**, a **urinary bladder** and a **urethra**. The kidneys lie in the abdomen, one on each side of the backbone.\n" +
        "- **Nephron:** the filtration unit of a kidney. A cluster of very thin-walled blood capillaries sits in the cup-shaped end of a coiled tube, **Bowman's capsule**, which collects the filtrate.\n" +
        "- Along the tube, glucose, amino acids, salts and most of the water are taken back (**reabsorption**). In an adult about 180 litres of filtrate are made a day, but only a litre or two leaves as urine.\n" +
        "- Urine goes down the ureters to the bladder, where it is stored until it leaves through the urethra.\n" +
        "- **Artificial kidney (haemodialysis):** used when the kidneys fail. The blood flows through tubes with a **semi-permeable** lining, kept in a tank of **dialysing fluid**. The fluid has the same osmotic pressure as blood but no nitrogenous wastes, so the wastes pass into it by diffusion, and the clean blood is pumped back. Unlike a real kidney, it does **no reabsorption**.",
      table: {
        columns: ["Organ", "Its job in excretion"],
        rows: [
          { cells: ["Kidneys", "Filter urea and other wastes from the blood and make urine"] },
          { cells: ["Ureters", "Carry urine from the kidneys to the bladder"] },
          { cells: ["Urinary bladder", "Stores urine"] },
          { cells: ["Urethra", "Lets urine out of the body"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the filtration units of the kidney.", answer: "Nephrons" },
        { prompt: "Name two substances reabsorbed from the filtrate in the kidney tubule.", answer: "Any two of glucose, amino acids, salts and water" },
        { prompt: "Which tube carries urine from a kidney to the urinary bladder?", answer: "The ureter" },
        { prompt: "What does the artificial kidney NOT do that a real kidney does?", answer: "Reabsorption" },
      ],
      pyqExampleId: "e2b8ada2-95c1-4124-a925-1446a48b9a08",
      traps: [
        {
          title: "Kidney put in the circulatory system",
          body: "Blood flows through the kidney, but its job is to remove nitrogenous waste, so it belongs to the EXCRETORY system.",
        },
        {
          title: "Dialysis said to filter by pressure",
          body: "In the artificial kidney the wastes leave the blood by DIFFUSION into the dialysing fluid, across a semi-permeable lining. Write the term dialysis and the fluid it uses.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtslp-plant-waste-stores",
      name: "How plants get rid of wastes",
      intuition:
        "A plant has no kidneys, but much of its body is dead cells and it can drop whole parts. So it parks its wastes in places it does not need, such as old wood or leaves about to fall, and lets them go.",
      definition:
        "- **Oxygen** made in photosynthesis and carbon dioxide from respiration leave through the stomata.\n" +
        "- **Extra water** is lost by **transpiration**.\n" +
        "- Many wastes are stored in the **vacuoles** of cells.\n" +
        "- Some wastes are stored in **leaves that fall off**.\n" +
        "- Others are stored as **resins and gums**, especially in **old xylem**.\n" +
        "- Some wastes are given out into the **soil** around the roots.",
      table: {
        columns: ["Waste", "How the plant gets rid of it"],
        rows: [
          { cells: ["Oxygen and carbon dioxide", "Given out through the stomata"] },
          { cells: ["Extra water", "Lost by transpiration"] },
          { cells: ["Resins and gums", "Stored in old xylem"] },
          { cells: ["Other wastes", "Kept in cell vacuoles or in leaves that fall, or given out into the soil"] },
        ],
      },
      practiceSet: [
        { prompt: "How does a plant get rid of extra water?", answer: "By transpiration" },
        { prompt: "Why does the shedding of old leaves help a plant to excrete?", answer: "Wastes stored in those leaves are lost with them" },
        { prompt: "In which part of a plant cell are many wastes stored?", answer: "The vacuole" },
      ],
      pyqExampleId: "2d07b9de-0e5a-4ee4-ac72-c8fcb4b10608",
      traps: [
        {
          title: "Resins put in the phloem",
          body: "Phloem carries food. Resins and gums are stored in OLD xylem, which no longer carries water.",
        },
        {
          title: "Plants said not to excrete",
          body: "Plants do excrete; they only lack special organs for it. They store, shed or give out their wastes in the ways listed above.",
        },
      ],
    },
  ],
};
