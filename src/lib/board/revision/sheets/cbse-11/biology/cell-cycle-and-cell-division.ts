import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 10 Cell Cycle and Cell Division. Checked against
 * the NCERT text (the book's own wording, trimmed). Class 11 has no board
 * papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Cell Cycle and Cell Division",
  chapterSlug: "cell-cycle-and-cell-division",
  source: "NCERT Biology (CBSE Class 11), Chapter 10",
  keyPoints: [
    {
      term: "Cell cycle",
      text: "The sequence of events by which a cell duplicates its genome, synthesises other constituents and divides into two. A human cell in culture divides about every **24 hours**; **yeast** takes only about **90 minutes**. Two phases: **interphase** (preparation, more than **95%** of the cycle) and **M phase** (division).",
    },
    {
      term: "Interphase",
      text: "**G1:** the cell grows and is metabolically active, but its DNA does not replicate. **S (synthesis):** DNA replication; DNA per cell doubles from **2C to 4C**, but the **chromosome number does not change** (2n stays 2n); in animal cells the **centriole duplicates**. **G2:** proteins made for mitosis, growth continues.",
    },
    {
      term: "Quiescent stage (G0)",
      text: "Cells that do not divide further exit G1 into an inactive **quiescent stage (G0)**. They remain metabolically active but no longer proliferate unless called on. In animals mitosis is seen only in **diploid** somatic cells (exception: **male honey bees**); plants show mitosis in both haploid and diploid cells.",
    },
    {
      term: "M phase",
      text: "**Karyokinesis** (nuclear division) followed by **cytokinesis** (division of cytoplasm). Mitosis is an **equational division**: parent and daughter cells have the same chromosome number. It has four stages: prophase, metaphase, anaphase, telophase.",
    },
    {
      term: "Prophase",
      text: "Follows S and G2. **Chromatin condensation** makes chromosomes visible, each of two chromatids joined at the centromere. Centrosomes move to opposite poles and radiate **asters**; with spindle fibres they form the **mitotic apparatus**. By the end the **golgi, ER, nucleolus and nuclear envelope** are not seen.",
    },
    {
      term: "Metaphase",
      text: "Nuclear envelope gone; chromosomes most condensed, so **morphology is best studied** here. **Kinetochores** (discs on the centromeres) are attachment sites for **spindle fibres**. Chromosomes align on the **metaphase plate**, one chromatid tied to each pole.",
    },
    {
      term: "Anaphase and telophase",
      text: "**Anaphase:** **centromeres split** and the chromatids (now daughter chromosomes) move to opposite poles, centromere leading, arms trailing. **Telophase:** chromosomes reach the poles and **decondense**, the **nuclear envelope** forms around each set, and **nucleolus, golgi and ER reform**.",
    },
    {
      term: "Cytokinesis",
      text: "**Animal cell:** a **furrow** in the plasma membrane deepens and divides the cytoplasm. **Plant cell:** wall formation starts in the centre as a **cell plate** (the future **middle lamella**) and grows outward. If karyokinesis is not followed by cytokinesis, a multinucleate **syncytium** forms (**liquid endosperm in coconut**).",
    },
    {
      term: "Significance of mitosis",
      text: "Produces **diploid** daughter cells with **identical** genetic complement. Growth of multicellular organisms; restores the **nucleo-cytoplasmic ratio**; **cell repair** (epidermis, gut lining, blood cells). Divisions in **meristems** (apical and lateral cambium) keep plants growing throughout life.",
    },
    {
      term: "Meiosis",
      text: "Reduces chromosome number by half, giving **haploid** gametes; **fertilisation** restores the diploid phase. Two nuclear and cell divisions (meiosis I and II) but only **one DNA replication**; homologous chromosomes **pair** and **recombine**. Four haploid cells form at the end of meiosis II.",
    },
    {
      term: "Prophase I (five stages)",
      text: "**Leptotene:** chromosomes become visible. **Zygotene:** homologues pair (**synapsis**) with a **synaptonemal complex**; a pair is a **bivalent** or **tetrad**. **Pachytene:** **recombination nodules**; **crossing over** between **non-sister chromatids**. **Diplotene:** synaptonemal complex dissolves, **chiasmata** seen (months or years in some oocytes). **Diakinesis:** **terminalisation** of chiasmata.",
    },
    {
      term: "Rest of meiosis I",
      text: "**Metaphase I:** bivalents align on the equatorial plate. **Anaphase I:** **homologous chromosomes separate**, sister chromatids stay joined at their centromeres. **Telophase I:** nuclear membrane and nucleolus reappear; cytokinesis gives a **dyad** of cells. **Interkinesis** is short with **no DNA replication**.",
    },
    {
      term: "Meiosis II",
      text: "Like mitosis. **Prophase II** starts right after cytokinesis. **Metaphase II:** chromosomes at the equator, kinetochores attached from both poles. **Anaphase II:** **centromeres split** and sister chromatids move apart. **Telophase II:** nuclear envelopes form; cytokinesis gives a **tetrad** of four haploid cells.",
    },
    {
      term: "Significance of meiosis",
      text: "**Conserves the chromosome number** of each species across generations in sexually reproducing organisms, even though it halves it in gametes. It also increases **genetic variability** from one generation to the next, which is important for evolution.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "A diagrammatic view of a cell cycle (Figure 10.1)",
      labels: ["G1 phase", "S phase", "G2 phase", "M phase (mitosis + cytokinesis)", "interphase"],
    },
    {
      title: "Stages of mitosis (Figure 10.2)",
      labels: ["prophase (condensing chromosomes)", "metaphase (metaphase plate)", "anaphase (chromatids to poles)", "telophase (nuclear envelope reforms)", "spindle fibres, centrioles"],
    },
    {
      title: "Stages of Meiosis I (Figure 10.3)",
      labels: ["bivalents at equator (metaphase I)", "homologues separate (anaphase I)", "dyad of cells (telophase I)"],
    },
    {
      title: "Stages of Meiosis II (Figure 10.4)",
      labels: ["chromosomes at equator (metaphase II)", "sister chromatids separate (anaphase II)", "four haploid cells (telophase II)"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Chromosome number doubles in S phase",
      body: "Only the **DNA** doubles (**2C to 4C**). The **chromosome number stays 2n**: each chromosome now has two chromatids.",
    },
    {
      title: "What separates in anaphase I",
      body: "In **anaphase I** the **homologous chromosomes** separate; in **anaphase II** (and in mitosis) the **sister chromatids** separate.",
    },
    {
      title: "Crossing over between sister chromatids",
      body: "Crossing over is between **non-sister chromatids** of homologous chromosomes, in **pachytene**.",
    },
    {
      title: "Order of prophase I",
      body: "**L**eptotene, **Z**ygotene, **P**achytene, **D**iplotene, **D**iakinesis. Synapsis in zygotene, chiasmata seen in diplotene, terminalisation in diakinesis.",
    },
    {
      title: "Cell plate grows inward",
      body: "In plants the **cell plate** forms in the **centre** and grows **outward** to the walls; the **furrow** of animal cells moves inward.",
    },
  ],
};

export default sheet;
