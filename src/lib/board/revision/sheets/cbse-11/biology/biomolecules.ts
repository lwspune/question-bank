import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 9 Biomolecules. Checked against the NCERT text
 * (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Biomolecules",
  chapterSlug: "biomolecules",
  source: "NCERT Biology (CBSE Class 11), Chapter 9",
  keyPoints: [
    {
      term: "Chemical analysis",
      text: "Living tissue is ground in **trichloroacetic acid** and filtered: the **acid soluble** filtrate holds small molecules (roughly the cytoplasmic composition); the **acid insoluble** retentate holds macromolecules. Carbon, hydrogen and oxygen are relatively more abundant in living matter; **water** is the most abundant chemical.",
    },
    {
      term: "Amino acids",
      text: "An α-carbon carries a **hydrogen**, a **carboxyl group**, an **amino group** and a variable **R group**; there are **20** types. In solution at different pH the amino acid takes ionisable forms; the form carrying both charges is the **zwitterionic** form.",
    },
    {
      term: "Lipids",
      text: "Fatty acids have a carboxyl group attached to an R group (**palmitic acid** has 16 carbons including the carboxyl carbon). Fatty acids esterified to **glycerol** give mono-, di- and triglycerides, called **fats and oils** by melting point. **Phospholipids** add a phosphorylated organic compound: **lecithin** is one.",
    },
    {
      term: "Nucleosides and nucleotides",
      text: "Nitrogen bases: **adenine, guanine** (substituted **purines**) and **cytosine, uracil, thymine** (substituted **pyrimidines**). Base + sugar = **nucleoside** (adenosine, guanosine). Nucleoside + phosphate = **nucleotide** (adenylic acid, guanylic acid). DNA and RNA consist of nucleotides only.",
    },
    {
      term: "Primary and secondary metabolites",
      text: "**Primary metabolites** (amino acids, sugars) have identifiable functions in normal physiology. **Secondary metabolites** are seen in plants, fungi and microbes: **alkaloids, flavonoids, rubber, essential oils, antibiotics**, coloured pigments, scents, gums, spices. Many are useful to human welfare.",
    },
    {
      term: "Biomacromolecules",
      text: "Micromolecules weigh **less than one thousand dalton**; macromolecules are in the acid insoluble fraction: **proteins, nucleic acids and polysaccharides**. **Lipids** (under 800 Da) fall in the insoluble fraction only because membranes break into vesicles that separate with it.",
    },
    {
      term: "Proteins",
      text: "Linear chains of amino acids linked by **peptide bonds**; a protein is a **heteropolymer**. **Essential amino acids** come from the diet; non-essential ones the body makes. **Collagen** is the most abundant protein in the animal world; **RuBisCO** the most abundant in the whole biosphere.",
    },
    {
      term: "Polysaccharides",
      text: "Long chains of sugars (glycosidic bonds). **Cellulose** is a **homopolymer** of glucose; **starch** stores energy in plants and forms **helical** secondary structures that hold **iodine** (blue colour); **glycogen** is the animal store; **inulin** is a polymer of **fructose**. In a chain the right end is **reducing**, the left **non-reducing**. **Chitin** makes the arthropod exoskeleton.",
    },
    {
      term: "Nucleic acids",
      text: "**Polynucleotides**. A nucleotide has three components: a **heterocyclic nitrogen base**, a **monosaccharide** and a **phosphate**. The sugar is **ribose** (RNA) or **2' deoxyribose** (DNA).",
    },
    {
      term: "Protein structure",
      text: "**Primary:** the sequence of amino acids. **Secondary:** parts of the thread folded as a helix (only **right-handed** helices are seen). **Tertiary:** the chain folded upon itself like a hollow woollen ball, giving the 3-D view. **Quaternary:** the arrangement of subunits; adult **haemoglobin** has **4 subunits** (two α, two β).",
    },
    {
      term: "Enzymes",
      text: "Almost all are **proteins**; nucleic acids that act as enzymes are **ribozymes**. The substrate fits the **active site** (a crevice or pocket). **Carbonic anhydrase** speeds CO2 + H2O to about **600,000 molecules a second**. Enzymes of **thermophilic** organisms keep activity at high temperatures (**thermal stability**).",
    },
    {
      term: "How enzymes act",
      text: "Substrate binds the active site (**ES complex**), passes through a short-lived **transition state** structure, then the product is released and the enzyme is free. **Activation energy** is the energy difference between S and the transition state; enzymes **lower** it, so the rate rises.",
    },
    {
      term: "Factors affecting enzyme activity",
      text: "Each enzyme has an **optimum temperature and pH**. **Low temperature** keeps it temporarily inactive; **high temperature** denatures it. As substrate concentration rises, velocity rises then levels at **Vmax**. A **competitive inhibitor** resembles the substrate: **malonate** inhibits **succinic dehydrogenase**.",
    },
    {
      term: "Classes and co-factors",
      text: "Six classes: **oxidoreductases, transferases, hydrolases, lyases, isomerases, ligases**. The protein part is the **apoenzyme**. Co-factors: **prosthetic groups** (tightly bound, e.g. **haem** in peroxidase, catalase), **co-enzymes** (transient; NAD, NADP contain **niacin**), **metal ions** (**zinc** for carboxypeptidase).",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "Concept of activation energy (Figure 9.4)",
      labels: ["substrate (S)", "product (P)", "transition state", "activation energy without enzyme", "activation energy with enzyme"],
    },
    {
      title: "Effect of pH, temperature and substrate concentration on enzyme activity (Figure 9.5)",
      labels: ["optimum pH (a)", "optimum temperature (b)", "Vmax", "Vmax/2", "Km on the [S] axis (c)"],
    },
    {
      title: "Diagrammatic representation of a portion of glycogen (Figure 9.2)",
      labels: ["glucose units", "branch points", "reducing end", "non-reducing end"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Lipids called macromolecules",
      body: "Lipids are **small** (under 800 Da). They appear in the acid insoluble fraction only because cell **membranes** break into vesicles.",
    },
    {
      title: "Nucleoside and nucleotide swapped",
      body: "**Nucleoside** = base + sugar. **Nucleotide** = base + sugar + **phosphate**.",
    },
    {
      title: "Low temperature destroys enzymes",
      body: "Low temperature only makes an enzyme **temporarily inactive**; **high** temperature **denatures** it.",
    },
    {
      title: "Prosthetic group and co-enzyme",
      body: "A **prosthetic group** (haem) is **tightly bound** to the apoenzyme; a **co-enzyme** (NAD) binds only **transiently** during catalysis.",
    },
    {
      title: "Most abundant protein",
      body: "**Collagen** in the animal world; **RuBisCO** in the whole biosphere.",
    },
  ],
};

export default sheet;
