import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_PLATELETS_NOTE: SubtopicNote = {
  subtopicName: "Platelets",
  title: "Platelets and Blood Clotting",
  oneLineDefinition:
    "What platelets are, where they come from, their count and jobs, thrombocytopenia, and the clotting cascade from thromboplastin to the fibrin mesh.",
  whyItMatters:
    "5 questions, all from the 2026 shifts, one of them MODERATE. Two shifts asked the same thing in other words (low platelets cause internal bleeding); one asks which line about thrombocytes is false; two test the clotting steps, including the one factor not in use.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-thrombocytes",
      name: "Thrombocytes and their count",
      intuition:
        "A platelet is not a full cell but a chip broken off a giant cell in the bone marrow. Too few chips, and small leaks in vessels do not get plugged, so blood seeps inside the body.",
      definition:
        "- **Thrombocytes (platelets)** are **cell fragments** budded off from large cells called **megakaryocytes** in the **bone marrow**.\n" +
        "- They are **very small, oval and without a nucleus**.\n" +
        "- **Normal count:** about **2.5 to 4.5 lakh per mm³** of blood.\n" +
        "- **Jobs:** release **platelet factors** needed for clotting, **seal a broken vessel** with a platelet plug (thrombus), and secrete **serotonin**, a local vasoconstrictor.\n" +
        "- **Thrombocytopenia:** a count below normal; it causes **internal bleeding (haemorrhage)**. The count falls, for example, in dengue.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Origin", "Fragments of megakaryocytes, in bone marrow"] },
          { cells: ["Shape", "Very small, oval, no nucleus"] },
          { cells: ["Normal count", "2.5 to 4.5 lakh per mm³"] },
          { cells: ["Secretes", "Platelet factors; serotonin (vasoconstrictor)"] },
          { cells: ["Low count", "Thrombocytopenia, internal bleeding"], pyqExampleId: "c41fb1df-b447-45bf-b5b7-f8c8dc69e742" },
        ],
      },
      pyqExampleId: "439808e3-1fa3-4727-ab2a-3355b9c76418",
      selfCheckExample: {
        prompt: "A small cut on a finger stops bleeding within minutes. Name the two things platelets do to bring this about.",
        steps: [
          "Platelets gather at the broken vessel and seal it.",
          "They also release platelet factors that start the clotting cascade.",
        ],
        answer: "They form a platelet plug (thrombus) and release platelet factors for clotting.",
      },
      practiceSet: [
        { prompt: "From which large cells are platelets formed?", answer: "Megakaryocytes" },
        { prompt: "Which local vasoconstrictor do platelets secrete?", answer: "Serotonin" },
        { prompt: "What is the plug formed by platelets in a broken vessel called?", answer: "A platelet plug (thrombus)" },
        { prompt: "Do platelets have a nucleus?", answer: "No" },
      ],
      traps: [
        {
          title: "Not leucopenia, not polycythemia",
          body: "Internal bleeding comes from too few **platelets: thrombocytopenia**. Leucopenia is too few WBCs and polycythemia too many RBCs; both are the planted options.",
        },
        {
          title: "Fragments, not cells",
          body: "Platelets are **non-nucleated fragments**, oval in shape. \"Small, nucleated, biconcave cells\" is the false line: platelets have no nucleus and are oval.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-clotting",
      name: "The clotting cascade",
      intuition:
        "Clotting is a chain of switches. The first switch is thrown by damage; each factor turns on the next; at the end thrombin turns a dissolved protein into solid threads that trap cells like a net.",
      definition:
        "- **Clotting (coagulation)** turns liquid blood into a solid clot. It starts by contact with a foreign surface (**intrinsic** path) or with damaged tissue (**extrinsic** path).\n" +
        "- Both paths use **clotting factors** acting step by step, a **cascade**. There are **twelve** in use, numbered **I to XIII**, because **factor VI is not in active use**.\n" +
        "- **Thromboplastin** helps form the enzyme **prothrombinase**.\n" +
        "- **Prothrombinase** **inactivates heparin** and converts inactive **prothrombin** into active **thrombin**.\n" +
        "- **Thrombin** converts **soluble fibrinogen** into **insoluble fibrin**.\n" +
        "- **Fibrin** forms a **mesh** that traps platelets and blood cells: the **clot**.",
      table: {
        columns: ["Step", "Acts on", "Gives"],
        rows: [
          { cells: ["Thromboplastin", "Clotting factors", "Prothrombinase"] },
          { cells: ["Prothrombinase", "Prothrombin (and heparin)", "Thrombin; heparin inactivated"] },
          { cells: ["Thrombin", "Soluble fibrinogen", "Insoluble fibrin"] },
          { cells: ["Fibrin mesh", "Platelets and blood cells", "Clot"] },
          { cells: ["Factor VI", "Not in active use", "Twelve factors work"], pyqExampleId: "eb0e4345-c0d4-46c5-97b8-7a28ff7e965f" },
        ],
      },
      pyqExampleId: "a44a127f-8dc2-4d1e-a818-7f238b57fa47",
      selfCheckExample: {
        prompt: "Heparin keeps blood liquid inside the vessels. Which enzyme switches it off once clotting starts, and what does that enzyme do next?",
        steps: [
          "Thromboplastin helps form the enzyme prothrombinase.",
          "Prothrombinase inactivates heparin and then converts prothrombin into thrombin.",
        ],
        answer: "Prothrombinase; it then turns prothrombin into thrombin.",
      },
      practiceSet: [
        { prompt: "Which clotting factor is not in active use?", answer: "Factor VI" },
        { prompt: "Name the two pathways that can start clotting, and what starts each.", answer: "Intrinsic (contact with a foreign surface) and extrinsic (damaged tissue)" },
        { prompt: "What does thrombin act on?", answer: "Fibrinogen, turning it into fibrin" },
        { prompt: "What starts the extrinsic pathway of clotting?", answer: "Damage to tissue (tissue thromboplastin)" },
      ],
      traps: [
        {
          title: "Fibrinogen is soluble, fibrin insoluble",
          body: "Thrombin changes **soluble fibrinogen** into **insoluble fibrin**. A statement saying \"insoluble fibrinogen into soluble fibrin\" has the words reversed.",
        },
        {
          title: "Six, not seven",
          body: "The factor **not in active use is VI**. A statement putting **VII** out of use is the false one.",
        },
      ],
    },
  ],
};
