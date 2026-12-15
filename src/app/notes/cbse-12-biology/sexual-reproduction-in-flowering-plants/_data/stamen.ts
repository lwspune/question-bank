import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_SR_STAMEN_NOTE: SubtopicNote = {
  subtopicName: "Stamen, Microsporangium and Pollen Grain",
  title: "Stamen, Microsporangium and Pollen Grain",
  oneLineDefinition:
    "The structure of the anther and the four wall layers of a microsporangium, how microsporogenesis turns each pollen mother cell into four pollen grains, and the structure, development and viability of the pollen grain.",
  whyItMatters:
    "16 questions, and thirteen of them come from board papers, in every year from 2023 to 2026. The board asks you to draw the T.S. of an anther or one microsporangium and give the function of each wall layer (2024, 2026), to count the pollen grains from a number of mother cells (2023, 2025), to explain how the male gametophyte develops and draw the two-celled or three-celled pollen grain (2023, 2024, 2026), and to write what the exine and intine are made of. Diagrams carry most of the marks here: practise drawing them with every label.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbsr-anther",
      name: "The anther and the wall of the microsporangium",
      intuition:
        "Picture the anther as a box with four rooms. In cross-section it has two lobes, and each lobe has two pollen sacs, so there are four microsporangia, one at each corner. Each sac has a wall of four layers. The outer three protect the sac and help it split open; the innermost one, the tapetum, feeds the pollen growing inside.",
      definition:
        "- A typical angiosperm anther is **bilobed**; each lobe has two thecae, so it is **dithecous**. A longitudinal groove runs between the thecae.\n" +
        "- In transverse section the anther is **tetragonal**, with **four microsporangia** at the four corners, two in each lobe. The microsporangia develop into **pollen sacs**.\n" +
        "- A microsporangium is nearly circular in outline and is surrounded by **four wall layers**: the **epidermis**, the **endothecium**, the **middle layers** and the **tapetum**.\n" +
        "- The outer three layers **protect** the sporangium and **help in dehiscence** of the anther to release the pollen.\n" +
        "- The **tapetum** is the innermost layer. It **nourishes the developing pollen grains**. Its cells have dense cytoplasm and generally **more than one nucleus**.\n" +
        "- In a young anther the centre of each microsporangium is filled with **sporogenous tissue**: compactly arranged homogenous cells.",
      table: {
        columns: ["Wall layer (outside in)", "Function"],
        rows: [
          {
            cells: ["Epidermis", "Protection"],
            pyqExampleId: "42204f58-93ff-4ae8-9be0-3e2100c3b7b2",
            noteAmber: "Board 2024 asked for the T.S. of a mature anther with any three wall layers and their functions.",
          },
          { cells: ["Endothecium", "Protection, and helps the anther to dehisce and release pollen"] },
          { cells: ["Middle layers", "Protection, and help in dehiscence"] },
          {
            cells: ["Tapetum", "Nourishes the developing pollen grains; cells with dense cytoplasm and often more than one nucleus"],
            pyqExampleId: "42032fec-3e1c-4fa6-a824-b88c1dff6ce8",
            noteAmber: "Board 2026 asked you to draw one microsporangium and give the functions of the outermost and innermost layers.",
          },
          {
            cells: ["Connective (not a wall layer)", "Sterile tissue joining the two lobes of the anther"],
            pyqExampleId: "adc17ca8-8415-4011-8feb-8992b5ee49be",
            noteAmber: "Board 2024 MCQ: identify the connective, the endothecium and the pollen grain in a labelled T.S. of an anther.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which wall layer of the microsporangium would you look for if you wanted the cells that feed the pollen? Give two features of its cells.",
        steps: [
          "The layer that nourishes the developing pollen grains is the tapetum, the innermost wall layer.",
          "Its cells have dense cytoplasm and generally more than one nucleus.",
        ],
        answer: "The tapetum; its cells have dense cytoplasm and generally more than one nucleus",
      },
      practiceSet: [
        { prompt: "How many microsporangia does a typical angiosperm anther have, and where are they placed?", answer: "Four, one at each corner of the tetragonal anther, two in each lobe" },
        { prompt: "Name the three outer wall layers of a microsporangium and their common functions.", answer: "Epidermis, endothecium and middle layers; protection and helping the anther to dehisce" },
        { prompt: "What does the word dithecous mean for an anther?", answer: "Each lobe of the anther has two thecae" },
      ],
      pyqExampleId: "42204f58-93ff-4ae8-9be0-3e2100c3b7b2",
      traps: [
        {
          title: "The tapetum is the innermost layer, not the outermost",
          body: "From outside in the layers are epidermis, endothecium, middle layers, tapetum. A diagram that puts the tapetum next to the epidermis loses the label marks.",
        },
        {
          title: "Calling the connective a wall layer",
          body: "The connective joins the two lobes of the anther. It is not one of the four wall layers of a microsporangium.",
        },
        {
          title: "No diagram, no marks",
          body: "When the question says draw, the labelled diagram carries most of the marks. Draw the four microsporangia at the corners and label at least the layers the question asks for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cbbsr-microsporogenesis",
      name: "Microsporogenesis: one mother cell, four pollen grains",
      intuition:
        "Every cell of the sporogenous tissue can act as a pollen mother cell. It goes through meiosis once and splits into four haploid microspores that stay together as a tetrad. Each microspore becomes one pollen grain. So counting pollen is simple multiplication: four for every mother cell.",
      definition:
        "- **Microsporogenesis** is the formation of **microspores** from a **pollen mother cell (PMC)**, also called a microspore mother cell, **by meiosis**.\n" +
        "- Each cell of the sporogenous tissue is a potential PMC. Each PMC (2n) undergoes **meiosis** and forms a cluster of **four haploid microspores**: a **microspore tetrad**.\n" +
        "- As the anther matures and dehydrates, the microspores separate and develop into **pollen grains**.\n" +
        "- The developmental sequence is: sporogenous tissue, pollen mother cell, microspore tetrad, pollen grain, male gametes.\n" +
        "- Megasporogenesis is the matching event in the ovule, but there only **one** of the four megaspores survives.",
      formula: {
        label: "Counting pollen grains",
        latex: "\\(N_{\\text{pollen}} = 4 \\times N_{\\text{PMC}}\\)",
        symbols: [
          { symbol: "\\(N_{\\text{PMC}}\\)", meaning: "number of pollen (microspore) mother cells that undergo meiosis" },
          { symbol: "\\(N_{\\text{pollen}}\\)", meaning: "number of pollen grains formed" },
        ],
      },
      authoredExample: {
        prompt: "Each microsporangium of a dithecous anther has 30 pollen mother cells. How many pollen grains can the anther produce?",
        steps: [
          "A dithecous anther has 2 lobes with 2 microsporangia each, so 4 microsporangia.",
          "Pollen mother cells in the anther: \\(4 \\times 30 = 120\\).",
          "Each mother cell gives a tetrad of 4 microspores, each becoming a pollen grain: \\(120 \\times 4 = 480\\).",
        ],
        answer: "480 pollen grains",
      },
      selfCheckExample: {
        prompt: "How many pollen grains form when 90 pollen mother cells complete meiosis?",
        steps: [
          "Each pollen mother cell forms one tetrad of four microspores.",
          "\\(90 \\times 4 = 360\\) microspores, and each becomes a pollen grain.",
        ],
        answer: "360 pollen grains",
      },
      practiceSet: [
        { prompt: "How many pollen mother cells must undergo meiosis to give 400 pollen grains?", answer: "\\(400 \\div 4 = 100\\) pollen mother cells" },
        { prompt: "Sixty pollen grains each form two male gametes. How many male gametes are formed?", answer: "120 male gametes" },
        { prompt: "Arrange in order: microspore tetrad, sporogenous tissue, pollen grain, pollen mother cell.", answer: "Sporogenous tissue, pollen mother cell, microspore tetrad, pollen grain" },
        { prompt: "Which type of cell division forms the microspore tetrad?", answer: "Meiosis" },
      ],
      pyqExampleId: "ef9b950c-3fb9-41cc-b9ad-23aa47969b00",
      traps: [
        {
          title: "Forgetting the four microsporangia",
          body: "When the count is given per microsporangium, multiply by 4 for a dithecous anther first, then by 4 again for the tetrad.",
        },
        {
          title: "Using the same rule for ovules",
          body: "A megaspore mother cell also forms four megaspores, but three degenerate. One megaspore mother cell gives one embryo sac, not four.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbsr-pollen",
      name: "The pollen grain: the male gametophyte",
      intuition:
        "A pollen grain is a tiny, tough capsule carrying two cells. Its outer coat is so hard that pollen survives as fossils, and it is thin only at the germ pores, where the pollen tube will later come out. Inside, a big vegetative cell carries the food and a small generative cell will make the two male gametes.",
      definition:
        "- Pollen grains are generally spherical, about **25 to 50 micrometers** in diameter, with a **two-layered wall**.\n" +
        "- The **exine** is the hard outer layer made of **sporopollenin**, one of the most resistant organic materials known. It withstands high temperatures and strong acids and alkali, and no enzyme that degrades it is known. That is why pollen is well preserved as fossils.\n" +
        "- **Germ pores** are the places on the exine where sporopollenin is absent. The pollen tube comes out through a germ pore.\n" +
        "- The **intine** is the thin, continuous inner wall made of **cellulose and pectin**.\n" +
        "- A mature pollen grain has two cells: the **vegetative cell**, bigger, with abundant food reserve and a large irregular nucleus, and the **generative cell**, small, spindle-shaped, with dense cytoplasm and a nucleus, floating in the vegetative cell.\n" +
        "- In over **60 per cent** of angiosperms pollen is shed at this **2-celled stage**. In the rest the generative cell divides mitotically into the **two male gametes** before shedding (the **3-celled stage**).\n" +
        "- **Viability** varies: rice and wheat pollen lose viability within **30 minutes** of release; some members of Rosaceae, Leguminosae and Solanaceae keep it for **months**. Pollen can be stored for years in liquid nitrogen at \\(-196^\\circ\\text{C}\\) (cryopreservation) in **pollen banks**.\n" +
        "- Pollen of some plants, such as **Parthenium** (carrot grass), causes allergies; pollen is also eaten as a food supplement.",
      table: {
        columns: ["Part of the pollen grain", "Made of or contains", "Role"],
        rows: [
          {
            cells: ["Exine", "Sporopollenin", "Hard, resistant outer wall; lets pollen survive as fossils"],
            pyqExampleId: "7942de4e-8597-4043-a249-68d3812b5b7b",
            noteAmber: "Board 2025 asked the composition of the exine and the intine.",
          },
          { cells: ["Germ pore", "No sporopollenin", "Where the pollen tube emerges"] },
          { cells: ["Intine", "Cellulose and pectin", "Thin, continuous inner wall"] },
          {
            cells: ["Vegetative cell", "Abundant food reserve, large irregular nucleus", "The bigger cell, carrying the food reserve"],
            pyqExampleId: "43633ec0-4ba0-41f0-ada7-265fb6169b9a",
            noteAmber: "Board 2026 asked for the labelled two-celled pollen grain and its three wall layers from inside out.",
          },
          { cells: ["Generative cell", "Dense cytoplasm and a nucleus", "Small cell; divides to form the two male gametes"] },
          {
            cells: ["Whole grain", "Two-layered wall around the cells", "Generally spherical, about 25 to 50 micrometers across"],
            pyqExampleId: "d6ce52fa-4b64-43e0-a113-45e2c447a69d",
            noteAmber: "Board 2025 MCQ asked the usual diameter of a pollen grain.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a pollen grain called the male gametophyte?",
        steps: [
          "It develops from a haploid microspore, so it is the gametophyte generation.",
          "Its generative cell divides to form the two male gametes, so it is the structure that produces male gametes.",
        ],
        answer: "It is the haploid structure that develops from the microspore and produces the male gametes",
      },
      practiceSet: [
        { prompt: "Name the organic material of the exine and give one property of it.", answer: "Sporopollenin; it withstands high temperatures and strong acids and alkali (no enzyme degrades it)" },
        { prompt: "What is a germ pore?", answer: "A region on the exine where sporopollenin is absent; the pollen tube comes out through it" },
        { prompt: "In what share of angiosperms is pollen shed at the 2-celled stage?", answer: "Over 60 per cent" },
        { prompt: "Name the plant whose pollen causes allergy and is called carrot grass.", answer: "Parthenium" },
      ],
      pyqExampleId: "fcaddb1d-27b6-4ac3-be2e-7d8ccbdf1d9d",
      traps: [
        {
          title: "Swapping exine and intine",
          body: "The exine is outside and is sporopollenin; the intine is inside and is cellulose and pectin. Fossil pollen survives because of the exine.",
        },
        {
          title: "\"The vegetative cell forms the male gametes\"",
          body: "The generative cell divides to form the two male gametes. The vegetative cell is the bigger cell with the food reserve.",
        },
        {
          title: "Leaving out the condition of storage",
          body: "Pollen banks store pollen in liquid nitrogen at minus 196 degrees Celsius. Saying only \"they are kept cold\" does not earn the mark.",
        },
      ],
    },
  ],
};
