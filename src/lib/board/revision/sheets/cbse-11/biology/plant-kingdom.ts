import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 3 Plant Kingdom. Groups, pigments, stored food
 * and examples checked against the NCERT text (the book's own wording,
 * trimmed). Class 11 has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Plant Kingdom",
  chapterSlug: "plant-kingdom",
  source: "NCERT Biology (CBSE Class 11), Chapter 3",
  keyPoints: [
    {
      term: "Algae",
      text: "**Chlorophyll-bearing, simple, thalloid, autotrophic** and largely aquatic. Forms range from colonial *Volvox* and filamentous *Ulothrix*, *Spirogyra* to massive **kelps**. Reproduce by **fragmentation** (vegetative), **zoospores** (asexual) and fusion of gametes (sexual).",
    },
    {
      term: "Isogamy, anisogamy, oogamy",
      text: "**Isogamous:** gametes similar in size, flagellated (*Ulothrix*) or non-flagellated (*Spirogyra*). **Anisogamous:** gametes dissimilar in size (*Eudorina*). **Oogamous:** a large non-motile female gamete with a smaller motile male gamete (*Volvox*, *Fucus*).",
    },
    {
      term: "Uses of algae",
      text: "Algae carry out **at least half** of the total CO₂ fixation on earth. *Porphyra*, *Laminaria* and *Sargassum* are among **70 marine algae used as food**. **Algin** (brown) and **carrageen** (red) are hydrocolloids; **agar** from *Gelidium* and *Gracilaria*. *Chlorella* is a protein-rich food supplement, even for space travellers.",
    },
    {
      term: "Chlorophyceae (green algae)",
      text: "Grass green from **chlorophyll a and b**; chloroplasts discoid, cup-shaped, spiral or ribbon-shaped. **Pyrenoids** store protein and starch. Wall: inner **cellulose**, outer **pectose**. Zoospores in zoosporangia. Examples: *Chlamydomonas*, *Volvox*, *Ulothrix*, *Spirogyra*, *Chara*.",
    },
    {
      term: "Phaeophyceae (brown algae)",
      text: "Mostly **marine**; kelps reach **100 metres**. **Chlorophyll a, c**, carotenoids and xanthophyll **fucoxanthin**. Food as **laminarin or mannitol**; wall coated with **algin**. Body: **holdfast, stipe, frond**. Pear-shaped zoospores with **two unequal lateral flagella**. *Ectocarpus*, *Dictyota*, *Laminaria*, *Sargassum*, *Fucus*.",
    },
    {
      term: "Rhodophyceae (red algae)",
      text: "Red pigment **r-phycoerythrin**; mostly marine, in warmer areas, near the surface and at great depths. Food as **floridean starch** (like amylopectin and glycogen). **Non-motile** spores and gametes; oogamous with complex post-fertilisation changes. *Polysiphonia*, *Porphyra*, *Gracilaria*, *Gelidium*.",
    },
    {
      term: "Bryophytes",
      text: "**Amphibians of the plant kingdom:** live on soil but need **water for sexual reproduction**. No true roots, stem or leaves; **rhizoids**. The main body is **haploid**: the **gametophyte**. Antheridium gives **biflagellate antherozoids**; the flask-shaped **archegonium** one egg. The sporophyte is **not free-living**, attached to the gametophyte.",
    },
    {
      term: "Importance of bryophytes",
      text: "*Sphagnum* gives **peat**, used as fuel and as packing material (holds water). Mosses with **lichens** are the **first to colonise rocks**, starting plant succession. Moss mats reduce the impact of rain and **prevent soil erosion**.",
    },
    {
      term: "Liverworts and mosses",
      text: "**Liverworts** (*Marchantia*): dorsiventral thallus; asexual **gemmae** in **gemma cups**; sporophyte of **foot, seta, capsule**. **Mosses:** gametophyte in two stages, **protonema** (from a spore) and the **leafy stage** (from secondary protonema). More elaborate sporophyte and spore dispersal. *Funaria*, *Polytrichum*, *Sphagnum*.",
    },
    {
      term: "Pteridophytes",
      text: "The **first terrestrial plants with vascular tissues** (xylem, phloem). The main body is a **sporophyte** with true root, stem and leaves: **microphylls** (*Selaginella*) or **macrophylls** (ferns). Sporangia on **sporophylls**, sometimes in **strobili** (*Selaginella*, *Equisetum*). Spores give a free-living gametophyte, the **prothallus**.",
    },
    {
      term: "Homospory, heterospory, classes",
      text: "Most are **homosporous** (one kind of spore). *Selaginella* and *Salvinia* are **heterosporous**: **megaspores** and **microspores** give female and male gametophytes, a **precursor to the seed habit**. Classes: Psilopsida (*Psilotum*), Lycopsida (*Selaginella*, *Lycopodium*), Sphenopsida (*Equisetum*), Pteropsida (*Dryopteris*, *Pteris*, *Adiantum*).",
    },
    {
      term: "Gymnosperms",
      text: "**Naked seeds:** ovules not enclosed by an ovary wall, before or after fertilisation. *Sequoia* is one of the **tallest trees**. **Mycorrhiza** in *Pinus*; **coralloid roots** with N₂-fixing cyanobacteria in *Cycas*. Leaves needle-like in conifers (thick cuticle, **sunken stomata**). **Heterosporous**; the reduced male gametophyte is the **pollen grain**.",
    },
    {
      term: "Gymnosperm reproduction",
      text: "Male and female gametophytes have **no free-living existence**: they stay within sporangia on the sporophyte. Megaspore mother cell gives four megaspores; one forms the female gametophyte with **two or more archegonia**. Pollen reaches the ovule in **air currents**; the pollen tube carries male gametes to the archegonia.",
    },
    {
      term: "Angiosperms",
      text: "Pollen grains and ovules develop in **flowers**; **seeds are enclosed in fruits**. Sizes from the smallest ***Wolffia*** to tall *Eucalyptus* (over 100 metres). Two classes: **dicotyledons** and **monocotyledons**.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "Bryophytes: Marchantia, Funaria, Sphagnum (Figure 3.2)",
      labels: ["Marchantia: female and male thallus", "gemma cup", "Funaria: gametophyte and sporophyte", "capsule, seta, foot", "rhizoids"],
    },
    {
      title: "Pteridophytes: Selaginella, Equisetum, fern, Salvinia (Figure 3.3)",
      labels: ["strobilus", "sporophyll", "rhizome", "leaves (fronds) of fern"],
    },
    {
      title: "Gymnosperms: Cycas, Pinus, Ginkgo (Figure 3.4)",
      labels: ["Cycas: unbranched stem, crown of leaves", "Pinus: branched stem, needle leaves", "male and female cones"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Pigments of the three algae swapped",
      body: "**Green:** chlorophyll a, b. **Brown:** chlorophyll a, c and **fucoxanthin**. **Red:** chlorophyll a, d and **r-phycoerythrin**.",
    },
    {
      title: "Stored food swapped",
      body: "**Green:** starch. **Brown:** **mannitol, laminarin**. **Red:** **floridean starch**. Learn Table 3.1 as a grid: pigment, food, wall, flagella, habitat.",
    },
    {
      title: "Dominant generation wrong",
      body: "In **bryophytes** the dominant phase is the haploid **gametophyte**. In **pteridophytes**, gymnosperms and angiosperms it is the diploid **sporophyte**.",
    },
    {
      title: "Heterospory called homospory",
      body: "*Selaginella* and *Salvinia* are **heterosporous** (two kinds of spores); most pteridophytes are homosporous. Heterospory is the precursor to the **seed habit**.",
    },
    {
      title: "Root associations mixed up",
      body: "*Pinus*: **mycorrhiza** (fungus). *Cycas*: **coralloid roots** with **N₂-fixing cyanobacteria**.",
    },
  ],
};

export default sheet;
