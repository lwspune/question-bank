import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Respiration",
  title: "Mechanism of Respiration: Breathing, Gas Exchange and Gas Transport",
  oneLineDefinition:
    "Inspiration and expiration, gas exchange at the alveoli, lung volumes and capacities, and how blood carries oxygen and carbon dioxide.",
  whyItMatters:
    "Eight questions, three from the board, all on inspiration versus expiration: diagrams A and B (2024), diaphragm and muscles (2025) and the differences (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-breathing",
      name: "Inspiration and expiration",
      intuition:
        "Make the chest bigger and the air pressure inside falls, so air rushes in. Let the chest shrink and the pressure rises, so air is pushed out.",
      definition:
        "Respiration includes **breathing**, **external respiration** (gas exchange at the alveoli), **internal respiration** (gas transport and exchange at the tissues) and **cellular respiration**.\n\n" +
        "**Breathing** is the physical exchange of air between the atmosphere and the lungs. One inspiration plus one expiration is **one breath**.\n" +
        "- **Inspiration (active):** the **diaphragm contracts** and flattens (moves down); the **external intercostal muscles contract**, moving ribs and sternum **up and out**. Thoracic volume increases, pressure in the lungs falls, and air rushes in.\n" +
        "- **Expiration (normally passive):** the diaphragm **relaxes** and becomes dome-shaped (moves up); intercostal muscles relax and the ribs move **down and in**. Thoracic volume falls, pressure rises, and air is pushed out.",
      table: {
        columns: ["Feature", "Inspiration", "Expiration"],
        rows: [
          { cells: ["Diaphragm", "Contracts, flattens, moves down", "Relaxes, dome-shaped, moves up"], pyqExampleId: "363d705c-d8f4-4df9-bf5c-f6dd38de0a6c" },
          { cells: ["External intercostals", "Contract", "Relax"], pyqExampleId: "2e5f8859-8992-4741-a959-e12610a10c13" },
          { cells: ["Ribs and sternum", "Up and outward", "Down and inward"], pyqExampleId: "a7114b0e-e6c6-439b-8952-a40db94d690c" },
          { cells: ["Thoracic volume", "Increases", "Decreases"] },
          { cells: ["Pressure in lungs", "Falls below atmospheric", "Rises above atmospheric"] },
          { cells: ["Process", "Active", "Passive (normal breathing)"] },
        ],
      },
      pyqExampleId: "86aa7dcc-dbb0-4eb8-ba85-fe7ba67acfbe",
      selfCheckExample: {
        prompt: "Which muscle contracts together with the external intercostals during inspiration?",
        steps: ["Inspiration enlarges the thorax in two directions.", "The diaphragm contracts and moves down at the same time."],
        answer: "The diaphragm.",
      },
      practiceSet: [
        { prompt: "Is normal inspiration active or passive?", answer: "Active" },
        { prompt: "What is the shape of the diaphragm during expiration?", answer: "Dome-shaped" },
      ],
      traps: [
        {
          title: "Contracted diaphragm is flat",
          body: "A **contracted** diaphragm is **flat** (inspiration). A **relaxed** one is **dome-shaped** (expiration).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrc-gas-exchange",
      name: "Gas exchange at the alveoli and lung volumes",
      intuition:
        "Each gas moves from where its pressure is high to where it is low. Oxygen is high in the alveoli and low in the blood arriving there; carbon dioxide is the reverse.",
      definition:
        "The alveolar wall and the capillary wall, both thin simple squamous epithelium on a basement membrane, form the **respiratory membrane**. Gases diffuse from **higher to lower partial pressure**.\n" +
        "- **O₂:** alveolar air **104 mmHg**, blood arriving **40 mmHg**, so O₂ enters the blood.\n" +
        "- **CO₂:** blood arriving **45 mmHg**, alveolar air **40 mmHg**, so CO₂ enters the alveolus.\n" +
        "- Exchange is very fast because the membrane is extremely thin, the area is huge and the pressure gradients are steep. Oxygen crosses at least **five** plasma membranes to reach haemoglobin (two of the alveolar cell, two of the capillary cell, one of the RBC).\n\n" +
        "**Lung volumes and capacities:**",
      table: {
        columns: ["Volume or capacity", "Meaning", "Value"],
        rows: [
          { cells: ["Tidal volume (TV)", "Air in or out in normal breathing", "500 ml"] },
          { cells: ["Inspiratory reserve volume (IRV)", "Extra air inhaled by force after TV", "2000 to 3000 ml"], pyqExampleId: "b0d059d3-bc4f-47d6-87c2-47839e069f40" },
          { cells: ["Expiratory reserve volume (ERV)", "Extra air exhaled by force after normal expiration", "1000 to 1100 ml"] },
          { cells: ["Residual volume (RV)", "Air left after maximum expiration", "1100 to 1200 ml"] },
          { cells: ["Dead space", "Air in the tract not used for exchange", "150 ml"] },
          { cells: ["Vital capacity (VC)", "TV + IRV + ERV", "4100 to 4600 ml"] },
          { cells: ["Total lung capacity", "Air in lungs after maximum inspiration", "5200 to 5800 ml"] },
          { cells: ["Membranes crossed by O₂", "Alveolus to haemoglobin", "Five"], pyqExampleId: "e5899101-72fe-469f-80f1-467dae0b19ea" },
        ],
      },
      pyqExampleId: "87fe6011-d7b8-4cf1-942f-b4c07af35428",
      selfCheckExample: {
        prompt: "A person's TV is 500 ml, IRV 2500 ml and ERV 1000 ml. Find the vital capacity.",
        steps: ["VC = TV + IRV + ERV.", "500 + 2500 + 1000 = 4000 ml."],
        answer: "4000 ml.",
      },
      practiceSet: [
        { prompt: "The extra volume inhaled by force in addition to TV is ...", answer: "IRV" },
        { prompt: "What is the partial pressure of O₂ in alveolar air?", answer: "104 mmHg" },
      ],
      traps: [
        {
          title: "Residual volume is not in vital capacity",
          body: "**Vital capacity** = TV + IRV + ERV. **Residual volume** can never be breathed out, so it is left out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrc-gas-transport",
      name: "Transport of oxygen and carbon dioxide",
      intuition:
        "Haemoglobin picks oxygen up where it is plentiful and drops it where it is scarce. Carbon monoxide grabs haemoglobin far more tightly and will not let go.",
      definition:
        "**Oxygen:** about **3%** travels dissolved in plasma and **97%** bound to **haemoglobin** as **oxyhaemoglobin**; each Hb has 4 Fe²⁺ and carries 4 O₂. Saturation is about 95 to 97% in the alveoli and about 50% at 30 mmHg. The **oxygen dissociation curve** is **sigmoid**; it shifts **right** with more H⁺, more CO₂, higher temperature and more 2,3-DPG (Hb gives up O₂ more easily). **Bohr effect:** the shift caused by CO₂.\n\n" +
        "**Carbon monoxide poisoning:** Hb binds CO about **250 times** more strongly than O₂, forming stable **carboxyhaemoglobin**, so less Hb carries oxygen. Treatment: move to fresh air and give oxygen.\n\n" +
        "**Carbon dioxide:**\n" +
        "- **7%** dissolved in plasma.\n" +
        "- **70%** as **bicarbonate**: in RBCs **carbonic anhydrase** (a zinc enzyme) turns CO₂ + H₂O into H₂CO₃, which splits into H⁺ and HCO₃⁻; HCO₃⁻ leaves the RBC and **Cl⁻ moves in** to balance it: the **chloride shift**.\n" +
        "- **23%** as **carbaminohaemoglobin** (bound to the amino groups of Hb).",
      table: {
        columns: ["Gas", "Form", "Share"],
        rows: [
          { cells: ["O₂", "Oxyhaemoglobin", "97%"] },
          { cells: ["O₂", "Dissolved in plasma", "3%"] },
          { cells: ["CO₂", "Bicarbonate", "70%"] },
          { cells: ["CO₂", "Carbaminohaemoglobin", "23%"] },
          { cells: ["CO₂", "Dissolved in plasma", "7%"] },
        ],
      },
      pyqExampleId: "76d14f9b-84e0-4dba-bae6-819629070dcd",
      selfCheckExample: {
        prompt: "Why does a person in a closed garage with a running engine faint?",
        steps: ["Engine exhaust contains carbon monoxide.", "Hb binds CO 250 times more strongly than O₂, so little oxygen reaches the tissues."],
        answer: "Carbon monoxide poisoning: carboxyhaemoglobin blocks oxygen transport.",
      },
      practiceSet: [
        { prompt: "What is the chloride shift?", answer: "Movement of Cl⁻ into RBCs to balance HCO₃⁻ leaving them" },
        { prompt: "In which form is most CO₂ carried?", answer: "As bicarbonate (about 70%)" },
      ],
      traps: [
        {
          title: "Carbonic anhydrase is in the RBC",
          body: "The enzyme is in **RBCs**, not in the plasma, which is why most bicarbonate forms inside the red cells.",
        },
      ],
    },
  ],
};
