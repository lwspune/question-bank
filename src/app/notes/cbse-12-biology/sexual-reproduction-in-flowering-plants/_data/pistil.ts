import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_SR_PISTIL_NOTE: SubtopicNote = {
  subtopicName: "Pistil, Megasporangium and Embryo Sac",
  title: "Pistil, Megasporangium (Ovule) and Embryo Sac",
  oneLineDefinition:
    "The gynoecium and the parts of an ovule, megasporogenesis and the monosporic development of the embryo sac, and the 7-celled, 8-nucleate mature female gametophyte.",
  whyItMatters:
    "17 questions, and fourteen of them come from board papers, in every year from 2023 to 2026. Long answers dominate: describe megasporogenesis or the development of the embryo sac from the megaspore mother cell, and draw the mature embryo sac with its labels (2023, 2024, 2025, 2026). One-mark items ask where the embryo sac lies, what the functional megaspore becomes, where the filiform apparatus is, which divisions come at each stage, and whether Michelia is apocarpous or syncarpous.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbsr-ovule",
      name: "The pistil and the ovule (megasporangium)",
      intuition:
        "The ovule is a small bag hanging on a stalk inside the ovary. Its coats, the integuments, wrap the nucellus but leave a tiny gap at one end, the micropyle; the opposite end is the chalaza. The embryo sac sits inside the nucellus. Learn the ovule by walking from the stalk to the gap.",
      definition:
        "- The gynoecium may be **monocarpellary** (one pistil) or **multicarpellary** (more than one). In a multicarpellary gynoecium the pistils may be fused (**syncarpous**, as in Papaver) or free (**apocarpous**, as in Michelia).\n" +
        "- Each pistil has a **stigma** (landing platform for pollen), a **style** (the elongated slender part) and an **ovary** (the swollen basal part). Inside the ovary is the ovarian cavity (locule) with the **placenta**, from which the **ovules** (megasporangia) arise.\n" +
        "- The ovule is attached to the placenta by a stalk, the **funicle**. The region where the body of the ovule fuses with the funicle is the **hilum**.\n" +
        "- Each ovule has one or two protective envelopes, the **integuments**, which cover the ovule except at the tip, where a small opening, the **micropyle**, is left.\n" +
        "- Opposite the micropylar end is the **chalaza**, the basal part of the ovule.\n" +
        "- The integuments enclose the **nucellus**, a mass of cells with abundant reserve food. The **embryo sac** (female gametophyte) lies in the nucellus. An ovule generally has a single embryo sac formed from a single megaspore.",
      table: {
        columns: ["Part of the ovule", "What it is"],
        rows: [
          { cells: ["Funicle", "The stalk that attaches the ovule to the placenta"] },
          {
            cells: ["Hilum", "The region where the body of the ovule fuses with the funicle"],
            pyqExampleId: "5584b12f-2978-4dc4-9af6-b63267ef0c04",
            noteAmber: "Board 2025 MCQ: the ovule is attached to the placenta by the funicle, not by the hilum.",
          },
          { cells: ["Integuments", "One or two protective envelopes around the nucellus"] },
          { cells: ["Micropyle", "The small opening left by the integuments at the tip"] },
          { cells: ["Chalaza", "The basal part of the ovule, opposite the micropylar end"] },
          {
            cells: ["Nucellus", "Mass of cells with reserve food, enclosed by the integuments; holds the embryo sac"],
            pyqExampleId: "a6696dac-b1c6-4185-be20-24247d0f4057",
            noteAmber: "Board 2024 MCQ: the embryo sac is located within the nucellus.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A gynoecium has five carpels, all fused into one ovary. Describe it in two words, and name the textbook plant with this kind of gynoecium.",
        steps: [
          "More than one carpel makes it multicarpellary.",
          "Fused carpels make it syncarpous; NCERT's example is Papaver.",
        ],
        answer: "Multicarpellary, syncarpous; Papaver",
      },
      practiceSet: [
        { prompt: "Which end of the ovule is opposite the micropyle, and what does it represent?", answer: "The chalaza; the basal part of the ovule" },
        { prompt: "Name the stalk that attaches an ovule to the placenta.", answer: "The funicle" },
        { prompt: "What does an apocarpous gynoecium mean?", answer: "A multicarpellary gynoecium whose pistils are free, not fused" },
      ],
      pyqExampleId: "552ebbdf-2de4-4fae-8890-602d3e6cb8d4",
      traps: [
        {
          title: "Hilum and funicle are not the same",
          body: "The funicle is the stalk. The hilum is only the junction where the ovule body meets the funicle.",
        },
        {
          title: "The chalaza is not at the micropylar end",
          body: "The micropyle is at the tip; the chalaza is at the opposite, basal end.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbsr-megasporogenesis",
      name: "Megasporogenesis and the monosporic embryo sac",
      intuition:
        "Inside the nucellus one big cell, the megaspore mother cell, goes through meiosis and makes four megaspores. Then the plant throws three away and keeps one. That one survivor grows into the whole embryo sac by mitosis, which is why the method is called monosporic: one spore, one embryo sac.",
      definition:
        "- **Megasporogenesis** is the formation of megaspores from the **megaspore mother cell (MMC)**.\n" +
        "- An ovule generally differentiates a **single MMC** in the **micropylar region of the nucellus**. It is a large cell with dense cytoplasm and a prominent nucleus.\n" +
        "- The MMC undergoes **meiosis**: Meiosis-I gives a dyad and Meiosis-II a **tetrad of four megaspores**, usually in a linear row.\n" +
        "- In a majority of flowering plants **one megaspore is functional** and the other **three degenerate**.\n" +
        "- The functional megaspore develops into the female gametophyte (**embryo sac**). Forming the embryo sac from a single megaspore is **monosporic development**.\n" +
        "- The nucleus of the functional megaspore divides **mitotically** to form two nuclei, which move to opposite poles (2-nucleate embryo sac). Two more sequential mitotic divisions give the 4-nucleate and then the **8-nucleate** stage.\n" +
        "- These are **free nuclear divisions**: nuclear division is not followed by cell wall formation. Cell walls are laid down only after the 8-nucleate stage.",
      table: {
        columns: ["Step", "Division", "Result"],
        rows: [
          { cells: ["Megaspore mother cell to dyad", "Meiosis-I", "Two cells"] },
          {
            cells: ["Dyad to tetrad", "Meiosis-II", "Four haploid megaspores"],
            pyqExampleId: "35df11dd-2597-479f-90ad-43a9fca669c3",
            noteAmber: "Board 2026 MCQ gave the stages and asked the division at each arrow: Meiosis-I, Meiosis-II, no division, mitosis.",
          },
          { cells: ["Tetrad to functional megaspore", "No division", "Three megaspores degenerate, one stays"] },
          {
            cells: ["Functional megaspore to embryo sac", "Three free nuclear mitotic divisions", "8 nuclei, then walls: the mature embryo sac"],
            pyqExampleId: "385fef12-20b4-4b8c-968e-66ff2406ac49",
            noteAmber: "Board 2026 asked you to name the cell, describe each change up to the mature female gametophyte and draw it.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the kind of cell division that forms the megaspores, and the kind that forms the nuclei of the embryo sac.",
        steps: [
          "The megaspore mother cell forms megaspores by meiosis, so the megaspores are haploid.",
          "The functional megaspore's nucleus then divides by mitosis (free nuclear divisions) to make the nuclei of the embryo sac.",
        ],
        answer: "Meiosis forms the megaspores; mitosis forms the nuclei of the embryo sac",
      },
      practiceSet: [
        { prompt: "What is monosporic development of the embryo sac?", answer: "Formation of the embryo sac from a single functional megaspore" },
        { prompt: "In which region of the nucellus does the megaspore mother cell differentiate?", answer: "The micropylar region" },
        { prompt: "What are free nuclear divisions?", answer: "Nuclear divisions not followed immediately by cell wall formation" },
        { prompt: "Out of the four megaspores, how many are functional in most flowering plants?", answer: "One; the other three degenerate" },
      ],
      pyqExampleId: "95de5108-71c8-4545-9e32-b13421b87f2e",
      traps: [
        {
          title: "\"The megaspores divide by mitosis to form the tetrad\"",
          body: "The tetrad comes from meiosis of the megaspore mother cell. Mitosis comes later, inside the functional megaspore.",
        },
        {
          title: "Walls after every division",
          body: "The first three divisions in the functional megaspore are free nuclear. The walls appear only after the 8-nucleate stage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbsr-embryosac",
      name: "The mature embryo sac: 7 cells, 8 nuclei",
      intuition:
        "After the walls form, eight nuclei end up in seven cells. Three cells cluster at the micropylar end to receive the pollen tube, three sit at the chalazal end, and one large central cell keeps two nuclei. Count the central cell once but its nuclei twice, and you get 7 cells and 8 nuclei.",
      definition:
        "- Six of the eight nuclei are surrounded by cell walls and organised into cells; the remaining two, the **polar nuclei**, sit below the egg apparatus in the large **central cell**.\n" +
        "- At the **micropylar end**, three cells form the **egg apparatus**: two **synergids** and one **egg cell**.\n" +
        "- The synergids have special cellular thickenings at the micropylar tip called the **filiform apparatus**, which guides the pollen tube into the synergid.\n" +
        "- Three cells at the **chalazal end** are the **antipodals**.\n" +
        "- So a typical angiosperm embryo sac at maturity is **8-nucleate and 7-celled**. Draw it with the micropylar end below, the egg apparatus, the central cell with its two polar nuclei, and the antipodals at the chalazal end.",
      table: {
        columns: ["Cell", "Number", "Position", "Role"],
        rows: [
          { cells: ["Egg cell", "1", "Micropylar end, in the egg apparatus", "Fuses with a male gamete to form the zygote"] },
          {
            cells: ["Synergids", "2", "Micropylar end, beside the egg", "Filiform apparatus guides the pollen tube"],
            pyqExampleId: "9c6151f2-e5da-4f4a-a963-d28e7f3c47ea",
            noteAmber: "Board 2023 asked you to describe how the nuclei and cells are arranged in a mature embryo sac.",
          },
          {
            cells: ["Central cell", "1 (with 2 polar nuclei)", "Centre of the embryo sac", "Its polar nuclei fuse with a male gamete in triple fusion"],
            pyqExampleId: "fc75eb8f-c061-40f7-9589-d41a6b11e4c7",
            noteAmber: "Board 2025 asked the structure of the mature embryo sac and how triple fusion is achieved.",
          },
          { cells: ["Antipodals", "3", "Chalazal end", "Lie opposite the egg apparatus"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which three cells make up the egg apparatus, and at which end of the embryo sac do they lie?",
        steps: [
          "The egg apparatus is one egg cell and two synergids.",
          "They are grouped at the micropylar end, where the pollen tube enters.",
        ],
        answer: "One egg cell and two synergids, at the micropylar end",
      },
      practiceSet: [
        { prompt: "How many polar nuclei are in the central cell, and where are they?", answer: "Two, situated below the egg apparatus in the large central cell" },
        { prompt: "Where are the antipodal cells placed in the embryo sac?", answer: "At the chalazal end" },
        { prompt: "Why is the mature embryo sac called 8-nucleate but 7-celled?", answer: "The central cell holds two polar nuclei, so eight nuclei sit in seven cells" },
      ],
      pyqExampleId: "ce68ba5e-1b82-406f-8dec-8994d4680b0f",
      traps: [
        {
          title: "Counting the polar nuclei as two cells",
          body: "The two polar nuclei share one central cell. That is why there are 8 nuclei but only 7 cells.",
        },
        {
          title: "Putting the filiform apparatus on the egg",
          body: "The filiform apparatus belongs to the synergids, at their micropylar tip, not to the egg cell.",
        },
        {
          title: "Antipodals at the micropylar end",
          body: "The antipodals are at the chalazal end. The micropylar end holds the egg apparatus.",
        },
      ],
    },
  ],
};
