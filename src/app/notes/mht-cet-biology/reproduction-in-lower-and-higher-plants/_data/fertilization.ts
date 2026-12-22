import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_FERTILIZATION_NOTE: SubtopicNote = {
  subtopicName: "Double Fertilization",
  title: "Double Fertilization",
  oneLineDefinition:
    "How the pollen tube is guided to the egg and releases two male gametes, and the two fusions that follow: syngamy, which makes the zygote, and triple fusion, which makes the endosperm nucleus.",
  whyItMatters:
    "5 questions: one from 2025 and four from 2026, all EASY. They ask what guides the pollen tube, the name of the egg and male gamete fusion, the ploidy of the embryo sac nuclei, and two INCORRECT-statement items built on the words generative, vegetative, siphonogamy and mesogamy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-tube-to-egg",
      name: "The pollen tube's journey to the egg",
      intuition:
        "The male gametes cannot swim, so the pollen tube is their delivery pipe. The synergids act like a beacon that steers the tube; the tube then bursts inside one synergid and drops off its two gametes beside the egg.",
      definition:
        "- The pollen tube grows through the **stigma, style and ovary** and enters the ovule.\n" +
        "- Its growth is **guided by chemicals secreted by the synergids**, through their **filiform apparatus**.\n" +
        "- It usually enters the ovule through the **micropyle** (porogamy), and then enters the embryo sac at its micropylar end.\n" +
        "- The tube enters **one synergid**, absorbs its watery contents, then **ruptures** and releases its contents, including **two non-motile male gametes**.\n" +
        "- Because non-motile male gametes travel in a hollow tube, the process is called **siphonogamy**.",
      table: {
        columns: ["Step", "What happens", "Term"],
        rows: [
          {
            cells: ["Guidance", "Synergid secretions steer the tube", "Filiform apparatus"],
            noteAmber: "MHT-CET 2025, 9 April Shift I: the pollen tube is guided by the secretions of the synergids.",
            pyqExampleId: "6ca25c30-e637-4ccd-9074-b98832a67361",
          },
          { cells: ["Entry into the ovule", "Usually through the micropyle", "Porogamy"] },
          { cells: ["Release", "The tube bursts inside one synergid", "Two male gametes set free"] },
          { cells: ["Carriage", "Non-motile gametes ride in the tube", "Siphonogamy"] },
        ],
      },
      pyqExampleId: "b86a9f83-b2a7-4610-b3b4-e4ad1a9a1e55",
      selfCheckExample: {
        prompt: "In a flower whose synergids were destroyed before pollination, which step of fertilization would fail first?",
        steps: [
          "The synergids secrete the chemicals that guide the pollen tube.",
          "The tube also enters a synergid to release its gametes.",
          "Without them the tube would not be steered towards the egg.",
        ],
        answer: "Guidance of the pollen tube towards the egg.",
      },
      practiceSet: [
        { prompt: "What is the carrying of non-motile male gametes through a pollen tube called?", answer: "Siphonogamy" },
        { prompt: "How many male gametes does a pollen tube release?", answer: "Two" },
        { prompt: "Into which cell of the embryo sac does the pollen tube enter?", answer: "One of the synergids" },
        { prompt: "Are the male gametes of angiosperms motile?", answer: "No, they are non-motile" },
      ],
      traps: [
        {
          title: "Siphonogamy is not mesogamy",
          body: "**Siphonogamy** = gametes carried in the tube. **Mesogamy** = the tube entering through the integuments. A statement that calls tube transport \"mesogamy\" is the false one.",
        },
        {
          title: "Synergids guide, not the egg",
          body: "The egg is the target, so it is the hurried pick. The **synergids** secrete the guiding chemicals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-syngamy-triple-fusion",
      name: "Syngamy and triple fusion",
      intuition:
        "Two male gametes, two jobs. One joins the egg and starts the baby plant. The other joins the central nucleus and starts its lunch box, the endosperm. Because both gametes are used, the event is called double fertilization.",
      definition:
        "- **Syngamy:** one haploid male gamete fuses with the haploid **egg**, giving a **diploid zygote**, which grows into the **embryo**. It is **generative fertilization**.\n" +
        "- **Triple fusion:** the second haploid male gamete fuses with the **diploid secondary nucleus**, giving the **triploid primary endosperm nucleus (PEN)**, which grows into the **endosperm**. It is **vegetative fertilization**.\n" +
        "- **Both** male gametes take part, hence **double fertilization**. It was discovered by **Nawaschin** in *Lilium* and *Fritillaria*.\n" +
        "- **Significance:** it is unique to angiosperms; the plant stores food in a seed only if the egg is fertilized; syngamy restores the diploid state; the PEN gives nutritive endosperm; it helps avoid polyembryony.",
      table: {
        columns: ["Fusion", "What fuses", "Product", "Kind"],
        rows: [
          {
            cells: ["Syngamy", "Male gamete (n) and egg (n)", "Zygote (2n), then embryo", "Generative fertilization"],
            noteAmber: "MHT-CET 2026, 24 April Shift I: fusion of a male gamete with the egg is syngamy.",
            pyqExampleId: "6414e6a3-aa0f-40cd-b0fb-175609bd30d7",
          },
          {
            cells: ["Triple fusion", "Male gamete (n) and secondary nucleus (2n)", "PEN (3n), then endosperm", "Vegetative fertilization"],
            noteAmber: "MHT-CET 2026, 24 April Shift II: definitive nucleus 2n, synergid n, primary endosperm nucleus 3n.",
            pyqExampleId: "b31ffe3c-8b7f-4e62-a94a-7e05ee1491de",
          },
        ],
      },
      pyqExampleId: "8ece1c1c-0931-4a99-94d7-4af9f53a88ac",
      selfCheckExample: {
        prompt: "In a flower, only one of the two male gametes fuses, and it fuses with the secondary nucleus. What forms, and what will be missing?",
        steps: [
          "A male gamete with the secondary nucleus is triple fusion, which gives the triploid PEN.",
          "The egg is not fertilized, so no zygote forms.",
          "Without a zygote there is no embryo.",
        ],
        answer: "A triploid primary endosperm nucleus forms, but there is no zygote and so no embryo.",
      },
      practiceSet: [
        { prompt: "Who discovered double fertilization?", answer: "Nawaschin" },
        { prompt: "Which fusion is called vegetative fertilization?", answer: "Triple fusion" },
        { prompt: "What is the ploidy of the zygote?", answer: "Diploid (2n)" },
        { prompt: "In which plants was double fertilization first seen?", answer: "*Lilium* and *Fritillaria*" },
      ],
      traps: [
        {
          title: "Only syngamy is generative",
          body: "\"Both syngamy and triple fusion are generative\" is the false statement. **Syngamy** is **generative**; **triple fusion** is **vegetative**.",
        },
        {
          title: "Definitive nucleus is 2n, PEN is 3n",
          body: "The secondary (definitive) nucleus is **2n** before fertilization. Adding one male gamete makes the **PEN 3n**. Calling the definitive nucleus 3n is the usual slip in ploidy matches.",
        },
      ],
    },
  ],
};
