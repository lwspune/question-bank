import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_ADAPTIVE_NOTE: SubtopicNote = {
  subtopicName: "Adaptive Radiation",
  title: "Adaptive Radiation",
  oneLineDefinition:
    "One ancestral species spreading into many forms, each fitted to its own way of life: Darwin's finches, the Australian marsupials and the early mammals.",
  whyItMatters:
    "2 questions: one from 2025 and one from 2026. One asks what Darwin's finches illustrate; the other pairs a true statement on Australian marsupials with a false one on what the early mammals looked like.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboead-radiation",
      name: "Adaptive radiation and its examples",
      intuition:
        "Think of the spokes of a wheel running out from one hub. The hub is a single ancestor; each spoke is a descendant that took up a different home and food. Radiation means spreading out from one point.",
      definition:
        "**Adaptive radiation** is evolution in which **one original species gives rise to many different forms**, each adapted to a different habitat or way of life. The differences between homologous organs of such forms are a sign of **divergent evolution**.\n" +
        "- **Darwin's finches:** on the Galapagos islands Darwin saw many kinds of small birds. He concluded that a **seed eating** finch from the **American mainland** reached the islands and gave rise to many forms with **different beaks**, some of them **insect eating**.\n" +
        "- **Australian marsupials:** many pouched mammals of Australia evolved from **a common ancestor** and spread into different habitats; they survived for lack of competition.\n" +
        "- **Mammals:** the **early mammals were small, shrew like animals**. After the giant reptiles declined they spread out into water (whales, dolphins, seals, sea cows), the air (bats), burrows (kangaroo rats) and trees (lemurs).",
      table: {
        columns: ["Example", "Common ancestor", "Forms that arose"],
        rows: [
          { cells: ["Darwin's finches", "A seed eating finch from the American mainland", "Many beak types, seed eaters and insect eaters"], pyqExampleId: "8adc6bae-295c-454c-9cf3-b1b6c2dc3333" },
          { cells: ["Australian marsupials", "One marsupial ancestor", "Many pouched mammals in different habitats"] },
          { cells: ["Mammals", "Small shrew like animals", "Whales, bats, burrowers, tree dwellers"] },
        ],
      },
      pyqExampleId: "5b63b6bb-6d78-4fce-9d8b-a9772f0cacd2",
      selfCheckExample: {
        prompt: "Whales swim, bats fly and lemurs climb trees, yet all are mammals. What idea does this spread illustrate, and from what kind of ancestor did it start?",
        steps: [
          "Many different forms arose from one ancestral group and each fits a different way of life.",
          "That is adaptive radiation.",
          "The early mammals it started from were small, shrew like animals.",
        ],
        answer: "Adaptive radiation of mammals, starting from small shrew like ancestors.",
      },
      practiceSet: [
        { prompt: "On which islands did Darwin study the finches?", answer: "The Galapagos islands" },
        { prompt: "By Darwin's view, what did the ancestral finch that reached the Galapagos islands from the mainland eat?", answer: "Seeds" },
        { prompt: "On which continent did marsupials radiate from a common ancestor?", answer: "Australia" },
        { prompt: "Which kind of evolution do the differing forms of an adaptive radiation show: convergent or divergent?", answer: "Divergent evolution" },
      ],
      traps: [
        {
          title: "Early mammals were small",
          body: "Big mammals such as whales came **later**, from the radiation. The **early mammals were small and shrew like**, so a statement that calls them huge whale like animals is false.",
        },
        {
          title: "Finches are radiation, not a connecting link",
          body: "Darwin's finches are the classic case of **adaptive radiation**. They are not a connecting link, not convergent evolution and not industrial melanism.",
        },
      ],
    },
  ],
};
