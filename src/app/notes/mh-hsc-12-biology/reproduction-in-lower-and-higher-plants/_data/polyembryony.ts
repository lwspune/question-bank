import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_POLYEMBRYONY_NOTE: SubtopicNote = {
  subtopicName: "Polyembryony",
  title: "Polyembryony",
  oneLineDefinition:
    "More than one embryo in a seed: who first saw it, true and false polyembryony, the adventive and cleavage kinds, and its use in horticulture.",
  whyItMatters:
    "1 question, from the textbook exercise: how polyembryony can be used commercially. The board has also asked for its definition inside mixed \"explain the terms\" questions in March 2024 and February 2026 (filed on the Apomixis and Double Fertilization pages).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-polyembryony",
      name: "Kinds and uses of polyembryony",
      intuition:
        "Sow one *Citrus* seed and several seedlings can come up from it. In *Citrus* the extra embryos grow straight from the mother's diploid cells of the nucellus or integuments, not from a fertilized egg, so they are copies of the mother. That is exactly what a fruit grower wants.",
      definition:
        "- **Polyembryony** is the development of **more than one embryo inside a seed**, so that **several seedlings** emerge from it. It was first noticed by **Leeuwenhoek (1719)** in seeds of *Citrus*.\n" +
        "- The extra embryos come from **maternal and zygotic tissues** of the ovule.\n" +
        "- **True or false:** true if the embryos arise in the **same embryo sac**, false if they arise in **different embryo sacs of the same ovule**.\n" +
        "- **Adventive polyembryony:** an embryo develops **directly from a diploid cell of the nucellus or integuments**, as in *Citrus*.\n" +
        "- **Cleavage polyembryony:** the **zygote proembryo divides (cleaves)** into several units, and each unit forms an embryo.\n" +
        "- It **increases the chances of survival** of new plants. **Nucellar embryos give genetically uniform, parental-type seedlings**, so nucellar adventive polyembryony is of great significance in **horticulture**.",
      table: {
        columns: ["Kind or point", "Detail"],
        rows: [
          { cells: ["First noticed", "Leeuwenhoek, 1719, in *Citrus* seeds"] },
          { cells: ["True polyembryony", "Several embryos arise in the same embryo sac"] },
          { cells: ["False polyembryony", "Embryos arise in different embryo sacs of the same ovule"] },
          { cells: ["Adventive polyembryony", "Embryos arise directly from diploid cells of the nucellus or integuments (*Citrus*)"] },
          { cells: ["Cleavage polyembryony", "The zygote proembryo cleaves into units, each forming an embryo"] },
          { cells: ["Commercial use", "Nucellar embryos give genetically uniform, parental-type seedlings for horticulture"] },
        ],
      },
      pyqExampleId: "a5665de0-0f6c-4b1b-871f-fcf428ccdcfc",
      selfCheckExample: {
        prompt: "Distinguish between true and false polyembryony.",
        steps: [
          "The basis is where the extra embryos arise.",
          "True: in the same embryo sac.",
          "False: in different embryo sacs of the same ovule.",
        ],
        answer: "True polyembryony: embryos in the same embryo sac; false polyembryony: embryos in different embryo sacs of one ovule.",
      },
      practiceSet: [
        { prompt: "Who first noticed polyembryony, and in which genus?", answer: "Leeuwenhoek (1719), in *Citrus*" },
        { prompt: "In cleavage polyembryony, which structure divides to give several embryos?", answer: "The zygote proembryo" },
        { prompt: "From which tissues of the ovule do adventive embryos arise?", answer: "The nucellus or the integuments" },
      ],
      traps: [
        {
          title: "Adventive embryos are diploid copies of the mother",
          body: "Adventive embryos come from **diploid** nucellus or integument cells, not from a gamete, so they are **genetically like the parent**. That is why they are useful; calling them haploid or hybrid is wrong.",
        },
        {
          title: "Distinguish on one basis",
          body: "True and false polyembryony differ on one basis: **same embryo sac or different embryo sacs** in one ovule. Give both sides on that basis.",
        },
      ],
    },
  ],
};
