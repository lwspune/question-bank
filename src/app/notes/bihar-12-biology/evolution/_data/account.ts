import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EV_ACCOUNT_NOTE: SubtopicNote = {
  subtopicName: "A Brief Account of Evolution",
  title: "A Brief Account of Evolution",
  oneLineDefinition:
    "A rough timeline of life: first cells in water, then invertebrates, jawless fish, lobefins and amphibians, reptiles and dinosaurs, and finally mammals, with the coelacanth as a fish thought long extinct.",
  whyItMatters:
    "1 question, a one-mark MCQ from the 2025 Bihar Board paper: which animal is a living fossil. Learn the order in which the groups appeared, the coelacanth story, and what the words living fossil and connecting link mean.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbev-timeline",
      name: "The timeline of life and the living fossil",
      intuition:
        "Think of life's story as a relay race. Single cells handed the baton to soft sea animals, they passed it to jawless fish, sturdy-finned fish carried it onto the shore, egg-laying reptiles took over the land, and small furry mammals ran the last stretch. A few animals hardly changed along the way; seeing one alive is like finding a page torn from the oldest chapter.",
      definition:
        "- The first cells appeared about **2000 mya**; some released oxygen. Single cells gave rise to many-celled forms.\n" +
        "- **Invertebrates** were active by about **500 mya**; **jawless fish** came around **350 mya**; seaweeds and a few plants existed around **320 mya**. **Plants** were the first to move onto land.\n" +
        "- Fish with **stout, strong fins** could move onto land and back. These **lobefins** gave rise to the **first amphibians**, ancestors of frogs and salamanders. A **coelacanth**, a lobefin thought extinct, was caught off **South Africa in 1938**.\n" +
        "- Amphibians gave rise to **reptiles**, which lay **thick-shelled eggs**. Some reptiles went back to water as fish-like **Ichthyosaurs** about **200 mya**. The **dinosaurs** vanished suddenly about **65 mya**.\n" +
        "- The first **mammals** were small and shrew-like, and gave birth to live young. Pouched mammals survived in Australia because **continental drift** kept rivals away.\n" +
        "- Two terms from the older syllabus (the present NCERT book does not use them): a **living fossil** is a living organism that has changed little from relatives known as fossils, such as **Latimeria** (the coelacanth), **Limulus** (king crab) and **Ginkgo**. A **connecting link** shows features of two groups, such as **Archaeopteryx** (reptiles and birds) and **Peripatus** (annelids and arthropods).",
      table: {
        columns: ["About when", "What happened"],
        rows: [
          { cells: ["2000 mya", "First cells, in water"] },
          { cells: ["500 mya", "Invertebrates active"] },
          { cells: ["350 mya", "Jawless fish; lobefins move between water and land"] },
          { cells: ["200 mya", "Ichthyosaurs return to the sea"] },
          { cells: ["65 mya", "Dinosaurs disappear"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange in the order they appeared: reptiles, jawless fish, amphibians, invertebrates.",
        steps: [
          "Invertebrates were active first, then jawless fish.",
          "Lobefins led to amphibians, and amphibians led to reptiles.",
        ],
        answer: "Invertebrates, jawless fish, amphibians, reptiles",
      },
      practiceSet: [
        { prompt: "Into which group did the lobefins evolve?", answer: "The first amphibians" },
        { prompt: "Which reptiles went back to the sea about 200 mya?", answer: "The Ichthyosaurs" },
        { prompt: "What does Archaeopteryx connect?", answer: "Reptiles and birds" },
      ],
      pyqExampleId: "f04f8a93-ce15-430e-9701-4039830f7d97",
      traps: [
        {
          title: "Living fossil or connecting link",
          body: "A living fossil is alive today and has hardly changed, like Latimeria. A connecting link joins two groups, like Archaeopteryx. Do not mix the two lists.",
        },
        {
          title: "Plants first on land",
          body: "Plants invaded land before animals did. A statement that animals came onto land first is false.",
        },
        {
          title: "Varanus is a lizard",
          body: "Varanus is the monitor lizard, a modern reptile, and the lamprey is a living jawless fish. Neither is the textbook living fossil.",
        },
      ],
    },
  ],
};
