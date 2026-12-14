import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_HUMAN_CIRCULATORY_NOTE: SubtopicNote = {
  subtopicName: "Circulatory System in Human",
  title: "Human Blood: Plasma and Formed Elements",
  oneLineDefinition:
    "The human circulatory system, blood as a fluid connective tissue, the composition of plasma and the formed elements.",
  whyItMatters:
    "Two exercise questions: a note on blood plasma, and human blood with its functions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-blood",
      name: "Blood and plasma",
      intuition:
        "Blood is a liquid tissue: a straw-coloured fluid, the plasma, carrying three kinds of cells and fragments.",
      definition:
        "The human circulatory system has the **blood vascular system** (blood, heart, vessels) and the **lymphatic system**; it serves transport, homeostasis and protection.\n\n" +
        "**Blood** (study: **haematology**): a red **fluid connective tissue** from mesoderm; an adult has **4 to 6 litres**; slightly alkaline (**pH 7.4**), salty, viscous, heavier than water.\n" +
        "- **Plasma (55%):** straw-coloured; mostly water with proteins (**albumin, globulin, fibrinogen, prothrombin**), inorganic salts, food (glucose, amino acids, fatty acids), wastes, hormones, enzymes, antibodies and dissolved gases.\n" +
        "- **Formed elements (about 45%):** **RBCs**, **WBCs** and **platelets**.\n\n" +
        "**Functions of blood:** transport of gases, food, wastes and hormones; maintaining pH, temperature and water balance; defence (WBCs, antibodies); clotting to prevent blood loss.",
      table: {
        columns: ["Component", "Share", "Main role"],
        rows: [
          { cells: ["Plasma", "55%", "Carries dissolved substances; clotting proteins"], pyqExampleId: "2f95a5c5-0cb8-46ce-92ed-7b50ed6d9a38" },
          { cells: ["RBCs", "Most of the formed elements", "Carry O₂ and CO₂"] },
          { cells: ["WBCs", "Few", "Defence"] },
          { cells: ["Platelets", "Many, tiny", "Clotting"] },
        ],
      },
      pyqExampleId: "6cc94b27-addf-4b13-b351-213826bb829f",
      selfCheckExample: {
        prompt: "Blood is spun in a centrifuge. What forms the clear upper layer and what is the red lower layer?",
        steps: ["Plasma is the lighter fluid part.", "The heavier cells settle below."],
        answer: "Plasma on top; formed elements (mainly RBCs) below.",
      },
      practiceSet: [
        { prompt: "What is the pH of blood?", answer: "About 7.4 (slightly alkaline)" },
        { prompt: "Name two plasma proteins.", answer: "Any two: albumin, globulin, fibrinogen, prothrombin" },
      ],
      traps: [
        {
          title: "Blood is a connective tissue",
          body: "Blood is a **fluid connective tissue**, of mesodermal origin, not an epithelial or muscular tissue.",
        },
      ],
    },
  ],
};
