import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AM_DIAZONIUM_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Diazonium Salts",
  title: "Diazonium Salts: Phenol, Halides and Dyes",
  oneLineDefinition:
    "Benzenediazonium chloride, made from aniline and nitrous acid at 273 to 278 K, swaps its N₂ group for OH, Cl, Br, CN, I or H, and couples with phenol or aniline to give azo dyes.",
  whyItMatters:
    "1 question, a 2023 MCQ: what an aqueous solution of benzenediazonium chloride gives on warming. The other swaps in the table are the usual distractors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcam-diazonium",
      name: "Replacing the diazonium group",
      intuition:
        "N₂ is a very stable molecule, so the -N₂⁺ group is eager to leave as nitrogen gas. Whatever is around takes its place: water gives phenol, CuCl gives chlorobenzene.",
      definition:
        "- **Diazotisation:** \\(\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{-}278\\ \\text{K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}\\). Kept cold because it decomposes on warming.\n" +
        "- **Warm water:** \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{H}_2\\text{O} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_5\\text{OH} + \\text{N}_2 + \\text{HCl}\\): phenol.\n" +
        "- **Sandmeyer:** CuCl/HCl gives chlorobenzene, CuBr/HBr bromobenzene, CuCN cyanobenzene.\n" +
        "- **KI** gives iodobenzene; **H₃PO₂** (or ethanol) gives benzene.\n" +
        "- **Coupling** with phenol gives p-hydroxyazobenzene, an orange dye; the N=N is kept.",
      table: {
        columns: ["Reagent", "Product"],
        rows: [
          { cells: ["Warm water", "Phenol"] },
          { cells: ["CuCl + HCl", "Chlorobenzene"] },
          { cells: ["KI", "Iodobenzene"] },
          { cells: ["H₃PO₂", "Benzene"] },
          { cells: ["Phenol (alkaline)", "p-Hydroxyazobenzene (orange dye)"] },
        ],
      },
      practiceSet: [
        { prompt: "What does benzenediazonium chloride give with H₃PO₂?", answer: "Benzene" },
        { prompt: "Why is diazotisation done at 273 to 278 K?", answer: "The diazonium salt decomposes at higher temperature" },
        { prompt: "What does benzenediazonium chloride give with CuCN?", answer: "Benzonitrile (cyanobenzene)" },
      ],
      pyqExampleId: "7b31fb0a-fdfd-4956-8186-1dd707c64023",
      traps: [
        {
          title: "Benzyl alcohol from a diazonium salt",
          body: "The OH goes straight onto the ring: the product is PHENOL, C₆H₅OH, not benzyl alcohol, C₆H₅CH₂OH.",
        },
        {
          title: "Losing nitrogen in coupling",
          body: "In coupling the N=N stays in the product (an azo dye). Nitrogen is lost only in the replacement reactions.",
        },
      ],
    },
  ],
};
