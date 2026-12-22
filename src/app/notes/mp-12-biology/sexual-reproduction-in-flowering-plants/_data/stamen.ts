import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_SR_STAMEN_NOTE: SubtopicNote = {
  subtopicName: "Stamen, Microsporangium and Pollen Grain",
  title: "Stamen, Microsporangium and Pollen Grain",
  oneLineDefinition:
    "The parts of an anther and the four layers of its wall, how microspores form by meiosis, the exine of sporopollenin and the intine of a pollen grain, and how microsporogenesis differs from megasporogenesis.",
  whyItMatters:
    "4 questions, one in each paper: an MCQ on the layer that feeds pollen (2023), the differences between microsporogenesis and megasporogenesis (2024), two parts of an anther (2025), and a true or false on sporopollenin in the exine (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbsr-anther-layers",
      name: "The anther and the four layers of its wall",
      intuition:
        "Think of each pollen sac as a nursery with four walls. The three outer walls are guards: they protect the young pollen and later split the sac open. The innermost wall is the cook, feeding the growing pollen grains from the inside.",
      definition:
        "- A **stamen** has a long, slender stalk, the **filament**, and a usually bilobed **anther** at its tip. The filament's lower end joins the thalamus or a petal.\n" +
        "- A typical angiosperm anther is **bilobed**, each lobe having **two thecae**: it is **dithecous**. A groove often runs along it between the thecae.\n" +
        "- In cross section the anther is **tetragonal**, with **four microsporangia**, two in each lobe. They grow into **pollen sacs** full of pollen grains.\n" +
        "- A microsporangium is surrounded by **four wall layers**, from outside in: **epidermis, endothecium, middle layers and tapetum**.\n" +
        "- The outer three protect and help the anther **dehisce** (split open) to release pollen.\n" +
        "- The **tapetum** nourishes the developing pollen grains. Its cells have dense cytoplasm and usually more than one nucleus.\n" +
        "- In a young anther the centre of each microsporangium is filled with **sporogenous tissue**.",
      table: {
        columns: ["Wall layer", "Position", "Job"],
        rows: [
          { cells: ["Epidermis", "Outermost", "Protection"] },
          { cells: ["Endothecium", "Below the epidermis", "Protection and dehiscence"] },
          { cells: ["Middle layers", "Between endothecium and tapetum", "Protection and dehiscence"] },
          {
            cells: ["Tapetum", "Innermost", "Nourishes the developing pollen"],
            noteAmber: "Board 2023 asked which layer feeds the pollen; Board 2025 asked for two parts of an anther.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A cross section of an anther shows two lobes. How many thecae and how many microsporangia does it have?",
        steps: [
          "Each lobe of a typical anther has two thecae, so two lobes give four thecae.",
          "A cross section of such an anther shows four microsporangia, two per lobe.",
        ],
        answer: "Four thecae and four microsporangia",
      },
      practiceSet: [
        { prompt: "What is meant by a dithecous anther?", answer: "An anther whose each lobe has two thecae" },
        { prompt: "Which tissue fills the centre of a young microsporangium?", answer: "Sporogenous tissue" },
        { prompt: "Name the outer three wall layers of a microsporangium.", answer: "Epidermis, endothecium and middle layers" },
      ],
      pyqExampleId: "d3507b32-d6df-4050-933f-63e3d91172b1",
      traps: [
        {
          title: "Endothecium for tapetum",
          body: "The endothecium lies just below the epidermis and helps dehiscence. The feeding layer is the tapetum, the innermost one.",
        },
        {
          title: "Filament as part of the anther",
          body: "The filament is the stalk of the stamen, not part of the anther. Parts of an anther are its lobes, thecae, microsporangia and wall layers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbsr-pollen-wall",
      name: "The pollen grain: exine, intine and its two cells",
      intuition:
        "A pollen grain is a parcel built to survive a rough journey. Its outer wrapping is one of the toughest materials in nature, so pollen lasts for ages as fossils. Small gaps in the wrapping, the germ pores, are left open so the pollen tube can push out.",
      definition:
        "- **Microsporogenesis:** each cell of the sporogenous tissue can act as a **pollen mother cell (PMC)**, which divides by **meiosis** into a **microspore tetrad**. As the anther dries, the microspores separate into **pollen grains**.\n" +
        "- The pollen grain is usually **spherical**, about **25 to 50 micrometres** across, with a two-layered wall.\n" +
        "- **Exine:** the hard outer layer, made of **sporopollenin**, one of the most resistant organic materials known. It stands high temperatures, strong acids and alkalis, and no enzyme is known to break it. This is why pollen is well preserved as fossils.\n" +
        "- **Germ pores:** gaps in the exine where sporopollenin is absent.\n" +
        "- **Intine:** the thin, continuous inner layer of **cellulose and pectin**.\n" +
        "- A mature pollen grain has two cells: a large **vegetative cell** with food and an irregular nucleus, and a small **generative cell** floating in it, which divides by mitosis into **two male gametes**.\n" +
        "- In over 60 percent of angiosperms pollen is shed at the **2-celled** stage; in the rest the generative cell has already divided and pollen is shed at the **3-celled** stage.\n" +
        "- Pollen of some plants such as **Parthenium (carrot grass)** causes allergies. Rice and wheat pollen lose viability within 30 minutes of release.",
      table: {
        columns: ["Part", "Made of or holds", "Fact to remember"],
        rows: [
          {
            cells: ["Exine", "Sporopollenin", "Very resistant; keeps pollen as fossils"],
            noteAmber: "Board 2026 asked this as a true or false (true).",
          },
          { cells: ["Germ pore", "Gap with no sporopollenin", "Pollen tube comes out here"] },
          { cells: ["Intine", "Cellulose and pectin", "Thin and continuous"] },
          { cells: ["Vegetative cell", "Large; irregular nucleus", "Holds abundant food reserve"] },
          { cells: ["Generative cell", "Small, spindle-shaped", "Gives two male gametes"] },
        ],
      },
      selfCheckExample: {
        prompt: "An anther holds 75 pollen mother cells. How many pollen grains, and finally how many male gametes, can it give?",
        steps: [
          "Each pollen mother cell gives a tetrad: \\(75 \\times 4 = 300\\) pollen grains.",
          "Each pollen grain gives two male gametes: \\(300 \\times 2 = 600\\).",
        ],
        answer: "300 pollen grains and 600 male gametes",
      },
      practiceSet: [
        { prompt: "What is the inner wall of a pollen grain made of?", answer: "Cellulose and pectin" },
        { prompt: "Which cell of the pollen grain divides to form the two male gametes?", answer: "The generative cell" },
        { prompt: "Why are pollen grains well preserved as fossils?", answer: "Their exine is made of sporopollenin, which resists heat, acids, alkalis and enzymes" },
      ],
      pyqExampleId: "83d58d87-7de4-497c-95c1-17b675d54b61",
      traps: [
        {
          title: "Sporopollenin in the intine",
          body: "Sporopollenin builds the exine, the outer wall. The intine is cellulose and pectin.",
        },
        {
          title: "The vegetative cell gives the gametes",
          body: "The two male gametes come from the small generative cell. The large vegetative cell holds the food reserve and does not form gametes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbsr-micro-mega",
      name: "Microsporogenesis versus megasporogenesis",
      intuition:
        "Both processes are the same move: a diploid mother cell does meiosis and gives four haploid spores. The difference is what happens next. In the anther all four spores live on as pollen; in the ovule three die and only one goes on to build the embryo sac.",
      definition:
        "- **Microsporogenesis:** the formation of **microspores** from a **pollen mother cell** by meiosis, in the **microsporangium** of the anther. All four microspores of the tetrad become pollen grains.\n" +
        "- **Megasporogenesis:** the formation of **megaspores** from the **megaspore mother cell (MMC)** by meiosis, in the **nucellus** of the ovule, near the micropyle. Usually one megaspore is functional and three degenerate.\n" +
        "- **Cell division in both:** **meiosis** (reduction division), giving four haploid cells from one diploid cell.\n" +
        "- **Structures formed at the end:** a tetrad of **microspores**, which become pollen grains; and four **megaspores**, of which the functional one forms the female gametophyte (**embryo sac**).",
      table: {
        columns: ["Point", "Microsporogenesis", "Megasporogenesis"],
        rows: [
          { cells: ["Mother cell", "Pollen mother cell", "Megaspore mother cell"] },
          { cells: ["Where", "Microsporangium of the anther", "Nucellus of the ovule"] },
          {
            cells: ["Division", "Meiosis", "Meiosis"],
            noteAmber: "Board 2024 asked the differences, the division and the end products.",
          },
          { cells: ["Spores that survive", "All four", "Usually one; three degenerate"] },
          { cells: ["End product", "Microspores, then pollen grains", "Megaspores; the functional one gives the embryo sac"] },
        ],
      },
      selfCheckExample: {
        prompt: "In an ovary, 14 megaspore mother cells complete meiosis normally. How many functional megaspores and how many embryo sacs can form?",
        steps: [
          "Each MMC gives four megaspores, but only one is usually functional.",
          "So 14 MMCs give 14 functional megaspores, each forming one embryo sac.",
        ],
        answer: "14 functional megaspores and 14 embryo sacs",
      },
      practiceSet: [
        { prompt: "In which part of the ovule does the megaspore mother cell lie?", answer: "In the nucellus, near the micropylar end" },
        { prompt: "How many megaspores usually degenerate after meiosis of one MMC?", answer: "Three" },
        { prompt: "What kind of division forms a microspore tetrad?", answer: "Meiosis" },
      ],
      pyqExampleId: "0c7acf22-3562-4fac-9fc2-3739f157e664",
      traps: [
        {
          title: "Mitosis for spore formation",
          body: "Both microspores and megaspores form by meiosis. Mitosis comes later, inside the pollen grain and inside the embryo sac.",
        },
        {
          title: "Answering only the first part",
          body: "The 2024 question had three parts: the differences, the type of division, and the structures formed. A table of differences alone leaves two parts unanswered.",
        },
      ],
    },
  ],
};
