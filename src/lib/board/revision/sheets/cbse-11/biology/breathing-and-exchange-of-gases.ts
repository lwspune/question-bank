import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 14 Breathing and Exchange of Gases. Checked
 * against the NCERT text (the book's own wording, trimmed). Class 11 has no
 * board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Breathing and Exchange of Gases",
  chapterSlug: "breathing-and-exchange-of-gases",
  source: "NCERT Biology (CBSE Class 11), Chapter 14",
  keyPoints: [
    {
      term: "Respiratory organs in animals",
      text: "Sponges, coelenterates, flatworms: **simple diffusion** over the body surface. **Earthworms:** moist cuticle. **Insects:** **tracheal tubes**. Aquatic arthropods, molluscs and **fishes:** **gills** (branchial). Amphibians, reptiles, birds, mammals: **lungs** (pulmonary); frogs also use moist skin (**cutaneous**).",
    },
    {
      term: "Human respiratory system",
      text: "External nostrils, nasal chamber, **pharynx**, **larynx** (sound box), **trachea**. During swallowing the **epiglottis** covers the glottis. Trachea divides at the **5th thoracic vertebra** into right and left primary bronchi, then secondary, tertiary bronchi, bronchioles. Trachea to initial bronchioles have **incomplete cartilaginous rings**.",
    },
    {
      term: "Lungs and alveoli",
      text: "Terminal bronchioles end in thin, vascularised **alveoli**. Two lungs, covered by a double layered **pleura** with **pleural fluid** (reduces friction). **Conducting part:** nostrils to terminal bronchioles; transports, cleans, humidifies and warms air. **Exchange part:** alveoli and their ducts, the site of diffusion.",
    },
    {
      term: "Steps of respiration",
      text: "(i) **Breathing** (pulmonary ventilation); (ii) diffusion of O2 and CO2 across the **alveolar membrane**; (iii) **transport** of gases by blood; (iv) diffusion between blood and **tissues**; (v) use of O2 by cells for catabolic reactions (**cellular respiration**).",
    },
    {
      term: "Mechanism of breathing",
      text: "The thorax is an **air-tight** chamber. **Inspiration:** **diaphragm** contracts (volume up antero-posteriorly) and **external intercostal** muscles lift ribs and sternum (volume up dorso-ventrally); **intra-pulmonary pressure** falls below atmospheric. **Expiration:** they relax and pressure rises slightly above atmospheric. A healthy human breathes **12-16 times a minute**.",
    },
    {
      term: "Respiratory volumes",
      text: "Measured with a **spirometer**. **Tidal volume (TV)** about **500 mL** (6000 to 8000 mL a minute). **Inspiratory reserve (IRV)** 2500 to 3000 mL. **Expiratory reserve (ERV)** 1000 to 1100 mL. **Residual volume (RV)** 1100 to 1200 mL: air left even after a forcible expiration.",
    },
    {
      term: "Respiratory capacities",
      text: "**Inspiratory capacity** = TV + IRV. **Expiratory capacity** = TV + ERV. **Functional residual capacity** = ERV + RV. **Vital capacity** = ERV + TV + IRV (maximum breathed in after a forced expiration). **Total lung capacity** = RV + ERV + TV + IRV = vital capacity + residual volume.",
    },
    {
      term: "Exchange of gases",
      text: "At the **alveoli** and the **tissues**, by **simple diffusion** down partial pressure gradients (**pO2**, **pCO2**). CO2 is **20-25 times** more soluble than O2. The **diffusion membrane** is three layers (squamous epithelium of alveoli, capillary endothelium, basement substance) and less than a millimetre thick.",
    },
    {
      term: "Transport of oxygen",
      text: "About **97 per cent** by **RBCs**, **3 per cent** dissolved in plasma. O2 binds haemoglobin reversibly as **oxyhaemoglobin**; each haemoglobin carries at most **four O2**. Binding depends on **pO2**; pCO2, H+ and temperature interfere. Every 100 mL of oxygenated blood delivers about **5 mL of O2** to the tissues.",
    },
    {
      term: "Oxygen dissociation curve",
      text: "**Sigmoid** curve of % saturation of haemoglobin against pO2. In the **alveoli** (high pO2, low pCO2, less H+, lower temperature) oxyhaemoglobin **forms**; in the **tissues** (low pO2, high pCO2, high H+, higher temperature) O2 **dissociates**.",
    },
    {
      term: "Transport of carbon dioxide",
      text: "About **20-25 per cent** by RBCs as **carbamino-haemoglobin**, about **70 per cent** as **bicarbonate**, about 7 per cent dissolved in plasma. **Carbonic anhydrase** (very high in RBCs) forms bicarbonate in the tissues and reverses it at the alveoli. Every 100 mL of deoxygenated blood delivers about **4 mL of CO2**.",
    },
    {
      term: "Regulation of respiration",
      text: "**Respiratory rhythm centre** in the **medulla**. **Pneumotaxic centre** in the **pons** moderates it, shortening inspiration. A **chemosensitive area** beside the rhythm centre senses **CO2 and H+**; receptors on the **aortic arch** and **carotid artery** do too. The role of **oxygen** in regulation is quite **insignificant**.",
    },
    {
      term: "Disorders",
      text: "**Asthma:** wheezing from inflammation of bronchi and bronchioles. **Emphysema:** alveolar walls damaged, respiratory surface decreased; a major cause is **cigarette smoking**. **Occupational disorders:** dust in grinding or stone-breaking causes inflammation leading to **fibrosis**; workers should wear protective masks.",
    },
  ],
  formulas: [
    { label: "Vital capacity", latex: "\\text{VC} = \\text{ERV} + \\text{TV} + \\text{IRV}" },
    { label: "Total lung capacity", latex: "\\text{TLC} = \\text{RV} + \\text{ERV} + \\text{TV} + \\text{IRV} = \\text{VC} + \\text{RV}" },
    { label: "Inspiratory and expiratory capacity", latex: "\\text{IC} = \\text{TV} + \\text{IRV} \\qquad \\text{EC} = \\text{TV} + \\text{ERV}" },
    { label: "Functional residual capacity", latex: "\\text{FRC} = \\text{ERV} + \\text{RV}" },
    {
      label: "Bicarbonate formation (carbonic anhydrase)",
      latex: "\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{HCO}_3^- + \\text{H}^+",
    },
  ],
  derivations: [],
  diagrams: [
    {
      title: "Diagrammatic view of human respiratory system (Figure 14.1)",
      labels: ["larynx, epiglottis", "trachea", "bronchus, bronchiole", "alveoli", "pleural membranes, pleural fluid", "diaphragm"],
    },
    {
      title: "Mechanism of breathing: inspiration and expiration (Figure 14.2)",
      labels: ["ribs and sternum raised (inspiration)", "diaphragm contracted (flattened)", "diaphragm relaxed (dome)", "air in, air out"],
    },
    {
      title: "Section of an alveolus with a pulmonary capillary (Figure 14.4)",
      labels: ["alveolar wall (squamous epithelium)", "basement substance", "capillary endothelium", "RBC", "O2 in, CO2 out"],
    },
    {
      title: "Oxygen dissociation curve (Figure 14.5)",
      labels: ["percentage saturation of haemoglobin", "partial pressure of oxygen (mm Hg)", "sigmoid shape"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Vital capacity includes residual volume",
      body: "**VC = ERV + TV + IRV**. Residual volume can never be breathed out, so it is in **TLC**, not VC.",
    },
    {
      title: "Which muscles act in normal inspiration",
      body: "The **diaphragm** and the **external** intercostals contract. Normal expiration is passive: they relax.",
    },
    {
      title: "Main form of CO2 transport",
      body: "About **70 per cent** goes as **bicarbonate**; carbamino-haemoglobin carries only 20-25 per cent.",
    },
    {
      title: "Oxygen drives breathing rate",
      body: "The rhythm responds to **CO2 and H+**; the role of oxygen is **insignificant**.",
    },
    {
      title: "Pneumotaxic centre in the medulla",
      body: "The **rhythm centre** is in the **medulla**; the **pneumotaxic** centre is in the **pons**.",
    },
  ],
};

export default sheet;
