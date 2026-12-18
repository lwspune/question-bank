import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LP_EXCRETION_NOTE: SubtopicNote = {
  subtopicName: "Excretion",
  title: "Excretion in Humans and Plants",
  oneLineDefinition:
    "The kidneys filter nitrogenous wastes out of the blood through millions of nephrons, making urine; an artificial kidney does the same by dialysis, and plants store or shed their wastes.",
  whyItMatters:
    "10 questions. Five MCQs ask which organ or system the kidney belongs to, what is not part of the excretory system, where urine is stored and what dialysis is for. The long answers are the excretory system (2025), urine formation with a diagram (2025) and the nephron's structure and function (2026), with notes on the artificial kidney and on excretion in plants (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utslp-excretory-system",
      name: "The human excretory system",
      intuition:
        "The body's cells make poisonous nitrogen wastes all the time. The excretory system is a water-treatment plant: the kidneys filter the blood, and the rest is plumbing that stores and drains the waste.",
      definition:
        "- **Excretion:** the removal of harmful nitrogenous wastes such as urea and uric acid from the body.\n" +
        "- The diagram labels the two kidneys, the renal artery and vein, two ureters, the urinary bladder and the urethra.",
      table: {
        columns: ["Organ", "Job"],
        rows: [
          { cells: ["Kidneys (a pair)", "Filter wastes from the blood and make urine"] },
          { cells: ["Ureters (a pair)", "Carry urine from each kidney to the bladder"] },
          { cells: ["Urinary bladder", "Stores urine"] },
          { cells: ["Urethra", "Passes urine out of the body"] },
        ],
      },
      practiceSet: [
        { prompt: "Where is urine stored?", answer: "In the urinary bladder" },
        { prompt: "Which tubes carry urine from the kidneys?", answer: "The ureters" },
        { prompt: "Name the main nitrogenous waste in human urine.", answer: "Urea" },
      ],
      pyqExampleId: "3ce94cdf-10a1-48aa-b7a9-112eb120ea8e",
      traps: [
        {
          title: "Neuron and nephron",
          body: "A NEPHRON is the filtering unit of the kidney; a NEURON is a nerve cell. The MCQ \"not a part of the excretory system\" relies on the two looking alike.",
        },
        {
          title: "Urine stored in the kidney",
          body: "The kidney MAKES urine; the BLADDER stores it. Ureters only carry it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-nephron",
      name: "The nephron and urine formation",
      intuition:
        "A nephron first lets almost everything small out of the blood, good and bad, then takes back what the body still needs. What is left over is urine.",
      definition:
        "- Each kidney has a very large number of **nephrons**, its filtering units.\n" +
        "- **Structure:** a cup-shaped **Bowman's capsule** holding a cluster of capillaries, the **glomerulus** (blood enters by the afferent arteriole and leaves by the narrower efferent arteriole); a long coiled **tubule** surrounded by capillaries; and a **collecting duct**.\n" +
        "- The diagram shows the afferent and efferent arterioles, glomerulus, Bowman's capsule, coiled tubule with its capillary network, and the collecting duct.",
      table: {
        columns: ["Step", "Where", "What happens"],
        rows: [
          { cells: ["Filtration", "Glomerulus into Bowman's capsule", "Water, glucose, amino acids, salts and urea are filtered out of the blood; cells and proteins stay"] },
          { cells: ["Selective reabsorption", "Tubule", "Glucose, amino acids, salts and much water are taken back into the blood"] },
          { cells: ["Tubular secretion", "Tubule", "Some extra wastes and ions pass from the blood into the tubule"] },
          { cells: ["Urine", "Collecting duct", "The fluid left is urine; it goes to the ureter"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the glomerulus?", answer: "A cluster of thin-walled capillaries inside Bowman's capsule" },
        { prompt: "Name two useful substances reabsorbed in the tubule.", answer: "Glucose and amino acids (also salts and water)" },
        { prompt: "What decides how much water is reabsorbed?", answer: "How much excess water the body has and how much waste must be removed" },
      ],
      pyqExampleId: "ca9d81bc-79b8-4c47-a97c-66dc1054d2d8",
      traps: [
        {
          title: "Proteins in the filtrate",
          body: "Blood cells and proteins are too big to pass into Bowman's capsule. Healthy filtrate has none.",
        },
        {
          title: "Filtration with no reabsorption",
          body: "Urine formation is not filtration alone. Without selective reabsorption the body would lose all its glucose and most of its water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-dialysis",
      name: "Artificial kidney (dialysis)",
      intuition:
        "When the kidneys fail, a machine takes over the filtering: blood runs through tubes bathed in a clean fluid, and the wastes seep out of the blood into the fluid.",
      definition:
        "- **Haemodialysis:** removes nitrogenous wastes from the blood of a person whose kidneys have failed.\n" +
        "- It has long tubes with a **semi-permeable lining** in a tank of **dialysing fluid**, which has the same osmotic pressure as blood but no nitrogenous wastes.\n" +
        "- The patient's blood passes through the tubes; urea and other wastes pass into the fluid by **diffusion**; the cleaned blood is pumped back.\n" +
        "- Unlike a real kidney, an artificial kidney does **no reabsorption**.",
      table: {
        columns: ["Feature", "Kidney", "Artificial kidney"],
        rows: [
          { cells: ["Filtering", "Nephrons", "Semi-permeable tubes in dialysing fluid"] },
          { cells: ["Reabsorption", "Yes", "No"] },
          { cells: ["Removes", "Urea and other wastes, extra water", "Urea and other wastes"] },
        ],
      },
      practiceSet: [
        { prompt: "With which life process is dialysis linked?", answer: "Excretion" },
        { prompt: "How do wastes leave the blood in dialysis?", answer: "By diffusion through the semi-permeable lining" },
        { prompt: "What does an artificial kidney not do that a real kidney does?", answer: "Reabsorption" },
      ],
      pyqExampleId: "dbce9ddc-31fc-40a2-a603-997a0cd43eeb",
      traps: [
        {
          title: "Dialysis linked to transport",
          body: "Dialysis moves blood through a machine, but its job is removing waste: it is linked to EXCRETION.",
        },
        {
          title: "Wastes in the dialysing fluid",
          body: "The dialysing fluid starts with NO nitrogenous wastes; that is why urea diffuses into it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-plant-excretion",
      name: "Excretion in plants",
      intuition:
        "Plants have no kidneys. They let gases out through their pores, sweat off extra water, lock wastes away in old tissue, and simply drop the leaves where wastes have piled up.",
      definition:
        "- Plants have no special excretory organs; they use several strategies.\n" +
        "- Many wastes are stored in cell **vacuoles**, or in leaves that later fall off.",
      table: {
        columns: ["Waste", "How it is removed"],
        rows: [
          { cells: ["Oxygen (photosynthesis), CO₂ (respiration)", "Diffusion through stomata and lenticels"] },
          { cells: ["Extra water", "Transpiration"] },
          { cells: ["Other wastes", "Stored in vacuoles or in leaves that fall"] },
          { cells: ["Resins and gums", "Stored in old xylem"] },
          { cells: ["Some substances", "Excreted into the soil by the roots"] },
        ],
      },
      practiceSet: [
        { prompt: "How do plants get rid of extra water?", answer: "By transpiration" },
        { prompt: "Where are resins and gums stored?", answer: "In old xylem" },
        { prompt: "How does shedding leaves help a plant excrete?", answer: "Wastes stored in the leaves are lost when they fall" },
      ],
      pyqExampleId: "809d3b07-38ce-42db-a77c-b7f108e944e6",
      traps: [
        {
          title: "Plants with excretory organs",
          body: "Plants have no kidneys or other excretory organs. Write the strategies, not an organ.",
        },
        {
          title: "Only gases mentioned",
          body: "A note on excretion in plants needs all the ways: gases, water, vacuoles and falling leaves, gums and resins, and the soil.",
        },
      ],
    },
  ],
};
