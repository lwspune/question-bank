import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_OE_WASTE_NOTE: SubtopicNote = {
  subtopicName: "Waste Management",
  title: "Biodegradable Waste and Managing Garbage",
  oneLineDefinition:
    "Biodegradable waste is broken down by microorganisms but non-biodegradable waste like plastic is not; garbage is managed by separating the two, composting, recycling and the three R's.",
  whyItMatters:
    "5 questions, all from 2025. Four are short notes: managing the garbage (asked twice), waste management, and non-biodegradable materials. One MCQ picks the non-biodegradable item.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsoe-biodegradable",
      name: "Biodegradable and non-biodegradable substances",
      intuition:
        "Bury a banana peel and a plastic bag in the garden. In a few weeks the peel has vanished into the soil, eaten by microbes. Years later the bag is still there. That is the whole difference.",
      definition:
        "- **Biodegradable substances** are broken down into simple, harmless substances by **bacteria and other decomposers**: vegetable peels, paper, cotton, wood, leaves.\n" +
        "- **Non-biodegradable substances** are **not** broken down by biological processes: plastics, polythene, glass, metal cans, synthetic fibres, DDT.\n" +
        "- Non-biodegradable substances stay in the environment for a long time, pollute soil and water, block drains, harm animals that swallow them, and (like DDT) build up in food chains.",
      table: {
        columns: ["Feature", "Biodegradable", "Non-biodegradable"],
        rows: [
          { cells: ["Broken down by microbes", "Yes", "No"] },
          { cells: ["Time in the environment", "Short", "Very long"] },
          { cells: ["Examples", "Peels, paper, cotton, wood", "Plastic, glass, metal, DDT"] },
          { cells: ["Best handled by", "Composting or biogas", "Reducing, reusing, recycling"] },
        ],
      },
      practiceSet: [
        { prompt: "Is a cotton cloth biodegradable?", answer: "Yes" },
        { prompt: "Give two examples of non-biodegradable waste.", answer: "Plastic bags and glass bottles (or metal cans)" },
        { prompt: "Why is plastic harmful when thrown away?", answer: "It is not broken down, so it stays for years, blocks drains and harms animals" },
      ],
      pyqExampleId: "1251c299-0dc6-4561-a5bf-6b4553e06a27",
      traps: [
        {
          title: "Wood as non-biodegradable",
          body: "Wood, paper and vegetables are broken down by decomposers. Plastic, glass and metals are the non-biodegradable ones.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsoe-garbage",
      name: "Managing the garbage",
      intuition:
        "Garbage becomes a problem only when everything is tipped into one heap. Sort it at home, and most of it turns into either compost or raw material for something new.",
      definition:
        "- **Segregation:** separate biodegradable waste (food, peels, leaves) from non-biodegradable waste (plastic, glass, metal) in **separate dustbins** (green and blue).\n" +
        "- **Composting:** biodegradable waste becomes manure in compost pits or by vermicomposting, or is used for **biogas**.\n" +
        "- **Recycling:** paper, plastic, glass and metal are made into new articles.\n" +
        "- **Reduce and reuse:** use fewer disposable things, carry cloth or jute bags, reuse what you can.\n" +
        "- **Safe disposal:** what is left goes to a proper landfill, away from homes and water.\n" +
        "- The **three R's**: **Reduce, Reuse, Recycle**.",
      formula: {
        label: "The three R's",
        latex: "\\text{Reduce} \\rightarrow \\text{Reuse} \\rightarrow \\text{Recycle}",
      },
      authoredExample: {
        prompt: "A family throws away vegetable peels, a broken glass jar, old newspapers and plastic wrappers. How should each be handled?",
        steps: [
          "Vegetable peels: biodegradable, into the green bin for compost.",
          "Newspapers: biodegradable but best sent for recycling into new paper.",
          "Glass jar and plastic wrappers: non-biodegradable, into the blue bin for recycling.",
        ],
        answer: "Peels to compost; newspapers, glass and plastic to recycling",
      },
      practiceSet: [
        { prompt: "What are the three R's?", answer: "Reduce, Reuse, Recycle" },
        { prompt: "What can biodegradable kitchen waste be turned into?", answer: "Compost (manure) or biogas" },
        { prompt: "What is the first step in managing household garbage?", answer: "Segregating biodegradable and non-biodegradable waste" },
      ],
      pyqExampleId: "b79e867e-314e-4aa5-a257-0d691190f036",
      traps: [
        {
          title: "A note with no steps",
          body: "A short note on managing garbage should name the steps: segregation, composting, recycling, the three R's and safe disposal.",
        },
      ],
    },
  ],
};
