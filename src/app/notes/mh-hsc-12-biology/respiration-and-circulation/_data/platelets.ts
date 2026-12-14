import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_PLATELETS_NOTE: SubtopicNote = {
  subtopicName: "Platelets",
  title: "Platelets and Blood Clotting",
  oneLineDefinition:
    "Thrombocytes, their origin and count, and the intrinsic and extrinsic pathways that end in a fibrin clot.",
  whyItMatters:
    "The board asked which cell fragments come from megakaryocytes (2024); the exercise asks about the clotting process and its two pathways.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-clotting",
      name: "Platelets and clotting",
      intuition:
        "Clotting is a chain reaction: each clotting factor switches on the next, and the last step turns a dissolved protein into a solid net that traps blood cells.",
      definition:
        "**Platelets (thrombocytes)** are very small, oval cell **fragments without a nucleus**, formed from large **megakaryocytes** in the bone marrow. Normal count: **2.5 to 4.5 lakh per mm³**. A fall below normal is **thrombocytopenia**, which causes internal bleeding. Platelets release platelet factors, form a **platelet plug** and secrete **serotonin**, a vasoconstrictor.\n\n" +
        "**Clotting (coagulation)** starts on contact with a **foreign surface** (**intrinsic** process) or with **damaged tissue** (**extrinsic** process). Twelve **clotting factors**, numbered I to XIII (VI is not in active use), act as a **cascade**:\n" +
        "- Thromboplastin helps form **prothrombinase**, which inactivates heparin.\n" +
        "- Prothrombinase converts inactive **prothrombin** into active **thrombin** (Ca²⁺ needed).\n" +
        "- Thrombin converts soluble **fibrinogen** into insoluble **fibrin**.\n" +
        "- The fibrin mesh traps platelets and blood cells: the **clot**.",
      table: {
        columns: ["Feature", "Intrinsic process", "Extrinsic process"],
        rows: [
          { cells: ["Started by", "Contact of blood with a foreign surface", "Contact of blood with damaged tissue"], pyqExampleId: "c5ea48ef-8b9e-479f-88c8-f339ec67980c" },
          { cells: ["First step", "Damage to the blood vessel starts a cascade of clotting factors", "Tissue thromboplastin activates factor X"] },
          { cells: ["Ends in", "Thrombin, then fibrin", "Thrombin, then fibrin"], pyqExampleId: "ea630666-c9ff-4110-a632-b70e594f1cc6" },
        ],
      },
      pyqExampleId: "63ae1f2e-7cac-486a-bcfc-1e65ca8fe1ad",
      selfCheckExample: {
        prompt: "Put in order: fibrin, prothrombin, fibrinogen, thrombin.",
        steps: ["Prothrombin becomes thrombin.", "Thrombin turns fibrinogen into fibrin."],
        answer: "Prothrombin, thrombin, fibrinogen, fibrin.",
      },
      practiceSet: [
        { prompt: "Name the cells that give rise to platelets.", answer: "Megakaryocytes" },
        { prompt: "What is a fall in platelet count called?", answer: "Thrombocytopenia" },
        { prompt: "Which enzyme turns fibrinogen into fibrin?", answer: "Thrombin" },
      ],
      traps: [
        {
          title: "Thrombin is not thromboplastin",
          body: "**Thromboplastin** starts the chain (helps form prothrombinase). **Thrombin** is near its end and acts on fibrinogen.",
        },
      ],
    },
  ],
};
