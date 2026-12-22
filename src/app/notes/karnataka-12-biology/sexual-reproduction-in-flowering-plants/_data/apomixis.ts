import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_SR_APOMIXIS_NOTE: SubtopicNote = {
  subtopicName: "Apomixis and Polyembryony",
  title: "Apomixis and Polyembryony",
  oneLineDefinition:
    "How some flowering plants make seeds with no fertilisation, the two ways an apomictic embryo can arise, seeds with several embryos in Citrus and mango, and why apomixis could save farmers the cost of hybrid seed.",
  whyItMatters:
    "2 questions, both 1-mark fill in the blanks from Karnataka II PUC papers: polyembryony in 2024 and apomixis in 2025. Each is a one-word answer picked from a word list, so learn the exact term and one example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabsr-apomixis",
      name: "Apomixis: a seed with no fertilisation",
      intuition:
        "Normally a seed is the result of sex: a male gamete meets an egg. Apomixis is a shortcut where the plant fills the seed with an embryo made only from its own cells. Every seedling is then a copy of the mother, which is exactly what a farmer who has paid for a good hybrid wants.",
      definition:
        "- **Apomixis** is a special mechanism, evolved in a few flowering plants such as **some species of Asteraceae and grasses**, to **produce seeds without fertilisation**.\n" +
        "- It is a form of **asexual reproduction that mimics sexual reproduction**.\n" +
        "- **One way**: a **diploid egg cell** is formed **without reduction division** and develops into an embryo without fertilisation.\n" +
        "- **Another way** (more often, as in many **Citrus and mango** varieties): some **nucellar cells** around the embryo sac start dividing, **protrude into the embryo sac** and develop into embryos.\n" +
        "- **Use in agriculture**: farmers who grow hybrids must buy **new hybrid seed every year**, because plants raised from a hybrid's own seed **segregate** and lose the hybrid characters, and hybrid seed is **expensive**. If hybrids are made into **apomicts**, there is **no segregation**, so a farmer can keep using the seed year after year. Scientists are working on the genes for apomixis to transfer them into hybrid varieties.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          {
            cells: ["What does apomixis produce without fertilisation?", "A seed with an embryo"],
            noteAmber: "Board 2025 asked the name of this mechanism as a fill in the blank.",
          },
          { cells: ["In which plants did it evolve?", "Some species of Asteraceae and grasses"] },
          { cells: ["Is it sexual or asexual?", "Asexual, though it mimics sexual reproduction"] },
          { cells: ["Two ways an apomictic embryo forms", "From an unreduced diploid egg; or from nucellar cells that grow into the embryo sac"] },
          { cells: ["Why it matters to farmers", "Hybrid characters are kept, so hybrid seed need not be bought every year"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer sows seeds saved from last year's hybrid maize and finds the new plants are uneven and weaker. Explain why, and how apomictic hybrid seed would help.",
        steps: [
          "Saved seed from a hybrid comes from sexual reproduction, so the hybrid characters segregate in the progeny.",
          "Seed formed by apomixis has no fertilisation, so there is no segregation: every plant keeps the hybrid characters.",
        ],
        answer: "The hybrid characters segregated in the progeny; apomictic hybrid seed would not segregate and could be reused",
      },
      practiceSet: [
        { prompt: "Name the two plant groups in which apomixis has evolved.", answer: "Some species of Asteraceae and grasses" },
        { prompt: "Apomixis mimics sexual reproduction. Is it itself sexual or asexual?", answer: "Asexual" },
        { prompt: "How can an egg cell give an embryo without fertilisation in apomixis?", answer: "It is formed as a diploid cell without reduction division and develops directly into the embryo" },
        { prompt: "Give one reason why hybrid seed must be bought afresh each year.", answer: "Plants from a hybrid's own seed segregate and lose the hybrid characters" },
      ],
      pyqExampleId: "c45472a3-6816-465e-9c38-969b9ff67c67",
      traps: [
        {
          title: "Writing parthenocarpy for apomixis",
          body: "Parthenocarpy gives a seedless fruit without fertilisation. Apomixis gives a seed without fertilisation. A blank about seeds wants apomixis.",
        },
        {
          title: "\"Apomixis is sexual because it makes seeds\"",
          body: "It only looks sexual. No gametes fuse, so it is asexual and the offspring are copies of the parent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabsr-polyembryony",
      name: "Polyembryony and the ploidy of extra embryos",
      intuition:
        "Squeeze the seed of an orange and you may find several small embryos inside, not one. The extras grew from cells of the nucellus around the embryo sac. To find the ploidy of any such embryo, just ask which cell it came from.",
      definition:
        "- **Polyembryony** is the **occurrence of more than one embryo in a seed**.\n" +
        "- In many **Citrus and mango** varieties, nucellar cells around the embryo sac divide and develop into embryos, so **each ovule contains many embryos**.\n" +
        "- An embryo formed without fertilisation has the **ploidy of the cell it grew from**.\n" +
        "- The **nucellus** and **integuments** are tissues of the parent plant (2n), so embryos from them are **diploid**.\n" +
        "- **Synergids and antipodals** are cells of the embryo sac (n), so embryos from them would be **haploid**.\n" +
        "- The normal embryo, from the fertilised egg (zygote), is also **diploid**.",
      table: {
        columns: ["Embryo arises from", "That cell belongs to", "Ploidy of the embryo"],
        rows: [
          {
            cells: ["Nucellus", "Parent plant tissue", "2n"],
            noteAmber: "Board 2024 asked the name for more than one embryo in a seed as a fill in the blank.",
          },
          { cells: ["Integument", "Parent plant tissue", "2n"] },
          { cells: ["Synergid", "Embryo sac (female gametophyte)", "n"] },
          { cells: ["Antipodal", "Embryo sac (female gametophyte)", "n"] },
          { cells: ["Zygote (fertilised egg)", "Formed by syngamy", "2n"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mango seed holds three embryos: one from the zygote and two from nucellar cells. Give the ploidy of each, and say which ones are clones of the mother plant.",
        steps: [
          "The zygote embryo is formed by fertilisation, so it is 2n and carries genes from both parents.",
          "The nucellus is parent tissue, so both nucellar embryos are 2n and are genetically identical to the mother.",
        ],
        answer: "All three are 2n; only the two nucellar embryos are clones of the mother",
      },
      practiceSet: [
        { prompt: "Name two fruit plants in which polyembryony is common.", answer: "Citrus and mango" },
        { prompt: "What is the ploidy of an embryo that develops from a synergid?", answer: "Haploid (n)" },
        { prompt: "From which tissue of the ovule do the extra embryos of Citrus arise?", answer: "The nucellus" },
      ],
      pyqExampleId: "188d8f01-8f17-454f-8a77-932a783b2684",
      traps: [
        {
          title: "Calling a nucellar embryo haploid",
          body: "The nucellus is tissue of the diploid parent, so its embryo is 2n. Only embryos from cells of the embryo sac, such as synergids or antipodals, are n.",
        },
        {
          title: "Polyembryony means many seeds",
          body: "It is many embryos in one seed. A fruit with many seeds, like papaya, is not polyembryony.",
        },
      ],
    },
  ],
};
