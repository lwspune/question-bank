import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_SY_PLASTICS_NOTE: SubtopicNote = {
  subtopicName: "Fibres and Plastics",
  title: "Synthetic Fibres and Plastics",
  oneLineDefinition:
    "Synthetic fibres and plastics are man-made polymers; thermoplastics soften on heating and can be reshaped, thermosetting plastics cannot, and each material is picked for one property it has.",
  whyItMatters:
    "All five questions of the chapter are on this page: two on thermoplastics against thermosetting plastics, and three on which material is used for what, two of them on the same fire-resistant plastic.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9sypl-thermo",
      name: "Thermoplastics and thermosetting plastics",
      intuition:
        "Think of candle wax and a baked chapati. Wax melts when warm and sets again in any new shape, as often as you like; a chapati once cooked never turns back into dough. Thermoplastics are like the wax, thermosetting plastics like the chapati.",
      definition:
        "- **Plastic** is a polymer: a long chain made of many small units joined together.\n" +
        "- **Thermoplastics** **soften on heating** and can be **moulded again and again**, so they can be **recycled**. Examples: **polythene, PVC**.\n" +
        "- **Thermosetting plastics** **do not soften** once set; heating only chars them. Examples: **bakelite, melamine**.\n" +
        "- Plastics are **non-biodegradable**: bacteria cannot break them down, so they lie in soil for hundreds of years. The **4R** rule: reduce, reuse, recycle, recover.",
      table: {
        columns: ["", "Thermoplastic", "Thermosetting plastic"],
        rows: [
          { cells: ["On heating", "Softens, can be reshaped", "Does not soften"] },
          { cells: ["Recycling", "Possible", "Not possible"] },
          { cells: ["Examples", "Polythene, PVC", "Bakelite, melamine"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are the handles of frying pans made of bakelite?",
        steps: ["Bakelite does not soften with heat and is a poor conductor of heat."],
        answer: "It stays hard when hot and does not pass the heat to the hand",
      },
      practiceSet: [
        { prompt: "Which kind of plastic is used for electrical switches?", answer: "Thermosetting (bakelite)" },
        { prompt: "Name a plastic that can be recycled.", answer: "Polythene (or PVC)" },
        { prompt: "Why should plastic bags not be thrown in drains?", answer: "They do not rot and they block the drains" },
        { prompt: "What is a polymer?", answer: "A long chain of many small units joined together" },
      ],
      pyqExampleId: "cb7c3a39-ad6d-48ee-a9bc-dc3c4f1ce51a",
      traps: [
        {
          title: "Biodegradable is the opposite",
          body: "A plastic bag is not biodegradable, whichever kind it is. Biodegradable means bacteria can break it down, like a peel or paper.",
        },
        {
          title: "Rayon is a fibre, not a plastic",
          body: "Rayon is made from wood pulp and is called artificial silk. It is a fibre, so it never answers a question about kinds of plastic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9sypl-uses",
      name: "Which material for which job",
      intuition:
        "Every synthetic material earns its use from one property: one is strong and light, one does not crease, one shrugs off heat, one lets nothing stick to it. Learn the property and the use follows.",
      definition:
        "- **Rayon**: from wood pulp, looks like silk, cheap. **Nylon**: very strong and elastic (ropes, parachutes, toothbrush bristles).\n" +
        "- **Polyester**: does not crease, easy to wash. **PET** is a kind of polyester used for **bottles, jars and films** as well as cloth.\n" +
        "- **Acrylic**: feels like wool, used for sweaters and blankets.\n" +
        "- **Melamine**: a thermosetting plastic that **resists fire and heat** better than other plastics; used for kitchenware, floor tiles and the fabric of **fire-fighters' uniforms**.\n" +
        "- **Teflon**: nothing sticks to it, so non-stick pans are coated with it.",
      table: {
        columns: ["Material", "Key property", "Used for"],
        rows: [
          { cells: ["Nylon", "Very strong", "Ropes, parachutes"] },
          { cells: ["Acrylic", "Feels like wool", "Sweaters, shawls"] },
          { cells: ["Teflon", "Non-stick", "Pan coatings"] },
          { cells: ["Bakelite", "Heat and electricity do not pass", "Switches, pan handles"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why should you not wear nylon or polyester clothes while cooking?",
        steps: ["Synthetic fibres melt on heating and stick to the skin."],
        answer: "If they catch fire they melt onto the body",
      },
      practiceSet: [
        { prompt: "Which fibre is called artificial silk?", answer: "Rayon" },
        { prompt: "Which fibre is used to make climbing ropes?", answer: "Nylon" },
        { prompt: "What coats a non-stick frying pan?", answer: "Teflon" },
        { prompt: "Which fibre is used in place of wool for winter clothes?", answer: "Acrylic" },
      ],
      pyqExampleId: "a601d9d9-b27e-455b-b788-60b03bb1d2e9",
      traps: [
        {
          title: "Non-stick and fireproof are different",
          body: "The coating on a pan and the plastic that stands up to fire are two different materials. Match the property asked for, not the word heat.",
        },
        {
          title: "A plastic can also be a fibre",
          body: "Some polymers are drawn into threads for cloth and also moulded into hard objects. Do not rule an option out just because you know it as a fabric.",
        },
      ],
    },
  ],
};
