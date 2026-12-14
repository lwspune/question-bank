import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_ENDOSPERM_NOTE: SubtopicNote = {
  subtopicName: "Development of Endosperm",
  title: "Development of Endosperm",
  oneLineDefinition:
    "How the triploid primary endosperm nucleus forms the endosperm, and the nuclear, cellular and helobial types of endosperm with examples.",
  whyItMatters:
    "4 questions. Two were set in board papers: define endosperm and describe its types (July 2025), and explain the nuclear and helobial types with examples (February 2026). The textbook adds which nuclei form the endosperm and the ploidy of the secondary nucleus against the endosperm.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-pen",
      name: "From polar nuclei to endosperm",
      intuition:
        "The endosperm is the baby plant's packed lunch. It starts with two polar nuclei that fuse into one diploid nucleus, which then takes in the second male gamete and becomes triploid. That triploid nucleus divides again and again to build the food tissue.",
      definition:
        "- **Endosperm:** the nutritive tissue formed when the **triploid primary endosperm nucleus (PEN)** divides repeatedly by **mitosis**.\n" +
        "- After fertilization the **embryo and endosperm develop simultaneously**; the other cells of the embryo sac disorganize sooner or later.\n" +
        "- The formation of the triploid endosperm nucleus **triggers the cell divisions** that form the endosperm.\n" +
        "- **Mosaic endosperm:** endosperm with tissues of two different types; in corn it has patches of two different colours.",
      table: {
        columns: ["Stage", "Ploidy", "What happens"],
        rows: [
          { cells: ["Two polar nuclei", "Haploid (n) each", "Fuse just before fertilization"] },
          { cells: ["Secondary nucleus", "Diploid (2n)", "Fuses with the second male gamete (triple fusion)"] },
          { cells: ["Primary endosperm nucleus", "Triploid (3n)", "Divides repeatedly by mitosis"] },
          { cells: ["Endosperm", "Triploid (3n)", "Nutritive tissue for the developing embryo"] },
        ],
      },
      pyqExampleId: "71ba1e1b-1928-479c-8a47-add4db22ebbc",
      selfCheckExample: {
        prompt: "The leaf cells of a flowering plant have 14 chromosomes. How many chromosomes will its secondary nucleus and its endosperm cells carry?",
        steps: [
          "Leaf cells are diploid: \\(2n = 14\\), so \\(n = 7\\).",
          "The secondary nucleus is diploid: 14.",
          "The endosperm is triploid: \\(3 \\times 7 = 21\\).",
        ],
        answer: "Secondary nucleus 14; endosperm 21",
      },
      practiceSet: [
        { prompt: "What is mosaic endosperm? Name a plant that shows it.", answer: "Endosperm with tissues of two different types (patches of two colours); corn" },
        { prompt: "What triggers the cell divisions that form the endosperm?", answer: "The formation of the triploid primary endosperm nucleus" },
        { prompt: "Which two structures develop simultaneously in the ovule after fertilization?", answer: "The embryo and the endosperm" },
      ],
      traps: [
        {
          title: "Secondary nucleus and endosperm differ in ploidy",
          body: "The **secondary nucleus** is **2n**; after triple fusion the endosperm is **3n**. The secondary nucleus is not yet endosperm.",
        },
        {
          title: "The endosperm divides by mitosis",
          body: "The primary endosperm nucleus forms the endosperm by **repeated mitosis**. No meiosis happens after fertilization in this story.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-endosperm-types",
      name: "Nuclear, cellular and helobial endosperm",
      intuition:
        "The three types differ only in when the walls come. In nuclear endosperm the nucleus divides many times first and walls come late. In cellular endosperm a wall follows every division from the start. Helobial sits in between: one wall first, then free nuclear divisions in each half.",
      definition:
        "On the basis of the mode of development there are three types:\n" +
        "- **Nuclear type:** the most common, in **161 angiosperm families**. The PEN divides by mitosis **without wall formation**, giving many free nuclei. A big central vacuole pushes the nuclei to the periphery. Later walls form and the endosperm becomes multicellular; in several cases wall formation stays incomplete (wheat, sunflower, coconut). Coconut has multicellular endosperm outside and free nuclear, vacuolated endosperm in the centre.\n" +
        "- **Cellular type:** each division of the PEN is **immediately followed by wall formation**, so the endosperm is cellular from the beginning. Seen in **72 families of dicots** (Balsam, *Petunia*, *Adoxa*).\n" +
        "- **Helobial type:** in the order **Helobiales of monocotyledons**. The first division is followed by a **transverse wall** that divides the cell **unequally**: a **smaller chalazal cell** and a **larger micropylar cell**. The nuclei in each cell then divide by free nuclear divisions, and walls later form in the micropylar chamber. It is **intermediate** between the nuclear and cellular types (*Asphodelus*).",
      table: {
        columns: ["Feature", "Nuclear", "Cellular", "Helobial"],
        rows: [
          { cells: ["First division of the PEN", "Free nuclear, no wall", "Followed at once by a wall", "Followed by a transverse wall making unequal cells"] },
          { cells: ["Later", "Central vacuole pushes nuclei to the edge; walls form later, sometimes incomplete", "Stays cellular from the beginning", "Free nuclear divisions in each cell; walls later in the micropylar chamber"] },
          { cells: ["Where found", "Most common, 161 families", "72 families of dicots", "Order Helobiales of monocots"] },
          {
            cells: ["Examples", "Wheat, sunflower, coconut", "Balsam, *Petunia*, *Adoxa*", "*Asphodelus*"],
            noteAmber: "Board July 2025 asked all three types; board February 2026 asked nuclear and helobial with examples.",
          },
        ],
      },
      pyqExampleId: "4eef9b5a-bde4-4de6-b643-c84ea40827b4",
      selfCheckExample: {
        prompt: "In coconut, the outer endosperm is multicellular while the centre is free nuclear and vacuolated. Which type of endosperm development is this, and why is the centre not cellular?",
        steps: [
          "The endosperm starts with free nuclear divisions and walls come later: the nuclear type.",
          "In coconut the wall formation stays incomplete, so the centre remains free nuclear.",
        ],
        answer: "Nuclear type, with incomplete wall formation in the centre.",
      },
      practiceSet: [
        { prompt: "Which type of endosperm is intermediate between the other two?", answer: "The helobial type" },
        { prompt: "In about how many dicot families is cellular endosperm seen?", answer: "72 families" },
        { prompt: "In helobial endosperm, which of the two cells formed by the first division is larger?", answer: "The micropylar cell" },
      ],
      traps: [
        {
          title: "Chalazal smaller, micropylar larger",
          body: "In the helobial type the transverse wall gives a **smaller chalazal** cell and a **larger micropylar** cell, and walls later form in the **micropylar** chamber.",
        },
        {
          title: "One example per type",
          body: "Each type described without its example loses a mark: nuclear (wheat, sunflower, coconut), cellular (Balsam, *Petunia*, *Adoxa*), helobial (*Asphodelus*).",
        },
        {
          title: "Nuclear means walls come late",
          body: "In nuclear endosperm the first divisions are **free nuclear**, without walls. Saying walls form after each division describes the **cellular** type instead.",
        },
      ],
    },
  ],
};
