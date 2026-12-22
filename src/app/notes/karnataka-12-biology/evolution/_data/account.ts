import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EV_ACCOUNT_NOTE: SubtopicNote = {
  subtopicName: "A Brief Account of Evolution",
  title: "A Brief Account of Evolution",
  oneLineDefinition:
    "From the first cells about 2000 million years ago through invertebrates, jawless fish, lobefins, amphibians and reptiles to mammals, life forms appeared in a fixed order on the geological time scale.",
  whyItMatters:
    "1 question, in 2026 (Exam 1): an MCQ on the correct order in which four animal groups appeared on the geological time scale. Learn the vertebrate line in order, with who gave rise to whom.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabev-timeline",
      name: "The order of life forms through geological time",
      intuition:
        "Follow the move from water to land. Fish came first in the water, lobe-finned fish crawled out and became amphibians, amphibians gave rise to reptiles with eggs that do not dry, and mammals took over when the reptiles declined.",
      definition:
        "- About **2000 million years ago (mya)** the first cellular forms appeared; some could release O₂, in a reaction perhaps like the light reaction of photosynthesis. Single cells slowly became multicellular.\n" +
        "- By **500 mya** invertebrates were formed and active. **Jawless fish** probably evolved around **350 mya**. Seaweeds and a few plants existed around **320 mya**; **plants were the first organisms to invade land**.\n" +
        "- Fish with **stout and strong fins** could move on land and go back to water (about **350 mya**). These **lobefins** evolved into the **first amphibians**, ancestors of frogs and salamanders. A **Coelacanth**, a lobefin thought extinct, was caught in **South Africa in 1938**.\n" +
        "- **Amphibians evolved into reptiles**, which lay **thick-shelled eggs** that do not dry up in the sun. Reptiles dominated for about 200 million years; some went back to water as fish-like reptiles about **200 mya** (**Ichthyosaurs**). The land reptiles were the **dinosaurs**; the biggest, **Tyrannosaurus rex**, was about 20 feet tall. Dinosaurs disappeared suddenly about **65 mya**.\n" +
        "- The first **mammals** were like **shrews**. Mammals were **viviparous** and took over the earth when reptiles came down. Continental drift let the pouched mammals of Australia survive without competition.",
      table: {
        columns: ["Stage", "About when", "What happened"],
        rows: [
          { cells: ["First cells", "2000 mya", "Single cells in water; some released oxygen"] },
          { cells: ["Invertebrates", "500 mya", "Formed and active"] },
          { cells: ["Jawless fish", "350 mya", "Probably evolved"] },
          { cells: ["Land plants", "320 mya", "Seaweeds and a few plants; plants invaded land first"] },
          { cells: ["Lobefins to amphibians", "350 mya", "Fish with strong fins moved on land and became the first amphibians"] },
          { cells: ["Reptiles", "After amphibians", "Thick-shelled eggs; dominant for about 200 million years"] },
          { cells: ["End of dinosaurs", "65 mya", "Disappeared suddenly; the reason is not known"] },
          { cells: ["Mammals", "After the reptiles declined", "First ones shrew-like; viviparous"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why could early reptiles breed farther from water than amphibians could?",
        steps: [
          "Amphibian eggs dry up when they are out of water.",
          "Reptiles lay thick-shelled eggs that do not dry up in the sun.",
        ],
        answer: "Reptiles lay thick-shelled eggs that do not dry up in the sun",
      },
      practiceSet: [
        { prompt: "Which lobefin fish, thought to be extinct, was caught in South Africa in 1938?", answer: "Coelacanth" },
        { prompt: "Which organisms were the first to invade land?", answer: "Plants" },
        { prompt: "About when did the dinosaurs disappear from the earth?", answer: "About 65 mya" },
        { prompt: "Ichthyosaurs were fish-like animals of which group?", answer: "Reptiles that went back to water" },
      ],
      pyqExampleId: "48b37f71-b0b6-455d-8fde-bb9db6891fea",
      traps: [
        {
          title: "Amphibians came from fish, not reptiles",
          body: "The lobefins gave rise to amphibians, and amphibians to reptiles. An order that puts amphibians before fishes, or reptiles before amphibians, is wrong.",
        },
        {
          title: "Ichthyosaurs are reptiles",
          body: "Ichthyosaurs looked like fish but were reptiles that returned to water. Do not count them as fishes in an order question.",
        },
        {
          title: "Mammals come last of the four",
          body: "Mammals rose only after the reptiles came down, so in any fishes, amphibians, reptiles and mammals sequence they stand last.",
        },
      ],
    },
  ],
};
