import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PO_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Polymerisation Reactions",
  title: "Addition and Condensation Polymerisation, and Rubber",
  oneLineDefinition:
    "Addition polymers form by joining unsaturated monomers with no loss (polythene, PVC, Teflon, rubbers); condensation polymers form with loss of a small molecule such as water and carry ester links (terylene) or amide links (nylon).",
  whyItMatters:
    "5 questions: four from 2023 and one from 2025. A 2023 short answer asks two synthetic rubbers. The MCQs ask which polymer has ester links, which is a polyamide, what natural rubber is made of (2023), and which product comes from addition polymerisation (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpo-addition-condensation",
      name: "Addition against condensation polymers",
      intuition:
        "In addition polymers the C=C double bonds simply open and link up, so nothing is lost. In condensation polymers two different groups react, an acid with an alcohol or an amine, and a water molecule drops out at every link.",
      definition:
        "- **Addition (chain-growth):** monomers with C=C; no by-product: polythene (ethene), PVC (vinyl chloride), Teflon (CF₂=CF₂), polystyrene.\n" +
        "- **Condensation (step-growth):** two functional groups react with loss of H₂O or HCl.\n" +
        "- **Polyester:** ester links -CO-O-. **Terylene (Dacron)** from ethylene glycol + terephthalic acid.\n" +
        "- **Polyamide:** amide links -CO-NH-. **Nylon-6,6** from hexamethylenediamine + adipic acid; nylon-6 from caprolactam.\n" +
        "- **Copolymer:** two different monomers, such as Buna-S.",
      table: {
        columns: ["Polymer", "Type", "Link"],
        rows: [
          { cells: ["PVC", "Addition", "C-C chain"] },
          { cells: ["Teflon", "Addition", "C-C chain"] },
          { cells: ["Terylene", "Condensation (polyester)", "Ester -CO-O-"] },
          { cells: ["Nylon-6,6", "Condensation (polyamide)", "Amide -CO-NH-"] },
          { cells: ["Bakelite", "Condensation", "Cross-linked CH₂ bridges"] },
        ],
      },
      practiceSet: [
        { prompt: "What small molecule is lost in forming nylon-6,6?", answer: "Water" },
        { prompt: "Is polythene an addition or a condensation polymer?", answer: "Addition" },
        { prompt: "Which two monomers make terylene?", answer: "Ethylene glycol and terephthalic acid" },
      ],
      pyqExampleId: "e40d486f-53bd-402f-a077-96ac434748cb",
      traps: [
        {
          title: "Nylon as a polyester",
          body: "Nylon has AMIDE links (a polyamide). The polyester with ester links is terylene.",
        },
        {
          title: "Nylon or terylene from addition",
          body: "Both nylon and terylene are CONDENSATION polymers. PVC, polythene and Teflon are the addition ones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcpo-rubber",
      name: "Natural rubber and synthetic rubbers",
      intuition:
        "All rubbers are chains made from butadiene-like units. Natural rubber uses isoprene, butadiene with a methyl group; chemists swap that methyl for Cl (neoprene) or add a second monomer (Buna-S, Buna-N) to tune the rubber's properties.",
      definition:
        "- **Natural rubber:** **cis-1,4-polyisoprene**; monomer **isoprene** (2-methyl-1,3-butadiene).\n" +
        "- **Vulcanisation:** heating with sulphur forms S cross-links, making rubber harder and less sticky.\n" +
        "- **Neoprene:** polymer of chloroprene (2-chloro-1,3-butadiene).\n" +
        "- **Buna-S:** copolymer of 1,3-butadiene and styrene.\n" +
        "- **Buna-N:** copolymer of 1,3-butadiene and acrylonitrile.",
      table: {
        columns: ["Rubber", "Monomer(s)"],
        rows: [
          { cells: ["Natural rubber", "Isoprene"] },
          { cells: ["Neoprene", "Chloroprene"] },
          { cells: ["Buna-S", "1,3-Butadiene + styrene"] },
          { cells: ["Buna-N", "1,3-Butadiene + acrylonitrile"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the monomer of neoprene?", answer: "Chloroprene (2-chloro-1,3-butadiene)" },
        { prompt: "What is added to rubber in vulcanisation?", answer: "Sulphur" },
        { prompt: "What is the IUPAC-style name of isoprene?", answer: "2-Methyl-1,3-butadiene" },
      ],
      pyqExampleId: "a2739dfe-fc6b-43f2-a236-61f8f4556444",
      traps: [
        {
          title: "Ethylene as rubber's monomer",
          body: "Ethylene gives polythene. Natural rubber is a polymer of ISOPRENE.",
        },
        {
          title: "Buna-S and Buna-N swapped",
          body: "S is for STYRENE, N for acrylonitrile (the N of the CN group). Both are copolymers with butadiene.",
        },
      ],
    },
  ],
};
