import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_LYMPH_NOTE: SubtopicNote = {
  subtopicName: "Lymphatic System",
  title: "The Lymphatic System: Lymph, Ducts and Nodes",
  oneLineDefinition:
    "Interstitial fluid and lymph, lymphatic capillaries and ducts, lymph nodes and lymphoid organs, and how lymph differs from blood.",
  whyItMatters:
    "Three exercise questions: blood versus lymph, blood capillary versus lymph capillary, and the name of the fluid between cells.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-lymph",
      name: "Lymph and the lymphatic system",
      intuition:
        "Some fluid leaks out of the blood capillaries and bathes the cells. The lymphatic system is the drain that collects it, filters it at the nodes and returns it to the veins.",
      definition:
        "- **Interstitial (tissue) fluid:** fluid in the intercellular spaces that bathes the cells.\n" +
        "- **Lymph** ('clear water'): interstitial fluid once it enters **lymphatic capillaries**; a fluid connective tissue like blood but **without RBCs, platelets and some proteins**.\n" +
        "- Lymphatic capillaries join to form lymphatic vessels (with valves), which pass through **lymph nodes** and empty into the veins through the **thoracic duct** and the **right lymphatic duct**.\n" +
        "- **Lymphoid organs:** lymph nodes, **spleen**, **thymus**, tonsils, red bone marrow.\n" +
        "- **Tonsils:** five lymphatic nodules in the pharynx; their inflammation is **tonsillitis**.\n" +
        "- **Functions:** returns tissue fluid and proteins to the blood, absorbs fat from the intestine, and defends the body (lymphocytes).",
      table: {
        columns: ["Feature", "Blood", "Lymph"],
        rows: [
          { cells: ["Colour", "Red (haemoglobin)", "Clear"] },
          { cells: ["Cells", "RBCs, WBCs, platelets", "Mainly WBCs (lymphocytes); no RBCs or platelets"] },
          { cells: ["Vessels", "Blood capillary joins arteriole to venule", "Lymph capillary begins blind among tissue cells"], pyqExampleId: "b3ba5955-ceef-4541-8e74-8b01f5991a8c" },
          { cells: ["Fluid between cells", "Not blood", "Interstitial fluid, which becomes lymph"], pyqExampleId: "88fd76ac-6cc9-4b8b-8fa5-0bfc71396b77" },
        ],
      },
      pyqExampleId: "cd9fbef3-8d18-494f-bc14-dc4d44caecf1",
      selfCheckExample: {
        prompt: "Through which two ducts does lymph return to the blood?",
        steps: ["Lymph vessels join into large ducts that open into veins near the neck."],
        answer: "The thoracic duct and the right lymphatic duct.",
      },
      practiceSet: [
        { prompt: "Name two lymphoid organs.", answer: "Any two: lymph nodes, spleen, thymus, tonsils" },
        { prompt: "What is inflammation of the tonsils called?", answer: "Tonsillitis" },
      ],
      traps: [
        {
          title: "Interstitial fluid and lymph",
          body: "Fluid **between** the cells is **interstitial fluid**. It is called **lymph** only after it enters a lymphatic vessel.",
        },
      ],
    },
  ],
};
