import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EV_ACCOUNT_NOTE: SubtopicNote = {
  subtopicName: "A Brief Account of Evolution",
  title: "A Brief Account of Evolution",
  oneLineDefinition:
    "From the first cells about 2000 mya to invertebrates, jawless fish, lobefins, amphibians, reptiles, dinosaurs and mammals, NCERT gives an approximate timeline of life on earth.",
  whyItMatters:
    "6 questions, all from board papers: one in 2023, three in 2025 and two in 2026. The board asks you to put groups in the order they evolved, to name the animals that became the first amphibians and the reptiles that went back to water, and to read NCERT's chart of plant evolution.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbev-history",
      name: "The timeline of life",
      intuition:
        "Life began in water as single cells, became many-celled, and moved onto land plant first. Each new animal group grew out of an earlier one: fish to amphibian to reptile, then mammals after the dinosaurs fell.",
      definition:
        "- About **2000 mya** the first cellular forms appeared; some could release O₂. Single cells became multicellular.\n" +
        "- By **500 mya** **invertebrates** were formed and active. **Jawless fish** evolved around **350 mya**. **Sea weeds** and a few plants existed around **320 mya**.\n" +
        "- The first organisms to invade land were **plants**. Fish with stout, strong fins could move on land and go back to water, about **350 mya**.\n" +
        "- In **1938** a fish caught in **South Africa** was a **Coelacanth**, thought to be extinct. These animals, called **lobefins**, evolved into the **first amphibians**, ancestors of frogs and salamanders.\n" +
        "- Amphibians evolved into **reptiles**, which lay **thick-shelled eggs** that do not dry up. Modern descendants: turtles, tortoises, crocodiles.\n" +
        "- **Giant ferns** (pteridophytes) fell to form **coal deposits**. Some land reptiles went back into water to evolve into **fish-like reptiles** about **200 mya** (e.g., **Ichthyosaurs**). The land reptiles were the **dinosaurs**; the biggest, **Tyrannosaurus rex**, was about 20 feet tall. About **65 mya** the dinosaurs suddenly disappeared.\n" +
        "- The first **mammals** were like **shrews**; they were **viviparous**. Due to **continental drift**, pouched mammals of **Australia** survived for lack of competition. Whales, dolphins, seals and sea cows live wholly in water.",
      table: {
        columns: ["Approximate time", "Event"],
        rows: [
          { cells: ["2000 mya", "First cellular forms of life"] },
          { cells: ["500 mya", "Invertebrates formed and active"] },
          { cells: ["350 mya", "Jawless fish; lobefins move between land and water"] },
          {
            cells: ["320 mya", "Sea weeds and a few plants"],
            pyqExampleId: "bab552d1-d83d-4b58-b9bf-c0a87a856cde",
            noteAmber: "Board 2026: order seaweed, invertebrates and jawless fish.",
          },
          { cells: ["200 mya", "Some reptiles return to water: Ichthyosaurs"] },
          { cells: ["65 mya", "Dinosaurs disappear"] },
        ],
      },
      selfCheckExample: {
        prompt: "Put these in the order NCERT gives for their appearance: reptiles, lobefins, amphibians, mammals.",
        steps: [
          "Lobefins evolved into the first amphibians.",
          "Amphibians evolved into reptiles; mammals took over when reptiles declined.",
        ],
        answer: "Lobefins, amphibians, reptiles, mammals",
      },
      practiceSet: [
        { prompt: "Where and when was the living Coelacanth caught?", answer: "South Africa, 1938" },
        { prompt: "What kind of eggs do reptiles lay?", answer: "Thick-shelled eggs that do not dry up in the sun" },
        { prompt: "About when did the dinosaurs disappear?", answer: "About 65 mya" },
      ],
      pyqExampleId: "7961fa62-7f6c-46f2-8084-b9302eb4ae63",
      traps: [
        {
          title: "Ichthyosaurs went back to water",
          body: "The fish-like reptiles of about 200 mya were Ichthyosaurs. Tyrannosaurus rex was a land reptile.",
        },
        {
          title: "Plants first on land",
          body: "Plants invaded land first and were widespread when animals followed.",
        },
      ],
    },
  ],
};
