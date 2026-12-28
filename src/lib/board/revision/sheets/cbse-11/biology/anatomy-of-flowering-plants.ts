import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 6 Anatomy of Flowering Plants (rationalised:
 * tissue systems and the anatomy of dicot and monocot organs). Checked against
 * the NCERT text (the book's own wording, trimmed). Class 11 has no board
 * papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Anatomy of Flowering Plants",
  chapterSlug: "anatomy-of-flowering-plants",
  source: "NCERT Biology (CBSE Class 11), Chapter 6",
  keyPoints: [
    {
      term: "Three tissue systems",
      text: "On the basis of structure and location: the **epidermal** tissue system, the **ground (fundamental)** tissue system and the **vascular (conducting)** tissue system.",
    },
    {
      term: "Epidermis and cuticle",
      text: "The outermost layer of the primary plant body: elongated, compactly arranged, usually **single-layered** parenchyma cells with a large vacuole. Often covered by a waxy **cuticle** that prevents water loss; the **cuticle is absent in roots**.",
    },
    {
      term: "Stomata",
      text: "Regulate **transpiration and gaseous exchange**. Each stoma has two **bean-shaped guard cells** around the pore; in **grasses** they are **dumb-bell shaped**. Specialised neighbouring cells are **subsidiary cells**. Pore, guard cells and subsidiary cells together form the **stomatal apparatus**.",
    },
    {
      term: "Root hairs and trichomes",
      text: "**Root hairs:** unicellular elongations of epidermal cells that absorb water and minerals. **Trichomes:** hairs on the stem, usually multicellular, branched or unbranched, soft or stiff, even secretory; they help **prevent water loss** due to transpiration.",
    },
    {
      term: "Ground tissue",
      text: "All tissues **except epidermis and vascular bundles**: parenchyma, collenchyma, sclerenchyma. Parenchyma lies in cortex, pericycle, pith and medullary rays. In leaves the ground tissue is thin-walled, chloroplast-containing **mesophyll**.",
    },
    {
      term: "Vascular bundles",
      text: "**Open:** cambium between phloem and xylem, so secondary tissues can form (dicot stems). **Closed:** no cambium (monocots). **Radial:** xylem and phloem on **different radii** (roots). **Conjoint:** on the **same radius**, phloem usually on the outer side.",
    },
    {
      term: "Dicot root",
      text: "**Epiblema** with root hairs; cortex of parenchyma; **endodermis** of barrel-shaped cells with **suberin** as **casparian strips**; **pericycle** (lateral roots and vascular cambium start here); pith small. **Two to four** xylem and phloem patches; **conjunctive tissue** between them. Pericycle, bundles and pith form the **stele**.",
    },
    {
      term: "Monocot root",
      text: "Like the dicot root (epidermis, cortex, endodermis, pericycle, bundles, pith) but usually **more than six (polyarch)** xylem bundles and a **large, well developed pith**. Monocot roots do **not** undergo secondary growth.",
    },
    {
      term: "Dicot stem",
      text: "Epidermis with cuticle; cortex: **collenchymatous hypodermis**, parenchyma, and **endodermis** rich in starch (**starch sheath**); pericycle as **semi-lunar sclerenchyma** patches above the phloem; **medullary rays**. Bundles in a **ring**, **conjoint, open, endarch**; large pith.",
    },
    {
      term: "Monocot stem",
      text: "**Sclerenchymatous hypodermis**; many **scattered** vascular bundles, each with a **sclerenchymatous bundle sheath**; large parenchymatous ground tissue. Bundles **conjoint and closed**; peripheral ones smaller. **Phloem parenchyma absent**; **water-containing cavities** in the bundles.",
    },
    {
      term: "Dorsiventral (dicot) leaf",
      text: "Epidermis with cuticle; the **abaxial (lower)** epidermis has more stomata. **Mesophyll:** **palisade parenchyma** (elongated, vertical, parallel) on the adaxial side and loose **spongy parenchyma** with air spaces below. Bundles in veins and midrib, each in **bundle sheath** cells; sizes vary with reticulate venation.",
    },
    {
      term: "Isobilateral (monocot) leaf",
      text: "Stomata on **both surfaces**; mesophyll **not differentiated** into palisade and spongy. Bundles of **near similar sizes** (parallel venation). In grasses, **bulliform cells** along veins: turgid, the leaf is open; flaccid in water stress, the leaf **curls inwards** to cut water loss.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "T.S. of dicot and monocot root (Figure 6.3)",
      labels: ["epiblema with root hair", "cortex", "endodermis", "pericycle", "protoxylem and metaxylem", "phloem", "pith (large in monocot)"],
    },
    {
      title: "T.S. of dicot and monocot stem (Figure 6.4)",
      labels: ["epidermis with cuticle", "hypodermis", "endodermis (starch sheath)", "vascular bundles: ring or scattered", "bundle sheath", "medullary rays, pith"],
    },
    {
      title: "T.S. of dorsiventral and isobilateral leaf (Figure 6.5)",
      labels: ["adaxial and abaxial epidermis", "palisade mesophyll", "spongy mesophyll", "stoma, sub-stomatal cavity", "xylem, phloem, bundle sheath", "bulliform cells (grass)"],
    },
    {
      title: "Types of vascular bundles (Figure 6.2)",
      labels: ["radial", "conjoint closed", "conjoint open", "cambium between xylem and phloem"],
    },
    {
      title: "Stomata (Figure 6.1)",
      labels: ["bean-shaped guard cells", "dumb-bell shaped guard cells", "stomatal pore", "subsidiary cells", "epidermal cells"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Open and closed bundles reversed",
      body: "**Open** bundles have **cambium** (dicot stem) and can make secondary tissue. **Closed** bundles have none (monocot stem).",
    },
    {
      title: "Endodermis wrongly described",
      body: "Root endodermis: barrel-shaped cells, **no intercellular spaces**, **casparian strips of suberin** on tangential and radial walls. In the dicot stem it is the **starch sheath**.",
    },
    {
      title: "Dicot and monocot root confused",
      body: "**Dicot root:** two to four xylem patches, small pith, secondary growth. **Monocot root:** **polyarch** (more than six), **large pith**, no secondary growth.",
    },
    {
      title: "Isobilateral leaf given palisade",
      body: "An isobilateral leaf has stomata on **both** surfaces and **undifferentiated** mesophyll. Palisade and spongy layers belong to the **dorsiventral** leaf.",
    },
  ],
};

export default sheet;
