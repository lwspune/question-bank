import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_OE_WASTE_NOTE: SubtopicNote = {
  subtopicName: "Waste Management",
  title: "Waste Management",
  oneLineDefinition:
    "Waste that microbes can break down is biodegradable and waste they cannot is non-biodegradable; managing waste means reducing it, reusing things and recycling materials into new products.",
  whyItMatters:
    "3 questions. Two are MCQs: the new idea of waste management (2025, reduce, reuse and recycle) and a non-biodegradable substance (2026). One is a 2025 written answer on recycling with examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsoe-break-or-stay",
      name: "Biodegradable and non-biodegradable substances",
      intuition:
        "Bury a banana peel and a plastic bag in the garden. After a month the peel has turned to soil; the bag looks almost new. That is the whole difference.",
      definition:
        "- **Biodegradable:** substances broken down by **biological processes**, mainly by bacteria and fungi. Examples: vegetable peels, paper, cotton cloth, wood, sewage, dung.\n" +
        "- **Non-biodegradable:** substances **not broken down** this way. They stay in the environment for a long time and may harm living things. Examples: plastics, polythene, glass, metal cans, **DDT**.\n" +
        "- Microbes act on some substances and not others because their **enzymes** are specific to certain substances.\n" +
        "- Non-biodegradable chemicals such as DDT also build up along food chains.",
      table: {
        columns: ["Biodegradable", "Non-biodegradable"],
        rows: [
          { cells: ["Broken down by microbes", "Not broken down by microbes"] },
          { cells: ["Does not stay long", "Stays for a long time"] },
          { cells: ["Peels, paper, cotton, sewage", "Plastic, glass, metal cans, DDT"] },
        ],
      },
      practiceSet: [
        { prompt: "Why can bacteria break down a banana peel but not a polythene bag?", answer: "Their enzymes act only on certain substances, and polythene is not one of them" },
        { prompt: "Is cotton cloth biodegradable or non-biodegradable?", answer: "Biodegradable" },
        { prompt: "Give two examples of non-biodegradable waste.", answer: "Any two of plastic, polythene, glass and metal cans" },
      ],
      pyqExampleId: "da8183dd-19de-49bb-8785-7d0a77ed9ba8",
      traps: [
        {
          title: "Sewage as non-biodegradable",
          body: "Sewage and paper are broken down by microbes, so they are BIODEGRADABLE. The pesticide DDT is not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsoe-three-r",
      name: "Reduce, reuse and recycle",
      intuition:
        "The cheapest waste to handle is the waste you never make. After that, use a thing again, and only then send it to be remade.",
      definition:
        "- The modern idea of waste management is the **three R's: reduce, reuse and recycle**.\n" +
        "- **Reduce:** use less, so less waste is made. Carry a cloth bag, switch off unused lights and fans.\n" +
        "- **Reuse:** use a thing again, as it is. A glass jar becomes a store box.\n" +
        "- **Recycling:** collect used material and process it into **new products**. Paper is pulped into new paper; plastic, glass and metals are melted and remade; kitchen waste becomes **compost**.\n" +
        "- **Why recycle:** it saves raw materials and energy, cuts the amount of waste, and lowers pollution.\n" +
        "- Keep the waste in **separate bins** (biodegradable and non-biodegradable) so it can be recycled.",
      table: {
        columns: ["Waste", "Recycled into"],
        rows: [
          { cells: ["Old newspapers", "New paper and cardboard"] },
          { cells: ["Plastic bottles", "New plastic goods"] },
          { cells: ["Aluminium cans, scrap iron", "New metal articles"] },
          { cells: ["Kitchen and garden waste", "Compost or biogas"] },
        ],
      },
      practiceSet: [
        { prompt: "Using an empty jam jar to store spices is an example of which R?", answer: "Reuse" },
        { prompt: "Give two benefits of recycling.", answer: "Any two of: saves raw materials, saves energy, reduces waste, lowers pollution" },
        { prompt: "Why should biodegradable and non-biodegradable waste go into separate bins?", answer: "So that each kind can be composted or recycled properly" },
      ],
      pyqExampleId: "3ed7d95a-0d24-48fc-bdfb-403e4cc92447",
      traps: [
        {
          title: "Reuse and recycle as the same",
          body: "REUSE uses the thing again as it is. RECYCLE breaks the material down and makes a new product from it.",
        },
        {
          title: "Picking only one R",
          body: "When reduce, reuse and recycle are all offered for the new idea of waste management, the answer is \"all of these\".",
        },
      ],
    },
  ],
};
