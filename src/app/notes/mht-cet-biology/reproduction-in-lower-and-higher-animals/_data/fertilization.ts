import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_FERTILIZATION_NOTE: SubtopicNote = {
  subtopicName: "Fertilization",
  title: "Fertilization: Sperm Lysins, Acrosome Reaction and Activation of the Egg",
  oneLineDefinition:
    "How one sperm gets through the corona radiata and zona pellucida, what the acrosome reaction includes, how polyspermy is blocked, and what the egg does once the sperm is in.",
  whyItMatters:
    "5 questions: one from 2025 (9 April Shift I) and four from 2026 (21, 22, 23 and 26 April). Three are on the sperm's entry (which reaction is not acrosomal, where the fertilizin receptors sit, which enzymes the acrosome releases) and two on the activated egg (the second polar body and whose centriole makes the spindle).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-sperm-entry",
      name: "Sperm entry and the acrosome reaction",
      intuition:
        "The egg is wrapped like a parcel: a layer of cells, then a jelly coat, then its own membrane. The sperm carries its own tools in the acrosome to cut through each layer, but the jelly coat first checks that the sperm is of the right species.",
      definition:
        "**Capacitation:** in the female tract about half the sperms are destroyed; the rest are activated over **5 to 6 hours** (acrosome membrane thins, Ca²⁺ enters, tails whip). Of 200 to 400 million sperms only a few hundred reach the **ampulla**, and **one** fertilizes the egg.\n\n" +
        "**Steps of entry, in order:**\n" +
        "- **Lysins:** the acrosome releases **hyaluronidase** and corona penetrating enzymes, which dissolve the **corona radiata**.\n" +
        "- **Compatibility reaction:** the **zona pellucida** carries **fertilizin receptor proteins (ZP3, ZP2)**. Fertilizin binds the sperm's **antifertilizin**; this attracts sperms and is **species specific**.\n" +
        "- **Acrosome reaction:** at the animal pole the acrosome ruptures and releases **acrosin (zona lysin)**, which acts on the zona pellucida. The egg forms a **fertilization cone (cone of reception)**, a **weak wave of depolarisation** follows, the membranes dissolve, and the sperm nucleus and centrioles enter.\n" +
        "- **Cortical reaction:** the vitelline membrane becomes the **fertilization membrane** and a perivitelline space forms, so **polyspermy** is prevented.",
      table: {
        columns: ["Step", "What it involves", "Part of the acrosome reaction?"],
        rows: [
          { cells: ["Corona penetration", "Hyaluronidase, corona penetrating enzymes", "No, it comes before"] },
          {
            cells: ["Fertilizin and antifertilizin", "Binding at the zona pellucida; species specific", "No, it is the compatibility reaction"],
            noteAmber: "9 April 2025 Shift I: the fertilizin and antifertilizin complex was the one option that is not an acrosomal reaction.",
            pyqExampleId: "1b666ca8-fe6c-443a-9883-47454188b102",
          },
          { cells: ["Release of zona lysin (acrosin)", "Digests the zona pellucida", "Yes"] },
          { cells: ["Cone of reception and depolarisation", "Egg membrane rises to meet the sperm head", "Yes"] },
          { cells: ["Cortical reaction", "Fertilization membrane blocks polyspermy", "No, it follows entry"] },
        ],
      },
      pyqExampleId: "2c943827-712f-497b-9810-8533f1be3018",
      selfCheckExample: {
        prompt: "In a dish, sperms of one species cluster around eggs of the same species but ignore eggs of another species, though both kinds of egg have a zona pellucida. Name the reaction at work and the two molecules involved.",
        steps: [
          "Attraction of sperms to the egg at the zona pellucida is the fertilizin and antifertilizin reaction.",
          "Fertilizin of the egg binds antifertilizin of the sperm, and the pairing is species specific.",
          "Because it decides which sperm can fertilize which egg, it is called the compatibility reaction.",
        ],
        answer: "The compatibility reaction: egg fertilizin binding sperm antifertilizin.",
      },
      practiceSet: [
        { prompt: "Which enzyme of the acrosome dissolves the corona radiata?", answer: "Hyaluronidase" },
        { prompt: "What is another name for the fertilization cone?", answer: "The cone of reception" },
        { prompt: "Which reaction turns the vitelline membrane into the fertilization membrane?", answer: "The cortical reaction" },
        { prompt: "How long does capacitation take?", answer: "5 to 6 hours" },
      ],
      traps: [
        {
          title: "Sperm lysins, not digestive enzymes",
          body: "The acrosome releases **hyaluronidase** and **acrosin (zona lysin)**. Trypsin and pepsin are gut enzymes; a statement giving them is the false one.",
        },
        {
          title: "The receptors are on the zona pellucida",
          body: "ZP3 and ZP2 are named after the **zona pellucida**. The corona radiata is a layer of cells, and the vitelline membrane is the egg's own membrane.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-egg-activation",
      name: "Activation of the egg and fusion of nuclei",
      intuition:
        "The egg is paused halfway through its last division. The touch of the sperm presses play: the egg finishes dividing, throws out a tiny second cell, and only then is it a true ovum ready to merge with the sperm.",
      definition:
        "- The ovulated egg is a **secondary oocyte** arrested at **metaphase II**.\n" +
        "- When the sperm head touches the vitelline membrane, the egg is **activated**: it completes **meiosis II** and gives out the **second polar body**, and the germinal vesicle forms the **female pronucleus**. Only now is it the **true ovum**.\n" +
        "- So a second polar body is the sign that **fertilization has occurred**; the first polar body forms before ovulation.\n" +
        "- The coverings of the two pronuclei break down and they fuse (**syngamy, karyogamy**) into a diploid **synkaryon**.\n" +
        "- The egg has **no centrioles**. The **proximal centriole of the sperm** forms the **synkaryon spindle** for the first cleavage.\n\n" +
        "**Significance:** completes oogenesis, restores the diploid number, supplies centrioles, brings variation, and decides the **sex** of the offspring.",
      table: {
        columns: ["Feature of the activated egg", "Comes from"],
        rows: [
          { cells: ["Completion of meiosis II", "The egg, on contact with the sperm"], pyqExampleId: "09060419-16a2-4824-b48b-a7b8a707c3c8" },
          { cells: ["Second polar body", "The egg's meiosis II"] },
          { cells: ["Female pronucleus", "The germinal vesicle"] },
          { cells: ["Centriole of the synkaryon spindle", "The sperm's proximal centriole"] },
        ],
      },
      pyqExampleId: "590fa712-12e1-43fb-ba1e-e0188ec4758c",
      selfCheckExample: {
        prompt: "In an experiment, an egg is entered by a sperm whose neck was damaged, and the zygote cannot form a spindle for its first cleavage. Explain why.",
        steps: [
          "The neck of the sperm holds its proximal and distal centrioles.",
          "The egg itself has no centrioles.",
          "The synkaryon spindle is formed with the help of the sperm's proximal centriole, so without it no spindle forms.",
        ],
        answer: "The zygote's spindle needs the sperm's proximal centriole; the egg has none of its own.",
      },
      practiceSet: [
        { prompt: "At which stage of meiosis is the ovulated human egg arrested?", answer: "Metaphase II" },
        { prompt: "Which centriole of the sperm forms the spindle of the zygote?", answer: "The proximal centriole" },
        { prompt: "What is the fused nucleus of the zygote called?", answer: "The synkaryon" },
        { prompt: "Give the two names for the fusion of the pronuclei.", answer: "Syngamy and karyogamy" },
      ],
      traps: [
        {
          title: "The egg has no centrioles",
          body: "Any option crediting the **ovum's** centriole with the spindle is false. The centrioles of the zygote come from the **sperm**.",
        },
        {
          title: "First polar body is too early",
          body: "The first polar body forms in meiosis I, before ovulation, so it proves nothing. The **second** polar body confirms fertilization.",
        },
      ],
    },
  ],
};
