import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_APOMIXIS_NOTE: SubtopicNote = {
  subtopicName: "Apomixis",
  title: "Apomixis",
  oneLineDefinition:
    "Seeds without fertilization: recurrent apomixis from a diploid embryo sac, non-recurrent apomixis from a haploid one, and adventive embryony from nucellus or integument cells, each with its example plant.",
  whyItMatters:
    "5 questions, all from the 2026 shifts, two of them MODERATE. Three ask what is true or false of recurrent and non-recurrent apomixis (reduced or unreduced egg, meiosis or none, fertile or sterile plants), one matches the three categories with Nicotiana, lemon and Taraxacum, and one pairs adventive embryony with polyembryony. Learn the ploidy of the embryo sac in each category and the rest follows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-recurrent-nonrecurrent",
      name: "Recurrent and non-recurrent apomixis",
      intuition:
        "Ask one question about the embryo sac: did meiosis happen? If not, the sac is diploid, the embryo is diploid and the plant can go on doing this every generation, so it is recurrent. If meiosis did happen, the sac is haploid, the embryo is haploid and the plant is sterile, so it cannot recur.",
      definition:
        "- **Apomixis** is the formation of embryo(s) by an **asexual** route, **without gametes being formed and without fertilization**. Put another way, it is unusual sexual reproduction with **no meiosis and no syngamy**. The embryo still develops in the ovule, and the ovule becomes a seed.\n" +
        "- **Recurrent apomixis:** the embryo sac arises from an **archesporial cell** or another part of the **nucellus**, without meiosis, so it is **unreduced (diploid)** and the embryo comes from an **unreduced egg**.\n" +
        "- **Diplospory:** the unreduced sac comes from the diploid **megaspore mother cell**, as in *Taraxacum*. **Apospory:** **nucellar cells** give the sac.\n" +
        "- **Non-recurrent apomixis:** the MMC goes through **normal meiosis** and a **haploid embryo sac** forms. The embryo arises from the **egg by parthenogenesis**, or from another haploid cell by **apogamy**. The plants are **generally sterile** and **do not reproduce sexually**. Example: *Nicotiana*.\n" +
        "- **Apogamy:** a gametophyte cell forms an embryo-like body without fertilization. **Apospory** (in its general sense): a diploid sporophyte cell forms a diploid gametophyte without meiosis.\n" +
        "- **Parthenogenesis:** an embryo directly from an egg (or a male gamete), a kind of apogamy. **Agamospermy:** seeds whose embryos form without meiosis and syngamy.",
      table: {
        columns: ["Category", "Meiosis in the MMC", "Embryo sac", "Embryo from"],
        rows: [
          {
            cells: ["Recurrent", "No", "Diploid (unreduced)", "Unreduced egg"],
            noteAmber: "MHT-CET 2026, 21 April Shift II: the INCORRECT line for recurrent apomixis was an embryo from a REDUCED egg.",
            pyqExampleId: "e8709164-f64d-4740-8880-5edcd11e0b91",
          },
          {
            cells: ["Non-recurrent", "Yes, normal meiosis", "Haploid", "Egg by parthenogenesis, or another haploid cell"],
            noteAmber: "MHT-CET 2026, 22 April Shift I: non-recurrent apomicts do NOT reproduce sexually and form seeds; they are sterile.",
            pyqExampleId: "70c48553-b821-4674-baf4-01c9d5bf7492",
          },
        ],
      },
      pyqExampleId: "c97183d4-f8b9-48bf-88dc-19d89c8d0875",
      selfCheckExample: {
        prompt: "A plant's embryo sac forms directly from its megaspore mother cell with no meiosis, and the embryo grows from the egg. Name the category and the sub-type, and say whether the embryo is haploid or diploid.",
        steps: [
          "No meiosis means the embryo sac is unreduced, which is recurrent apomixis.",
          "An unreduced sac from the megaspore mother cell is diplospory.",
          "The egg of a diploid sac is diploid, so the embryo is diploid.",
        ],
        answer: "Recurrent apomixis, by diplospory; the embryo is diploid.",
      },
      practiceSet: [
        { prompt: "Which plant does the book name for diplospory?", answer: "*Taraxacum*" },
        { prompt: "In which type of apomixis does a haploid embryo sac form?", answer: "Non-recurrent apomixis" },
        { prompt: "What is the development of an embryo directly from an egg cell called?", answer: "Parthenogenesis" },
        { prompt: "What is apomixis in which nucellar cells give the embryo sac called?", answer: "Apospory" },
      ],
      traps: [
        {
          title: "Recurrent means unreduced",
          body: "\"Embryo from a reduced egg\" is the false line for **recurrent** apomixis. A recurrent sac never went through meiosis, so its egg is **unreduced (diploid)**.",
        },
        {
          title: "Non-recurrent plants are sterile",
          body: "A haploid plant cannot form normal gametes, so **non-recurrent** apomicts such as *Nicotiana* are **sterile** and **do not** reproduce sexually. A line saying they form seeds sexually is the INCORRECT one.",
        },
        {
          title: "Diplospory is not a separate third category",
          body: "**Diplospory** and **apospory** are two ways of **recurrent** apomixis. An option naming diplospory for a haploid sac is wrong; a haploid sac means **non-recurrent**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-adventive-embryony",
      name: "Adventive embryony and the examples to match",
      intuition:
        "In adventive embryony the normal zygote embryo forms, but body cells of the mother around it also start growing into embryos. The seed then holds several embryos, and the extra ones are exact copies of the mother tree.",
      definition:
        "- **Adventive embryony:** embryos develop from **somatic** cells of the **nucellus or integuments**, **alongside** the normal zygotic embryo.\n" +
        "- It is common in **mango, orange and lemon**.\n" +
        "- It gives rise to **polyembryony**, more than one embryo in a seed.\n" +
        "- Apomixis can produce **genetically identical plants** quickly and effectively.",
      table: {
        columns: ["Category", "Example to match", "Why it fits"],
        rows: [
          { cells: ["Non-recurrent apomixis", "*Nicotiana*", "Haploid embryo; sterile plants"] },
          { cells: ["Recurrent apomixis (diplospory)", "*Taraxacum*", "Unreduced sac from the MMC"] },
          {
            cells: ["Adventive embryony", "Lemon, orange, mango", "Extra embryos from nucellus or integuments"],
            noteAmber: "MHT-CET 2026, 25 April Shift II: both statements were true, that adventive embryony gives polyembryony and that Nicotiana from non-recurrent apomixis is sterile.",
            pyqExampleId: "158e68e4-87d1-4f0b-9cdc-a9b0061a9373",
          },
        ],
      },
      pyqExampleId: "49004533-3311-4817-82a0-44256fb057b0",
      selfCheckExample: {
        prompt: "An orange seed is sown and three seedlings come up. Two are exact copies of the mother tree. Name the process that made those two, and the cells they came from.",
        steps: [
          "Copies of the mother tree mean the embryos did not come from fertilization.",
          "In Citrus such embryos grow from somatic cells beside the zygotic embryo.",
          "This is adventive embryony, from cells of the nucellus or integuments.",
        ],
        answer: "Adventive embryony, from nucellus or integument cells.",
      },
      practiceSet: [
        { prompt: "Name the condition that adventive embryony gives rise to.", answer: "Polyembryony" },
        { prompt: "Which plant does the book name for non-recurrent apomixis?", answer: "*Nicotiana*" },
        { prompt: "From which tissues do adventive embryos arise?", answer: "The nucellus or the integuments" },
        { prompt: "Name two fruit plants in which adventive embryony is common.", answer: "Any two of mango, orange, lemon" },
      ],
      traps: [
        {
          title: "Nicotiana is non-recurrent, Taraxacum recurrent",
          body: "These two are the swapped pair in category matches. **Nicotiana** = **non-recurrent** (haploid, sterile). **Taraxacum** = **recurrent** (diplospory). **Lemon** = **adventive**.",
        },
        {
          title: "Adventive embryos form beside the zygote, not instead of it",
          body: "The normal zygotic embryo still forms. The adventive ones are **extra**, which is why the seed has **several** embryos.",
        },
      ],
    },
  ],
};
