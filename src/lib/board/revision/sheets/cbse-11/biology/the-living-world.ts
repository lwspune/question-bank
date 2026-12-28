import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 1 The Living World. Definitions, rules of
 * naming and the hierarchy checked against the NCERT text (the book's own
 * wording, trimmed). Class 11 has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "The Living World",
  chapterSlug: "the-living-world",
  source: "NCERT Biology (CBSE Class 11), Chapter 1",
  keyPoints: [
    {
      term: "Nomenclature and identification",
      text: "**Nomenclature:** standardising the naming of living organisms so that one organism has the **same name all over the world**. It is possible only when the organism is described correctly: knowing which organism the name is attached to is **identification**.",
    },
    {
      term: "Codes of naming",
      text: "Plant names follow the **International Code for Botanical Nomenclature (ICBN)**; animal names follow the **International Code of Zoological Nomenclature (ICZN)**. The codes make sure each organism has one name and the name is recognised the world over.",
    },
    {
      term: "Binomial nomenclature",
      text: "Each name has **two components**: the **generic name** and the **specific epithet**. Given by **Carolus Linnaeus**. Example: *Mangifera indica* (mango); *Homo sapiens* (human being).",
    },
    {
      term: "Rules of binomial naming",
      text: "Names are in **Latin** (or Latinised) and printed in **italics**; handwritten, each word is **underlined separately**. The genus starts with a **capital** letter, the specific epithet with a **small** letter. The author's name comes at the end, abbreviated: *Mangifera indica* **Linn.**",
    },
    {
      term: "Classification and taxonomy",
      text: "**Classification:** grouping anything into convenient categories based on easily observable characters. **Characterisation, identification, classification and nomenclature** are the processes basic to **taxonomy**. External and internal structure, cell structure, development and ecology form the basis of modern taxonomy.",
    },
    {
      term: "Systematics",
      text: "The study of the kinds and diversity of organisms **and the relationships among them**. From Latin **systema** (systematic arrangement); Linnaeus titled his work ***Systema Naturae***. Its scope now includes identification, nomenclature and classification, and it takes **evolutionary relationships** into account.",
    },
    {
      term: "Taxonomic category and hierarchy",
      text: "Classification is a **hierarchy of steps**, each a **rank or category**; all categories together form the **taxonomic hierarchy**. Each category, a unit of classification, is a **taxon** (plural taxa). Example: insects share three pairs of jointed legs, so they form a recognisable taxon.",
    },
    {
      term: "Species",
      text: "A group of individual organisms with **fundamental similarities**, distinct from closely related species by morphological differences. It is the **lowest category**. In *Panthera leo*, *leo* is the specific epithet.",
    },
    {
      term: "Genus and family",
      text: "**Genus:** a group of related species with more characters in common: potato and brinjal are both *Solanum*; lion, leopard and tiger are all *Panthera*. **Family:** a group of related genera, on **vegetative and reproductive** features: *Solanum*, *Petunia* and *Datura* are in **Solanaceae**; *Panthera* and *Felis* in **Felidae**.",
    },
    {
      term: "Order, class, phylum, kingdom",
      text: "**Order:** families with a few similar characters (Polymoniales; Carnivora). **Class:** related orders (Primata and Carnivora in **Mammalia**). **Phylum:** classes sharing a **notochord and dorsal hollow neural system** form **Chordata**; in plants the category is **Division**. **Kingdom** is the highest: Animalia, Plantae.",
    },
    {
      term: "Going up the hierarchy",
      text: "From species to kingdom the **number of common characteristics decreases**. The lower the taxon, the more characters its members share; the higher the category, the harder it is to judge its relationship to other taxa at the same level.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "Taxonomic categories in ascending order (Figure 1.1)",
      labels: ["Species (lowest)", "Genus", "Family", "Order", "Class", "Phylum or Division", "Kingdom (highest)", "common characters decrease upwards"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Capital letters in the wrong word",
      body: "Only the **genus** takes a capital: *Mangifera indica*, never *Mangifera Indica*. Underline the two words **separately** when you handwrite them.",
    },
    {
      title: "Taxonomy and systematics treated as the same",
      body: "**Taxonomy** is characterising, identifying, naming and classifying. **Systematics** adds the **relationships** between organisms, including evolutionary ones.",
    },
    {
      title: "Wrong order of categories",
      body: "Write it in order: **species, genus, family, order, class, phylum (division for plants), kingdom**. Species is the lowest and kingdom the highest.",
    },
    {
      title: "Hierarchy from Table 1.1 muddled",
      body: "Man: *Homo*, Hominidae, Primata, Mammalia, Chordata. Housefly: *Musca*, Muscidae, Diptera, Insecta, Arthropoda. Wheat: *Triticum*, Poaceae, Poales, Monocotyledonae, Angiospermae.",
    },
  ],
};

export default sheet;
