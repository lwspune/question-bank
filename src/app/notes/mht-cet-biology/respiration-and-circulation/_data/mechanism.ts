import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Respiration",
  title: "Mechanism of Respiration",
  oneLineDefinition:
    "Breathing in and out, the lung volumes and capacities with their Balbharati values, partial pressures at the alveolus, and how blood carries oxygen and carbon dioxide.",
  whyItMatters:
    "21 questions, the chapter's biggest page and nine of its MODERATE rows: four from 2025 and seventeen from 2026. The shifts like numbers here: lung volumes to put in order or add up, partial pressures of 40, 45 and 104 mm Hg, the 3%, 7%, 23% and 70% of gas transport, and which way the dissociation curve shifts. Learn the values table by heart; it pays more marks per hour than any other page in the chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-breathing-moves",
      name: "Inspiration and expiration",
      intuition:
        "The lungs cannot pull air in by themselves. The chest box gets bigger, the pressure inside drops below the air outside, and air rushes in. Shrink the box and the air is pushed out.",
      definition:
        "Breathing is a physical process: one inspiration plus one expiration is **one breath**. It uses the ribs, sternum, intercostal muscles and diaphragm.\n\n" +
        "- **Inspiration (active):** the **diaphragm contracts, flattens and moves down**; the **external intercostal muscles contract**, so the **ribs and sternum move upward and outward**. Thoracic volume **rises**, pressure in the thorax and lungs **falls** below atmospheric, and air rushes in.\n" +
        "- **Expiration:** the diaphragm **relaxes** and is pushed **up** into a dome; the intercostal muscles relax and pull the rib cage **inward and downward**. Thoracic volume **falls**, pressure **rises** above atmospheric, and air moves from the lungs to the atmosphere.\n" +
        "- The **pneumotaxic centre** in the pons **limits** inspiration; it does not start it.",
      table: {
        columns: ["Event", "Inspiration", "Expiration"],
        rows: [
          { cells: ["Diaphragm", "Contracts, flattens, moves down", "Relaxes, becomes dome-shaped, moves up"], pyqExampleId: "4ca8c16f-38aa-4302-b0d7-efb3031fc6c9" },
          { cells: ["Ribs and sternum", "Move upward and outward", "Move inward and downward"] },
          { cells: ["Thoracic volume", "Increases", "Decreases"] },
          { cells: ["Pressure in lungs", "Falls below atmospheric", "Rises above atmospheric"], pyqExampleId: "e430b968-0eea-4509-b1e7-32128ace6572" },
        ],
      },
      pyqExampleId: "01c6ccf8-fa83-4c62-9094-091a7d8479ed",
      selfCheckExample: {
        prompt: "During one phase of breathing the rib cage is drawn inward and the diaphragm bulges up. Name the phase and say what happens to the pressure in the lungs.",
        steps: [
          "Inward ribs and a domed diaphragm make the thorax smaller.",
          "A smaller thorax raises the pressure in the lungs above the air outside, so air leaves.",
        ],
        answer: "Expiration; the pressure in the lungs rises above atmospheric pressure.",
      },
      practiceSet: [
        { prompt: "Which muscles between the ribs contract during inspiration?", answer: "The external intercostal muscles" },
        { prompt: "What shape does the diaphragm take during expiration?", answer: "A dome (it moves up)" },
        { prompt: "During inspiration, does the thoracic volume rise or fall?", answer: "It rises" },
        { prompt: "Which way does air move during expiration: lungs to atmosphere, or atmosphere to lungs?", answer: "From the lungs to the atmosphere" },
      ],
      traps: [
        {
          title: "Volume up means pressure down",
          body: "In **inspiration** the chest gets bigger and the pressure **falls**. An option saying the pressure of the thorax **increases** during inspiration is the wrong one.",
        },
        {
          title: "The diaphragm goes down to breathe in",
          body: "A contracting diaphragm **flattens and moves down**. \"The diaphragm lifts upward\" describes **expiration**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbrc-lung-volumes",
      name: "Lung volumes and capacities",
      intuition:
        "Picture one normal breath, then the extra you can force in, then the extra you can force out. Add the three and you get everything you can move in one go. What never leaves is the residual air.",
      definition:
        "Balbharati's normal values:\n" +
        "- **Tidal volume (TV):** air in or out in a normal breath, **500 ml**.\n" +
        "- **Inspiratory reserve volume (IRV):** extra air breathed in by force after a normal breath, **2000 to 3000 ml**.\n" +
        "- **Expiratory reserve volume (ERV):** extra air breathed out by force after a normal expiration, **1000 to 1100 ml**.\n" +
        "- **Residual volume (RV):** air left in the lungs and dead space after the deepest expiration, **1100 to 1200 ml**.\n" +
        "- **Dead space:** air in the tract from nose to terminal bronchioles that takes no part in exchange, **150 ml**.\n" +
        "- **Vital capacity (VC):** most air breathed out after the deepest inspiration, **4100 to 4600 ml**.\n" +
        "- **Total lung capacity (TLC):** most air the lungs hold after the deepest inspiration, **5200 to 5800 ml**.\n\n" +
        "Increasing order of the volumes: **TV < ERV < RV < IRV**.",
      formula: {
        label: "Vital capacity and total lung capacity",
        latex: "\\text{VC} = \\text{TV} + \\text{IRV} + \\text{ERV}, \\qquad \\text{TLC} = \\text{VC} + \\text{RV}",
        symbols: [
          { symbol: "TV", meaning: "tidal volume" },
          { symbol: "IRV", meaning: "inspiratory reserve volume" },
          { symbol: "ERV", meaning: "expiratory reserve volume" },
          { symbol: "RV", meaning: "residual volume" },
        ],
      },
      authoredExample: {
        prompt: "A healthy adult has TV = 500 ml, IRV = 3000 ml, ERV = 1100 ml and RV = 1200 ml. Find the vital capacity and the total lung capacity.",
        steps: [
          "VC = TV + IRV + ERV = 500 + 3000 + 1100 = 4600 ml.",
          "TLC = VC + RV = 4600 + 1200 = 5800 ml.",
          "Both lie at the top of Balbharati's ranges (4100 to 4600 ml and 5200 to 5800 ml).",
        ],
        answer: "Vital capacity 4600 ml; total lung capacity 5800 ml.",
      },
      pyqExampleId: "3ca7c463-43ac-4b7a-b10e-67e8a18eeff3",
      selfCheckExample: {
        prompt: "A girl's vital capacity is 4200 ml, her IRV is 2600 ml and her ERV is 1100 ml. What is her tidal volume?",
        steps: [
          "TV = VC minus IRV minus ERV.",
          "TV = 4200 minus 2600 minus 1100 = 500 ml.",
        ],
        answer: "500 ml",
      },
      practiceSet: [
        { prompt: "Total lung capacity is 5600 ml and residual volume is 1150 ml. Find the vital capacity.", answer: "4450 ml", method: "VC = TLC minus RV = 5600 minus 1150" },
        { prompt: "TV is 500 ml, IRV 2700 ml and ERV 1000 ml. Find the vital capacity.", answer: "4200 ml", method: "500 + 2700 + 1000" },
        { prompt: "Which volume of air from the nose to the terminal bronchioles takes no part in gas exchange, and how much is it?", answer: "The dead space, 150 ml" },
        { prompt: "Name the largest of TV, IRV, ERV and RV.", answer: "Inspiratory reserve volume" },
      ],
      traps: [
        {
          title: "Residual volume is not in vital capacity",
          body: "**VC = TV + IRV + ERV** only. Adding **RV** gives the **total lung capacity**, which is the trap answer when the question asks for VC.",
        },
        {
          title: "Reserve volumes are forced breaths",
          body: "**IRV** is extra air forced **in**; **ERV** is extra air forced **out**. A match column that gives ERV \"breathed in during forced breathing\" has swapped them.",
        },
        {
          title: "RV sits just above ERV",
          body: "In the order **TV < ERV < RV < IRV**, ERV (1000 to 1100 ml) and RV (1100 to 1200 ml) are close: RV is the larger.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-partial-pressures",
      name: "Partial pressures and the respiratory membrane",
      intuition:
        "A gas always runs downhill, from high partial pressure to low. Oxygen is high in the alveolus and low in the arriving blood, so it moves in; carbon dioxide does the reverse.",
      definition:
        "- The **respiratory membrane** is the alveolar wall (simple squamous epithelium on a basement membrane) pressed against the capillary wall (also simple squamous epithelium on a thin basement membrane).\n" +
        "- On its way to haemoglobin, oxygen is counted as crossing **3 membranes**: the alveolar wall, the capillary wall and the RBC membrane.\n" +
        "- Gases diffuse from **higher to lower partial pressure** until the two sides are equal.\n" +
        "- **Oxygen:** blood in the pulmonary capillaries **40 mm Hg**, alveolar air **104 mm Hg**, so O₂ moves into the blood.\n" +
        "- **Carbon dioxide:** blood entering the pulmonary capillaries **45 mm Hg**, alveolar air **40 mm Hg**, so CO₂ moves into the alveolus.",
      table: {
        columns: ["Item", "Value", "Result"],
        rows: [
          { cells: ["pO₂: blood reaching the lungs, alveolar air", "40 mm Hg, 104 mm Hg", "O₂ moves into the blood"] },
          { cells: ["pCO₂: blood reaching the lungs, alveolar air", "45 mm Hg, 40 mm Hg", "CO₂ moves into the alveolus"], pyqExampleId: "8f9b1c5d-6a42-482c-b7cd-d7324612c3d3" },
          { cells: ["Membranes before O₂ meets Hb", "Alveolar wall, capillary wall, RBC membrane", "3 in all"], pyqExampleId: "49585143-3c44-4aeb-b190-3371b56340ca" },
        ],
      },
      pyqExampleId: "17cb1170-6c9f-430c-892f-b2d95bf53667",
      selfCheckExample: {
        prompt: "Name the two layers that make up the respiratory membrane and the tissue of each.",
        steps: [
          "One side is the wall of the alveolus; the other is the wall of the capillary pressed against it.",
          "Each is simple squamous epithelium resting on a basement membrane.",
        ],
        answer: "The alveolar wall and the capillary wall, both simple squamous epithelium on a basement membrane.",
      },
      practiceSet: [
        { prompt: "Gases diffuse from a region of ___ partial pressure to a region of ___ partial pressure. Fill the blanks.", answer: "Higher; lower" },
        { prompt: "Which gas moves out of the blood into the alveolus?", answer: "Carbon dioxide" },
        { prompt: "When does diffusion of a gas across the respiratory membrane stop?", answer: "When the partial pressures on the two sides become equal" },
        { prompt: "Which membrane does oxygen cross last before it meets haemoglobin?", answer: "The RBC membrane" },
      ],
      traps: [
        {
          title: "40 is the one number that appears twice",
          body: "**40 mm Hg** is the **pO₂ of arriving blood** and also the **pCO₂ of alveolar air**. Arriving blood's **pCO₂ is 45**, not 40: the planted statement swaps them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-oxygen-curve",
      name: "Oxygen transport and the dissociation curve",
      intuition:
        "Haemoglobin is a loader that grabs oxygen where it is plentiful and lets go where it is scarce. Acid, heat and carbon dioxide in a working tissue loosen its grip, so the curve slides right and more oxygen is set free.",
      definition:
        "- **97%** of oxygen travels bound to **haemoglobin** in the RBCs as **oxyhaemoglobin**; only **3%** is dissolved in plasma.\n" +
        "- One Hb has **4 Fe²⁺**, so it can carry **4 O₂**.\n" +
        "- Saturation depends on **ppO₂**: 100% is rare; **95 to 97%** at the alveolar ppO₂ (about 100 mm Hg); only **50%** at **30 mm Hg**.\n" +
        "- The **oxygen dissociation curve** (HbO₂ saturation against ppO₂) is **sigmoid**. It shifts **right** (Hb gives up O₂ more easily) with a **rise** in H⁺ (fall in pH), ppCO₂, temperature and **DPG** (2,3-diphosphoglycerate). The opposite changes, such as a **rise in pH**, shift it **left**.\n" +
        "- **Bohr effect:** the shift of the curve due to a change in the partial pressure of CO₂ in blood.\n" +
        "- **Haldane effect:** oxyhaemoglobin acts as an acid, lowers the pH, and the extra H⁺ turns HCO₃⁻ into H₂O and CO₂.\n" +
        "- **Carbon monoxide:** Hb binds CO about **250 times** more readily than O₂, forming stable **carboxyhaemoglobin**.",
      table: {
        columns: ["Item", "What happens"],
        rows: [
          { cells: ["Rise in H⁺ (fall in pH)", "Curve shifts right; Hb lets go of O₂ more easily"] },
          { cells: ["Rise in ppCO₂, temperature or DPG", "Curve shifts right"] },
          { cells: ["Rise in pH", "Curve shifts left; Hb holds O₂ more tightly"], pyqExampleId: "217fad53-5140-4239-a8a6-0dc0bb9168cf" },
          { cells: ["Bohr effect", "The curve shifts with the ppCO₂ of blood"] },
          { cells: ["Haldane effect", "HbO₂ acts as an acid; the H⁺ turns HCO₃⁻ into H₂O and CO₂"], pyqExampleId: "86635f8d-28ec-4d8d-8d2a-51750c834d6a" },
          { cells: ["How O₂ travels", "97% as oxyhaemoglobin, 3% dissolved in plasma"], pyqExampleId: "aa5a3bea-9c7b-4690-8f0f-2de1439c395d" },
          { cells: ["Saturation", "95 to 97% at about 100 mm Hg; 50% at 30 mm Hg"] },
        ],
      },
      pyqExampleId: "3b12bb08-7db1-4598-842e-8b9eb9f9a7ac",
      selfCheckExample: {
        prompt: "A runner's thigh muscle grows warm and acidic. Which way does the curve shift there, and what does the muscle gain?",
        steps: [
          "Heat and extra H⁺ both shift the curve to the right.",
          "A right shift lowers Hb's affinity for oxygen, so more O₂ is released.",
        ],
        answer: "To the right; the muscle receives more oxygen.",
      },
      practiceSet: [
        { prompt: "What percentage saturation of Hb does Balbharati give at a ppO₂ of 30 mm Hg?", answer: "50%" },
        { prompt: "How many oxygen molecules can one haemoglobin molecule carry?", answer: "Four" },
        { prompt: "What compound forms when haemoglobin binds carbon monoxide?", answer: "Carboxyhaemoglobin" },
        { prompt: "What shape is the oxygen dissociation curve?", answer: "Sigmoid (S-shaped)" },
      ],
      traps: [
        {
          title: "Right shift needs a rise",
          body: "The curve moves **right** with an **increase** in H⁺, CO₂, temperature and DPG. A statement with **decrease** in H⁺ and temperature describes a **left** shift.",
        },
        {
          title: "Bohr is about CO₂ and the curve; Haldane is about O₂ releasing CO₂",
          body: "When oxygen binding makes the blood acidic and drives out CO₂, that is the **Haldane** effect. The **Bohr** effect is the curve shifting with ppCO₂. These two are each other's distractor.",
        },
        {
          title: "3% of oxygen, 7% of carbon dioxide",
          body: "Dissolved in plasma: **3% of O₂** and **7% of CO₂**. Ten and three, or three and three, are the wrong pairings.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-co2-transport",
      name: "Carbon dioxide transport and the chloride shift",
      intuition:
        "Carbon dioxide is turned into bicarbonate inside the red cell by a fast enzyme, then pushed out into the plasma. To keep the charges even, chloride walks in. In the lungs the whole thing runs backwards.",
      definition:
        "CO₂ travels in three forms:\n" +
        "- **Dissolved in plasma: 7%**, as carbonic acid.\n" +
        "- **As bicarbonate: 70%.** In the RBC, CO₂ + H₂O forms H₂CO₃ under **carbonic anhydrase**, a **zinc**-containing enzyme found **in RBCs, not in plasma** (so the reaction is fast in RBCs, slow in plasma). H₂CO₃ splits into H⁺ and HCO₃⁻. HCO₃⁻ leaves the RBC and **Cl⁻ enters** to balance the charge: the **chloride shift (Hamburger's phenomenon)**. In plasma HCO₃⁻ joins Na⁺ or K⁺ (NaHCO₃, KHCO₃).\n" +
        "- **As carbaminohaemoglobin: 23%**, CO₂ bound to the amino group of Hb; it breaks down where ppCO₂ is low (the alveoli).\n\n" +
        "**Hb as a buffer:** the H⁺ released is taken up by haemoglobin to form **HHb** (reduced Hb), so the blood pH does not fall.\n\n" +
        "**In the lungs:** where ppO₂ is high and ppCO₂ low, O₂ binds Hb, and H⁺ and HCO₃⁻ recombine under carbonic anhydrase to release CO₂ and water.",
      table: {
        columns: ["Form", "Share of CO₂", "Where"],
        rows: [
          { cells: ["Dissolved", "7%", "Plasma"] },
          { cells: ["Bicarbonate ions", "70%", "Formed in RBCs, carried in plasma"], pyqExampleId: "e8f0c5b7-1dfc-4819-916a-83386e5ae599" },
          { cells: ["Carbaminohaemoglobin", "23%", "RBCs"] },
          { cells: ["Carbonic anhydrase", "Zinc enzyme", "RBCs only"], pyqExampleId: "912071a5-9094-4b3a-a881-5cf9d01b3c27" },
          { cells: ["Chloride shift", "HCO₃⁻ out, Cl⁻ in", "RBC membrane"], pyqExampleId: "6b5059a7-8a5d-49e6-9071-5a59ed1eb303" },
          { cells: ["Hb buffering", "Hb + H⁺ gives HHb", "RBCs"], pyqExampleId: "85b04766-d7c1-4a66-a392-bbd14df2e06a" },
        ],
      },
      pyqExampleId: "78aaeeeb-7189-4463-b211-57c5ffa87505",
      selfCheckExample: {
        prompt: "A drug blocks carbonic anhydrase. Which form of CO₂ transport is hit hardest, and why?",
        steps: [
          "Carbonic anhydrase speeds up CO₂ + H₂O forming H₂CO₃ inside the RBC.",
          "That carbonic acid is the source of bicarbonate, which carries 70% of CO₂.",
        ],
        answer: "Transport as bicarbonate ions, because they come from the reaction the enzyme speeds up.",
      },
      practiceSet: [
        { prompt: "What is the metal in carbonic anhydrase?", answer: "Zinc" },
        { prompt: "What is the other name of the chloride shift?", answer: "Hamburger's phenomenon" },
        { prompt: "What share of CO₂ travels as carbaminohaemoglobin?", answer: "23%" },
        { prompt: "With which ions does bicarbonate combine in the plasma?", answer: "Na⁺ or K⁺ (forming NaHCO₃ or KHCO₃)" },
      ],
      traps: [
        {
          title: "The enzyme is in RBCs, not in plasma or WBCs",
          body: "**Carbonic anhydrase** works **inside RBCs**, so H₂CO₃ forms **fast in RBCs and slow in plasma**. Putting it in leucocytes, or the faster rate in plasma, is the wrong statement.",
        },
        {
          title: "Hb buffers by forming HHb",
          body: "Haemoglobin soaks up H⁺ as **HHb**. HbO₂ and HbCO₂ carry gases; NaHCO₃ is the plasma's bicarbonate, not Hb's buffer.",
        },
      ],
    },
  ],
};
