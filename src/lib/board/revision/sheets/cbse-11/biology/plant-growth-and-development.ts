import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 13 Plant Growth and Development. Checked against
 * the NCERT text (the book's own wording, trimmed). Class 11 has no board
 * papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Plant Growth and Development",
  chapterSlug: "plant-growth-and-development",
  source: "NCERT Biology (CBSE Class 11), Chapter 13",
  keyPoints: [
    {
      term: "Growth",
      text: "An **irreversible permanent increase** in size of an organ, its parts or a cell, generally with metabolic processes that use energy. Plant growth is **indeterminate**: **meristems** keep adding cells, the **open form of growth**. Root and shoot apical meristems give **primary growth** (length); vascular and cork cambium give secondary growth (girth).",
    },
    {
      term: "Growth is measurable",
      text: "Measured as increase in fresh or dry weight, length, area, volume or cell number. One maize root apical meristem gives more than **17,500 new cells per hour**; cells of a watermelon may grow up to **3,50,000 times** in size.",
    },
    {
      term: "Phases of growth",
      text: "**Meristematic** (constantly dividing cells at root and shoot apex: rich protoplasm, large nuclei), **elongation** (just behind it: vacuolation, cell enlargement, new wall deposition) and **maturation** (further away: cells reach maximum size). Zones are shown by the **parallel line technique**.",
    },
    {
      term: "Arithmetic and geometric growth",
      text: "**Arithmetic:** after division only one daughter cell keeps dividing; a root elongating at a constant rate; a **linear** curve. **Geometric:** both daughters divide; initial **lag phase**, then **log (exponential)** phase, then a **stationary phase** as nutrients run short, giving a **sigmoid (S) curve**, typical of organisms in a natural environment.",
    },
    {
      term: "Absolute and relative growth rate",
      text: "**Absolute growth rate:** total growth per unit time. **Relative growth rate:** growth per unit time per unit initial parameter. Two leaves gaining the same 5 cm2 can have very different relative rates: the smaller one grows relatively faster.",
    },
    {
      term: "Conditions for growth",
      text: "**Water** (cell enlargement and enzyme activity), **oxygen** (metabolic energy), **nutrients** (macro and micro elements), and an **optimum temperature**. Environmental signals such as **light and gravity** also affect certain phases of growth.",
    },
    {
      term: "Differentiation",
      text: "**Differentiation:** cells from meristems mature for specific functions, with changes in wall and protoplasm (tracheary elements lose protoplasm). **Dedifferentiation:** differentiated cells regain the capacity to divide (**interfascicular cambium**, **cork cambium** from parenchyma). **Redifferentiation:** products of such cells lose it again and mature.",
    },
    {
      term: "Development and plasticity",
      text: "**Development** = all changes from germination to **senescence**; the sum of **growth and differentiation**, under intrinsic and extrinsic factors. **Plasticity:** different structures in response to environment or life phase, e.g. **heterophylly** in cotton, coriander and larkspur (by life phase) and buttercup (by habitat).",
    },
    {
      term: "Plant growth regulators",
      text: "Small, simple molecules: indole compounds (**IAA**), adenine derivatives (**kinetin**), carotenoid derivatives (**ABA**), terpenes (**GA3**) and gases (**ethylene**). **Promoters:** auxins, gibberellins, cytokinins. **Inhibitor:** abscisic acid. Ethylene fits either group but is largely an **inhibitor**.",
    },
    {
      term: "Discovery",
      text: "**Darwin and son:** canary grass coleoptiles bend to light; **F.W. Went** isolated **auxin** from oat coleoptile tips. **Bakanae** disease of rice by ***Gibberella fujikuroi*** (**Kurosawa**, 1926) gave **gibberellins**. **Miller et al.** (1955) named **kinetin**. Inhibitor-B, abscission II and dormin proved to be **ABA**. **Cousins** (1910): ripe oranges hasten banana ripening, later known as **ethylene**.",
    },
    {
      term: "Auxins",
      text: "IAA, IBA (natural); **NAA, 2,4-D** (synthetic). Initiate **rooting in stem cuttings**; promote flowering in pineapple; prevent early fruit and leaf drop but promote abscission of older parts. **Apical dominance** (removing the tip in tea plantations and hedges). **Parthenocarpy** in tomato. **2,4-D** kills dicot weeds, not mature monocots. Control **xylem differentiation**.",
    },
    {
      term: "Gibberellins",
      text: "Over **100** (GA1, GA2, **GA3** best studied). Increase axis length: longer **grape stalks**; **apple** elongates and improves shape; **delay senescence**. GA3 speeds **malting** in brewing; sugarcane yield up by as much as **20 tonnes per acre**; juvenile conifers mature early. Promote **bolting** in beet and cabbage.",
    },
    {
      term: "Cytokinins",
      text: "Effects on **cytokinesis**; **kinetin** (modified adenine) from autoclaved **herring sperm DNA**; natural **zeatin** from corn kernels and coconut milk. Made where cell division is rapid (root apices, buds, young fruits). Produce new leaves and chloroplasts, lateral shoot growth, **overcome apical dominance**, promote **nutrient mobilisation** that **delays leaf senescence**.",
    },
    {
      term: "Ethylene and ABA",
      text: "**Ethylene** (gas): horizontal growth, swelling and apical hook in dicot seedlings; senescence and **abscission**; **fruit ripening** with a rise in respiration (**respiratory climactic**); breaks dormancy; flowering in pineapple and mango; source **ethephon**. **ABA:** inhibits germination, **closes stomata**, raises stress tolerance (the **stress hormone**), seed dormancy; antagonist to GAs.",
    },
  ],
  formulas: [
    {
      label: "Arithmetic growth",
      latex: "L_t = L_0 + rt",
      symbols: [
        { symbol: "Lt", meaning: "length at time t" },
        { symbol: "L0", meaning: "length at time zero" },
        { symbol: "r", meaning: "growth rate (elongation per unit time)" },
      ],
    },
    {
      label: "Geometric (exponential) growth",
      latex: "W_1 = W_0\\,e^{rt}",
      symbols: [
        { symbol: "W1", meaning: "final size (weight, height, number)" },
        { symbol: "W0", meaning: "initial size at the start of the period" },
        { symbol: "r", meaning: "relative growth rate (efficiency index)" },
        { symbol: "e", meaning: "base of natural logarithms" },
      ],
    },
  ],
  derivations: [],
  diagrams: [
    {
      title: "An idealised sigmoid growth curve (Figure 13.6)",
      labels: ["lag phase", "exponential (log) phase", "stationary phase", "size or weight against time"],
    },
    {
      title: "Detection of zones of elongation by the parallel line technique (Figure 13.3)",
      labels: ["root apex", "zones A, B, C, D elongated most", "equally spaced lines at the start"],
    },
    {
      title: "Sequence of the developmental process in a plant cell (Figure 13.8)",
      labels: ["meristematic cell", "plasmatic growth", "differentiation", "dedifferentiation", "redifferentiation", "mature cell"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Ethylene called a growth promoter",
      body: "Ethylene can act either way but is **largely an inhibitor**; the promoters are **auxins, gibberellins and cytokinins**.",
    },
    {
      title: "Which PGR breaks apical dominance",
      body: "**Auxin** causes apical dominance; **cytokinins** help **overcome** it.",
    },
    {
      title: "Which PGR makes rosette plants bolt",
      body: "**Gibberellins** cause bolting (internode elongation before flowering) in beet and cabbage.",
    },
    {
      title: "Dedifferentiation and redifferentiation",
      body: "**Dedifferentiation:** a mature cell **regains** the power to divide (cork cambium). **Redifferentiation:** its products **lose** it and mature again.",
    },
    {
      title: "Absolute and relative growth",
      body: "Equal absolute growth does not mean equal **relative** growth: the smaller starting leaf has the higher relative rate.",
    },
  ],
};

export default sheet;
