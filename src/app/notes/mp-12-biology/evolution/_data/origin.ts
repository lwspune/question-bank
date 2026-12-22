import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EV_ORIGIN_NOTE: SubtopicNote = {
  subtopicName: "Origin of Life",
  title: "Origin of Life",
  oneLineDefinition:
    "Life on earth is thought to have begun with chemical evolution: simple inorganic gases of the early earth formed organic molecules, an idea Oparin and Haldane proposed and S.L. Miller tested in 1953.",
  whyItMatters:
    "3 questions, all from MP Board papers: the labelled diagram of Miller's experiment in 2023, a one-line answer on the substances Miller used in 2024, and a 2026 short note on the Big Bang theory and Miller's gases.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbev-chemical",
      name: "From the Big Bang to chemical evolution",
      intuition:
        "Read the story in three steps. First the universe and the earth formed, then lifeless molecules built bigger organic molecules, and only after that did anything living appear. Each step needs the one before it.",
      definition:
        "- The universe is almost **13.8 billion years** old. The **Big Bang theory** explains its start as one huge explosion. The universe then expanded and cooled; **hydrogen and helium** formed later, and the gases **condensed under gravity** into galaxies.\n" +
        "- The **earth** formed about **4.5 billion years** ago. It had no atmosphere at first; water vapour, methane, carbon dioxide and ammonia came out of the molten mass. UV rays split water and the light hydrogen escaped. As the earth cooled, rain filled the hollows and made the **oceans**.\n" +
        "- **Life appeared** about **500 million years** after the earth formed, so almost **four billion years** ago.\n" +
        "- Older ideas: **panspermia** (spores of life came from outer space) and **spontaneous generation** (life arises from rotting straw or mud). **Louis Pasteur** disproved spontaneous generation: in a pre-sterilised flask no life came from killed yeast, while a flask open to air grew new organisms. Life comes only from **pre-existing life**.\n" +
        "- **Oparin** (Russia) and **Haldane** (England) proposed that the first life came from **non-living organic molecules** such as RNA and protein, and that life was preceded by **chemical evolution**: organic molecules forming from inorganic ones.\n" +
        "- The early earth had a **high temperature**, **volcanic storms** and a **reducing atmosphere** with CH₄ and NH₃.\n" +
        "- **S.L. Miller**, an American scientist, recreated these conditions in **1953** with four substances: **methane (CH₄), ammonia (NH₃), hydrogen (H₂) and water vapour**.",
      table: {
        columns: ["Idea", "Who", "What it says"],
        rows: [
          { cells: ["Big Bang theory", "Origin of the universe", "One huge explosion, then expansion, cooling and galaxies"] },
          { cells: ["Panspermia", "Early Greek thinkers", "Spores of life were carried to earth from other planets"] },
          { cells: ["Spontaneous generation", "Disproved by Louis Pasteur", "Life from decaying matter; shown false with killed yeast"] },
          { cells: ["Chemical evolution", "Oparin and Haldane", "Organic molecules from inorganic ones came before life"] },
          { cells: ["Laboratory test", "S.L. Miller, 1953", "CH₄, NH₃, H₂ and water vapour gave amino acids"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student says that life on earth began as soon as the earth was formed. Correct the statement using the times NCERT gives.",
        steps: [
          "The earth formed about 4.5 billion years ago.",
          "Life appeared about 500 million years after that.",
          "So life is almost four billion years old, not as old as the earth.",
        ],
        answer: "Life appeared about 500 million years after the earth formed, almost four billion years ago",
      },
      practiceSet: [
        { prompt: "Who disproved the theory of spontaneous generation?", answer: "Louis Pasteur" },
        { prompt: "Name the two scientists who proposed chemical evolution before life.", answer: "Oparin of Russia and Haldane of England" },
        { prompt: "What is panspermia?", answer: "The idea that units of life called spores came to earth from other planets" },
        { prompt: "About how old is the universe?", answer: "Almost 13.8 billion years" },
      ],
      pyqExampleId: "e914f998-f4ed-4360-ae12-daf37b1834d4",
      traps: [
        {
          title: "Carbon dioxide was not in Miller's flask",
          body: "The early earth released CO₂, but Miller's flask held only methane, ammonia, hydrogen and water vapour. A list with CO₂ or oxygen loses the mark.",
        },
        {
          title: "Oxygen makes the atmosphere wrong",
          body: "The early atmosphere was reducing (CH₄, NH₃), not oxygen-rich. Writing \"oxidising\" or adding free O₂ turns the answer false.",
        },
        {
          title: "Pasteur showed the opposite",
          body: "Pasteur did not support spontaneous generation; he ended it. His result is that life comes only from pre-existing life.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbev-miller",
      name: "Miller's experiment and what it proved",
      intuition:
        "Miller built a tiny model of the young earth in glass: a warm sea that gave off vapour, a sky of gases struck by lightning, and rain that washed the products down. Then he looked at what had collected.",
      definition:
        "- **Aim**: to test whether organic molecules can form from inorganic gases under early-earth conditions.\n" +
        "- **Set-up**: a **closed flask** holding CH₄, H₂, NH₃ and water vapour, kept at **800°C**, with **electrodes** making **electric discharges** (sparks, standing in for lightning).\n" +
        "- A small flask of **boiling water** below sends vapour into the big flask. A **condenser** cools the gases, and the liquid that forms runs into a **U-shaped trap** where it collects.\n" +
        "- **Result**: **amino acids** formed in the collected liquid. Similar experiments by others gave **sugars, nitrogen bases, pigments and fats**.\n" +
        "- **Meteorites** contain similar compounds, a sign that the same chemistry happens elsewhere in space.\n" +
        "- **Conclusion**: chemical evolution was more or less accepted. How the first self-copying capsule of life arose is still unknown.\n" +
        "- After that: the first **non-cellular** forms of life may have arisen about **3 billion years** ago (giant molecules such as RNA, protein and polysaccharides), and the first **cellular** forms, single cells in water, about **2000 million years** ago.\n" +
        "- **The diagram**: label the electrodes, the large flask of gases, the boiling water, the condenser and the trap, and draw arrows for the flow of vapour. NCERT shows it as Figure 6.1.",
      table: {
        columns: ["Part of the apparatus", "What it stood for", "What it did"],
        rows: [
          { cells: ["Electrodes in the large flask", "Lightning in the early sky", "Gave the energy of electric sparks"] },
          { cells: ["Boiling water flask", "The warm early ocean", "Sent water vapour into the gases"] },
          { cells: ["Condenser", "Cooling of the atmosphere", "Turned vapour and products into liquid"] },
          { cells: ["U-shaped trap", "Rain collecting in the sea", "Held the liquid where amino acids were found"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a repeat of Miller's set-up the electrodes are switched off and nothing else is changed. Which step of the experiment is lost, and what would you expect in the trap?",
        steps: [
          "The electrodes supply energy as electric discharge, standing in for lightning.",
          "Without that energy the gases are not driven to react into new molecules.",
          "So few or no amino acids would collect in the trap.",
        ],
        answer: "The energy source is lost, so little or no amino acid would form",
      },
      practiceSet: [
        { prompt: "In which year did S.L. Miller perform his experiment?", answer: "1953" },
        { prompt: "What kind of molecules did Miller find in the collected liquid?", answer: "Amino acids" },
        { prompt: "Name two other organic substances that similar experiments produced.", answer: "Any two of sugars, nitrogen bases, pigments, fats" },
        { prompt: "About when did the first cellular forms of life appear?", answer: "About 2000 million years ago" },
      ],
      pyqExampleId: "067431bb-7e6d-4eb4-8bb7-75e0b0c0b6bc",
      traps: [
        {
          title: "Amino acids, not living cells",
          body: "Miller got amino acids, the building blocks of protein. He did not make life or a cell, so never write that the experiment created living things.",
        },
        {
          title: "The diagram carries the marks",
          body: "When the paper says \"draw a well labelled diagram\", an unlabelled sketch earns little. Name every part: electrodes, gases, boiling water, condenser and trap.",
        },
        {
          title: "Chemical evolution, not the first cell",
          body: "The experiment supports chemical evolution only. How the first self-copying capsule of life arose is still not known, so do not claim Miller explained it.",
        },
      ],
    },
  ],
};
