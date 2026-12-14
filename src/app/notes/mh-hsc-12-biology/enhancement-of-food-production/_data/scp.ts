import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_SCP_NOTE: SubtopicNote = {
  subtopicName: "Single Cell Protein",
  title: "Single Cell Protein and Biofortification",
  oneLineDefinition:
    "Edible protein from the biomass of microbes (algae, fungi, yeast and bacteria) grown on cheap wastes, its advantages, and biofortification: breeding crops richer in vitamins, minerals and protein.",
  whyItMatters:
    "The 2026 board paper asked which of four SCP organisms is an alga. The organism table, sorted by group, answers it at a glance.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-scp",
      name: "Single cell protein and biofortification",
      intuition:
        "Microbes double in hours and are half protein by weight. Feed them sawdust or molasses and they turn waste into protein far faster than any cow turns grass into milk.",
      definition:
        "**Single cell protein (SCP)** is crude or refined edible protein extracted from pure microbial cultures or from dead or dried microbial biomass. Its importance was realised during **World War I**.\n" +
        "- Microbes are grown on cheap substrates: wood shavings, sawdust, corn cobs, paraffin, N-alkanes, **sugarcane molasses**, even human and animal wastes.\n" +
        "- SCP is rich in protein, vitamins (B complex), minerals and fats, and feeds calves, pigs, fish, poultry and cattle.\n\n" +
        "Advantages:\n" +
        "- Microbes multiply fast, so much biomass forms in a short time.\n" +
        "- They are easily genetically modified to change the amino acid make-up.\n" +
        "- High protein content: **43% to 85%** by weight.\n" +
        "- Wastes can be the substrate, which also reduces pollution.\n\n" +
        "**Biofortification** breeds crops with higher levels of vitamins, minerals and fats, by conventional breeding or rDNA technology, to fight malnutrition. Examples: maize with twice the **lysine and tryptophan**; wheat **Atlas 66** (high protein); iron-fortified rice (5 times the iron); vitamin C enriched bitter gourd and tomato from **IARI**.",
      table: {
        columns: ["Group", "Organisms used for SCP"],
        rows: [
          { cells: ["Algae", "Spirulina spp., Chlorella pyrenoidosa"] },
          { cells: ["Fungi", "Aspergillus niger, Trichoderma viride"] },
          { cells: ["Yeast", "Saccharomyces cerevisiae, Candida utilis"] },
          { cells: ["Bacteria", "Methylophilus methylotrophus"] },
        ],
      },
      pyqExampleId: "a760c509-8ccc-4583-ba49-15326dff5180",
      selfCheckExample: {
        prompt: "Among Aspergillus niger, Candida utilis and Chlorella pyrenoidosa, which is an alga?",
        steps: ["Aspergillus is a fungus and Candida a yeast; Chlorella is a green alga."],
        answer: "*Chlorella pyrenoidosa*.",
      },
      practiceSet: [
        { prompt: "Define single cell protein.", answer: "Crude or refined edible protein extracted from pure microbial cultures or from dead or dried microbial biomass" },
        { prompt: "What is the protein content of SCP?", answer: "43% to 85% by weight" },
        { prompt: "Name a high-protein wheat variety produced by biofortification.", answer: "Atlas 66" },
        { prompt: "Name two substrates used to grow SCP.", answer: "Any two of: sawdust, wood shavings, corn cobs, sugarcane molasses, paraffin" },
      ],
      traps: [
        {
          title: "Spirulina is the alga, Candida the yeast",
          body: "In SCP lists, *Spirulina* and *Chlorella* are **algae**, *Aspergillus* and *Trichoderma* are **fungi**, and *Candida* and *Saccharomyces* are **yeasts**.",
        },
      ],
    },
  ],
};
