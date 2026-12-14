import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_FOOD_NOTE: SubtopicNote = {
  subtopicName: "Transport of Food",
  title: "Transport of Food: Phloem, Source to Sink and Munch's Pressure Flow",
  oneLineDefinition:
    "Translocation of food as sucrose through the phloem from source to sink, vertical and lateral (radial and tangential) movement, and Munch's mass flow hypothesis.",
  whyItMatters:
    "Three questions, all from the board: radial and tangential translocation (2024), food translocated as sucrose and phloem to pith as radial translocation (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-food",
      name: "Translocation of food",
      intuition:
        "Leaves make the food and the roots, buds and fruits need it. The phloem carries it, as sucrose, from where it is made to where it is used.",
      definition:
        "The part where food is made is the **source** (leaves); where it is used or stored is the **sink**. Movement of food between them is **translocation of food**.\n\n" +
        "- **Path:** the **phloem** (sieve tubes), shown by the ringing experiment, phloem sap analysis and the isotope **\\(^{14}\\text{C}\\)**.\n" +
        "- **Form:** always **sucrose**, along the concentration gradient from source to sink.\n" +
        "- **Vertical** translocation: downward from leaves to stem and root; upward during germination and to growing tips, flowers and fruits. Phloem transport is **bidirectional**.\n" +
        "- **Lateral** translocation: across stem and root via **medullary rays**. **Phloem to pith = radial**; **phloem to cortex = tangential**.\n\n" +
        "**Munch's pressure flow (mass flow) hypothesis:** at the source, sugar raises the osmotic concentration of the leaf cell; water enters, turgor rises and sugar is forced into the sieve tube (**vein loading**). At the sink, sugar is used or stored as starch, so turgor falls (**vein unloading**). The **turgor pressure gradient** moves food passively. Objection: it does not explain **bidirectional** transport.",
      table: {
        columns: ["Movement", "Name"],
        rows: [
          { cells: ["Phloem to pith", "Radial translocation"], pyqExampleId: "87ad3d50-800a-4d6d-ba8c-e36bd7a4ca9f" },
          { cells: ["Phloem to cortex", "Tangential translocation"] },
          { cells: ["Form of food moved", "Sucrose"], pyqExampleId: "52e65383-7404-4fc7-bf39-b448fc24d17c" },
          { cells: ["Leaf to root", "Vertical (downward)"] },
        ],
      },
      pyqExampleId: "6020a1e8-e570-4126-a863-ca79ddaf31a7",
      selfCheckExample: {
        prompt: "During germination of a potato tuber, which way does food move and which part is the source?",
        steps: ["The stored food in the tuber feeds the growing shoot.", "So the tuber is the source and food moves upward."],
        answer: "Upward, with the tuber as the source.",
      },
      practiceSet: [
        { prompt: "In what form is food translocated?", answer: "Sucrose" },
        { prompt: "Who proposed the pressure flow hypothesis?", answer: "Ernst Munch" },
        { prompt: "Food moving from phloem to cortex is called ...", answer: "Tangential translocation" },
      ],
      traps: [
        {
          title: "Radial to pith, tangential to cortex",
          body: "**Pith = radial**, **cortex = tangential**. Swapping the two is the usual mistake.",
        },
      ],
    },
  ],
};
