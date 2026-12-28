import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 2 Biological Classification. Kingdoms, groups,
 * examples and the acellular agents checked against the NCERT text (the
 * book's own wording, trimmed). Class 11 has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Biological Classification",
  chapterSlug: "biological-classification",
  source: "NCERT Biology (CBSE Class 11), Chapter 2",
  keyPoints: [
    {
      term: "From two kingdoms to five",
      text: "**Aristotle** first used simple morphological characters (plants: trees, shrubs, herbs). **Linnaeus:** two kingdoms, Plantae and Animalia. **R.H. Whittaker (1969):** five kingdoms, **Monera, Protista, Fungi, Plantae, Animalia**, on **cell structure, body organisation, mode of nutrition, reproduction and phylogenetic relationships**.",
    },
    {
      term: "Kingdom Monera: bacteria",
      text: "Bacteria are the **sole members**; the most abundant micro-organisms, even in hot springs, deserts, snow and deep oceans. Four shapes: **coccus** (spherical), **bacillus** (rod), **vibrium** (comma), **spirillum** (spiral). They show the **most extensive metabolic diversity**; the vast majority are heterotrophs.",
    },
    {
      term: "Archaebacteria",
      text: "Live in the harshest habitats: **halophiles** (extreme salt), **thermoacidophiles** (hot springs), **methanogens** (marshes). A **different cell wall structure** lets them survive. Methanogens in the gut of **cows and buffaloes** produce **methane (biogas)** from their dung.",
    },
    {
      term: "Eubacteria and mycoplasma",
      text: "'True bacteria': a **rigid cell wall** and, if motile, a flagellum. **Cyanobacteria** (blue-green algae) have **chlorophyll a**; some fix nitrogen in **heterocysts** (*Nostoc*, *Anabaena*). Reproduce mainly by **fission**. **Mycoplasma** completely **lack a cell wall**, are the **smallest living cells** and can survive without oxygen.",
    },
    {
      term: "Kingdom Protista",
      text: "All **single-celled eukaryotes**: Chrysophytes, Dinoflagellates, Euglenoids, Slime moulds, Protozoans. Primarily aquatic, with a well defined **nucleus and membrane-bound organelles**; a link between plants, animals and fungi. Reproduce asexually and sexually by **cell fusion and zygote formation**.",
    },
    {
      term: "Chrysophytes and dinoflagellates",
      text: "**Diatoms** and golden algae (desmids): walls are two overlapping shells like a **soap box**, embedded with **silica**; deposits form **diatomaceous earth** (polishing, filtering oils); diatoms are the **chief producers in the oceans**. **Dinoflagellates:** cellulose plates, **two flagella**; red *Gonyaulax* causes **red tides**.",
    },
    {
      term: "Euglenoids and slime moulds",
      text: "**Euglenoids** (*Euglena*): no cell wall but a protein-rich **pellicle**; two flagella; photosynthetic in sunlight, **heterotrophic** without it. **Slime moulds:** saprophytic; form a **plasmodium** that may spread over several feet; in bad conditions, **fruiting bodies** bear resistant spores with true walls.",
    },
    {
      term: "Protozoans",
      text: "All heterotrophs, predators or parasites; primitive relatives of animals. **Amoeboid** (pseudopodia: *Amoeba*, parasitic *Entamoeba*); **flagellated** (*Trypanosoma*, sleeping sickness); **ciliated** (cilia steer food into the **gullet**: *Paramoecium*); **sporozoans** (infectious spore-like stage: *Plasmodium*, malaria).",
    },
    {
      term: "Kingdom Fungi",
      text: "Heterotrophs; filamentous except unicellular **yeast**. Threads are **hyphae**, their network the **mycelium**; **coenocytic** hyphae have multinucleate cytoplasm, others have septae. Walls of **chitin** and polysaccharides. Mostly **saprophytes**; also parasites and symbionts (**lichens** with algae, **mycorrhiza** with roots).",
    },
    {
      term: "Sexual cycle of fungi",
      text: "(i) **Plasmogamy:** fusion of protoplasms of two gametes. (ii) **Karyogamy:** fusion of two nuclei. (iii) **Meiosis** in the zygote gives haploid spores. In ascomycetes and basidiomycetes an intervening **dikaryotic stage (n + n)** occurs: the **dikaryophase**.",
    },
    {
      term: "Four classes of fungi",
      text: "**Phycomycetes:** aseptate coenocytic mycelium; **zygospore** (*Mucor*, *Albugo*). **Ascomycetes** (sac fungi): septate; **conidia** exogenous, **ascospores** in asci in **ascocarps** (*Penicillium*, yeast, *Neurospora*). **Basidiomycetes:** four **basidiospores** on a basidium (*Agaricus*, *Ustilago*, *Puccinia*). **Deuteromycetes:** imperfect fungi, only asexual (*Alternaria*, *Trichoderma*).",
    },
    {
      term: "Plantae and Animalia",
      text: "**Plantae:** eukaryotic, **chlorophyll-containing**, cellulose walls; a few partly heterotrophic (bladderwort, Venus fly trap, parasite *Cuscuta*); life cycle shows **alternation of generation**. **Animalia:** heterotrophic, multicellular, **no cell walls**, **holozoic** nutrition, food stored as **glycogen or fat**.",
    },
    {
      term: "Viruses",
      text: "Non-cellular, with an **inert crystalline structure outside the living cell**; obligate parasites. **Ivanowsky (1892)**: tobacco mosaic agents passed bacteria-proof filters. **Beijerinck (1898)**: *Contagium vivum fluidum*. **Stanley (1935)**: viruses crystallise. RNA or DNA, **never both**; protein coat (**capsid**) of **capsomeres**. Plant viruses: ssRNA; bacteriophages: usually dsDNA.",
    },
    {
      term: "Viroids, prions, lichens",
      text: "**Viroid** (**T.O. Diener, 1971**): free low molecular weight **RNA without a protein coat**; potato spindle tuber disease. **Prions:** abnormally folded **protein**; mad cow disease (**BSE**) and **CJD**. **Lichens:** algae (**phycobiont**) with fungi (**mycobiont**); very good **pollution indicators**.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "Bacteria of different shapes (Figure 2.1)",
      labels: ["cocci", "bacilli", "vibrio", "spirilla", "flagellum", "spore"],
    },
    {
      title: "Protists: dinoflagellate, Euglena, slime mould, Paramoecium (Figure 2.4)",
      labels: ["Euglena: two flagella, pellicle", "Paramoecium: cilia, gullet", "slime mould: fruiting body with spores", "dinoflagellate: two flagella, wall plates"],
    },
    {
      title: "Viruses: Tobacco Mosaic Virus and bacteriophage (Figure 2.6)",
      labels: ["TMV: RNA, capsid", "bacteriophage: head, collar", "sheath", "tail fibres"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Viruses placed in a kingdom",
      body: "Whittaker's five kingdoms do **not** include viruses, viroids, prions or lichens. Viruses are not truly 'living' in the sense of having a cell structure.",
    },
    {
      title: "Viroid and prion confused",
      body: "A **viroid** is free RNA with **no protein coat**. A **prion** is the opposite: an abnormally folded **protein**, with no nucleic acid named.",
    },
    {
      title: "Archaebacteria types mixed up",
      body: "**Halophiles:** salty areas. **Thermoacidophiles:** hot springs. **Methanogens:** marshes and the gut of ruminants, making methane.",
    },
    {
      title: "Wrong spores in ascomycetes",
      body: "Ascomycetes: **conidia** (asexual, exogenous on conidiophores) and **ascospores** (sexual, endogenous in asci). Basidiospores are **exogenous** on a basidium.",
    },
    {
      title: "Mycoplasma given a wall",
      body: "**Mycoplasma** completely lack a cell wall and are the smallest living cells. **Euglenoids** also lack a wall but have a **pellicle**.",
    },
  ],
};

export default sheet;
