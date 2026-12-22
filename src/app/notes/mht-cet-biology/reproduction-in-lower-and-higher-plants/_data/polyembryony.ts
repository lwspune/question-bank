import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_POLYEMBRYONY_NOTE: SubtopicNote = {
  subtopicName: "Polyembryony",
  title: "Polyembryony",
  oneLineDefinition:
    "More than one embryo in a seed: adventive polyembryony from nucellus and integument cells, cleavage polyembryony from a dividing zygote, and why nucellar embryos matter to fruit growers.",
  whyItMatters:
    "5 questions, all from the 2026 shifts and all EASY. They ask which kind of polyembryony Citrus shows, which cells give the extra embryos, which fruit is NOT an example, and why nucellar embryos matter in horticulture. An assertion item also tests what cleavage polyembryony means.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-polyembryony-kinds",
      name: "Adventive and cleavage polyembryony",
      intuition:
        "Extra embryos can come from two places. Either the mother's own body cells around the embryo sac start growing as embryos (adventive), or the single zygote embryo breaks into pieces that each grow on (cleavage). Citrus is the book's plant for the first kind only.",
      definition:
        "- **Polyembryony** is the presence of **more than one embryo** in a seed, which leads to several seedlings. It was first seen by **Leeuwenhoek (1719)** in seeds of **Citrus**.\n" +
        "- The extra embryos come from maternal or zygotic tissues of the ovule.\n" +
        "- **True** polyembryony: the embryos arise in the **same embryo sac**. **False** polyembryony: they arise in **different embryo sacs** of the same ovule.\n" +
        "- **Adventive polyembryony:** an embryo develops **directly from a diploid cell of the nucellus or integuments**, as in **Citrus** (orange, lemon) and **mango**.\n" +
        "- **Cleavage polyembryony:** the **zygote or proembryo divides (cleaves)** into several units, and each grows into an embryo.\n" +
        "- Polyembryony **raises the chances of survival** of the new plants.",
      table: {
        columns: ["Kind", "Extra embryos come from", "Where the CET places it"],
        rows: [
          {
            cells: ["Adventive (nucellar)", "Diploid cells of the nucellus or integuments", "Citrus (orange, lemon) and mango"],
            noteAmber: "MHT-CET 2026, 21 April Shift I: adventive embryos arise from diploid cells of the nucellus and integuments.",
            pyqExampleId: "38859787-fca8-4579-b9db-745bfb49a15e",
          },
          {
            cells: ["Cleavage", "The zygote or proembryo, split into units", "Defined only; Citrus is not its example"],
            noteAmber: "MHT-CET 2026, 23 April Shift II: \"cleavage polyembryony is found in Citrus\" was false, though its reason was true.",
            pyqExampleId: "e5ad9f3b-a3dc-4c47-afda-bca7735784d5",
          },
          { cells: ["True polyembryony", "The same embryo sac", "Defined by where the embryos arise"] },
          { cells: ["False polyembryony", "Different embryo sacs of one ovule", "Defined by where the embryos arise"] },
        ],
      },
      pyqExampleId: "a7000fd9-8b19-48e8-8a8b-88ef8c0585bc",
      selfCheckExample: {
        prompt: "In a seed, the single proembryo splits into four groups of cells, and each grows into an embryo. Name this kind of polyembryony, and say whether the four embryos come from the mother's body cells.",
        steps: [
          "The embryos come from the proembryo dividing, not from nucellus or integument cells.",
          "Splitting of the zygote or proembryo into units is cleavage polyembryony.",
          "So the embryos come from the zygote, not from the mother's body cells.",
        ],
        answer: "Cleavage polyembryony; the embryos come from the zygote, not from maternal cells.",
      },
      practiceSet: [
        { prompt: "Who first observed polyembryony, and in which genus?", answer: "Leeuwenhoek (1719), in Citrus" },
        { prompt: "What is polyembryony called when the embryos arise in different embryo sacs of the same ovule?", answer: "False polyembryony" },
        { prompt: "Name a fruit other than Citrus that shows adventive polyembryony.", answer: "Mango" },
        { prompt: "How does polyembryony help a plant?", answer: "It raises the chances of survival of the new plants" },
      ],
      traps: [
        {
          title: "Citrus is adventive, not cleavage",
          body: "Because Citrus is the classic polyembryony plant, a hurried student accepts it for any kind. Citrus shows **adventive (nucellar)** polyembryony. An assertion pairing Citrus with **cleavage** polyembryony is false.",
        },
        {
          title: "Pineapple is a parthenocarpy plant",
          body: "Pineapple sits among Citrus and mango as the odd one out. It is a book example of **parthenocarpy** (seedless fruit without fertilization), not of polyembryony.",
        },
        {
          title: "Zygote is not a source of adventive embryos",
          body: "Adventive embryos come from **nucellus and integuments**. An option that adds the zygote or the megaspore mother cell is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-nucellar-use",
      name: "Why nucellar embryos matter",
      intuition:
        "A nucellar embryo is made from the mother's body cells, not from a fertilized egg, so it carries the mother's genes unchanged. A grower who raises seedlings from such embryos gets copies of a good parent without grafting.",
      definition:
        "- **Nucellar embryos** give **genetically uniform, parental-type seedlings**.\n" +
        "- So **nucellar adventive polyembryony** is of **great significance in horticulture**.\n" +
        "- Apomixis in general produces genetically identical plants quickly and effectively.\n" +
        "- **Parthenocarpy**, a different idea, is fruit formation **without fertilization**, giving a **seedless** fruit. The term was coined by **Noll (1902)**. It occurs naturally in some varieties of **pineapple, banana and papaya**, where the placenta seems to make the auxin **IAA**. It can be induced by spraying **gibberellins**, delaying pollination or using foreign pollen.",
      table: {
        columns: ["Process", "What forms", "Use or example"],
        rows: [
          { cells: ["Nucellar adventive polyembryony", "Seedlings identical to the mother", "Horticulture: Citrus, mango"] },
          { cells: ["Cleavage polyembryony", "Embryos from one zygote", "Several seedlings from one seed"] },
          { cells: ["Parthenocarpy", "Seedless fruit without fertilization", "Pineapple, banana, papaya"] },
        ],
      },
      pyqExampleId: "45111664-0465-40ac-a373-d80b3c0326ae",
      selfCheckExample: {
        prompt: "A nursery wants many lemon seedlings that all keep the flavour of one mother tree, without grafting. Which embryos in the lemon seed should it rely on, and why?",
        steps: [
          "Lemon seeds hold extra embryos formed from nucellus cells.",
          "Nucellar cells belong to the mother, so these embryos carry only her genes.",
          "Seedlings from them are uniform and of the parental type.",
        ],
        answer: "The nucellar (adventive) embryos, because they are copies of the mother tree.",
      },
      practiceSet: [
        { prompt: "What kind of seedlings do nucellar embryos give?", answer: "Genetically uniform, parental-type seedlings" },
        { prompt: "Who coined the term parthenocarpy, and when?", answer: "Noll, in 1902" },
        { prompt: "Which hormone seems to cause natural parthenocarpy?", answer: "The auxin IAA, made by the placental tissue" },
        { prompt: "Name a spray that can induce parthenocarpy.", answer: "Gibberellins" },
      ],
      traps: [
        {
          title: "Horticulture values nucellar embryos, not haploid ones",
          body: "Non-recurrent apomixis gives **haploid, sterile** plants, which a grower cannot use. **Nucellar adventive polyembryony** gives **true copies** of the mother, and that is what horticulture prizes.",
        },
        {
          title: "Parthenocarpy is about the fruit, not the embryo",
          body: "A **parthenocarpic** fruit has **no seeds** at all, so it gives no extra embryos. Do not mix it with polyembryony, which is about **many embryos** in one seed.",
        },
      ],
    },
  ],
};
