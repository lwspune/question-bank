import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 8 Cell: The Unit of Life. Checked against the
 * NCERT text (the book's own wording, trimmed). Class 11 has no board papers,
 * so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Cell: The Unit of Life",
  chapterSlug: "cell-the-unit-of-life",
  source: "NCERT Biology (CBSE Class 11), Chapter 8",
  keyPoints: [
    {
      term: "Cell theory",
      text: "**Schleiden** (1838, plants) and **Schwann** (1839, animals) together formulated the cell theory. **Rudolf Virchow** (1855) added that new cells form from pre-existing cells (***Omnis cellula-e cellula***). Final form: all living organisms are made of cells and products of cells; all cells arise from pre-existing cells.",
    },
    {
      term: "Prokaryotic and eukaryotic cells",
      text: "Eukaryotic cells have a membrane-bound **nucleus** and organelles (ER, golgi complex, lysosomes, mitochondria, microbodies, vacuoles). Prokaryotes (bacteria, blue-green algae, **mycoplasma**, PPLO) lack membrane-bound organelles except **ribosomes**. **Mycoplasmas** are the smallest cells, only **0.3 µm** long.",
    },
    {
      term: "Prokaryotic cell",
      text: "Genetic material is naked, not enveloped by a nuclear membrane. Small circular DNA outside the genomic DNA = **plasmids**, giving unique traits such as antibiotic resistance. **Mesosome:** extension of the plasma membrane (vesicles, tubules, lamellae). Reserve food is stored as **inclusion bodies** (phosphate, cyanophycean, glycogen granules).",
    },
    {
      term: "Cell envelope",
      text: "Three layers: the outermost **glycocalyx**, then the **cell wall**, then the **plasma membrane**. Bacteria that take up the stain developed by Gram are **Gram positive**; the others are **Gram negative**. **Pili:** elongated tubular protein structures; **fimbriae:** small bristle-like fibres for attachment.",
    },
    {
      term: "Ribosomes",
      text: "Prokaryotic ribosomes are **70S** (subunits **50S and 30S**), about 15 nm by 20 nm. Eukaryotic ribosomes are **80S** (subunits **60S and 40S**). Several ribosomes on one mRNA form a **polysome**, which translates the mRNA into proteins. Ribosomes have no membrane.",
    },
    {
      term: "Cell membrane",
      text: "**Fluid mosaic model** by **Singer and Nicolson (1972)**: a quasi-fluid lipid bilayer with proteins (peripheral and integral). Lipids have polar heads outward and hydrophobic tails inward. The erythrocyte membrane is about **52 per cent protein and 40 per cent lipid**. Fluidity allows growth, secretion, division and transport.",
    },
    {
      term: "Transport across membranes",
      text: "**Passive transport** needs no energy: simple diffusion along the concentration gradient; water moving by diffusion is **osmosis**. Polar molecules need a **carrier protein**. **Active transport** uses **ATP** to move ions against the gradient (the Na+/K+ pump).",
    },
    {
      term: "Cell wall",
      text: "Algae: **cellulose, galactans, mannans** and minerals like calcium carbonate. Other plants: **cellulose, hemicellulose, pectins** and proteins. Young cells have the primary wall; the secondary wall forms inside it. **Middle lamella**, mainly **calcium pectate**, glues neighbouring cells; **plasmodesmata** connect their cytoplasm.",
    },
    {
      term: "Endomembrane system",
      text: "**ER, golgi complex, lysosomes and vacuoles** (mitochondria, chloroplasts and peroxisomes are not part of it). **RER** carries ribosomes: protein synthesis and secretion. **SER** is the major site of **lipid** synthesis; in animals it makes steroidal hormones. Golgi (**Camillo Golgi**, 1898): **cis** (forming) and **trans** (maturing) faces; site of glycoprotein and glycolipid formation.",
    },
    {
      term: "Lysosomes and vacuoles",
      text: "**Lysosomes** form by packaging in the golgi; they are rich in **hydrolytic enzymes** (lipases, proteases, carbohydrases) active at **acidic pH**. The **vacuole** is bound by a single membrane, the **tonoplast**; in plants it can occupy up to 90 per cent of the cell. Amoeba has a **contractile vacuole** for excretion.",
    },
    {
      term: "Mitochondria",
      text: "**Double membrane**; the inner membrane forms **cristae** that increase surface area; the inner compartment is the **matrix**. Sites of **aerobic respiration**: **power houses** of the cell, making ATP. The matrix has a single **circular DNA**, a few RNA molecules and **70S ribosomes**. They divide by fission.",
    },
    {
      term: "Plastids",
      text: "**Chloroplasts** (chlorophyll), **chromoplasts** (carotenoids) and **leucoplasts** (colourless storage: **amyloplasts** starch, **elaioplasts** oils and fats, **aleuroplasts** proteins). Chloroplast: double membrane; **stroma** with **thylakoids** stacked as **grana**, joined by **stroma lamellae**; chlorophyll in thylakoids; 70S ribosomes and circular DNA.",
    },
    {
      term: "Cytoskeleton, cilia and centrosome",
      text: "**Cytoskeleton:** microtubules, microfilaments, intermediate filaments. Cilia and flagella: core **axoneme** with **9+2** microtubules (nine peripheral doublets, a central pair), arising from **basal bodies**. **Centrosome:** two **centrioles** lying perpendicular, each like a **cartwheel**; they form basal bodies and spindle fibres in animal cells.",
    },
    {
      term: "Nucleus and microbodies",
      text: "First described by **Robert Brown** (1831). **Nuclear envelope:** two membranes with a **perinuclear space** and **nuclear pores**. Nucleoplasm has **nucleolus** (rRNA synthesis) and **chromatin**. Chromosomes by centromere: **metacentric** (middle), **sub-metacentric**, **acrocentric** (near the end), **telocentric** (terminal). **Microbodies:** enzyme vesicles in plant and animal cells.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "Diagram showing a plant cell and an animal cell (Figure 8.3)",
      labels: ["cell wall, plasma membrane", "nucleus, nucleolus", "mitochondrion", "chloroplast, vacuole (plant)", "centriole, lysosome (animal)", "golgi apparatus, ER"],
    },
    {
      title: "Fluid mosaic model of plasma membrane (Figure 8.4)",
      labels: ["phospholipid bilayer", "integral protein", "peripheral protein", "cholesterol", "sugar"],
    },
    {
      title: "Structure of mitochondrion (longitudinal section) (Figure 8.7)",
      labels: ["outer membrane", "inner membrane", "cristae", "matrix", "inter-membrane space"],
    },
    {
      title: "Sectional view of chloroplast (Figure 8.8)",
      labels: ["outer and inner membrane", "stroma", "granum (thylakoids)", "stroma lamella", "ribosomes, DNA"],
    },
    {
      title: "Section of cilia or flagella showing the 9+2 arrangement (Figure 8.10)",
      labels: ["plasma membrane", "peripheral doublet microtubules", "central microtubules", "radial spoke", "central sheath"],
    },
    {
      title: "Types of chromosomes based on the position of centromere (Figure 8.13)",
      labels: ["metacentric", "sub-metacentric", "acrocentric", "telocentric"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Ribosome subunits added up",
      body: "**80S** splits into **60S + 40S**, and **70S** into **50S + 30S**. S units (sedimentation) do not add.",
    },
    {
      title: "Mitochondria and chloroplasts in the endomembrane system",
      body: "The endomembrane system is **ER, golgi, lysosomes and vacuoles** only. Mitochondria, chloroplasts and peroxisomes work on their own.",
    },
    {
      title: "Which ER makes lipids",
      body: "**RER** (with ribosomes) makes proteins; **SER** is the major site of **lipid** and steroid hormone synthesis.",
    },
    {
      title: "Cell theory credited only to Schleiden and Schwann",
      body: "They formulated it, but **Virchow** gave it its final shape: new cells arise from **pre-existing cells**.",
    },
    {
      title: "Acrocentric and telocentric mixed up",
      body: "**Acrocentric:** centromere **close to the end** (one very short arm). **Telocentric:** centromere **at the end**.",
    },
  ],
};

export default sheet;
