import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_SR_APOMIXIS_NOTE: SubtopicNote = {
  subtopicName: "Apomixis and Polyembryony",
  title: "Apomixis and Polyembryony",
  oneLineDefinition:
    "Seeds formed without fertilisation, the ways apomictic embryos arise, polyembryony in citrus and mango, and why apomixis matters for hybrid seed.",
  whyItMatters:
    "1 question, a 2023 fill in the blank on the word for more than one embryo in a seed. A short answer on apomixis or its use in hybrids draws on the same facts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbsr-many-embryos",
      name: "Apomixis, polyembryony and hybrid seed",
      intuition:
        "Apomixis is a plant's way of making a seed that is a photocopy of the mother, with no pollen needed. In some seeds the photocopier runs more than once: cells around the embryo sac also start growing into embryos, so one seed holds several baby plants.",
      definition:
        "- **Apomixis:** the formation of seeds **without fertilisation**, found in some species such as some species of Asteraceae and grasses. It is a form of **asexual reproduction that mimics sexual reproduction**.\n" +
        "- **One way:** the egg cell forms **without reduction division** (it is diploid) and develops into the embryo without fertilisation.\n" +
        "- **Another way:** cells of the **nucellus** around the embryo sac divide, push into the embryo sac and grow into embryos.\n" +
        "- In such species each ovule holds many embryos. The **occurrence of more than one embryo in a seed is polyembryony**, as in many **citrus and mango** varieties.\n" +
        "- **Why it matters:** hybrid seeds must be bought every year, because plants grown from hybrid seed segregate and lose the hybrid characters.\n" +
        "- If hybrids are made **apomictic**, there is no segregation, and farmers can keep using the same hybrid seed year after year.",
      table: {
        columns: ["Term", "Meaning", "Example or use"],
        rows: [
          { cells: ["Apomixis", "Seed formed without fertilisation", "Some Asteraceae and grasses"] },
          {
            cells: ["Polyembryony", "More than one embryo in a seed", "Citrus, mango"],
            noteAmber: "Board 2023 asked this word as a fill in the blank.",
          },
          { cells: ["Nucellar embryo", "Embryo grown from a nucellus cell", "A cause of polyembryony"] },
          { cells: ["Apomictic hybrid", "Hybrid that sets seed without fertilisation", "Same hybrid seed every year"] },
        ],
      },
      selfCheckExample: {
        prompt: "An orange seed is cut open and three tiny embryos are seen. Name the condition, and say where the extra embryos most likely came from.",
        steps: [
          "More than one embryo in a seed is polyembryony, common in citrus.",
          "In such seeds nucellar cells around the embryo sac grow into embryos.",
        ],
        answer: "Polyembryony; the extra embryos come from nucellar cells",
      },
      practiceSet: [
        { prompt: "Is apomixis a form of sexual or asexual reproduction?", answer: "Asexual; it mimics sexual reproduction" },
        { prompt: "Why must a farmer buy fresh hybrid seed every year?", answer: "Seeds from hybrid plants give offspring that segregate and lose the hybrid characters" },
        { prompt: "Name the family in which some species show apomixis.", answer: "Asteraceae (and some grasses)" },
      ],
      pyqExampleId: "a06fa888-2200-4d66-8c37-0ce60ef838e1",
      traps: [
        {
          title: "Polyembryony as polyspermy",
          body: "Polyembryony means many embryos in one seed. It has nothing to do with many male gametes entering an egg.",
        },
        {
          title: "Apomixis needs pollen",
          body: "Apomictic seeds form without fertilisation, so no pollen or male gamete is involved in making the embryo.",
        },
      ],
    },
  ],
};
