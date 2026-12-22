import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EV_ORIGIN_NOTE: SubtopicNote = {
  subtopicName: "Origin of Life",
  title: "Origin of Life",
  oneLineDefinition:
    "How life began on a young earth: old ideas such as life from space and life from mud, Pasteur's proof that life comes from life, and chemical evolution as shown by Miller.",
  whyItMatters:
    "2 questions, both one-mark MCQs from the 2025 Bihar Board paper: which gas the early earth lacked, and which planet may hold life. Know the gases of the early atmosphere by name and why free oxygen was missing.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbev-space",
      name: "Life from space, from mud, or from life",
      intuition:
        "Before anyone could ask how the first cell formed, two older guesses had to be tested. One said life drifted in from another planet; the other said it sprang out of rotting straw. Pasteur's flasks ended the second guess, and the first only pushes the question to another world.",
      definition:
        "- The universe is about **13.8 billion years** old and began, by the **Big Bang theory**, in one huge explosion. The earth formed about **4.5 billion years** ago, and life appeared roughly **500 million years** after that.\n" +
        "- **Panspermia**: early Greek thinkers held that tiny units of life, **spores**, travelled between planets and reached the earth. Some astronomers still like this idea.\n" +
        "- **Spontaneous generation**: the old belief that living things arise from decaying matter such as straw and mud.\n" +
        "- **Louis Pasteur** kept **killed yeast** in flasks. In a **pre-sterilised** flask nothing living appeared; in a flask **open to air** new organisms came up. So life comes only from **pre-existing life**, and spontaneous generation was rejected.\n" +
        "- **Life on other planets** (asked in 2025; the present NCERT book does not discuss planets): **Mars** is the planet studied most, because it shows signs of liquid water in the past, has ice at its poles and a thin atmosphere. Mercury and Venus are far too hot, and Jupiter is a giant ball of gas with no solid surface.",
      table: {
        columns: ["Idea", "Its claim", "What became of it"],
        rows: [
          { cells: ["Panspermia", "Spores of life reached earth from space", "Still held by some astronomers; explains nothing about the first life"] },
          { cells: ["Spontaneous generation", "Living things arise from rotting matter", "Disproved by Pasteur"] },
          { cells: ["Biogenesis", "Life comes only from earlier life", "Pasteur's result with killed yeast"] },
          { cells: ["Life beyond earth", "Some planet may support life", "Mars is the main candidate"] },
        ],
      },
      selfCheckExample: {
        prompt: "Panspermia says life reached the earth as spores from another planet. Does this explain how life first began?",
        steps: [
          "Panspermia only says where earth's life came from.",
          "Life would still have had to begin somewhere, on that other planet.",
        ],
        answer: "No. It moves the question to another planet but does not say how the first living thing formed",
      },
      practiceSet: [
        { prompt: "What did Pasteur place in his flasks?", answer: "Killed yeast" },
        { prompt: "Which theory explains the origin of the universe?", answer: "The Big Bang theory" },
        { prompt: "About how long ago was the earth formed?", answer: "About 4.5 billion years ago" },
      ],
      pyqExampleId: "3808ca66-4ce2-44ed-b58f-3e59e4dcb317",
      traps: [
        {
          title: "The yeast was dead",
          body: "Pasteur used killed yeast. If the yeast had been alive, growth in the flask would have proved nothing about where life comes from.",
        },
        {
          title: "Venus is not the answer",
          body: "Venus is close to the earth in size, so a hurried student picks it. Its surface is hotter than Mercury's, so it cannot hold liquid water. Mars is the planet with signs of past water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbev-chemical",
      name: "Chemical evolution and Miller's experiment",
      intuition:
        "Oparin and Haldane guessed that, long before the first cell, simple gases and strong energy built the molecules of life on their own. Miller rebuilt that young-earth mixture in glass, gave it sparks and heat, and found amino acids in the water.",
      definition:
        "- **Oparin** (Russia) and **Haldane** (England): the first life came from **non-living organic molecules** such as RNA and proteins, and it was preceded by **chemical evolution**, the making of varied organic molecules from **inorganic** ones.\n" +
        "- The young earth had **no free oxygen**. Water vapour, **methane**, **carbon dioxide** and **ammonia** came out of the molten mass. Ultraviolet light split water; the light hydrogen escaped, and the oxygen joined ammonia and methane to make water, CO₂ and other compounds, and the ozone layer formed.\n" +
        "- So the conditions were **high temperature**, **volcanic storms** and a **reducing atmosphere** (CH₄, NH₃ and others).\n" +
        "- **S.L. Miller (1953)** passed an **electric discharge** through a **closed flask** of **CH₄, H₂, NH₃ and water vapour at 800°C** and found **amino acids**. Others later got **sugars, nitrogen bases, pigments and fats**, and similar compounds turned up in **meteorites**.\n" +
        "- The first **non-cellular** life (giant molecules of RNA, protein, polysaccharide) may date from about **3 billion years** ago; the first **cells**, single cells living in water, from about **2000 million years** ago.",
      table: {
        columns: ["Part of Miller's set-up", "Detail"],
        rows: [
          { cells: ["Gases sealed in", "Methane, hydrogen, ammonia and water vapour"] },
          { cells: ["Energy given", "Electric discharge (sparks)"] },
          { cells: ["Temperature", "800°C"] },
          { cells: ["Product found", "Amino acids"] },
          { cells: ["Theory supported", "Chemical evolution of Oparin and Haldane"] },
        ],
      },
      selfCheckExample: {
        prompt: "In Miller's apparatus, what did the electric discharge stand in for on the young earth?",
        steps: [
          "The young earth had volcanic storms with frequent lightning.",
          "The sparks gave the gas mixture the same burst of energy.",
        ],
        answer: "Lightning: the energy of the stormy early atmosphere",
      },
      practiceSet: [
        { prompt: "In which year did S.L. Miller perform his experiment?", answer: "1953" },
        { prompt: "Name two kinds of compounds others obtained in experiments like Miller's.", answer: "Any two of sugars, nitrogen bases, pigments and fats" },
        { prompt: "What name did Oparin and Haldane give to the formation of organic molecules from inorganic ones?", answer: "Chemical evolution" },
      ],
      pyqExampleId: "f0767d36-b7d9-4450-a596-fd59b70b4fe6",
      traps: [
        {
          title: "A reducing mixture",
          body: "Miller's flask held methane, hydrogen, ammonia and water vapour. Free oxygen would have broken down the new molecules, so it was not in the flask or in the early air.",
        },
        {
          title: "Molecules, not a cell",
          body: "Miller obtained amino acids, the building blocks of proteins. No living cell came out of the flask; how the first cell arose is still not known.",
        },
        {
          title: "The temperature is 800°C",
          body: "The flask was kept at 800°C. Write the gases and the temperature together when the board asks you to describe the experiment.",
        },
        {
          title: "Describe the apparatus in words",
          body: "If a written answer asks for Miller's experiment, a labelled sketch earns marks: a flask of boiling water feeding a chamber of gases with two electrodes, a condenser below it, and a trap where the liquid with amino acids collects.",
        },
      ],
    },
  ],
};
