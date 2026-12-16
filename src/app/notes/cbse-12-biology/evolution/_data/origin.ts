import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EV_ORIGIN_NOTE: SubtopicNote = {
  subtopicName: "Origin of Life",
  title: "Origin of Life",
  oneLineDefinition:
    "Life arose on early earth from non-living molecules: Pasteur showed life comes only from pre-existing life, and Oparin, Haldane and Miller's experiment supported chemical evolution.",
  whyItMatters:
    "8 questions, all from board papers: one in 2023, five in 2024 and two in 2026. The board asks you to explain Pasteur's flask experiment, to recall the gases and conditions in Miller's flask, to name the scientists whose idea he tested, and to say what meteorite analysis and starlight tell us.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbev-early",
      name: "Early earth, panspermia and spontaneous generation",
      intuition:
        "Light from a star took millions of years to reach us, so a star is a picture of the past. In the same way, the story of life must be read backwards from clues, testing old ideas such as life falling from space or springing out of mud.",
      definition:
        "- Stellar distances are measured in light years. When we see stars we are **peeping into the past**: the light we see started its journey millions of years back.\n" +
        "- The universe is almost **13.8 billion years** old; the **Big Bang theory** explains its origin. Earth formed about **4.5 billion years** back. Early earth had no atmosphere; water vapour, methane, carbon dioxide and ammonia covered the surface. Life appeared about **500 million years** after earth formed, almost **four billion years** back.\n" +
        "- **Panspermia**: early Greek thinkers held that units of life called **spores** were transferred to different planets including earth. It is still a favourite idea of some astronomers.\n" +
        "- **Spontaneous generation**: life came out of decaying and rotting matter such as straw and mud.\n" +
        "- **Louis Pasteur** showed that life comes only from **pre-existing life**. In **pre-sterilised flasks**, life did not come from **killed yeast**, while in a flask **open to air** new organisms arose from killed yeast. Spontaneous generation was dismissed once and for all.",
      table: {
        columns: ["Idea", "What it said", "Status"],
        rows: [
          {
            cells: ["Panspermia", "Spores of life came from outer space", "Still a favourite of some astronomers"],
            pyqExampleId: "c9dd56c7-5782-432c-b201-0f6b6ce7f50c",
            noteAmber: "Board 2024: the form in which the Greeks thought life travelled.",
          },
          { cells: ["Spontaneous generation", "Life arises from rotting straw, mud", "Dismissed by Pasteur"] },
          { cells: ["Life from pre-existing life", "Shown with killed yeast in pre-sterilised flasks", "Pasteur's conclusion"] },
        ],
      },
      selfCheckExample: {
        prompt: "In Pasteur's experiment, why did living organisms appear only in the flask left open to air?",
        steps: [
          "Both flasks held killed yeast, so nothing alive was inside at the start.",
          "Only the open flask could receive living organisms from outside.",
        ],
        answer: "Life entered from the air; it did not arise from the killed yeast, so life comes only from pre-existing life",
      },
      practiceSet: [
        { prompt: "About how old is the universe?", answer: "Almost 13.8 billion years" },
        { prompt: "When did life appear on earth?", answer: "About 500 million years after earth formed, almost four billion years back" },
      ],
      pyqExampleId: "55cff7fd-c60c-4eb9-950d-eacefbcb3a5d",
      traps: [
        {
          title: "Killed yeast, not live",
          body: "Pasteur used killed yeast. Live yeast would have grown anyway and proved nothing.",
        },
        {
          title: "Pasteur did not explain the first life",
          body: "Disproving spontaneous generation did not answer how the first life form came on earth. That question went to Oparin and Haldane.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbev-miller",
      name: "Chemical evolution and Miller's experiment",
      intuition:
        "If simple gases and energy on the early earth could make the molecules of life, then life's first step needs no living parent. Miller sealed those gases in a flask, added sparks and heat, and looked for amino acids.",
      definition:
        "- **Oparin** (Russia) and **Haldane** (England) proposed that the first life came from **pre-existing non-living organic molecules** (RNA, protein, etc.), and that life was preceded by **chemical evolution**: formation of diverse organic molecules from inorganic constituents.\n" +
        "- Conditions on early earth: **high temperature**, **volcanic storms**, a **reducing atmosphere** with CH₄, NH₃, etc.\n" +
        "- **S.L. Miller (1953)**, an American scientist, created an **electric discharge** in a **closed flask** containing **CH₄, H₂, NH₃ and water vapour at 800°C**. He observed the formation of **amino acids**.\n" +
        "- In similar experiments others observed sugars, nitrogen bases, pigments and fats. **Meteorite** analysis showed similar compounds, so similar processes occur elsewhere in space.\n" +
        "- The first **non-cellular** forms of life (giant molecules: RNA, protein, polysaccharides) may have arisen about **3 billion years** back; the first **cellular** forms not until about **2000 million years** ago, as single cells in water. This version of biogenesis is accepted by the majority.",
      table: {
        columns: ["Part of the experiment", "What NCERT gives"],
        rows: [
          { cells: ["Gases in the flask", "CH₄, H₂, NH₃ and water vapour"] },
          { cells: ["Temperature", "800°C"] },
          { cells: ["Energy source", "Electric discharge"] },
          {
            cells: ["Product observed", "Amino acids"],
            pyqExampleId: "6176b447-1ef1-419d-b3b6-611ef88c4b5f",
            noteAmber: "Board 2026: questions on Miller's 1953 set-up and result.",
          },
          { cells: ["Idea tested", "Oparin and Haldane's chemical evolution"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does finding amino acids in meteorites support Miller's conclusion?",
        steps: [
          "Miller made amino acids from simple gases with energy, without life.",
          "Meteorites carry similar compounds formed far from any living thing.",
        ],
        answer: "It shows the same non-living chemistry happens elsewhere in space, supporting chemical evolution",
      },
      practiceSet: [
        { prompt: "Which two scientists proposed chemical evolution?", answer: "Oparin and Haldane" },
        { prompt: "What kind of atmosphere did early earth have?", answer: "A reducing atmosphere" },
        { prompt: "About when did the first cellular forms of life appear?", answer: "About 2000 million years ago" },
      ],
      pyqExampleId: "61b7f087-1bcd-49f9-935d-a2abf7c8a711",
      traps: [
        {
          title: "No oxygen in the flask",
          body: "Miller's flask had CH₄, H₂, NH₃ and water vapour: a reducing mixture. Options adding O₂ or SO₂ are wrong.",
        },
        {
          title: "Amino acids, not cells",
          body: "Miller made amino acids, the building blocks. He did not make a living cell; how the first cell arose is still unknown.",
        },
      ],
    },
  ],
};
