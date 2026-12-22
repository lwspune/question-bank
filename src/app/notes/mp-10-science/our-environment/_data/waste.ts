import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_OE_WASTE_NOTE: SubtopicNote = {
  subtopicName: "Waste Management",
  title: "Biodegradable and Non-biodegradable Waste",
  oneLineDefinition:
    "Biodegradable substances are broken down by bacteria and other decomposers, non-biodegradable ones are not, and the waste we throw away is causing serious environmental problems.",
  whyItMatters:
    "3 questions. The 2024 paper set two objective parts: a true or false that wrongly called substances broken down by biological processes non-biodegradable, and a blank on the serious environmental problems that waste disposal causes. The 2026 paper asked what non-biodegradable substances are, with two examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsoe-degradable",
      name: "Biodegradable and non-biodegradable substances",
      intuition:
        "Leave an apple core and a plastic spoon under a tree. The core is gone within weeks, eaten away by tiny living things. The spoon is still lying there years later. Living things can break one down and not the other.",
      definition:
        "- **Biodegradable:** substances that are **broken down by biological processes**, that is by bacteria, fungi and other decomposers. Examples: fruit peels, grass, wood, paper, cotton.\n" +
        "- **Non-biodegradable:** substances that are **not** broken down in this way. Examples: plastic and polythene, glass, DDT.\n" +
        "- Non-biodegradable substances may simply **persist** in the environment for a long time, or may **harm** the members of the ecosystem.\n" +
        "- Changes in packaging have made much of our waste non-biodegradable.",
      table: {
        columns: ["Point", "Biodegradable", "Non-biodegradable"],
        rows: [
          { cells: ["Broken down by decomposers", "Yes", "No"] },
          { cells: ["How long it stays", "A short time", "A very long time"] },
          { cells: ["Effect on the ecosystem", "Turns into simple substances for the soil", "Persists, or harms living things"] },
          { cells: ["Examples", "Fruit peels, grass, wood, paper", "Plastic, polythene, glass, DDT"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the living things that break down biodegradable substances.", answer: "Decomposers such as bacteria and fungi" },
        { prompt: "From grass, wood and plastic, pick the non-biodegradable item.", answer: "Plastic" },
        { prompt: "Give the two ways a non-biodegradable substance can affect the environment.", answer: "It can persist for a long time, or it can harm the members of the ecosystem" },
      ],
      pyqExampleId: "286a53bd-787f-4134-85c5-645b6690c600",
      traps: [
        {
          title: "Swapping the two words",
          body: "Substances broken down by biological processes are biodegradable. A statement calling them non-biodegradable is false, and the correction names the right word.",
        },
        {
          title: "A biodegradable example in the list",
          body: "When two examples of non-biodegradable substances are asked, both must be things decomposers cannot break down, such as plastic and glass. Paper or wood loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsoe-garbage",
      name: "Why waste is a problem and how to manage it",
      intuition:
        "Every wrapper and every cup seems tiny, but millions of people throw them away every day. Waste becomes a problem not because of one piece, but because of how much there is and where it ends up.",
      definition:
        "- Better lifestyles produce **more waste**, and more things we use are **disposable**.\n" +
        "- Heaps of garbage in towns and litter at tourist places come from this. In the book's words, **the disposal of the waste we generate is causing serious environmental problems**.\n" +
        "- **Segregate** waste at home: biodegradable waste in one bin, non-biodegradable waste in another.\n" +
        "- Turn biodegradable waste into **compost** (manure).\n" +
        "- **Reduce, reuse, recycle:** use fewer disposable things, carry cloth bags when shopping, and send plastic, glass, metal and paper for recycling.\n" +
        "- Even biodegradable waste causes harm when it is dumped in heaps: it rots, smells and breeds flies.",
      formula: {
        label: "The three R's",
        latex: "\\text{Reduce} \\rightarrow \\text{Reuse} \\rightarrow \\text{Recycle}",
      },
      authoredExample: {
        prompt: "A house throws out used tea leaves, a broken plastic bucket, an empty aluminium can and dry garden leaves. Say how each should be handled.",
        steps: [
          "Tea leaves and dry leaves are biodegradable: put them in the wet waste bin and turn them into compost.",
          "The plastic bucket is non-biodegradable: put it in the dry waste bin and send it for recycling.",
          "The aluminium can is non-biodegradable too: send it for recycling as metal.",
        ],
        answer: "Tea leaves and dry leaves to compost; the bucket and the can to recycling",
      },
      selfCheckExample: {
        prompt: "Trains once served tea in plastic cups; now many use paper cups. Give one advantage of a disposable paper cup over a plastic one.",
        steps: [
          "Paper is broken down by decomposers; plastic is not.",
          "So a thrown-away paper cup does not stay in the environment for years.",
        ],
        answer: "A paper cup is biodegradable, so it does not persist like plastic",
      },
      practiceSet: [
        { prompt: "What are the three R's of waste management?", answer: "Reduce, reuse and recycle" },
        { prompt: "What can kitchen waste be turned into?", answer: "Compost (manure)" },
        { prompt: "Name one habit while shopping that cuts plastic waste.", answer: "Carrying a cloth bag" },
      ],
      pyqExampleId: "f98f2145-8f13-4a66-8c1b-f58bc7d8f511",
      traps: [
        {
          title: "Thinking biodegradable waste does no harm",
          body: "Biodegradable waste is broken down, but dumped in heaps it rots, smells and breeds flies. It too needs proper handling.",
        },
        {
          title: "Changing the book's word in a blank",
          body: "A fill in the blank taken from the book wants the book's word. Waste disposal is causing serious environmental problems; a word like health or traffic is not the answer.",
        },
      ],
    },
  ],
};
