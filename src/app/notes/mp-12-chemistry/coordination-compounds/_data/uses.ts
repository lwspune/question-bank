import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CC_USES_NOTE: SubtopicNote = {
  subtopicName: "Importance and Applications of Coordination Compounds",
  title: "Uses of Coordination Compounds",
  oneLineDefinition:
    "Coordination compounds are used to estimate and detect metal ions (EDTA, DMG), to extract and purify metals (gold as a cyanide complex, nickel as its carbonyl), in living things (chlorophyll, haemoglobin, vitamin B12), as catalysts, in electroplating and photography, and in medicine (chelate therapy, cis-platin).",
  whyItMatters:
    "1 question: a 2025 true or false part saying that Ca²⁺ and Mg²⁺ form stable complexes with EDTA. One-mark parts on this page test a named use, so learn each use with its complex and its metal.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpccc-uses",
      name: "Where coordination compounds are used",
      intuition:
        "A ligand that grips one metal ion tightly can pick that ion out of a mixture, carry it into solution, or hold it where a body or a factory needs it. Each use below is that same grip put to work.",
      definition:
        "- **Analysis:** colour reactions of metal ions with chelating ligands detect and estimate them. Reagents: EDTA, DMG (dimethylglyoxime), α-nitroso-β-naphthol, cupron.\n" +
        "- **Hardness of water:** estimated by titration with Na₂EDTA, because Ca²⁺ and Mg²⁺ form stable complexes with EDTA.\n" +
        "- **Metallurgy:** gold forms [Au(CN)₂]⁻ with cyanide in the presence of oxygen and water and is set free by zinc; impure nickel is turned into [Ni(CO)₄], which is decomposed to give pure nickel.\n" +
        "- **Biology:** chlorophyll is a complex of magnesium, haemoglobin of iron, vitamin B12 (cyanocobalamine) of cobalt.\n" +
        "- **Industry and daily life:** Wilkinson catalyst [(Ph₃P)₃RhCl] hydrogenates alkenes; [Ag(CN)₂]⁻ and [Au(CN)₂]⁻ give smooth electroplating; hypo fixes a photographic film by dissolving AgBr as [Ag(S₂O₃)₂]³⁻.\n" +
        "- **Medicine:** EDTA treats lead poisoning; D-penicillamine and desferrioxime B remove excess copper and iron; cis-platin inhibits the growth of tumours.",
      table: {
        columns: ["Use", "Complex or reagent", "Metal"],
        rows: [
          { cells: ["Estimating hardness of water", "Na₂EDTA", "Calcium and magnesium"], noteAmber: "Board 2025 asked this as a true or false part." },
          { cells: ["Photosynthesis pigment", "Chlorophyll", "Magnesium"] },
          { cells: ["Oxygen carrier in blood", "Haemoglobin", "Iron"] },
          { cells: ["Anti-pernicious anaemia factor", "Vitamin B12", "Cobalt"] },
          { cells: ["Hydrogenation of alkenes", "Wilkinson catalyst", "Rhodium"] },
          { cells: ["Treating tumours", "cis-platin", "Platinum"] },
        ],
      },
      practiceSet: [
        { prompt: "True or false: vitamin B12 is a coordination compound of iron.", answer: "False: it is a complex of cobalt" },
        { prompt: "Which complex ion forms when hypo fixes a black and white photographic film?", answer: "[Ag(S₂O₃)₂]³⁻" },
        { prompt: "Which metal is added to a solution of [Au(CN)₂]⁻ to get metallic gold?", answer: "Zinc" },
      ],
      pyqExampleId: "4d8d1e01-97fb-4418-87e2-459bd61e7ed2",
      traps: [
        {
          title: "Swapping the metals of chlorophyll and haemoglobin",
          body: "Chlorophyll holds magnesium; haemoglobin holds iron. A hurried student swaps them in a fill in the blank.",
        },
        {
          title: "trans-platin for tumours",
          body: "It is the CIS isomer, cis-platin, that inhibits tumour growth.",
        },
      ],
    },
  ],
};
