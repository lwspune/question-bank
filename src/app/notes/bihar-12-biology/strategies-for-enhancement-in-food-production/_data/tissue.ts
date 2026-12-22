import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SF_TISSUE_NOTE: SubtopicNote = {
  subtopicName: "Tissue Culture",
  title: "Tissue Culture",
  oneLineDefinition:
    "Tissue culture grows a whole plant from a small piece of a plant, the explant, on a sterile nutrient medium, because every plant cell has the power to form a complete plant (totipotency).",
  whyItMatters:
    "2 Bihar Board questions on this page: an MCQ in 2024 that asked for the name of a plant cell's power to form a whole plant, and a 2-mark question in 2026 that asked what an explant is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbsf-totipotency",
      name: "Totipotency, micropropagation and somatic hybrids",
      intuition:
        "Every living plant cell keeps the full set of instructions for the whole plant. Give it food and the right hormones, and one cell can grow back into roots, stem and leaves.",
      definition:
        "- The capacity to generate a **whole plant** from any **cell or explant** is called **totipotency**. Tissue culture is the method that uses it.\n" +
        "- **Micropropagation** is producing **thousands of plants** in a very short time by tissue culture.\n" +
        "- Each of these plants is **genetically identical** to the original plant from which it grew; such plants are called **somaclones**.\n" +
        "- Food plants such as **tomato, banana and apple** are raised this way on a commercial scale.\n" +
        "- **Somatic hybridisation**: single cells are taken from two plants and their **cell walls are digested** away, leaving **naked protoplasts** bounded only by the plasma membrane.\n" +
        "- Protoplasts of two different varieties (or species), each with a wanted character, are **fused** to give a **hybrid protoplast**, which is grown into a new plant, a **somatic hybrid**.\n" +
        "- **Pomato** came from fusing protoplasts of **tomato** and **potato**. It did not have all the characters needed for commercial use.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Totipotency", "Power of a cell or explant to form a whole plant"] },
          { cells: ["Micropropagation", "Thousands of plants raised quickly by tissue culture"] },
          { cells: ["Somaclones", "Plants genetically identical to their parent plant"] },
          { cells: ["Protoplast", "A plant cell whose wall has been removed"] },
          { cells: ["Somatic hybrid", "Plant grown from two fused protoplasts, such as the pomato"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A nursery wants 20,000 banana plants exactly like one high-yielding parent, and wants them within months. Which method should it use, and what are the plants called?",
        steps: [
          "Micropropagation raises thousands of plants in a very short time from small pieces of one plant.",
          "All of them are genetically identical to the parent, so they are somaclones.",
        ],
        answer: "Micropropagation by tissue culture; the plants are somaclones",
      },
      practiceSet: [
        {
          prompt: "Which two plants were fused as protoplasts to make the pomato?",
          answer: "Tomato and potato",
        },
        {
          prompt: "What must be removed from a plant cell to obtain a protoplast?",
          answer: "Its cell wall",
        },
      ],
      pyqExampleId: "e2c8dd09-319b-41f5-b859-6f3646d39e75",
      traps: [
        {
          title: "Totipotency is the power, tissue culture is the method",
          body: "Totipotency is the capacity of a cell to form a whole plant. Tissue culture and micropropagation are the techniques that use that capacity; do not pick them as the name of the capacity.",
        },
        {
          title: "Somaclones are copies, somatic hybrids are mixes",
          body: "Somaclones from micropropagation are identical to one parent. A somatic hybrid such as the pomato joins the protoplasts of two different plants.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsf-explant",
      name: "The explant, the medium and virus-free plants",
      intuition:
        "A virus spreads through a plant's tissues but lags behind the fast-dividing tip. Cut that tip out cleanly, grow it in a sterile tube, and the new plant starts life free of the virus.",
      definition:
        "- An **explant** is any part of a plant **taken out and grown in a test tube**, under **sterile conditions**, in a special **nutrient medium**, to grow a whole plant. A piece of stem, leaf or root, or a meristem, can serve.\n" +
        "- The **nutrient medium** must give a **carbon source such as sucrose**, **inorganic salts**, **vitamins**, **amino acids** and **growth regulators** such as **auxins** and **cytokinins**.\n" +
        "- **Sterile conditions** are needed because bacteria and fungi grow fast on the sugar-rich medium and would spoil the culture.\n" +
        "- **Virus-free plants**: even when a plant is infected with a virus, its **meristem (apical and axillary)** is free of the virus. The meristem is taken out and grown in vitro to give healthy plants.\n" +
        "- Virus-free plants have been raised this way in **banana, sugarcane and potato**.",
      table: {
        columns: ["Part of the medium", "Example or job"],
        rows: [
          { cells: ["Carbon source", "Sucrose"] },
          { cells: ["Inorganic salts", "Supply mineral nutrients"] },
          { cells: ["Vitamins and amino acids", "Support cell growth"] },
          { cells: ["Growth regulators", "Auxins and cytokinins"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A sugarcane field is infected with a virus. Which part of a plant should be cultured to get healthy plants, and why that part?",
        steps: [
          "The meristem, apical or axillary, stays free of the virus even in an infected plant.",
          "Growing the meristem in vitro on a sterile medium gives virus-free plants.",
        ],
        answer: "The apical or axillary meristem, because it is free of the virus",
      },
      practiceSet: [
        {
          prompt: "Name the carbon source added to a plant tissue culture medium.",
          answer: "Sucrose",
        },
        {
          prompt: "Name two growth regulators used in a tissue culture medium.",
          answer: "Auxins and cytokinins",
        },
      ],
      pyqExampleId: "cef9b649-5883-4b68-91a9-0fca5159f30c",
      traps: [
        {
          title: "Name the sterile condition",
          body: "A 2-mark definition of an explant says the part is grown in a test tube under sterile conditions on a nutrient medium. Leaving out sterile conditions makes the definition incomplete.",
        },
        {
          title: "The meristem, not the leaf, gives virus-free plants",
          body: "Leaves and stems of an infected plant carry the virus. Only the apical and axillary meristems are free of it, so culture the meristem.",
        },
      ],
    },
  ],
};
