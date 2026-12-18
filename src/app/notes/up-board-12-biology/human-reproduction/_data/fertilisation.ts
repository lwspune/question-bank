import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_HR_FERTILISATION_NOTE: SubtopicNote = {
  subtopicName: "Fertilisation and Implantation",
  title: "Fertilisation and Implantation",
  oneLineDefinition:
    "Where and how a sperm fertilises the ovum, how polyspermy is blocked, when the secondary oocyte completes meiosis II, how the sex of the baby is fixed, and the journey from zygote through morula and blastocyst to implantation in the endometrium.",
  whyItMatters:
    "3 UP Board questions, in 2023 and 2026: a short note on fertilisation, an MCQ on where it happens, and the type of division in cleavage.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbhr-fertilisation",
      name: "Fertilisation: site, single sperm entry and meiosis II",
      intuition:
        "Sperm and ovum must meet in one place, the ampulla of the fallopian tube, at the same time. The first sperm to touch the zona pellucida changes the membrane so no other sperm gets in. Its entry wakes the waiting oocyte, which finishes meiosis II and throws out a second polar body. Then the two haploid nuclei fuse.",
      definition:
        "- During coitus semen is released into the vagina (**insemination**). The sperms swim through the cervix and uterus to the **ampullary region** of the fallopian tube. The ovum is also carried to the ampullary region, **where fertilisation takes place**.\n" +
        "- Fertilisation can occur **only if the ovum and sperms reach the ampullary region at the same time**. That is why **not all copulations lead to fertilisation** and pregnancy.\n" +
        "- **Fertilisation** is the fusion of a sperm with an ovum. Humans reproduce sexually and fertilisation is **internal**.\n" +
        "- A sperm comes in contact with the **zona pellucida** and **induces changes in the membrane that block the entry of additional sperms**, so only one sperm fertilises an ovum.\n" +
        "- The **secretions of the acrosome** help the sperm enter the cytoplasm of the ovum through the zona pellucida and plasma membrane.\n" +
        "- The **entry of the sperm induces the completion of meiosis II** of the secondary oocyte. This division is also **unequal**, forming a **second polar body** and a haploid **ovum (ootid)**. The haploid nuclei of the sperm and ovum fuse to form a **diploid zygote**.\n" +
        "- **Sex of the baby**: all ova carry X; half the sperms carry X and half carry Y. XX gives a girl, XY a boy, so the **sex of the baby is decided by the father's sperm**.",
      table: {
        columns: ["Event", "What happens", "Why it matters"],
        rows: [
          {
            cells: ["Sperm touches the zona pellucida", "Changes in the membrane block other sperms", "Only one sperm fertilises an ovum"],
          },
          { cells: ["Acrosome secretions", "Help the sperm pass through the zona pellucida and plasma membrane", "Sperm enters the cytoplasm"] },
          {
            cells: ["Sperm entry", "Second polar body forms; a haploid ovum results", "The ovum becomes ready to fuse"],
          },
          {
            cells: ["Fusion of nuclei", "Haploid sperm and ovum nuclei fuse", "Diploid zygote; sex is fixed (XX or XY)"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A couple has regular intercourse but no pregnancy follows in a particular month. Give one reason from the process of fertilisation.",
        steps: [
          "Fertilisation happens only in the ampullary region of the fallopian tube.",
          "The ovum and the sperms must be carried there at the same time; if they are not, no fertilisation takes place.",
        ],
        answer: "The ovum and sperms did not reach the ampullary region at the same time",
      },
      practiceSet: [
        { prompt: "Name the exact site of fertilisation in a human female.", answer: "The ampullary region of the fallopian tube" },
        { prompt: "Which layer of the ovum does the sperm first contact and change to block other sperms?", answer: "The zona pellucida" },
        { prompt: "What is formed besides the haploid ovum when meiosis II is completed?", answer: "The second polar body" },
        { prompt: "What chromosome pattern makes a zygote develop into a male?", answer: "XY" },
      ],
      pyqExampleId: "5861b5ce-8ca0-4b60-ac38-ffc17db20a10",
      traps: [
        {
          title: "Meiosis II at ovulation",
          body: "The secondary oocyte is released in meiosis II and completes it only when the sperm enters its cytoplasm.",
        },
        {
          title: "Fertilisation in the uterus",
          body: "Fertilisation happens in the ampullary region of the fallopian tube. The uterus is where the blastocyst implants.",
        },
        {
          title: "\"The mother decides the sex\"",
          body: "Every ovum carries an X. The sperm carries X or Y, so the father's sperm decides the sex of the baby.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhr-implantation",
      name: "Cleavage, morula, blastocyst and implantation",
      intuition:
        "The zygote starts dividing while it travels down the tube. A small solid ball of cells, the morula, becomes a hollow ball, the blastocyst, with a skin of cells outside and a clump inside. The skin sticks to the uterine lining and the lining grows over it: that is implantation. The inside clump becomes the baby.",
      definition:
        "- **Cleavage**: mitotic division begins as the zygote moves through the **isthmus** towards the uterus, forming 2, 4, 8, 16 daughter cells called **blastomeres**.\n" +
        "- The embryo with **8 to 16 blastomeres** is a **morula**. The morula keeps dividing and becomes a **blastocyst** as it moves further into the uterus.\n" +
        "- In the blastocyst the blastomeres form an outer layer, the **trophoblast**, and an inner group of cells attached to it, the **inner cell mass**.\n" +
        "- The **trophoblast attaches to the endometrium**, and the **inner cell mass differentiates into the embryo**.\n" +
        "- After attachment the uterine cells divide rapidly and cover the blastocyst, so it becomes **embedded in the endometrium**: this is **implantation**, and it leads to **pregnancy**.",
      table: {
        columns: ["Stage", "What it is", "Where"],
        rows: [
          {
            cells: ["Zygote", "The diploid fertilised ovum", "Ampullary region of the fallopian tube"],
          },
          {
            cells: ["Morula", "Embryo of 8 to 16 blastomeres", "In the fallopian tube, moving to the uterus"],
          },
          {
            cells: ["Blastocyst", "Hollow ball: trophoblast outside, inner cell mass inside", "Uterus"],
          },
          { cells: ["Implantation", "Blastocyst embedded in the endometrium", "Uterine wall"] },
        ],
      },
      selfCheckExample: {
        prompt: "Once a blastocyst has attached to the uterine wall, how does it become embedded, and what does this lead to?",
        steps: [
          "After attachment, the cells of the uterus divide rapidly and cover the blastocyst.",
          "So the blastocyst becomes embedded in the endometrium; this leads to pregnancy.",
        ],
        answer: "The uterine cells divide rapidly and cover it; this leads to pregnancy",
      },
      practiceSet: [
        { prompt: "What is cleavage, and where does it start?", answer: "Mitotic division of the zygote; it starts as the zygote moves through the isthmus of the oviduct" },
        { prompt: "What are the cells formed by cleavage called?", answer: "Blastomeres" },
        { prompt: "Which embryonic stage gets implanted in the uterus?", answer: "The blastocyst" },
      ],
      pyqExampleId: "d3ca176a-450f-4705-8d73-921dc8c99349",
      traps: [
        {
          title: "The morula implants",
          body: "The morula turns into the blastocyst, and only the blastocyst implants in the endometrium.",
        },
        {
          title: "Trophoblast becomes the embryo",
          body: "The trophoblast attaches to the endometrium. The embryo comes from the inner cell mass.",
        },
      ],
    },
  ],
};
