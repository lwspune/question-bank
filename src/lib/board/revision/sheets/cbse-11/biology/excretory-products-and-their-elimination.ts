import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 16 Excretory Products and their Elimination.
 * Checked against the NCERT text (the book's own wording, trimmed). Class 11
 * has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Excretory Products and their Elimination",
  chapterSlug: "excretory-products-and-their-elimination",
  source: "NCERT Biology (CBSE Class 11), Chapter 16",
  keyPoints: [
    {
      term: "Nitrogenous wastes",
      text: "**Ammonia** is the most toxic and needs much water; **uric acid** is the least toxic and leaves with minimum water loss. **Ammonotelic:** bony fishes, aquatic amphibians, aquatic insects. **Ureotelic:** mammals, many terrestrial amphibians, marine fishes (urea made in the **liver**). **Uricotelic:** reptiles, birds, land snails, insects (pellet or paste).",
    },
    {
      term: "Excretory structures in animals",
      text: "**Protonephridia (flame cells):** Platyhelminthes (Planaria), some annelids, rotifers, *Amphioxus*; mainly osmoregulation. **Nephridia:** earthworms and other annelids. **Malpighian tubules:** most insects, including cockroaches. **Antennal (green) glands:** crustaceans like prawns.",
    },
    {
      term: "Human excretory system",
      text: "A pair of **kidneys**, a pair of **ureters**, a **urinary bladder**, a **urethra**. Each kidney is **10-12 cm** long, 5-7 cm wide, 2-3 cm thick, weighing 120-170 g. The **hilum** admits ureter, vessels and nerves; inside is the **renal pelvis** with **calyces**. Outer **cortex**, inner **medulla** (medullary pyramids); cortex between pyramids = **columns of Bertini**.",
    },
    {
      term: "Nephron",
      text: "About **one million** per kidney. **Glomerulus** (capillary tuft from the **afferent arteriole**, drained by the **efferent arteriole**) + **Bowman's capsule** = **malpighian body (renal corpuscle)**. Tubule: **PCT**, hairpin **Henle's loop** (descending, ascending limbs), **DCT**, opening into a **collecting duct**. Malpighian corpuscle, PCT and DCT lie in the **cortex**; the loop dips into the medulla.",
    },
    {
      term: "Cortical and juxta medullary nephrons",
      text: "**Cortical nephrons** (the majority): short loop of Henle, only a little into the medulla; **vasa recta absent or highly reduced**. **Juxta medullary nephrons:** very long loop deep into the medulla. The efferent arteriole forms **peritubular capillaries**; one vessel runs beside the loop as the U-shaped **vasa recta**.",
    },
    {
      term: "Glomerular filtration",
      text: "Kidneys filter **1100-1200 mL of blood a minute** (about 1/5 of cardiac output). Three layers: glomerular endothelium, Bowman's capsule epithelium (**podocytes** with **filtration slits**) and a basement membrane. All plasma constituents except **proteins** pass: **ultra filtration**. **GFR** about **125 mL/min**, **180 litres a day**.",
    },
    {
      term: "Reabsorption",
      text: "About **99 per cent** of the filtrate is reabsorbed: only **1 to 1.5 litres** of urine a day. Glucose, amino acids, Na+ are reabsorbed **actively**; nitrogenous wastes **passively**; water passively in the initial segments. **Tubular secretion** of H+, K+ and ammonia keeps ionic and acid-base balance.",
    },
    {
      term: "Functions of the tubules",
      text: "**PCT:** simple cuboidal **brush border** epithelium; nearly all essential nutrients and 70-80 per cent of electrolytes and water reabsorbed; secretes H+ and ammonia, absorbs HCO3-. **Descending limb:** permeable to **water**, almost impermeable to electrolytes. **Ascending limb:** impermeable to water, passes electrolytes out, so the filtrate is **diluted**. **DCT:** conditional reabsorption of Na+ and water.",
    },
    {
      term: "Collecting duct",
      text: "Runs from the cortex to the inner medulla. Large amounts of **water** can be reabsorbed here to make **concentrated urine**. It lets small amounts of **urea** into the medullary interstitium to keep up osmolarity, and secretes H+ and K+ for pH and ionic balance.",
    },
    {
      term: "Counter current mechanism",
      text: "Flow in the two limbs of **Henle's loop**, and in the two limbs of the **vasa recta**, runs in opposite directions. NaCl from the ascending limb and urea build an osmolarity gradient from **300 mOsmolL-1** in the cortex to about **1200 mOsmolL-1** in the inner medulla. Water leaves the collecting duct into it: urine nearly **four times** as concentrated as the filtrate.",
    },
    {
      term: "Regulation by ADH and JGA",
      text: "Fluid loss activates **osmoreceptors**; the hypothalamus releases **ADH (vasopressin)** from the **neurohypophysis**, which increases water reabsorption and prevents **diuresis**. A fall in GFR makes **JG cells** release **renin**: angiotensinogen to **angiotensin I** to **angiotensin II**, a vasoconstrictor that raises GFR and makes the adrenal cortex release **aldosterone** (Na+ and water reabsorption).",
    },
    {
      term: "ANF and micturition",
      text: "More blood flow to the atria releases **Atrial Natriuretic Factor (ANF)**: vasodilation, lower blood pressure, a **check on the renin-angiotensin** mechanism. **Micturition:** stretch receptors in the bladder signal the CNS; the **micturition reflex** contracts the bladder and relaxes the urethral sphincter. Urine is slightly **acidic (pH 6.0)**; 25-30 g urea a day.",
    },
    {
      term: "Other excretory organs",
      text: "**Lungs:** about 200 mL CO2 a minute and water. **Liver:** bile with **bilirubin, biliverdin**, cholesterol, degraded steroid hormones, vitamins, drugs. **Skin:** **sweat** (NaCl, some urea, lactic acid; mainly cooling) and **sebum** from sebaceous glands (sterols, hydrocarbons, waxes).",
    },
    {
      term: "Disorders",
      text: "**Uremia:** urea builds up in blood; may lead to kidney failure; treated by **haemodialysis** (artificial kidney; **heparin** added, **anti-heparin** before return). **Kidney transplantation** is the ultimate remedy, preferably from a close relative. **Renal calculi:** stones of crystallised salts (oxalates). **Glomerulonephritis:** inflammation of glomeruli. **Glycosuria, ketonuria** indicate diabetes mellitus.",
    },
  ],
  formulas: [
    {
      label: "Filtrate per day",
      latex: "\\text{GFR} \\approx 125\\ \\text{mL min}^{-1} \\;\\Rightarrow\\; 125 \\times 60 \\times 24\\ \\text{mL} \\approx 180\\ \\text{L day}^{-1}",
    },
    {
      label: "Renin-angiotensin pathway",
      latex: "\\text{Angiotensinogen} \\xrightarrow{\\text{renin}} \\text{Angiotensin I} \\rightarrow \\text{Angiotensin II}",
    },
  ],
  derivations: [
    {
      title: "Explain how urine is formed",
      steps: [
        "**Glomerular filtration:** blood is ultra-filtered through endothelium, basement membrane and podocytes; GFR about 125 mL/min.",
        "**Reabsorption:** about 99 per cent of the filtrate returns to blood: glucose, amino acids, Na+ actively in the **PCT**; water passively.",
        "**Secretion:** tubules secrete H+, K+ and ammonia to keep ionic and acid-base balance.",
        "**Concentration:** the counter current mechanism of Henle's loop and vasa recta lets the **collecting duct** reabsorb water, giving hypertonic urine.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Longitudinal section (diagrammatic) of kidney (Figure 16.2)",
      labels: ["cortex", "medulla (medullary pyramid)", "column of Bertini", "calyx, renal pelvis", "ureter", "renal artery and vein at the hilum"],
    },
    {
      title: "A nephron showing blood vessels, duct and tubule (Figure 16.3)",
      labels: ["afferent and efferent arteriole", "glomerulus, Bowman's capsule", "PCT", "Henle's loop", "DCT", "collecting duct, peritubular capillaries"],
    },
    {
      title: "Reabsorption and secretion at different parts of the nephron (Figure 16.5)",
      labels: ["PCT: glucose, amino acids, Na+, water in", "descending limb: water out", "ascending limb: NaCl out", "DCT: Na+, water; H+ and K+ secreted", "collecting duct: water, urea"],
    },
    {
      title: "Nephron and vasa recta showing counter current mechanism (Figure 16.6)",
      labels: ["Henle's loop limbs (opposite flow)", "vasa recta", "300 mOsmolL-1 in cortex", "1200 mOsmolL-1 in inner medulla", "collecting duct"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Which limb is permeable to water",
      body: "**Descending** limb: permeable to water. **Ascending** limb: impermeable to water, passes NaCl out.",
    },
    {
      title: "ADH causes diuresis",
      body: "**ADH** increases water reabsorption and **prevents** diuresis. Less ADH, as when body fluid volume rises, means more dilute urine.",
    },
    {
      title: "Vasa recta in cortical nephrons",
      body: "Vasa recta is **absent or highly reduced** in cortical nephrons; it is well developed in **juxta medullary** nephrons.",
    },
    {
      title: "ANF and renin act together",
      body: "They **oppose** each other: renin-angiotensin **raises** blood pressure, ANF **lowers** it.",
    },
    {
      title: "Proteins in the filtrate",
      body: "Ultra filtration passes almost everything in plasma **except proteins**.",
    },
  ],
};

export default sheet;
