import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_DF_F_BLOCK_NOTE: SubtopicNote = {
  subtopicName: "The Lanthanoids and Actinoids",
  title: "The Lanthanoids and Actinoids",
  oneLineDefinition:
    "The two inner transition series: their configurations and oxidation states, the lanthanoid and actinoid contractions, their uses, and why the actinoids show more oxidation states.",
  whyItMatters:
    "This page has 4 of the chapter's 20 questions. Three are on the lanthanoids (the configuration of lanthanum, a match list of uses, and four statements on the f-block, one of them false) and one asks why actinoids show more oxidation states than lanthanoids.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcdf-lanthanoids",
      name: "The lanthanoids",
      intuition:
        "Across the lanthanoids the new electrons go deep into the 4f subshell, which hardly changes the outer electrons. So all fourteen behave much alike, mostly as +3 ions, and they shrink steadily because 4f electrons shield the growing nuclear charge poorly.",
      definition:
        "- The 14 elements Ce (58) to Lu (71) fill the 4f subshell; with the 14 actinoids (Th to Lr) the f-block has 28 elements.\n" +
        "- Lanthanum (57) itself is [Xe] 5d¹ 6s², with no 4f electron; the general lanthanoid configuration is [Xe] 4f¹⁻¹⁴ 5d⁰⁻¹ 6s².\n" +
        "- Common oxidation state +3; Ce⁴⁺ (an oxidant) and Eu²⁺, Yb²⁺ (reductants) also occur when they reach an empty, half-full or full 4f set.\n" +
        "- **Lanthanoid contraction**: a steady fall in atomic and ionic radius from La to Lu, from the poor shielding of 4f electrons.\n" +
        "- They are silvery-white metals that tarnish in air, and react with water to give hydrogen.",
      table: {
        columns: ["Use", "What is used"],
        rows: [
          { cells: ["Making steel (misch metal)", "About 95% lanthanoid metals, 5% iron, with traces of S, C, Ca and Al"] },
          { cells: ["Bullets, shells, lighter flints", "Magnesium alloyed with a little misch metal"] },
          { cells: ["Petroleum cracking", "Mixed lanthanoid oxides as catalysts"] },
          { cells: ["Television screens and fluorescent lamps", "Lanthanoid oxides as phosphors"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do the lanthanoids resemble one another so closely?",
        steps: ["The electrons added go into the inner 4f subshell, so the outer configuration, which sets chemistry, barely changes; all are mostly +3."],
        answer: "They differ only in their inner 4f electrons",
      },
      practiceSet: [
        { prompt: "What is the most common oxidation state of the lanthanoids?", answer: "+3" },
        { prompt: "Which lanthanoid shows +4 and is a good oxidant?", answer: "Cerium" },
        { prompt: "What is misch metal mostly made of?", answer: "Lanthanoid metals, with about 5% iron" },
        { prompt: "How many elements are in the two f-block series together?", answer: "28" },
      ],
      pyqExampleId: "09ae4c2d-b622-42c8-8565-23fec00551b2",
      traps: [
        {
          title: "Lanthanum has no 4f electron",
          body: "La is [Xe] 5d¹ 6s². The first 4f electron arrives at cerium.",
        },
        {
          title: "Misch metal is not the alloy for bullets",
          body: "Misch metal is lanthanoids with iron. It is magnesium mixed with a little misch metal that makes bullets and flints.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcdf-actinoids",
      name: "The actinoids",
      intuition:
        "The actinoids fill the 5f subshell. Their 5f, 6d and 7s levels lie much closer in energy than the 4f, 5d and 6s of the lanthanoids, so more of their electrons can take part in bonding, and they show many more oxidation states.",
      definition:
        "- The 14 elements Th (90) to Lr (103); all are radioactive, and those after uranium are made artificially.\n" +
        "- 5f, 6d and 7s are close in energy, so actinoids show a wide range of oxidation states (up to +7 for Np and Pu), though +3 is common.\n" +
        "- **Actinoid contraction**: greater from one element to the next than the lanthanoid contraction, because 5f electrons shield even more poorly than 4f.\n" +
        "- Their chemistry is less well known: most are radioactive and short-lived.",
      table: {
        columns: ["Property", "Lanthanoids", "Actinoids"],
        rows: [
          { cells: ["Subshell filled", "4f", "5f"] },
          { cells: ["Oxidation states", "Mostly +3", "Many, up to +7"] },
          { cells: ["Radioactive", "Only promethium", "All"] },
          { cells: ["Contraction per element", "Smaller", "Larger"] },
          { cells: ["Energy gap f to d", "Larger", "Smaller"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which shows the larger contraction from one element to the next, lanthanoids or actinoids?",
        steps: ["5f electrons shield the nucleus even more poorly than 4f, so the actinoids shrink more per step."],
        answer: "Actinoids",
      },
      practiceSet: [
        { prompt: "Which actinoids are made artificially?", answer: "Those after uranium (transuranium elements)" },
        { prompt: "What is the highest oxidation state shown by neptunium and plutonium?", answer: "+7" },
        { prompt: "Which lanthanoid is radioactive?", answer: "Promethium" },
      ],
      pyqExampleId: "c51a9320-dd85-4afa-9b8a-07ae4dbda489",
      traps: [
        {
          title: "A small energy gap means MORE oxidation states",
          body: "The closer 5f, 6d and 7s are, the more electrons can be used. A larger gap would mean fewer states, as in the lanthanoids.",
        },
        {
          title: "Less is known, and that is why",
          body: "Actinoid chemistry is less well studied than lanthanoid chemistry because nearly all actinoids are radioactive and many exist only in tiny amounts.",
        },
      ],
    },
  ],
};
