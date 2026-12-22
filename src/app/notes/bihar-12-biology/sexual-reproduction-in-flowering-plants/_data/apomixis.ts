import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SR_APOMIXIS_NOTE: SubtopicNote = {
  subtopicName: "Apomixis and Polyembryony",
  title: "Apomixis and Polyembryony",
  oneLineDefinition:
    "Apomixis, seed formation without fertilisation, the ways apomictic embryos arise, polyembryony from nucellar cells in Citrus and mango, and why apomixis matters to the hybrid seed industry.",
  whyItMatters:
    "1 question, a 2026 Section A MCQ asking which seeds carry more than one embryo. The same facts (nucellar embryos, their ploidy, their use in hybrids) make good 2-mark answers, so learn the whole section.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbsr-nucellar",
      name: "Apomixis and polyembryony: embryos without fertilisation",
      intuition:
        "Normally an embryo needs a male gamete and an egg. Some plants skip that step and still make seeds: this is apomixis, asexual reproduction dressed up as sexual. In Citrus and mango, ordinary cells of the nucellus push into the embryo sac and each grows into an embryo. Squeeze an orange seed and several little embryos come out. Each nucellar embryo is a copy of the mother plant.",
      definition:
        "- **Apomixis** is the production of **seeds without fertilisation**, found in some species of **Asteraceae and grasses**. It is a form of **asexual reproduction that mimics sexual reproduction**.\n" +
        "- Ways it happens: in some species a **diploid egg** forms **without reduction division** and develops into the embryo without fertilisation.\n" +
        "- More often, as in many **Citrus and mango** varieties, some **nucellar cells** around the embryo sac divide, **protrude into the embryo sac** and develop into **embryos**. Each ovule then holds **many embryos**.\n" +
        "- **Polyembryony** is the occurrence of **more than one embryo in a seed**.\n" +
        "- Nucellar embryos come from **diploid** cells of the mother plant, so they are genetically **identical to the parent**: they are **clones**.\n" +
        "- **Why it matters**: seeds of a hybrid, if sown, give progeny that **segregate** and lose the hybrid characters, so farmers must buy costly hybrid seed every year. If hybrids are made **apomictic**, there is **no segregation**, and the farmer can reuse the seed year after year.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["Apomixis", "Seeds formed without fertilisation", "Some Asteraceae and grasses"] },
          { cells: ["Nucellar embryo", "An embryo grown from a diploid nucellar cell; a clone of the mother", "Citrus, mango"] },
          { cells: ["Polyembryony", "More than one embryo in one seed", "Orange (a Citrus), mango"] },
          { cells: ["Parthenocarpy (not apomixis)", "A fruit formed without fertilisation; it is seedless", "Banana"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer sows seeds saved from his hybrid tomato crop, and the new plants vary and lose the hybrid's qualities. How would making the hybrid apomictic help him?",
        steps: [
          "Seeds of a sexually reproduced hybrid give progeny in which the characters segregate.",
          "Apomictic seeds form without fertilisation, so the progeny do not segregate and keep the hybrid's characters.",
          "He could then save and sow his own seed every year instead of buying new hybrid seed.",
        ],
        answer: "Apomictic hybrid seed does not segregate, so he could reuse his own seed year after year",
      },
      practiceSet: [
        { prompt: "Name the two plant groups in which the NCERT book reports apomixis.", answer: "Some species of Asteraceae and grasses" },
        { prompt: "What is the ploidy of a nucellar embryo?", answer: "Diploid (2n)" },
        { prompt: "Why can nucellar embryos be called clones?", answer: "They arise from diploid cells of the mother plant without fertilisation, so they are genetically identical to it" },
      ],
      pyqExampleId: "187ea6be-ca92-4230-85d4-b07b44f39c8d",
      traps: [
        {
          title: "\"Apomixis needs a male gamete\"",
          body: "Apomixis forms seeds without fertilisation. No male gamete fuses with the egg in an apomictic embryo.",
        },
        {
          title: "Nucellar embryos called haploid",
          body: "The nucellus is diploid tissue of the mother plant, so a nucellar embryo is diploid, not haploid.",
        },
        {
          title: "Leaving orange out of the list",
          body: "Orange is a Citrus fruit. When a question lists Citrus, mango and orange, all of them can show polyembryony.",
        },
      ],
    },
  ],
};
