import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_OE_WASTE_NOTE: SubtopicNote = {
  subtopicName: "Waste Management",
  title: "Waste Management",
  oneLineDefinition:
    "Waste that bacteria and other saprophytes can break down is biodegradable, waste they cannot is non-biodegradable, and garbage is managed by keeping the two apart and by using less, reusing and recycling.",
  whyItMatters:
    "2 questions. The 2023 paper asked, as a fill in the blank, the name for substances broken down by biological processes. Question 14 of 2024 asked for two ways of managing the garbage problem.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsoe-breakdown",
      name: "Biodegradable and non-biodegradable substances",
      intuition:
        "Bury a banana peel and a polythene bag in a pot of moist soil. After a few weeks the peel has gone but the bag is still there. Microbes have enzymes for the peel, and none for the plastic. That one test sorts all waste into two kinds.",
      definition:
        "- **Biodegradable:** substances that are broken down by biological processes (the action of bacteria and other saprophytes).\n" +
        "- **Non-biodegradable:** substances that are not broken down in this way. They may be inert and simply persist in the environment for a long time, or they may harm members of the ecosystem.\n" +
        "- Enzymes are specific in their action, so microbes cannot break down many human-made materials such as plastics.",
      table: {
        columns: ["Kind", "Meaning", "Examples"],
        rows: [
          { cells: ["Biodegradable", "Broken down by bacteria and other saprophytes", "Vegetable peels, used tea leaves, paper, cotton cloth, cow dung"] },
          { cells: ["Non-biodegradable", "Not broken down by biological processes", "Plastic, polythene, glass, metal cans, DDT"] },
        ],
      },
      practiceSet: [
        { prompt: "Sort these into biodegradable and non-biodegradable: dry leaves, glass bottle, fruit peel, aluminium foil.", answer: "Biodegradable: dry leaves, fruit peel. Non-biodegradable: glass bottle, aluminium foil" },
        { prompt: "Why are plastics not broken down by bacteria?", answer: "Enzymes act only on particular substances, and bacteria have no enzymes that break plastic" },
        { prompt: "Give one way a non-biodegradable substance affects the environment.", answer: "It persists for a long time, or it harms members of the ecosystem" },
      ],
      pyqExampleId: "838c8d0b-f88d-4d69-9497-7e9133e5cb40",
      traps: [
        {
          title: "Calling paper non-biodegradable",
          body: "Paper is made from plant material and is broken down by microbes, so it is biodegradable.",
        },
        {
          title: "Spelling the term half-way",
          body: "The fill-in-the-blank wants the full word: biodegradable. 'Degradable' alone does not say that living things do the breaking down.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsoe-garbage-plan",
      name: "Managing the garbage problem",
      intuition:
        "Most garbage problems start at home, where peels and plastics go into the same bin. Keep them apart and each kind has a use: the peels feed the soil as compost, and the plastic, glass and metal can be used again or recycled.",
      definition:
        "- **Separate** biodegradable waste (kitchen waste, leaves) from non-biodegradable waste (plastic, glass, metal) at home.\n" +
        "- **Compost or biogas:** turn biodegradable waste into manure or fuel instead of throwing it on a heap.\n" +
        "- **Reduce, reuse, recycle:** use fewer plastic bags and less packaging, carry a cloth bag, and send paper, plastic, glass and metal for recycling.\n" +
        "- Changing habits matters: more and more things are made to be thrown away, and new packaging adds non-biodegradable waste.",
      formula: {
        label: "The three R's",
        latex: "\\text{Reduce} \\rightarrow \\text{Reuse} \\rightarrow \\text{Recycle}",
      },
      authoredExample: {
        prompt: "A school canteen throws out banana peels, paper plates, plastic spoons and glass bottles every day. Suggest how each should be handled.",
        steps: [
          "Banana peels and paper plates are biodegradable: put them in a compost pit.",
          "Plastic spoons are non-biodegradable: replace them with steel spoons that are washed and reused.",
          "Glass bottles are non-biodegradable: collect them separately and send them for recycling.",
        ],
        answer: "Compost the peels and paper plates, switch to reusable spoons, and recycle the glass bottles",
      },
      selfCheckExample: {
        prompt: "Why should kitchen waste be kept in a separate bin from plastic waste?",
        steps: [
          "Kitchen waste is biodegradable and can become compost.",
          "Mixed with plastic, it cannot be composted and the plastic cannot be recycled.",
        ],
        answer: "So that the kitchen waste can be composted and the plastic sent for recycling",
      },
      practiceSet: [
        { prompt: "Name the three R's of waste management.", answer: "Reduce, reuse and recycle" },
        { prompt: "What can biodegradable kitchen waste be turned into?", answer: "Compost (manure), or biogas" },
        { prompt: "Give one habit while shopping that reduces plastic waste.", answer: "Carrying a cloth bag" },
      ],
      pyqExampleId: "f9f253af-6963-40fa-9cac-a86cebc46ced",
      traps: [
        {
          title: "Burning plastic as a way of managing it",
          body: "Burning plastic gives harmful smoke. It is not a correct answer; reduce, reuse and recycle are.",
        },
        {
          title: "Two ways that are really one",
          body: "'Reuse bottles' and 'reuse bags' count as one way. For two marks give two different methods, such as separating waste and composting.",
        },
      ],
    },
  ],
};
