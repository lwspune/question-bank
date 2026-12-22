import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SR_PISTIL_NOTE: SubtopicNote = {
  subtopicName: "Pistil, Megasporangium and Embryo Sac",
  title: "Pistil, Megasporangium (Ovule) and Embryo Sac",
  oneLineDefinition:
    "The parts of an ovule, megasporogenesis and the monosporic embryo sac, the seven cells and eight nuclei of the mature embryo sac, and how the filiform apparatus of the synergids guides the pollen tube.",
  whyItMatters:
    "2 questions, both Section A MCQs: in 2024, which cell is not part of the egg apparatus, and in 2026, which structure guides the pollen tube into a synergid. Both turn on knowing which cell sits at which end of the embryo sac.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhbsr-megaspore",
      name: "The ovule and megasporogenesis: one mother cell, one embryo sac",
      intuition:
        "The ovule is a small sac hanging from the placenta on a stalk. Deep inside, in the nucellus, one large cell (the megaspore mother cell) goes through meiosis and makes four megaspores, just as a pollen mother cell does. The difference is what happens next: three of the four die, and only one grows into the embryo sac. So the female side is thrifty where the male side is generous.",
      definition:
        "- The ovule (**megasporangium**) is attached to the placenta by a stalk, the **funicle**. The point where the body of the ovule joins the funicle is the **hilum**.\n" +
        "- One or two **integuments** wrap the ovule, leaving a small opening at the tip, the **micropyle**. The basal end opposite it is the **chalaza**.\n" +
        "- Inside the integuments is the **nucellus**, whose cells are rich in reserve food. The embryo sac lies in the nucellus.\n" +
        "- **Megasporogenesis**: a single **megaspore mother cell (MMC)** forms in the micropylar region of the nucellus and undergoes **meiosis**, giving **four megaspores**.\n" +
        "- In most flowering plants **one megaspore is functional** and three degenerate. An embryo sac formed from a single megaspore is called **monosporic**.\n" +
        "- The functional megaspore's nucleus divides by **mitosis three times** (2, then 4, then 8 nuclei). These divisions are **free nuclear**: walls form only after the 8-nucleate stage.\n" +
        "- An ovary may hold one ovule (wheat, paddy, mango) or many (papaya, water melon, orchids).",
      formula: {
        label: "Meioses needed to set a number of seeds",
        latex: "M = N_{\\text{seeds}} + \\frac{N_{\\text{seeds}}}{4}",
        symbols: [
          { symbol: "\\(N_{\\text{seeds}}\\)", meaning: "number of seeds, each needing one embryo sac and one pollen grain" },
          { symbol: "\\(M\\)", meaning: "total meiotic divisions: one per megaspore mother cell, plus one per four pollen grains" },
        ],
      },
      authoredExample: {
        prompt: "A fruit has 120 seeds. How many meiotic divisions were needed in all to form them?",
        steps: [
          "Each seed needs one embryo sac, and one megaspore mother cell (one meiosis) gives only one embryo sac: 120 meioses.",
          "Each seed also needs one pollen grain, and one meiosis gives four pollen grains: \\(120 \\div 4 = 30\\) meioses.",
          "Total: \\(M = 120 + 30 = 150\\).",
        ],
        answer: "150 meiotic divisions",
      },
      selfCheckExample: {
        prompt: "How many meiotic divisions are needed to form 48 seeds?",
        steps: [
          "Female side: 48 megaspore mother cells, so 48 meioses.",
          "Male side: \\(48 \\div 4 = 12\\) meioses.",
          "Total: \\(48 + 12 = 60\\).",
        ],
        answer: "60 meiotic divisions",
      },
      practiceSet: [
        { prompt: "How many megaspores degenerate in monosporic development?", answer: "Three" },
        { prompt: "How many mitotic divisions turn the nucleus of the functional megaspore into eight nuclei?", answer: "Three (1 to 2, 2 to 4, 4 to 8)" },
        { prompt: "What is the junction between the body of the ovule and the funicle called?", answer: "The hilum" },
        { prompt: "Which end of the ovule lies opposite the micropyle?", answer: "The chalaza" },
      ],
      traps: [
        {
          title: "Dividing the ovule meioses by four",
          body: "Only the male count is divided by four, because one meiosis gives four pollen grains. On the female side one meiosis gives one embryo sac, so the number of meioses equals the number of seeds.",
        },
        {
          title: "Hilum and funicle mixed up",
          body: "The funicle is the stalk; the hilum is only the point where the stalk joins the ovule.",
        },
        {
          title: "Walls after each mitosis",
          body: "The three divisions in the embryo sac are free nuclear. Cell walls are laid down only after the 8-nucleate stage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsr-sevencells",
      name: "The mature embryo sac: three groups, seven cells, eight nuclei",
      intuition:
        "Picture the embryo sac as a bus with seats at both ends. At the front, near the micropyle, sit three cells: the egg and its two helpers, the synergids. At the back, near the chalaza, sit three antipodal cells. The big middle seat is one central cell holding two polar nuclei. Count the cells and you get seven; count the nuclei and you get eight, because one cell holds two.",
      definition:
        "- After the 8-nucleate stage, **six** nuclei get cell walls and become cells; the other **two**, the **polar nuclei**, lie below the egg apparatus in the large **central cell**.\n" +
        "- At the **micropylar end**, three cells form the **egg apparatus**: **two synergids** and **one egg cell**.\n" +
        "- At the **chalazal end** are **three antipodal cells**.\n" +
        "- The **central cell** has **two polar nuclei**.\n" +
        "- So a typical mature embryo sac is **8-nucleate but 7-celled**. It is the **female gametophyte** and is haploid.",
      table: {
        columns: ["Position in the embryo sac", "Cells", "Nuclei", "Part of the egg apparatus?"],
        rows: [
          { cells: ["Micropylar end", "1 egg cell", "1", "Yes"] },
          { cells: ["Micropylar end", "2 synergids (with the filiform apparatus)", "2", "Yes"] },
          { cells: ["Middle", "1 central cell", "2 (the polar nuclei)", "No"] },
          { cells: ["Chalazal end", "3 antipodal cells", "3", "No"] },
          { cells: ["Whole embryo sac", "7 cells", "8", "Three of the seven cells"] },
        ],
      },
      selfCheckExample: {
        prompt: "An embryo sac has 8 nuclei but only 7 cells. Which cell explains the difference, and where does it lie?",
        steps: [
          "Six of the eight nuclei are walled off as separate cells: egg, two synergids and three antipodals.",
          "The remaining two nuclei, the polar nuclei, share one large central cell in the middle of the sac.",
        ],
        answer: "The central cell, in the middle of the embryo sac, holds two polar nuclei",
      },
      practiceSet: [
        { prompt: "At which end of the embryo sac are the antipodal cells?", answer: "At the chalazal end" },
        { prompt: "Where in the embryo sac do the polar nuclei lie?", answer: "Below the egg apparatus, in the large central cell" },
        { prompt: "Is the embryo sac haploid or diploid?", answer: "Haploid: it is the female gametophyte" },
      ],
      pyqExampleId: "afcc4006-9f13-4cc9-a75f-7f3a2029284b",
      traps: [
        {
          title: "Antipodals at the micropylar end",
          body: "The egg apparatus is at the micropylar end; the antipodals are at the opposite, chalazal end. That is why antipodals are not part of the egg apparatus.",
        },
        {
          title: "The filiform apparatus counted as outside the egg apparatus",
          body: "The filiform apparatus is a thickening on the synergids, and the synergids belong to the egg apparatus. So it IS associated with the egg apparatus.",
        },
        {
          title: "Two polar nuclei counted as two cells",
          body: "The two polar nuclei share one central cell. Counting them as two cells gives 8 cells, which is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsr-filiform",
      name: "Synergids and the filiform apparatus: the pollen tube's guide",
      intuition:
        "The pollen tube has a long way to travel: down the style, into the ovary, through the micropyle. At the last step it must find the right cell. The synergids carry finger-like thickenings at their micropylar tips, the filiform apparatus, and these guide the tube into a synergid, where it bursts and frees the two male gametes.",
      definition:
        "- The **synergids** have special cellular thickenings at the **micropylar tip**, called the **filiform apparatus**.\n" +
        "- The filiform apparatus **guides the entry of the pollen tube** into the synergid.\n" +
        "- The path of the pollen tube: out through a **germ pore**, through the tissues of the **stigma and style**, into the **ovary**, into the ovule through the **micropyle**, and then into **one synergid** through the filiform apparatus.\n" +
        "- In the synergid the tube releases the **two male gametes**, which then move to the egg and the central cell.",
      table: {
        columns: ["Step", "Where", "What happens"],
        rows: [
          { cells: ["1", "Stigma", "The pollen grain germinates; the tube grows out of a germ pore"] },
          { cells: ["2", "Style", "The tube grows through the tissues of the stigma and style"] },
          { cells: ["3", "Ovule", "The tube reaches the ovary and enters the ovule through the micropyle"] },
          { cells: ["4", "Synergid", "Guided by the filiform apparatus, it enters one synergid and releases two male gametes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Through which opening does the pollen tube enter the ovule, and into which cell of the embryo sac does it then pass?",
        steps: [
          "The integuments leave one small opening at the tip of the ovule, the micropyle, and the tube enters there.",
          "It then passes into one of the two synergids.",
        ],
        answer: "Through the micropyle, then into a synergid",
      },
      practiceSet: [
        { prompt: "On which cells of the embryo sac is the filiform apparatus found?", answer: "On the synergids, at their micropylar tips" },
        { prompt: "How many male gametes does the pollen tube release into the synergid?", answer: "Two" },
        { prompt: "Through which part of the pollen wall does the pollen tube come out?", answer: "A germ pore" },
      ],
      pyqExampleId: "b0f0458b-f777-47bc-b812-8a8ffd36157f",
      traps: [
        {
          title: "Choosing the micropyle as the guide",
          body: "The micropyle is only the opening through which the tube enters the ovule. The structure that guides the tube into the synergid is the filiform apparatus.",
        },
        {
          title: "Filiform apparatus on the egg",
          body: "The filiform apparatus belongs to the synergids, not to the egg or the antipodals.",
        },
      ],
    },
  ],
};
