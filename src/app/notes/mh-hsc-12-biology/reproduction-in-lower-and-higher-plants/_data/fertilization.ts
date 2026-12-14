import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_FERTILIZATION_NOTE: SubtopicNote = {
  subtopicName: "Double Fertilization",
  title: "Double Fertilization",
  oneLineDefinition:
    "How the pollen tube reaches and enters the embryo sac, syngamy and triple fusion by the two male gametes, and why double fertilization matters to angiosperms.",
  whyItMatters:
    "4 questions. Two were set in board papers: the significance of double fertilization (March 2024), and the definitions of siphonogamy, parthenocarpy and polyembryony (February 2026). The textbook adds a full description of the process and why 20 ovules need at least 20 pollen grains.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-tube-entry",
      name: "The pollen tube's path and entry",
      intuition:
        "The male gametes of a flowering plant cannot swim, so the pollen tube is their road. It grows down from the stigma, through the style and ovary, into the ovule, and then into the embryo sac. Chemicals from the synergids act as signposts, and the tube bursts inside a synergid to drop off its two gametes.",
      definition:
        "- After landing, the pollen grain germinates and its tube passes through the **stigma, style and ovary chamber** and enters the **ovule**.\n" +
        "- Its growth is **guided by chemicals secreted by the synergids**.\n" +
        "- It usually enters the ovule through the **micropyle (porogamy)**; in some cases through the **chalaza (chalazogamy)**, or by **piercing the integuments (mesogamy)**.\n" +
        "- It penetrates the embryo sac at its **micropylar end** and enters **one of the synergids**, absorbs its watery contents, then **ruptures** and releases its contents, including the **two non-motile male gametes**.\n" +
        "- **Siphonogamy:** carrying non-motile male gametes through the hollow pollen tube. It ensures that fertilization takes place.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Porogamy", "The pollen tube enters the ovule through the micropyle (the usual way)"] },
          { cells: ["Chalazogamy", "The pollen tube enters the ovule through the chalaza"] },
          { cells: ["Mesogamy", "The pollen tube enters the ovule by piercing the integuments"] },
          {
            cells: ["Siphonogamy", "Non-motile male gametes are carried to the egg through the hollow pollen tube"],
            noteAmber: "Board February 2026 asked to define siphonogamy.",
          },
        ],
      },
      pyqExampleId: "731fbc24-03f0-4fb1-8231-8c061578097c",
      selfCheckExample: {
        prompt: "A pollen tube enters an ovule by piercing its integuments. Name this mode of entry and the usual mode.",
        steps: [
          "Entry by piercing the integuments is mesogamy.",
          "The usual mode is entry through the micropyle, called porogamy.",
        ],
        answer: "Mesogamy; the usual mode is porogamy.",
      },
      practiceSet: [
        { prompt: "What guides the growth of the pollen tube towards the ovule?", answer: "Chemicals secreted by the synergids" },
        { prompt: "Which cell of the embryo sac does the pollen tube enter?", answer: "One of the synergids" },
        { prompt: "What does the pollen tube absorb from the synergid before it ruptures?", answer: "Its watery contents" },
        { prompt: "Through which part of the ovule does the pollen tube enter in chalazogamy?", answer: "The chalaza" },
      ],
      traps: [
        {
          title: "Siphonogamy is not syngamy",
          body: "**Siphonogamy** is carrying the gametes through the pollen tube. **Syngamy** is the fusion of a male gamete with the egg. The words look alike; the board asks both.",
        },
        {
          title: "Porogamy, chalazogamy, mesogamy",
          body: "Match each by its entry point: **pore** (micropyle), **chalaza**, and through the integuments (the middle, \"meso\"). The micropyle is the usual route.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-syngamy-triple",
      name: "Syngamy and triple fusion",
      intuition:
        "Both male gametes from one pollen tube go to work in the same embryo sac. One joins the egg to start a new plant. The other joins the central cell to start the food store. Two fusions in one embryo sac is why it is called double fertilization.",
      definition:
        "- **Double fertilization** is the fertilization mechanism of flowering (angiospermic) plants in which **both male gametes** take part. It was discovered by **Nawaschin** in liliaceous plants such as *Lilium* and *Fritillaria*.\n" +
        "- **Syngamy:** one haploid male gamete fuses with the haploid egg, giving a **diploid zygote**, which develops into the **embryo**. It is **generative fertilization**.\n" +
        "- **Triple fusion:** the second haploid male gamete fuses with the **diploid secondary nucleus**, giving the **triploid primary endosperm nucleus (PEN)**, which develops into the **endosperm**. It is **vegetative fertilization**.\n" +
        "- Since each ovule uses both male gametes of one pollen tube, one pollen grain is needed for each ovule.",
      table: {
        columns: ["Feature", "Syngamy", "Triple fusion"],
        rows: [
          { cells: ["Fusing partners", "One male gamete and the egg", "Second male gamete and the secondary nucleus"] },
          { cells: ["Product and ploidy", "Zygote, diploid (2n)", "Primary endosperm nucleus, triploid (3n)"] },
          { cells: ["Develops into", "Embryo", "Endosperm"] },
          { cells: ["Type of fertilization", "Generative", "Vegetative"] },
        ],
      },
      pyqExampleId: "8d334ad9-38dc-4ff2-8574-bda06bc8699a",
      selfCheckExample: {
        prompt: "Who discovered double fertilization, and in which plants?",
        steps: ["It was discovered by Nawaschin.", "He worked on liliaceous plants such as *Lilium* and *Fritillaria*."],
        answer: "Nawaschin, in *Lilium* and *Fritillaria*.",
      },
      practiceSet: [
        { prompt: "Which of the two fusions is called vegetative fertilization?", answer: "Triple fusion" },
        { prompt: "What is the ploidy of the primary endosperm nucleus?", answer: "Triploid (3n)" },
        { prompt: "How many male gametes take part in double fertilization in one embryo sac?", answer: "Two" },
      ],
      traps: [
        {
          title: "Generative and vegetative are not to be swapped",
          body: "**Syngamy** (egg + male gamete) is **generative** fertilization. **Triple fusion** (secondary nucleus + male gamete) is **vegetative** fertilization.",
        },
        {
          title: "Describe in order",
          body: "A full description goes: pollen tube growth, entry into the ovule, entry into a synergid, release of two gametes, syngamy, triple fusion. Writing the fusions first and the tube after breaks the sequence the marks follow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-df-significance",
      name: "Significance of double fertilization",
      intuition:
        "Double fertilization ties the food store to the embryo. Endosperm forms only when a male gamete reaches the central cell, which happens only when the egg is being fertilized too. So the plant never wastes food on an ovule that has no embryo.",
      definition:
        "- It is a **unique feature of angiosperms**.\n" +
        "- It ensures that the parent plant gives a seed a **food store only if the egg is fertilized**.\n" +
        "- The **diploid zygote** develops into an embryo, and so into a new plant.\n" +
        "- The **triploid PEN** develops into the nutritive **endosperm**.\n" +
        "- It **restores the diploid condition** by the fusion of a haploid male gamete with the haploid egg (syngamy).\n" +
        "- It also helps to **avoid polyembryony**.",
      table: {
        columns: ["Point", "Why it matters"],
        rows: [
          { cells: ["Unique to angiosperms", "No other plant group shows it"] },
          { cells: ["Food store only for a fertilized egg", "Food is not wasted on ovules that will not form an embryo"] },
          { cells: ["Zygote forms the embryo", "Gives the new plant"] },
          { cells: ["PEN forms the endosperm", "Nourishes the developing embryo"] },
          { cells: ["Restores the diploid condition", "Syngamy of two haploid gametes gives a diploid zygote"] },
          { cells: ["Avoids polyembryony", "Helps to avoid more than one embryo forming in a seed"] },
        ],
      },
      pyqExampleId: "8c3a01f7-97fb-4c23-a8f4-32fd77f01506",
      selfCheckExample: {
        prompt: "A student writes: \"Double fertilization is seen in all seed plants.\" Correct the statement.",
        steps: ["Double fertilization is a unique feature of angiosperms (flowering plants)."],
        answer: "Double fertilization is seen only in angiosperms.",
      },
      practiceSet: [
        { prompt: "Which product of double fertilization nourishes the embryo?", answer: "The endosperm, from the triploid primary endosperm nucleus" },
        { prompt: "Through which of the two fusions is the diploid condition restored?", answer: "Syngamy" },
        { prompt: "What is the ploidy of the zygote?", answer: "Diploid (2n)" },
      ],
      traps: [
        {
          title: "List points, not the process",
          body: "\"What is the significance\" wants the points (unique to angiosperms, food store only if the egg is fertilized, restores diploidy, and so on). Describing the steps of fertilization instead does not answer it.",
        },
        {
          title: "Endosperm is triploid, the zygote diploid",
          body: "Triple fusion gives **3n**, syngamy gives **2n**. Writing the endosperm as diploid confuses it with the secondary nucleus it came from.",
        },
      ],
    },
  ],
};
