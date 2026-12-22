import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EV_ORIGIN_NOTE: SubtopicNote = {
  subtopicName: "Origin of Life",
  title: "Origin of Life",
  oneLineDefinition:
    "Three ideas tried to say how life came on earth: panspermia (spores from space), spontaneous generation (life from rotting matter, disproved by Pasteur) and chemical evolution (Oparin and Haldane, supported by Miller's 1953 experiment).",
  whyItMatters:
    "1 question, in 2026 (Exam 2): a 2-mark answer naming any two theories of how life came on the earth. Name each theory and give its idea in one line.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabev-lifecame",
      name: "Panspermia, spontaneous generation and chemical evolution",
      intuition:
        "Each theory answers one question differently: did life arrive from outside, spring up from rubbish, or build itself slowly out of simple chemicals? Only the last one is still accepted by most scientists.",
      definition:
        "- The universe is about **13.8 billion years** old (the **Big Bang** theory explains its origin). The earth formed about **4.5 billion years** back, with no atmosphere at first; water vapour, methane, carbon dioxide and ammonia from the molten mass covered its surface.\n" +
        "- **Panspermia:** early Greek thinkers held that units of life called **spores** were transferred to different planets, earth included. It is still a favourite idea of some astronomers.\n" +
        "- **Spontaneous generation:** life was believed to arise from **decaying and rotting matter** such as straw and mud. **Louis Pasteur** showed that life comes only from pre-existing life: in **pre-sterilised flasks**, no life came from killed yeast, while in a flask open to air new organisms arose. This dismissed the theory, but it did not say how the first life began.\n" +
        "- **Chemical evolution:** **Oparin** (Russia) and **Haldane** (England) proposed that the first life came from **pre-existing non-living organic molecules** (RNA, protein) and that it was preceded by the formation of organic molecules from inorganic constituents. Early earth had high temperature, volcanic storms and a **reducing atmosphere** with CH₄ and NH₃.\n" +
        "- **S.L. Miller (1953)** made an electric discharge in a closed flask of **CH₄, H₂, NH₃ and water vapour at 800 °C** and observed **amino acids** form. Others later found sugars, nitrogen bases, pigments and fats.\n" +
        "- The first **non-cellular** forms of life may have arisen about **3 billion years** back; the first **cellular** forms not until about **2000 million years** ago, as single cells in water.",
      table: {
        columns: ["Theory", "Proposed or held by", "How life came", "Where it stands"],
        rows: [
          {
            cells: ["Panspermia", "Early Greek thinkers", "Spores came from other planets", "Still liked by some astronomers"],
          },
          {
            cells: ["Spontaneous generation", "A long-held belief", "From decaying matter like straw and mud", "Disproved by Louis Pasteur"],
          },
          {
            cells: ["Chemical evolution", "Oparin and Haldane", "From non-living organic molecules formed out of inorganic ones", "Accepted by most; Miller's experiment supports it"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A student writes that Louis Pasteur disproved panspermia. Correct the statement.",
        steps: [
          "Pasteur's flasks tested whether life arises from dead matter (killed yeast).",
          "In the pre-sterilised flask no life appeared, so life comes only from pre-existing life.",
          "That result rejects spontaneous generation; panspermia was not what he tested.",
        ],
        answer: "Pasteur disproved spontaneous generation, not panspermia",
      },
      practiceSet: [
        { prompt: "Which four substances did S.L. Miller seal in his flask?", answer: "CH₄, H₂, NH₃ and water vapour" },
        { prompt: "What did Miller observe forming in his flask?", answer: "Amino acids" },
        { prompt: "Name the Russian and the English scientist who proposed chemical evolution.", answer: "Oparin (Russia) and Haldane (England)" },
      ],
      pyqExampleId: "42bd7ead-0da3-4457-888b-8e2b483b2c47",
      traps: [
        {
          title: "Pasteur and the right theory",
          body: "Pasteur's killed-yeast flasks ended spontaneous generation. Panspermia is about spores from space and stands untouched by his work.",
        },
        {
          title: "No free oxygen in Miller's flask",
          body: "Miller copied a reducing atmosphere: CH₄, H₂, NH₃ and water vapour. Writing O₂ in the list loses the point of the experiment.",
        },
        {
          title: "A name alone is half an answer",
          body: "For \"mention any two theories\", write each theory's name with its idea in one line (spores from space; life from rotting matter). A bare list of names is thin for 2 marks.",
        },
      ],
    },
  ],
};
