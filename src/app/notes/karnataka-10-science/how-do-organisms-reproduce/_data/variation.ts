import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_RP_VARIATION_NOTE: SubtopicNote = {
  subtopicName: "Reproduction and Variation",
  title: "DNA Copying and Variation",
  oneLineDefinition:
    "Reproduction copies the DNA that carries the body design; copying is never perfect, so offspring vary a little, and sexual reproduction, which mixes DNA from two parents, gives the most variation.",
  whyItMatters:
    "1 question: the 2025 paper asked students to justify that sexual reproduction leads to more variations, paired with the role of the placenta. DNA copying as the basic event of reproduction was also asked in 2024, filed with human reproduction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsrp-dna-copies",
      name: "Why offspring are alike but not identical",
      intuition:
        "Photocopy a page a hundred times and each copy looks the same, yet a few carry a smudge here or a missing dot there. A cell copying its DNA is the same: the copies are very close to the original, but small errors creep in, and those errors are variation.",
      definition:
        "- The information for the **body design** is in the **DNA** of the nucleus, so the basic event in reproduction is **making a copy of the DNA**.\n" +
        "- The cell also makes **additional cellular apparatus**, and then divides so that each new cell gets one DNA copy.\n" +
        "- No copying reaction is absolutely reliable, so the copies are **similar but not identical**: this is the source of **variation**.\n" +
        "- In **sexual reproduction**, DNA from **two parents** combines. Germ cells carry half the chromosomes (made by **meiosis**), so the zygote has the normal number again, with a new mix of characters.\n" +
        "- **Why variation helps:** if the niche changes (the temperature rises or falls, or the water level changes), some varied individuals may survive. Variation helps the **species** survive over time.",
      table: {
        columns: ["Point", "Asexual reproduction", "Sexual reproduction"],
        rows: [
          { cells: ["Number of parents", "One", "Two"] },
          { cells: ["Source of variation", "Only small errors in DNA copying", "Copying errors plus a new mix of DNA from two parents"] },
          { cells: ["Amount of variation", "Very little", "More"], pyqExampleId: "795044be-3e5f-4991-bcc3-35d7dc487eed", noteAmber: "Asked as a justify question in 2025" },
          { cells: ["Germ cells", "Not formed", "Formed, each with half the chromosomes"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is DNA copying the basic event in reproduction?", answer: "DNA carries the information for the body design, so a new organism needs a copy of it" },
        { prompt: "Why is variation useful to a species?", answer: "If conditions change, some varied individuals may survive, so the species does not die out" },
        { prompt: "By what cell division do germ cells get half the number of chromosomes?", answer: "Meiosis" },
      ],
      pyqExampleId: "795044be-3e5f-4991-bcc3-35d7dc487eed",
      traps: [
        {
          title: "Variation said to help each individual",
          body: "Variation helps the SPECIES survive when the niche changes. It is not always useful to a single individual.",
        },
        {
          title: "Half the reason for more variation",
          body: "To justify that sexual reproduction gives more variation, say both: DNA comes from TWO parents, and it combines in new ways in each generation.",
        },
      ],
    },
  ],
};
