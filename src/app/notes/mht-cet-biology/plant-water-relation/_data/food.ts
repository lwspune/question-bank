import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_FOOD_NOTE: SubtopicNote = {
  subtopicName: "Transport of Food",
  title: "Transport of Food: Vertical and Lateral Translocation, Munch's Pressure Flow",
  oneLineDefinition:
    "Source and sink, the upward, downward, radial and tangential directions of food transport through phloem and medullary rays, and Munch's pressure flow theory with its objections.",
  whyItMatters:
    "6 questions, all from the 2026 shifts. Four turn on the names of the directions: radial (phloem to pith), tangential (phloem to cortex), upward and downward, the route of lateral transport (medullary rays) and which movement is NOT vertical. The other two test Munch's pressure flow theory and its objections.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-food-directions",
      name: "Directions of food transport",
      intuition:
        "Food is made in the leaf kitchen (source) and carried to every room that eats (sink). Long trips up and down the stem go by the phloem highway; short trips sideways across the stem go by the medullary ray side lanes.",
      definition:
        "- The part where food is made is the **source**; the part where it is used is the **sink**. Food moves from source to sink, always as **sucrose**, along the concentration gradient. This movement is **translocation of food**.\n" +
        "- The **phloem** carries food; ringing experiments, phloem sap analysis and the isotope ¹⁴C point to it. Phloem transport is **bidirectional**; its sap is mainly water and sucrose, with amino acids and hormones.\n" +
        "- **Vertical (longitudinal):** **downward** from leaves to stem and **roots**; **upward** from leaves to the **growing point of the stem**, **developing flowers** and **fruits**, and during germination of seeds, bulbils and corms.\n" +
        "- **Lateral (horizontal):** across the stem and root through the **medullary rays**. Phloem to **pith** is **radial**; phloem to **cortex** is **tangential**.",
      table: {
        columns: ["Direction", "From and to", "Kind"],
        rows: [
          { cells: ["Upward", "Leaves to growing stem tip, flowers, fruits", "Vertical"], pyqExampleId: "127d5378-6a4c-43c8-9453-ef0e2bcb5c5f" },
          { cells: ["Downward", "Leaves to stem and roots", "Vertical"] },
          {
            cells: ["Radial", "Phloem to pith", "Lateral"],
            noteAmber: "10 May 2026 Shift I paired radial and tangential as two statements, both correct.",
            pyqExampleId: "de3493b6-1a81-4ea5-96bb-5ed5bc8a872e",
          },
          { cells: ["Tangential", "Phloem to cortex, through medullary rays", "Lateral"], pyqExampleId: "8a5561ca-e9cf-4787-8194-258f4bd48f60" },
        ],
      },
      pyqExampleId: "3c0c07c0-5ce3-44d4-971e-855087b6850e",
      selfCheckExample: {
        prompt: "A sprouting corm in the soil sends its stored food up to the new shoot. Is this upward or downward translocation, and is it vertical or lateral?",
        steps: [
          "The food moves up from a storage organ to a growing shoot.",
          "Long movement along the axis is vertical; here it is upward, as in germination.",
        ],
        answer: "Upward, vertical translocation.",
      },
      practiceSet: [
        { prompt: "In what form is food translocated in plants?", answer: "Sucrose" },
        { prompt: "Which tissue carries food over long distances?", answer: "Phloem" },
        { prompt: "Name the part of a plant where food is used.", answer: "The sink" },
        { prompt: "Is phloem transport one-way or bidirectional?", answer: "Bidirectional" },
      ],
      traps: [
        {
          title: "Radial to pith, tangential to cortex",
          body: "The two lateral names are easy to swap. **R**adial goes to the centre (pith), like a **r**adius; **t**angential goes to the outer cortex.",
        },
        {
          title: "Phloem to pith is not vertical",
          body: "In 'all are vertical EXCEPT', the movement from **phloem to pith** is the odd one out: it is **radial**, a lateral movement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-pressure-flow",
      name: "Munch's pressure flow theory",
      intuition:
        "Pack a balloon with sugar water at one end of a hose and water rushes in, pressure builds and the sap is squeezed along to the far end, where sugar is drained off. That is Munch's picture of the phloem.",
      definition:
        "- Many theories were proposed (diffusion, activated diffusion, protoplasmic streaming, electro-osmosis). The most convincing is **Munch's pressure flow (mass flow) hypothesis**.\n" +
        "- **Loading of vein:** the photosynthetic cell makes glucose, its osmotic concentration rises, water enters from nearby cells and xylem by **endosmosis**, the cell turns turgid, and the **increase in turgor pressure** forces sugar into the **sieve tube** of the vein.\n" +
        "- **Vein unloading:** the root (sink) cell uses the sugar and stores the excess as **starch**, so its osmotic concentration falls, water leaves by **exosmosis**, and its turgor drops. A **turgor pressure gradient** from leaf sieve tube to root cell carries food along passively.\n" +
        "- At the sink, sugar is used and excess water exudes into the **xylem**.\n" +
        "- **Objections:** it does **not explain bidirectional transport** of food, and Munch treats pressure flow as **purely physical**.",
      table: {
        columns: ["Stage", "At the source (leaf)", "At the sink (root)"],
        rows: [
          { cells: ["Osmotic concentration", "Rises (glucose made)", "Falls (sugar used, stored as starch)"] },
          { cells: ["Water movement", "Endosmosis, in from xylem and nearby cells", "Exosmosis, out of the cell"], pyqExampleId: "f140bcc7-f4f1-4e7f-8ea7-08c8fd862dae" },
          { cells: ["Turgor pressure", "Increases", "Decreases"] },
          { cells: ["Name of the step", "Loading of vein", "Vein unloading"] },
        ],
      },
      pyqExampleId: "fdd08466-c21c-4718-9bcd-c28e81a3e4b8",
      selfCheckExample: {
        prompt: "By Munch's theory, why does food keep flowing from a leaf to a root instead of stopping when the leaf cells fill up?",
        steps: [
          "The root cell keeps using sugar and turning the excess into starch, so its osmotic concentration and turgor stay low.",
          "The leaf end stays at high turgor, so a turgor pressure gradient is kept up from leaf to root.",
        ],
        answer: "The sink keeps removing sugar, so the turgor gradient from source to sink never runs out.",
      },
      practiceSet: [
        { prompt: "What is the most convincing theory of food transport through phloem?", answer: "Munch's pressure flow (mass flow) hypothesis" },
        { prompt: "What forces sugar from the photosynthetic cell into the sieve tube?", answer: "The increase in turgor pressure" },
        { prompt: "At the sink, what happens to excess water?", answer: "It exudes into the xylem" },
        { prompt: "What is the movement of sugar into the sieve tube of a vein called?", answer: "Loading of vein" },
      ],
      traps: [
        {
          title: "Turgor rises at the source",
          body: "A statement that a **decrease** in turgor pressure forces sugar into the sieve tube is false. It is the **increase** in turgor at the source that does it.",
        },
      ],
    },
  ],
};
