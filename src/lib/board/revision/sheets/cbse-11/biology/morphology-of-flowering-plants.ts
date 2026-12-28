import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 5 Morphology of Flowering Plants. Terms,
 * examples and the Solanaceae description checked against the NCERT text
 * (the book's own wording, trimmed). Class 11 has no board papers, so no most
 * asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Morphology of Flowering Plants",
  chapterSlug: "morphology-of-flowering-plants",
  source: "NCERT Biology (CBSE Class 11), Chapter 5",
  keyPoints: [
    {
      term: "Root systems",
      text: "**Tap root:** the radicle elongates into a primary root with lateral roots, in most dicots (**mustard**). **Fibrous:** many roots from the base of the stem, in monocots (**wheat**). **Adventitious:** roots from parts other than the radicle (grass, *Monstera*, banyan). Roots absorb water and minerals, anchor, store food and make growth regulators.",
    },
    {
      term: "Regions of the root tip",
      text: "**Root cap:** a thimble-like cover protecting the tender apex. **Meristematic region:** small, thin-walled cells dividing repeatedly. **Region of elongation:** cells lengthen. **Region of maturation:** cells differentiate; some epidermal cells form **root hairs** that absorb water and minerals.",
    },
    {
      term: "Stem",
      text: "The **ascending part** of the axis, from the **plumule**. It bears **nodes** (where leaves are born) and **internodes**, with terminal or axillary buds. It spreads out leaves, flowers and fruits and conducts water, minerals and photosynthates; some stems store food, support, protect or propagate.",
    },
    {
      term: "Leaf",
      text: "A lateral, flattened structure at the node, with a **bud in its axil**; leaves arise in **acropetal order**. Parts: **leaf base** (may bear **stipules**; a sheath in monocots; swollen **pulvinus** in some legumes), **petiole**, **lamina**. Venation: **reticulate** (dicots) or **parallel** (monocots).",
    },
    {
      term: "Simple and compound leaves",
      text: "**Simple:** lamina entire, or incisions not touching the midrib. **Compound:** incisions reach the midrib, giving leaflets; a bud is in the axil of the **petiole**, never of a leaflet. **Pinnately compound:** leaflets on a **rachis** (neem). **Palmately compound:** leaflets at the tip of the petiole (silk cotton).",
    },
    {
      term: "Phyllotaxy",
      text: "The pattern of leaves on the stem. **Alternate:** one leaf per node (china rose, mustard, sunflower). **Opposite:** a pair per node (*Calotropis*, guava). **Whorled:** more than two per node (*Alstonia*).",
    },
    {
      term: "Inflorescence",
      text: "A flower is a **modified shoot**: the shoot apical meristem becomes a floral meristem. **Racemose:** the main axis keeps growing; flowers in **acropetal** order. **Cymose:** the main axis ends in a flower, so growth is limited; flowers in **basipetal** order.",
    },
    {
      term: "Symmetry and ovary position",
      text: "**Actinomorphic:** divisible into equal halves in any radial plane (mustard, chilli). **Zygomorphic:** only in one plane (pea, gulmohur, bean, *Cassia*). **Hypogynous:** ovary **superior** (mustard, china rose, brinjal). **Perigynous:** half inferior (plum, rose, peach). **Epigynous:** ovary **inferior** (guava, cucumber, sunflower ray florets).",
    },
    {
      term: "Aestivation",
      text: "Arrangement of sepals or petals in the bud. **Valvate:** margins just touch (*Calotropis*). **Twisted:** each overlaps the next (china rose, lady's finger, cotton). **Imbricate:** overlap in no particular direction (*Cassia*, gulmohur). **Vexillary (papilionaceous):** **standard** over two **wings** over two **keel** petals (pea, bean).",
    },
    {
      term: "Androecium",
      text: "Stamens: filament and **bilobed anther**, each lobe with two pollen-sacs; a sterile stamen is a **staminode**. **Epipetalous** (on petals, brinjal) or **epiphyllous** (on perianth, lily). **Monoadelphous** (one bundle, china rose), **diadelphous** (two, pea), **polyadelphous** (more than two, citrus).",
    },
    {
      term: "Gynoecium and placentation",
      text: "Carpels: stigma, style, ovary. **Apocarpous:** free (lotus, rose); **syncarpous:** fused (mustard, tomato). **Placentation:** **marginal** (pea), **axile** (china rose, tomato, lemon), **parietal** (mustard, *Argemone*), **free central** (*Dianthus*, primrose), **basal** (sunflower, marigold).",
    },
    {
      term: "Fruit",
      text: "The mature ovary after fertilisation; without fertilisation it is **parthenocarpic**. Wall: **pericarp**, dry or fleshy. In a **drupe** (mango, coconut), from a monocarpellary superior ovary: **epicarp**, fleshy edible **mesocarp** (fibrous in coconut), stony **endocarp**.",
    },
    {
      term: "Seeds",
      text: "**Dicot:** seed coat (testa, tegmen), **hilum** (a scar where the seed was attached), **micropyle**, embryo with radicle, plumule and two cotyledons. Endospermic (castor) or non-endospermic (bean, gram, pea). **Monocot** (maize): bulky endosperm with an **aleurone layer**; one shield-shaped cotyledon, the **scutellum**; plumule in a **coleoptile**, radicle in a **coleorhiza**.",
    },
    {
      term: "Solanaceae (potato family)",
      text: "Leaves alternate, simple, **exstipulate**, reticulate. Flower **bisexual, actinomorphic**; calyx **five united, persistent**, valvate; corolla five united; stamens **five, epipetalous**; ovary **bicarpellary, syncarpous, superior, bilocular**, swollen placenta, **axile**. Fruit berry or capsule. Uses: tomato, brinjal, potato, chilli, belladonna, ashwagandha, tobacco, petunia.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "Regions of the root tip (Figure 5.3)",
      labels: ["root cap", "region of meristematic activity", "region of elongation", "region of maturation", "root hairs"],
    },
    {
      title: "Parts of a flower (Figure 5.10)",
      labels: ["pedicel", "thalamus", "calyx (sepals)", "corolla (petals)", "androecium (stamens)", "gynoecium (carpels)"],
    },
    {
      title: "Types of aestivation in corolla (Figure 5.11)",
      labels: ["valvate", "twisted", "imbricate", "vexillary: standard, wings, keel"],
    },
    {
      title: "Structure of a monocotyledonous seed (Figure 5.15)",
      labels: ["seed coat and fruit wall", "endosperm", "aleurone layer", "scutellum", "coleoptile with plumule", "coleorhiza with radicle"],
    },
    {
      title: "Position of floral parts on thalamus (Figure 5.9)",
      labels: ["hypogynous: superior ovary", "perigynous: half inferior", "epigynous: inferior ovary", "thalamus"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Bud in the axil of a leaflet",
      body: "A compound leaf has a bud in the axil of its **petiole**, never in the axil of its leaflets: that is how you tell a compound leaf from a branch with leaves.",
    },
    {
      title: "Racemose and cymose order swapped",
      body: "**Racemose:** unlimited axis, flowers **acropetal** (oldest at the base). **Cymose:** axis ends in a flower, flowers **basipetal**.",
    },
    {
      title: "Superior and inferior ovary reversed",
      body: "In a **hypogynous** flower the ovary is highest: **superior**. In an **epigynous** flower the thalamus encloses the ovary: **inferior**.",
    },
    {
      title: "Placentation examples mixed up",
      body: "Pea: **marginal**. Mustard: **parietal**. China rose, tomato, lemon: **axile**. *Dianthus*: **free central**. Sunflower: **basal**.",
    },
    {
      title: "Scutellum and coleoptile confused",
      body: "The **scutellum** is the single shield-shaped cotyledon of a monocot. The **coleoptile** sheathes the plumule; the **coleorhiza** sheathes the radicle.",
    },
  ],
};

export default sheet;
