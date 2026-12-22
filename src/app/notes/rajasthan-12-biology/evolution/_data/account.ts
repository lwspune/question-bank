import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EV_ACCOUNT_NOTE: SubtopicNote = {
  subtopicName: "A Brief Account of Evolution",
  title: "A Brief Account of Evolution",
  oneLineDefinition:
    "NCERT sketches life's history on a geological scale: the first cells some 2000 million years ago, invertebrates by 500 mya, then fish, amphibians, reptiles with the dinosaurs, and last the mammals.",
  whyItMatters:
    "1 question, an MCQ in the 2026 paper that asks when the jawless fish evolved. The options are all times from NCERT's timeline, so learn each time against its event.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbev-timeline",
      name: "The geological timeline of life",
      intuition:
        "Read the story as one long chain: cells in water, then many-celled animals, then fish, then fish that could crawl, then animals with shelled eggs, then mammals once the big reptiles were gone. Plants reached land before any animal.",
      definition:
        "- About **2000 mya** (million years ago) the **first cellular forms** appeared; some of them could release O₂. Single cells later became many-celled.\n" +
        "- By **500 mya** **invertebrates** had formed and were active. **Jawless fish** probably evolved around **350 mya**, and **sea weeds** and a few plants existed around **320 mya**.\n" +
        "- **Plants** were the **first to invade land**. About 350 mya, fish with **stout, strong fins** could move onto land and back to water.\n" +
        "- In **1938** a **Coelacanth**, thought to be extinct, was caught in **South Africa**. Such **lobefins** gave rise to the **first amphibians**, from which modern frogs and salamanders descend.\n" +
        "- Amphibians gave rise to **reptiles**, whose **thick-shelled eggs** do not dry up in the sun. Their living descendants include turtles, tortoises and crocodiles.\n" +
        "- **Giant ferns** (pteridophytes) fell and slowly formed **coal deposits**. Some land reptiles went back to water as **fish-like reptiles** about 200 mya, such as **Ichthyosaurs**. The land reptiles were the **dinosaurs**; **Tyrannosaurus rex** stood about 20 feet tall.\n" +
        "- About **65 mya** the dinosaurs suddenly disappeared. The first **mammals** were small and **shrew-like**, and they were **viviparous**.",
      table: {
        columns: ["About when", "What happened"],
        rows: [
          { cells: ["2000 mya", "First cellular forms of life"] },
          { cells: ["500 mya", "Invertebrates formed and active"] },
          { cells: ["350 mya", "Jawless fish; fish with strong fins move between land and water"] },
          { cells: ["320 mya", "Sea weeds and a few plants"] },
          { cells: ["200 mya", "Fish-like reptiles such as Ichthyosaurs return to water"] },
          { cells: ["65 mya", "Dinosaurs disappear; mammals take over later"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Arrange in the order NCERT gives: first amphibians, first cellular forms of life, disappearance of the dinosaurs, active invertebrates.",
        steps: [
          "Cells came first, and many-celled life followed, so invertebrates come next.",
          "Lobefins gave the first amphibians, long before the age of the dinosaurs.",
          "The dinosaurs disappeared last of the four.",
        ],
        answer: "First cellular forms, active invertebrates, first amphibians, disappearance of the dinosaurs",
      },
      practiceSet: [
        { prompt: "Which organisms were the first to invade land?", answer: "Plants" },
        { prompt: "Which living fish, caught in 1938, is a lobefin?", answer: "The Coelacanth" },
        { prompt: "Give one example of a fish-like reptile.", answer: "Ichthyosaurs" },
        { prompt: "What kind of eggs let reptiles breed away from water?", answer: "Thick-shelled eggs that do not dry up in the sun" },
      ],
      pyqExampleId: "ba5c42e1-81f1-4249-9cb7-0b9cf12742a0",
      traps: [
        {
          title: "Plants reached land first",
          body: "Animals did not lead the move onto land. Plants were already widespread there when animals came.",
        },
        {
          title: "Ichthyosaurs are not dinosaurs",
          body: "Ichthyosaurs were reptiles that went back into water. The dinosaurs were the land reptiles, Tyrannosaurus rex the biggest.",
        },
        {
          title: "Lobefins led to amphibians",
          body: "The first amphibians came from lobefins such as the Coelacanth, not from jawless fish.",
        },
      ],
    },
  ],
};
