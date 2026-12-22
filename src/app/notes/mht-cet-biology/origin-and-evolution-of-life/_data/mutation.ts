import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_MUTATION_NOTE: SubtopicNote = {
  subtopicName: "Mutation Theory",
  title: "Mutation Theory",
  oneLineDefinition:
    "Hugo de Vries' theory that sudden heritable changes make new species, the kinds of mutation from a single gene to whole chromosomes, and the objections to the theory.",
  whyItMatters:
    "1 question, from 2026: what a point mutation is. De Vries' phrase, sudden and inheritable changes, also turns up as a wrong option in a Darwinism question, so learn how his view differs from Darwin's.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboemu-theory",
      name: "De Vries' mutation theory and the kinds of mutation",
      intuition:
        "Darwin pictured evolution as a slow slope of tiny changes. De Vries saw something else in his garden: now and then a plant appeared that was plainly different from its parents, and its own seeds bred true. Evolution, he said, can take a jump.",
      definition:
        "**Hugo de Vries (1901)**, just after Mendel's work was rediscovered, grew the **evening primrose (Oenothera lamarckiana)** for **seven generations**. A few offspring showed sudden, clearly different traits that passed to their young. He called these **mutations** (discontinuous variations). The theory says:\n" +
        "- Mutations are **large, sudden, random and discontinuous**.\n" +
        "- They are **inheritable** and **not directional**.\n" +
        "- They are the **raw material** of evolution; useful ones are selected by nature, harmful ones may persist or be removed.\n" +
        "- Their build up gives a new species. A single large step is called **saltation**.\n\n" +
        "**Kinds of mutation:** a **point (gene) mutation** is a change **within a single gene**. A **chromosomal aberration** changes the number or the structure of chromosomes: **deletion** (a segment lost), **duplication** (a segment repeated), **inversion** (a segment reattached after a **180°** turn) and **translocation** (a segment moved to a non-homologous chromosome).\n\n" +
        "**Objections:** the large changes de Vries saw were really chromosomal aberrations, while gene mutations usually make small changes; the rate of mutation is too low for evolution; and chromosomal aberrations are unstable.",
      table: {
        columns: ["Kind", "What changes"],
        rows: [
          { cells: ["Point (gene) mutation", "One gene"], pyqExampleId: "f6c8af24-c976-4dde-9720-d8ad681b5668" },
          { cells: ["Deletion", "A chromosome segment is lost"] },
          { cells: ["Duplication", "A segment is repeated"] },
          { cells: ["Inversion", "A segment is turned through 180° and reattached"] },
          { cells: ["Translocation", "A segment moves to a non-homologous chromosome"] },
        ],
      },
      pyqExampleId: "f6c8af24-c976-4dde-9720-d8ad681b5668",
      selfCheckExample: {
        prompt: "A chromosome reads A B C D E F before a change and A D C B E F after it. Name the change.",
        steps: [
          "No gene is lost or added: the same six genes are present.",
          "The segment B C D now reads D C B, so it has been turned round.",
          "A segment reattached in reverse order is an inversion.",
        ],
        answer: "An inversion.",
      },
      practiceSet: [
        { prompt: "On which plant did Hugo de Vries base his mutation theory?", answer: "The evening primrose, Oenothera lamarckiana" },
        { prompt: "What is a single large step mutation called?", answer: "Saltation" },
        { prompt: "Are mutations, by de Vries, directional or directionless?", answer: "Directionless (random)" },
        { prompt: "Which chromosomal change moves a segment to a non-homologous chromosome?", answer: "Translocation" },
      ],
      traps: [
        {
          title: "Point mutation is inside one gene",
          body: "A **point mutation** changes **one gene**. A change in a whole chromosome, or in the number of chromosomes such as aneuploidy, is a **chromosomal aberration**, not a point mutation.",
        },
        {
          title: "Darwin's variations against de Vries' mutations",
          body: "For **Darwin**, variations are **small and directional**. For **de Vries**, mutations are **large, sudden and directionless**. An option that calls mutations small and directional has mixed the two.",
        },
      ],
    },
  ],
};
