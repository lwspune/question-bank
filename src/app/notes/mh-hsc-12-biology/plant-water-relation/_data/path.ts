import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_PATH_NOTE: SubtopicNote = {
  subtopicName: "Path of Water Across the Root",
  title: "Path of Water Across the Root: Apoplast and Symplast",
  oneLineDefinition:
    "How water moves from the root hair across the cortex, endodermis and pericycle into the xylem, by the apoplast and symplast pathways.",
  whyItMatters:
    "Four questions: the 2024 board paper showed a figure and asked to identify and define paths A and B (symplast and apoplast); the exercise asks the symplast pathway and the journey of water from soil to xylem.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-pathways",
      name: "Apoplast and symplast pathways",
      intuition:
        "Water crosses the root in two lanes: around the cells, through walls and gaps, or through the cells themselves, cell to cell by fine bridges. At the endodermis the outer lane is blocked.",
      definition:
        "Water entering the root hair makes it turgid and lowers its DPD. The next cortical cell has a higher DPD, so it draws water from the root hair, and so on inward. A **gradient of DPD** forms from the epiblema to the cortex, and water moves through the **cortex**, the **passage cells of the endodermis** and the **pericycle** into the **xylem**. The hydrostatic pressure built up in the living root cells is **root pressure**.\n\n" +
        "- **Apoplast pathway:** water moves through the **cell walls and intercellular spaces** (non-living route) of the epidermis and cortex, up to the endodermis.\n" +
        "- At the **endodermis** the **Casparian strip** (a suberized band) blocks the apoplast and forces water into the symplast.\n" +
        "- **Symplast pathway:** water moves from **one living cell to the next through plasmodesmata**. The book also calls it the **transmembrane pathway**.\n" +
        "- Where secondary roots grow out through the endodermis, water can reach the xylem directly, bypassing the Casparian strip.",
      table: {
        columns: ["Pathway", "Route", "Living or not"],
        rows: [
          { cells: ["Apoplast", "Cell walls and intercellular spaces", "Non-living"], pyqExampleId: "1e1998d0-ecf3-4fa7-a6f3-715975e3aff6" },
          { cells: ["Symplast", "Cytoplasm to cytoplasm by plasmodesmata", "Living"], pyqExampleId: "cdd7aea9-b84c-47b4-ae1b-4d1dffc2e099" },
          { cells: ["Soil to xylem", "Root hair, cortex, endodermis, pericycle, xylem", "Both routes"], pyqExampleId: "475f56f6-864d-4899-aee2-fac2d06d93bb" },
        ],
      },
      pyqExampleId: "e1ad929f-ea3c-4048-be51-98c99099c951",
      selfCheckExample: {
        prompt: "Why must water moving by the apoplast enter the symplast at the endodermis?",
        steps: ["The endodermal walls carry the Casparian strip.", "It is suberized and waterproof, so the wall route is blocked."],
        answer: "The Casparian strip blocks the apoplast, so water must pass through the living endodermal cells.",
      },
      practiceSet: [
        { prompt: "What is the symplast pathway?", answer: "Movement of water from one living cell to another through plasmodesmata" },
        { prompt: "Up to which layer does the apoplast pathway run?", answer: "The endodermis" },
        { prompt: "Name the suberized band in the endodermis.", answer: "Casparian strip" },
      ],
      traps: [
        {
          title: "Apoplast is outside the membranes",
          body: "**Apoplast** = walls and spaces, never crossing a membrane. **Symplast** = inside the cells, linked by **plasmodesmata**.",
        },
      ],
    },
  ],
};
