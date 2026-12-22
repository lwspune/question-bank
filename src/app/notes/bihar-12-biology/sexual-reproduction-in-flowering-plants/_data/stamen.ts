import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SR_STAMEN_NOTE: SubtopicNote = {
  subtopicName: "Stamen, Microsporangium and Pollen Grain",
  title: "Stamen, Microsporangium and Pollen Grain",
  oneLineDefinition:
    "The four wall layers of a microsporangium and the sporogenous tissue inside it, how pollen mother cells give pollen grains, the vegetative and generative cells, and the exine of sporopollenin.",
  whyItMatters:
    "5 questions, the most of any page here: four Section A MCQs and one 2-mark answer. In 2024 the board asked which layer is not part of a microsporangium, which pollen cell gives the two male gametes, and a short answer describing the microsporangium. In 2026 it asked which cells a pollen grain has and which material is among the most resistant known.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbsr-sacwall",
      name: "The microsporangium: four wall layers around sporogenous tissue",
      intuition:
        "Cut an anther across and it looks like four rooms, two in each lobe. Each room is a microsporangium, a small round chamber with a wall of four layers. Read the wall from outside in like the layers of an onion skin: epidermis, endothecium, middle layers, tapetum. The first three are the guards that also break the wall open when pollen is ripe; the last one is the kitchen that feeds the pollen being made in the centre.",
      definition:
        "- A typical anther is **bilobed** and **dithecous** (two thecae in each lobe). In transverse section it is **tetragonal**, with **four microsporangia**, one at each corner, two per lobe. Hence it is also called **tetrasporangiate**.\n" +
        "- In transverse section a microsporangium is nearly **circular**. It becomes the **pollen sac** and runs along the whole length of the anther.\n" +
        "- Its wall has **four layers**, from outside in: **epidermis**, **endothecium**, **middle layers** and **tapetum**.\n" +
        "- The outer three layers **protect** the sporangium and **help the anther dehisce** to release pollen.\n" +
        "- The **tapetum** **nourishes the developing pollen grains**. Its cells have **dense cytoplasm** and generally **more than one nucleus**.\n" +
        "- In a young anther the centre of each microsporangium is filled with **sporogenous tissue**, a group of compactly arranged homogenous cells. Each of them can act as a **pollen mother cell**.",
      table: {
        columns: ["Part (outside to inside)", "Is it a wall layer?", "Job"],
        rows: [
          { cells: ["Epidermis", "Yes, the outermost", "Protection; helps the anther split open"] },
          { cells: ["Endothecium", "Yes, second", "Protection; helps release the pollen"] },
          { cells: ["Middle layers", "Yes, third", "Protection; help in dehiscence"] },
          { cells: ["Tapetum", "Yes, the innermost", "Feeds the developing pollen; cells often multinucleate"] },
          { cells: ["Sporogenous tissue", "No, it fills the centre", "Its cells undergo meiosis to form microspore tetrads"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student writes the wall of a pollen sac as: tapetum, epidermis, middle layers, endothecium. Rewrite the layers from outside to inside, and name the layer that feeds the young pollen.",
        steps: [
          "The outermost layer is the epidermis, followed by the endothecium.",
          "Next come the middle layers, and the innermost layer is the tapetum.",
          "The tapetum is the layer that nourishes the developing pollen grains.",
        ],
        answer: "Epidermis, endothecium, middle layers, tapetum; the tapetum feeds the pollen",
      },
      practiceSet: [
        { prompt: "How many microsporangia does a typical angiosperm anther have?", answer: "Four, two in each lobe" },
        { prompt: "Which three wall layers help the anther dehisce?", answer: "The epidermis, the endothecium and the middle layers" },
        { prompt: "What is the tissue at the centre of a young microsporangium called?", answer: "Sporogenous tissue" },
        { prompt: "Name the wall layer whose cells generally have more than one nucleus.", answer: "The tapetum" },
      ],
      pyqExampleId: "e8083591-cc8c-452e-9000-1aff621c2a87",
      traps: [
        {
          title: "Putting the micropyle in the anther",
          body: "The micropyle is the small opening at the tip of an ovule, on the female side. It has nothing to do with the wall of a microsporangium.",
        },
        {
          title: "Placing the tapetum outside",
          body: "The tapetum is the innermost wall layer, next to the sporogenous tissue it feeds. The epidermis is the outermost.",
        },
        {
          title: "A \"describe\" answer without the jobs, or without the figure",
          body: "For 2 marks, name all four layers in order and say what the outer three and the tapetum do. A labelled diagram (a circle with four rings around a central mass of sporogenous tissue) earns marks quickly; label the layers you name.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbsr-gametecount",
      name: "Vegetative cell, generative cell and counting male gametes",
      intuition:
        "Follow one pollen mother cell. Meiosis splits it into four microspores, and each microspore grows into one pollen grain. Inside every grain sit two cells: a big vegetative cell that carries the food, and a small generative cell that later divides once by mitosis into two male gametes. So one mother cell ends as four pollen grains and eight male gametes.",
      definition:
        "- **Microsporogenesis**: a **pollen mother cell (PMC)** undergoes **meiosis** to form a **microspore tetrad** of four haploid cells. As the anther dries, the microspores separate and become **pollen grains**.\n" +
        "- A pollen grain is the **male gametophyte**. When mature it has **two cells**.\n" +
        "- The **vegetative cell** is the bigger one, with **abundant food reserve** and a **large, irregular nucleus**.\n" +
        "- The **generative cell** is small and **spindle-shaped**, with dense cytoplasm, and it **floats in the cytoplasm** of the vegetative cell.\n" +
        "- In **over 60 per cent** of angiosperms pollen is shed at this **2-celled stage**, and the generative cell divides in the pollen tube. In the rest it divides **mitotically** into the **two male gametes** before shedding (**3-celled stage**).",
      formula: {
        label: "Pollen grains and male gametes from pollen mother cells",
        latex: "N_{\\text{gametes}} = 2 \\times N_{\\text{pollen}} = 2 \\times (4 \\times N_{\\text{PMC}}) = 8 \\times N_{\\text{PMC}}",
        symbols: [
          { symbol: "\\(N_{\\text{PMC}}\\)", meaning: "number of pollen mother cells that complete meiosis" },
          { symbol: "\\(N_{\\text{pollen}}\\)", meaning: "number of pollen grains, four from each mother cell" },
          { symbol: "\\(N_{\\text{gametes}}\\)", meaning: "number of male gametes, two from each pollen grain" },
        ],
      },
      authoredExample: {
        prompt: "Each pollen sac of a tetrasporangiate anther holds 25 pollen mother cells. How many pollen grains and how many male gametes can the whole anther give?",
        steps: [
          "Given: 25 pollen mother cells in each of the 4 microsporangia.",
          "Pollen mother cells in the anther: \\(4 \\times 25 = 100\\).",
          "Pollen grains: \\(N_{\\text{pollen}} = 4 \\times 100 = 400\\).",
          "Male gametes: \\(N_{\\text{gametes}} = 2 \\times 400 = 800\\).",
        ],
        answer: "400 pollen grains and 800 male gametes",
      },
      selfCheckExample: {
        prompt: "35 pollen mother cells complete meiosis. How many male gametes can the resulting pollen grains form?",
        steps: [
          "Pollen grains: \\(4 \\times 35 = 140\\).",
          "Each generative cell gives two male gametes: \\(2 \\times 140 = 280\\).",
        ],
        answer: "280 male gametes",
      },
      practiceSet: [
        { prompt: "56 male gametes were formed. How many pollen grains made them?", answer: "\\(56 \\div 2 = 28\\) pollen grains" },
        { prompt: "By which kind of division does the generative cell form the male gametes?", answer: "Mitosis" },
        { prompt: "A species sheds its pollen at the 3-celled stage. Which three cells are in each grain?", answer: "The vegetative cell and the two male gametes" },
        { prompt: "In what share of angiosperms is pollen shed at the 2-celled stage?", answer: "In over 60 per cent" },
      ],
      pyqExampleId: "61b6bc2f-ad89-43f0-a6c6-ee22b6654c4a",
      traps: [
        {
          title: "\"The vegetative cell makes the gametes\"",
          body: "The bigger vegetative cell only stores food. The small generative cell is the one that divides into the two male gametes.",
        },
        {
          title: "Antipodal cells in a pollen grain",
          body: "Antipodals are three cells at the chalazal end of the embryo sac, on the female side. A pollen grain has only a vegetative cell and a generative cell (or two male gametes).",
        },
        {
          title: "Meiosis for the generative cell",
          body: "Meiosis happens once, in the pollen mother cell. The generative cell is already haploid and divides by mitosis.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsr-exine",
      name: "Exine, intine and the life of a pollen grain",
      intuition:
        "A pollen grain has to survive wind, sun and a long trip before it lands on a stigma. Its outer coat, the exine, is built of sporopollenin, so tough that acids, alkalis and heat do not break it and no known enzyme digests it. That is why pollen turns up as fossils. The coat has gaps called germ pores, the only doors through which the pollen tube can grow out.",
      definition:
        "- Pollen grains are generally **spherical**, about **25 to 50 micrometers** across, with a **two-layered wall**.\n" +
        "- **Exine**: the hard outer layer, made of **sporopollenin**, one of the **most resistant organic materials** known. It withstands **high temperatures** and **strong acids and alkali**; no enzyme that degrades it is known so far.\n" +
        "- **Germ pores**: apertures in the exine where **sporopollenin is absent**. The pollen tube comes out through one of them.\n" +
        "- **Intine**: the thin, continuous inner layer, made of **cellulose and pectin**.\n" +
        "- **Viability**: rice and wheat pollen die within **30 minutes** of release; some members of Rosaceae, Leguminosae and Solanaceae stay viable for **months**. Pollen can be stored for years in **liquid nitrogen** at \\(-196^{\\circ}\\text{C}\\) in **pollen banks**.\n" +
        "- Pollen of many plants causes **allergies** (Parthenium, carrot grass, came into India with imported wheat); pollen tablets are sold as **food supplements**.",
      table: {
        columns: ["Feature", "Fact to write"],
        rows: [
          { cells: ["Exine", "Outer, hard, made of sporopollenin; keeps pollen as fossils"] },
          { cells: ["Germ pore", "Gap in the exine with no sporopollenin; the pollen tube exits here"] },
          { cells: ["Intine", "Inner, thin, continuous, made of cellulose and pectin"] },
          { cells: ["Size and shape", "Generally spherical, 25 to 50 micrometers in diameter"] },
          { cells: ["Storage", "Liquid nitrogen at minus 196 °C, in pollen banks used in crop breeding"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pollen grains are found well preserved in very old rock layers, while the soft parts of the same plants have rotted away. Which layer of the pollen wall explains this, and what is it made of?",
        steps: [
          "The outer layer, the exine, survives heat, acids and alkali, and no enzyme breaks it down.",
          "The exine is made of sporopollenin.",
        ],
        answer: "The exine, made of sporopollenin",
      },
      practiceSet: [
        { prompt: "Name the two substances of the intine.", answer: "Cellulose and pectin" },
        { prompt: "Through which part of the pollen wall does the pollen tube emerge?", answer: "A germ pore, where sporopollenin is absent" },
        { prompt: "Name two cereals whose pollen loses viability within 30 minutes of release.", answer: "Rice and wheat" },
        { prompt: "Which plant, also called carrot grass, causes pollen allergy in India?", answer: "Parthenium" },
      ],
      pyqExampleId: "a789c32b-d263-4de9-b44a-245d614354e5",
      traps: [
        {
          title: "Cellulose or pectin as the resistant wall",
          body: "Cellulose and pectin make the soft inner intine. The resistant material is sporopollenin, in the exine. Chitin is the wall material of fungi and the shell of insects, not of pollen.",
        },
        {
          title: "Germ pores full of sporopollenin",
          body: "A germ pore is exactly where sporopollenin is missing. That is what lets the pollen tube push out.",
        },
      ],
    },
  ],
};
