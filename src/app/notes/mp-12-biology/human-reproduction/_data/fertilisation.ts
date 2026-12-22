import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HR_FERTILISATION_NOTE: SubtopicNote = {
  subtopicName: "Fertilisation and Implantation",
  title: "Fertilisation and Implantation",
  oneLineDefinition:
    "Where the sperm meets the ovum, how only one sperm gets in, how the sex of the baby is fixed, and the cleavage, morula, blastocyst and implantation that follow.",
  whyItMatters:
    "2 questions, both on the same fact: the region of the fallopian tube where fertilisation happens, as a fill in the blank in 2023 and as an MCQ in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhr-ampulla-zygote",
      name: "Fertilisation in the ampulla, then cleavage and implantation",
      intuition:
        "Fertilisation is a meeting that needs both people at the same place at the same time. The sperms swim up and the ovum drifts down, and they meet in the wide ampulla of the oviduct. If either is late, there is no zygote, which is why not every mating leads to pregnancy.",
      definition:
        "- **Insemination:** semen is released into the vagina. The sperms swim through the cervix and the uterus and reach the **ampullary region** of the fallopian tube.\n" +
        "- The ovum is also carried to the ampulla. **Fertilisation** (fusion of a sperm with an ovum) happens there, and only if both arrive at the same time.\n" +
        "- A sperm touching the **zona pellucida** causes changes that **block other sperms**, so only one sperm fertilises an ovum. **Acrosome** secretions help it through the zona and the plasma membrane.\n" +
        "- Its entry makes the secondary oocyte finish **meiosis II**, giving the haploid ovum (ootid) and a second polar body. The two haploid nuclei fuse into a **diploid zygote**.\n" +
        "- **Sex is fixed at fertilisation:** every ovum carries X; half the sperms carry X and half Y. X sperm gives XX (girl), Y sperm gives XY (boy). So the father's sperm decides the sex.\n" +
        "- **Cleavage:** mitosis as the zygote moves through the isthmus, giving 2, 4, 8, 16 **blastomeres**. An embryo of 8 to 16 blastomeres is a **morula**.\n" +
        "- The morula becomes a **blastocyst**: an outer **trophoblast** and an **inner cell mass**. The trophoblast attaches to the endometrium and the blastocyst gets embedded in it: **implantation**, which leads to pregnancy.",
      table: {
        columns: ["Event", "Where it happens"],
        rows: [
          {
            cells: ["Fertilisation", "Ampulla (ampullary region) of the fallopian tube"],
            noteAmber: "Board 2023 (blank) and Board 2026 (MCQ) both asked this.",
          },
          { cells: ["Cleavage", "In the isthmus, on the way to the uterus"] },
          { cells: ["Morula to blastocyst", "Moving into the uterus"] },
          { cells: ["Implantation", "Endometrium of the uterus"] },
        ],
      },
      selfCheckExample: {
        prompt: "A couple already has two daughters. Which parent's gamete decides whether the third child is a boy, and why?",
        steps: [
          "Every ovum carries an X chromosome.",
          "Half of the sperms carry X and half carry Y, so the sperm that fertilises the ovum decides XX or XY.",
        ],
        answer: "The father's sperm decides the sex, since only sperms can carry a Y chromosome",
      },
      practiceSet: [
        { prompt: "What name is given to an embryo with 8 to 16 blastomeres?", answer: "Morula" },
        { prompt: "Which layer of the blastocyst attaches to the endometrium?", answer: "The trophoblast" },
        { prompt: "How does the ovum stop a second sperm from entering?", answer: "The first sperm's contact with the zona pellucida changes it and blocks other sperms" },
      ],
      pyqExampleId: "ab3b58f3-74d6-4bed-b931-3fec2bd7b06c",
      traps: [
        {
          title: "Isthmus or uterus for fertilisation",
          body: "Fertilisation happens in the ampulla. The isthmus is where cleavage begins, and the uterus is where implantation happens. MCQs list all three beside the right answer.",
        },
        {
          title: "Blaming the mother for the baby's sex",
          body: "The ovum always carries X. A Y chromosome can come only from the sperm, so the sex of the baby depends on the sperm.",
        },
      ],
    },
  ],
};
