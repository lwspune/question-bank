import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_SR_STAMEN_NOTE: SubtopicNote = {
  subtopicName: "Stamen, Microsporangium and Pollen Grain",
  title: "Stamen, Microsporangium and Pollen Grain",
  oneLineDefinition:
    "The anther's four pollen sacs and their four wall layers, the job of the tapetum, how meiosis gives pollen tetrads, the tough exine of sporopollenin, and the two cells of a mature pollen grain.",
  whyItMatters:
    "3 questions, all from Karnataka II PUC papers: an MCQ on what the tapetum does (2024), a two-statement MCQ on why pollen survives as fossils (2025) and a 2-mark labelled diagram of the 2-celled pollen grain (2026, Exam 1).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabsr-anther",
      name: "The anther and the four layers of the pollen sac wall",
      intuition:
        "Think of each pollen sac as a small nursery. Three outer layers are the walls that protect it and later split it open; the innermost layer, the tapetum, is the nurse that feeds the babies, the young pollen grains growing in the middle.",
      definition:
        "- A stamen has a long slender stalk, the **filament**, and a top part, the **anther**, which is usually **bilobed**. Each lobe has **two theca** (it is **dithecous**), so a typical anther has **four microsporangia** (it is **tetrasporangiate**). The microsporangia become the **pollen sacs**.\n" +
        "- The wall of a microsporangium has **four layers**, from outside in: **epidermis**, **endothecium**, **middle layers** and **tapetum**.\n" +
        "- The outer three layers **protect** the sac and help it **dehisce** (split open) to release the pollen.\n" +
        "- The **tapetum** is the innermost layer. Its cells have **dense cytoplasm** and generally **more than one nucleus**, and it **nourishes the developing pollen grains**.\n" +
        "- In the centre of a young sac lies the **sporogenous tissue**. Each of its cells is a **microspore mother cell** (pollen mother cell, 2n) that divides by **meiosis** into a cluster of four haploid microspores, the **microspore tetrad**. This is **microsporogenesis**.\n" +
        "- As the anther matures and dries, the four microspores separate and each develops into a **pollen grain**.",
      table: {
        columns: ["Layer (outside to inside)", "What it does"],
        rows: [
          { cells: ["Epidermis", "Outer covering that protects the pollen sac"] },
          { cells: ["Endothecium", "Protects the sac and helps it split open to release pollen"] },
          { cells: ["Middle layers", "Protect the sac and help it split open"] },
          {
            cells: ["Tapetum", "Nourishes the developing pollen grains; cells with dense cytoplasm and often two or more nuclei"],
            noteAmber: "Board 2024 asked the function of the tapetum as an MCQ.",
          },
          { cells: ["Sporogenous tissue (centre)", "Mother cells that divide by meiosis into microspore tetrads"] },
        ],
      },
      selfCheckExample: {
        prompt: "One flower has 8 stamens, each with a typical anther. How many microsporangia does the flower have, and how many layers are in the wall of each?",
        steps: [
          "A typical anther is bilobed and each lobe has two theca, so it has 4 microsporangia.",
          "8 stamens × 4 microsporangia = 32 microsporangia.",
          "Each microsporangium wall has 4 layers: epidermis, endothecium, middle layers and tapetum.",
        ],
        answer: "32 microsporangia, each with a 4-layered wall",
      },
      practiceSet: [
        { prompt: "Name the layer of the microsporangium wall that lies just inside the epidermis.", answer: "The endothecium" },
        { prompt: "What is the ploidy of a microspore mother cell, and of each cell of the microspore tetrad?", answer: "The mother cell is diploid (2n); each tetrad cell is haploid (n), since it is formed by meiosis" },
        { prompt: "How many pollen grains do 25 microspore mother cells give?", answer: "100, since each mother cell gives a tetrad of four" },
        { prompt: "Why is a typical anther called tetrasporangiate?", answer: "It has four microsporangia: two lobes with two theca each" },
      ],
      pyqExampleId: "97ee3098-bffb-4fae-b0db-247c0d27d10b",
      traps: [
        {
          title: "Picking \"helps in dehiscence\" for the tapetum",
          body: "Splitting the anther open is the work of the outer layers. The tapetum is the innermost layer and its job is to nourish the developing pollen grains.",
        },
        {
          title: "Putting the tapetum on the outside",
          body: "The order from outside is epidermis, endothecium, middle layers, tapetum. The tapetum touches the sporogenous tissue, which is why it can feed it.",
        },
        {
          title: "Mitosis in the pollen mother cell",
          body: "A microspore mother cell divides by meiosis, so the four cells of the tetrad are haploid. Mitosis comes later, inside the pollen grain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabsr-exine",
      name: "The pollen wall: exine of sporopollenin, intine and germ pores",
      intuition:
        "A pollen grain must survive wind, sun and rain on its trip to a stigma, so it wears armour. The armour, the exine, is so tough that pollen from millions of years ago is still found in rocks. The armour has small gaps, the germ pores, which are the only doors a pollen tube can use.",
      definition:
        "- A pollen grain has a **two-layered wall**.\n" +
        "- The hard outer layer, the **exine**, is made of **sporopollenin**. Sporopollenin is **one of the most resistant organic materials known**: it withstands **high temperatures and strong acids and alkalis**, and **no enzyme that degrades it is so far known**.\n" +
        "- So pollen grains are **well preserved as fossils**.\n" +
        "- The exine has prominent apertures, the **germ pores**, where sporopollenin is **absent**. The pollen tube comes out through a germ pore.\n" +
        "- The inner layer, the **intine**, is **thin and continuous**, made of **cellulose and pectin**.\n" +
        "- **Viability** (how long pollen can still fertilise) varies with temperature and humidity: in **rice and wheat** it is lost within **30 minutes** of release; in some members of **Rosaceae, Leguminosae and Solanaceae** it lasts for **months**. Pollen can be stored for years in **liquid nitrogen (−196 °C)** in pollen banks.\n" +
        "- Pollen of many species causes **allergies** (asthma, bronchitis). **Parthenium** (carrot grass), which came into India with imported wheat, is one such cause. Pollen is also rich in nutrients and sold as **pollen tablets**.",
      table: {
        columns: ["Feature", "Exine", "Intine"],
        rows: [
          { cells: ["Position", "Outer layer", "Inner layer"] },
          { cells: ["Made of", "Sporopollenin", "Cellulose and pectin"] },
          { cells: ["Nature", "Hard, very resistant, with patterns", "Thin and continuous"] },
          { cells: ["Openings", "Germ pores where sporopollenin is absent", "None: it is continuous"] },
          {
            cells: ["Why it matters", "Pollen survives as fossils", "Grows out as the pollen tube through a germ pore"],
            noteAmber: "Board 2025 asked why pollen is well preserved as fossils, as two statements on sporopollenin.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A pollen tube always grows out from certain fixed points on the pollen grain, never from just anywhere. Explain.",
        steps: [
          "The exine is made of sporopollenin, which no enzyme is known to break down.",
          "At the germ pores sporopollenin is absent, so only there can the inner layer push out as a tube.",
        ],
        answer: "The tube emerges only through the germ pores, the gaps in the exine where sporopollenin is absent",
      },
      practiceSet: [
        { prompt: "Name the two substances that make up the intine.", answer: "Cellulose and pectin" },
        { prompt: "Within what time do rice pollen grains lose viability after release?", answer: "Within 30 minutes" },
        { prompt: "At what temperature are pollen grains stored in liquid nitrogen for pollen banks?", answer: "−196 °C" },
        { prompt: "Name the weed that came into India with imported wheat and causes pollen allergy.", answer: "Parthenium (carrot grass)" },
      ],
      pyqExampleId: "9cd36599-1344-4644-ab0d-4628b6506741",
      traps: [
        {
          title: "Sporopollenin in the intine",
          body: "Sporopollenin is in the exine, the outer wall. The intine is cellulose and pectin.",
        },
        {
          title: "Germ pores are where the exine is thickest",
          body: "It is the reverse: a germ pore is a place where sporopollenin is absent. That gap lets the pollen tube out.",
        },
        {
          title: "Marking only one statement true",
          body: "Both facts are in the book: sporopollenin is among the most resistant organic materials, and no enzyme that breaks it down is known. Together they explain fossil pollen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabsr-pollencells",
      name: "The mature pollen grain: vegetative cell and generative cell",
      intuition:
        "A mature pollen grain is the male gametophyte in its smallest form: just two cells. The big vegetative cell carries the food and will later build the pollen tube. The small generative cell rides inside it and is the one that gives the two male gametes.",
      definition:
        "- The cytoplasm of the pollen grain is enclosed by a **plasma membrane** inside the wall.\n" +
        "- A mature pollen grain has **two cells**, the vegetative cell and the generative cell.\n" +
        "- The **vegetative cell** is **bigger**, with **abundant food reserve** and a **large, irregularly shaped nucleus**.\n" +
        "- The **generative cell** is **small** and **spindle shaped**, with dense cytoplasm and a nucleus. It **floats in the cytoplasm of the vegetative cell**.\n" +
        "- In **over 60 per cent** of angiosperms pollen is shed at this **2-celled stage**. In the rest, the generative cell divides by **mitosis** into **two male gametes** before shedding, the **3-celled stage**.\n" +
        "- **Drawing it for marks**: a round grain with two wall lines; label **exine**, **intine**, **germ pore**, **vegetative cell** with its **vegetative nucleus**, and the **generative cell**.",
      table: {
        columns: ["Feature", "Vegetative cell", "Generative cell"],
        rows: [
          { cells: ["Size", "Large", "Small"] },
          { cells: ["Shape of the nucleus or cell", "Large, irregular nucleus", "Spindle-shaped cell"] },
          { cells: ["Food reserve", "Abundant", "Little; dense cytoplasm"] },
          { cells: ["Fate", "Forms the pollen tube", "Divides by mitosis into two male gametes"] },
          {
            cells: ["Label on the diagram", "Vegetative cell and vegetative nucleus", "Generative cell, inside the vegetative cell"],
            noteAmber: "Board 2026 (Exam 1) asked a labelled diagram of the mature 2-celled pollen grain.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a species, pollen grains are shed at the 3-celled stage. Name the three cells and say how the last two were formed.",
        steps: [
          "One cell is the vegetative cell.",
          "The other two are male gametes, formed when the generative cell divided by mitosis before the pollen was shed.",
        ],
        answer: "One vegetative cell and two male gametes, made by mitosis of the generative cell",
      },
      practiceSet: [
        { prompt: "Which cell of a mature pollen grain stores abundant food?", answer: "The vegetative cell" },
        { prompt: "In what share of angiosperms is pollen shed at the 2-celled stage?", answer: "Over 60 per cent" },
        { prompt: "By which kind of division does the generative cell form the male gametes?", answer: "Mitosis" },
      ],
      pyqExampleId: "bb7a7bb1-9795-46ee-a984-c65f2caa8e07",
      traps: [
        {
          title: "\"The vegetative cell makes the gametes\"",
          body: "The generative cell divides to give the two male gametes. The vegetative cell grows into the pollen tube.",
        },
        {
          title: "Drawing the generative cell outside the vegetative cell",
          body: "The generative cell floats inside the cytoplasm of the vegetative cell. Draw it there and label both cells; a diagram without labels earns little.",
        },
      ],
    },
  ],
};
