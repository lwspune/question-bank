import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HR_FERTILISATION_NOTE: SubtopicNote = {
  subtopicName: "Fertilisation and Implantation",
  title: "Fertilisation, Cleavage and Implantation of the Blastocyst",
  oneLineDefinition:
    "Fertilisation in the ampullary region of the fallopian tube, the block to extra sperms, the zygote's cleavage into a morula and a blastocyst, and how the blastocyst implants in the endometrium.",
  whyItMatters:
    "1 question here, a fill in the blank from the 2026 Exam 2 paper: the stage formed from the zygote that is implanted in the uterus. Learn the order zygote, morula, blastocyst, so the right word is the one you pick from the list.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhr-blastocyst",
      name: "From fertilisation to the implanted blastocyst",
      intuition:
        "Fertilisation happens high up in the fallopian tube, far from the uterus. The zygote divides again and again while it travels down, so by the time it reaches the uterus it is a hollow ball of cells. Only this ball, the blastocyst, can stick to the uterus wall and sink into it.",
      definition:
        "- Sperms released into the vagina swim through the cervix and uterus to the **ampullary region of the fallopian tube**. The ovum is also carried there, and **fertilisation takes place in the ampullary region**. It happens only if the ovum and sperms reach it at the same time.\n" +
        "- A sperm touches the **zona pellucida** of the ovum and causes changes in the membrane that **block other sperms**, so only one sperm fertilises an ovum. Acrosome secretions help it enter.\n" +
        "- Sperm entry makes the secondary oocyte complete meiosis II, giving a haploid ovum and a second polar body. The haploid nuclei of sperm and ovum fuse into a **diploid zygote**.\n" +
        "- **Cleavage:** mitotic divisions of the zygote start as it moves through the isthmus towards the uterus, giving 2, 4, 8, 16 cells called **blastomeres**. An embryo of **8 to 16 blastomeres** is a **morula**.\n" +
        "- The morula keeps dividing and becomes a **blastocyst** as it moves into the uterus. Its cells form an outer layer, the **trophoblast**, and an **inner cell mass** attached to it.\n" +
        "- **Implantation:** the trophoblast attaches to the **endometrium**, the uterine cells divide rapidly and cover the blastocyst, and it becomes **embedded in the endometrium**. This leads to pregnancy. The inner cell mass becomes the embryo.",
      table: {
        columns: ["Stage", "What it is", "Where"],
        rows: [
          { cells: ["Zygote", "Diploid cell from the fusion of sperm and ovum nuclei", "Ampullary region of the fallopian tube"] },
          { cells: ["Morula", "Embryo of 8 to 16 blastomeres", "Moving down the fallopian tube"] },
          {
            cells: ["Blastocyst", "Trophoblast around an inner cell mass", "Enters the uterus and implants in the endometrium"],
            noteAmber: "Board 2026 asked which stage formed from the zygote is implanted.",
            pyqExampleId: "f5e71520-fa99-43a6-a7b0-184eeb332b03",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a blastocyst, which layer attaches to the uterus and which part becomes the embryo?",
        steps: [
          "The blastomeres of the blastocyst form an outer layer, the trophoblast, and an inner cell mass.",
          "The trophoblast attaches to the endometrium, and the inner cell mass differentiates into the embryo.",
        ],
        answer: "The trophoblast attaches to the endometrium; the inner cell mass becomes the embryo",
      },
      practiceSet: [
        { prompt: "In which part of the female tract do the sperm and ovum meet and fuse?", answer: "The ampullary region of the fallopian tube" },
        { prompt: "What is a morula?", answer: "An embryo of 8 to 16 blastomeres" },
        { prompt: "What are the cells formed by cleavage of the zygote called?", answer: "Blastomeres" },
        { prompt: "Which layer of the ovum does the sperm touch first?", answer: "The zona pellucida" },
      ],
      pyqExampleId: "f5e71520-fa99-43a6-a7b0-184eeb332b03",
      traps: [
        {
          title: "Writing morula in the blank",
          body: "The morula comes before the blastocyst and never implants. The stage that is implanted in the uterus is the blastocyst.",
        },
        {
          title: "Placing fertilisation in the uterus",
          body: "Fertilisation takes place in the ampullary region of the fallopian tube. Only the blastocyst reaches the uterus.",
        },
        {
          title: "Mixing up trophoblast and inner cell mass",
          body: "The trophoblast only attaches to the endometrium. The embryo comes from the inner cell mass.",
        },
      ],
    },
  ],
};
