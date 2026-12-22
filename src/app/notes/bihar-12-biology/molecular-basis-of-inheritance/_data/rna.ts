import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_RNA_NOTE: SubtopicNote = {
  subtopicName: "RNA World",
  title: "RNA World: The First Genetic Material and Why DNA Is Steadier",
  oneLineDefinition:
    "RNA was the first genetic material and worked as a catalyst too, but its reactive 2'-OH group made it unstable, so the steadier DNA evolved from it to store information.",
  whyItMatters:
    "1 question on this page, a five-mark long answer in 2024 whose first part asked how DNA is more stable than RNA (its second part, on the transcription unit, is taught on the Transcription page). Give at least three separate reasons, each with its chemical cause.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmb-stability",
      name: "Why DNA is more stable than RNA",
      intuition:
        "A tool that can do chemistry is also easy to damage, because the same reactive parts that do the work can attack the tool itself. RNA is such a tool. DNA gave up the reactive part and gained a partner strand, so it lasts.",
      definition:
        "- **RNA was the first genetic material.** Metabolism, translation and splicing evolved around RNA, and some reactions in cells are still run by **RNA catalysts**, not protein enzymes.\n" +
        "- A catalyst is reactive, and so RNA was **unstable**. **DNA evolved from RNA** with chemical changes that make it more stable.\n" +
        "- A genetic material must: copy itself (**replication**); be **chemically and structurally stable**; allow slow changes (**mutation**) for evolution; and express itself as **Mendelian characters**.\n" +
        "- Both DNA and RNA can mutate; RNA, being unstable, mutates faster, so RNA viruses evolve faster.\n" +
        "- RNA can code for proteins directly, so it is better at **passing on** information; DNA is better at **storing** it.",
      table: {
        columns: ["Reason DNA is steadier", "What happens in RNA instead"],
        rows: [
          { cells: ["Deoxyribose has no 2'-OH group", "Every ribose carries a reactive 2'-OH, which makes RNA labile and easily broken down"] },
          { cells: ["Thymine in place of uracil gives extra stability", "RNA carries uracil"] },
          { cells: ["Two complementary strands, and separated strands rejoin when conditions return", "Usually a single strand with no partner"] },
          { cells: ["A complementary strand allows repair, so changes are resisted", "Changes are not corrected in this way"] },
          { cells: ["Not a catalyst, so less reactive", "Some RNAs are catalysts, and so reactive"] },
        ],
      },
      selfCheckExample: {
        prompt: "Some viruses, such as Tobacco Mosaic Virus, carry RNA as their genetic material. Why do such viruses change faster than viruses with DNA?",
        steps: [
          "RNA is unstable, so it mutates at a faster rate than DNA.",
          "These viruses also have short life spans, so the changes pile up over many quick generations.",
        ],
        answer: "Their RNA genome is unstable and mutates faster, and short life spans let them evolve quickly",
      },
      practiceSet: [
        { prompt: "Which group on the sugar makes RNA reactive?", answer: "The 2'-OH group of ribose" },
        { prompt: "Name two viruses whose genetic material is RNA.", answer: "Tobacco Mosaic Virus and QB bacteriophage" },
        { prompt: "Which nucleic acid is better for passing on genetic information to make proteins?", answer: "RNA" },
      ],
      pyqExampleId: "900089fe-f56e-4d76-aea1-6bea543e49db",
      traps: [
        {
          title: "RNA first, DNA later",
          body: "RNA came first and DNA evolved from it. Writing that RNA evolved from DNA reverses the RNA world idea.",
        },
        {
          title: "One reason is not a five-mark answer",
          body: "Writing only 'DNA is double stranded' earns one point. Give the 2'-OH, thymine, the second strand with repair, and RNA being catalytic, each as its own line.",
        },
      ],
    },
  ],
};
