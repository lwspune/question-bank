import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_RP_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction",
  title: "Asexual Reproduction",
  oneLineDefinition:
    "One parent makes the young with no germ cells: single cells split by fission, Planaria and Hydra regrow from pieces, Rhizopus scatters spores, and plants grow new plants from a root, stem or leaf.",
  whyItMatters:
    "6 questions. Three are one-mark parts: an organism that shows multiple fission (2023), a blank on how alike vegetatively grown plants are (2023), and two MCQs with the same four options asking which organism shows regeneration (2025) and which shows binary fission (2026). The written ones, both 2026 and a question with its OR, ask why vegetative propagation is practised and how spores help an organism.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsrp-fission",
      name: "Binary and multiple fission",
      intuition:
        "Many one-celled organisms reproduce by simply splitting. Some split into two, some into many at once, and the split may go in any direction or along a fixed line.",
      definition:
        "- **Fission:** a single cell divides to give new cells. Bacteria and many protozoa reproduce this way.\n" +
        "- **Binary fission:** the cell splits into **two** daughter cells. **Amoeba** may split in any plane.\n" +
        "- **Leishmania**, which causes **kala-azar**, has a whip-like structure at one end, so its binary fission happens in a **definite orientation** to that structure.\n" +
        "- **Multiple fission:** the cell splits into **many** daughter cells at the same time. The malarial parasite **Plasmodium** does this.\n" +
        "- **Budding in yeast:** a small bud grows out of the cell, separates and grows on its own.",
      table: {
        columns: ["Organism", "Mode", "Number of daughter cells"],
        rows: [
          { cells: ["Amoeba", "Binary fission, any plane", "Two"] },
          { cells: ["Leishmania", "Binary fission, fixed direction", "Two"] },
          { cells: ["Plasmodium", "Multiple fission", "Many at once"] },
          { cells: ["Yeast", "Budding", "One bud at a time"] },
        ],
      },
      practiceSet: [
        { prompt: "Which disease does Leishmania cause?", answer: "Kala-azar" },
        { prompt: "Why does Leishmania divide in a fixed direction?", answer: "It has a whip-like structure at one end, and the split happens in a definite orientation to it" },
        { prompt: "How does yeast reproduce?", answer: "By budding: a small bud grows out, separates and grows further" },
      ],
      pyqExampleId: "75c58178-ea73-44ae-8ef1-824ff03ff7bc",
      traps: [
        {
          title: "Plasmodium by binary fission",
          body: "Plasmodium, the malarial parasite, divides into MANY cells at once (multiple fission). Amoeba and Leishmania split into TWO.",
        },
        {
          title: "The same four options, a different process",
          body: "Rajasthan has set the same option list (Planaria, Leishmania, Plasmodium, earthworm) for two different questions. Read which process is asked before you tick: regeneration is Planaria, binary fission is Leishmania.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsrp-regrowth",
      name: "Fragmentation, regeneration and budding in Hydra",
      intuition:
        "A simple many-celled body can sometimes grow back from a piece. Spirogyra breaks itself up, while Planaria and Hydra regrow only if they are cut.",
      definition:
        "- **Fragmentation:** a mature **Spirogyra** filament breaks into small pieces, and each piece grows into a new filament.\n" +
        "- **Regeneration:** a fully formed organism, if cut into many pieces, can grow a whole new organism from each piece. Simple animals such as **Planaria** and **Hydra** do this.\n" +
        "- Regeneration is carried out by **specialised cells**. They multiply into a mass of cells, which then change into the different tissues in a set order, called **development**.\n" +
        "- Regeneration is not the same as reproduction, because most organisms do not depend on being cut up to reproduce.\n" +
        "- **Budding in Hydra:** cells divide again and again at one spot, an outgrowth forms, grows into a tiny Hydra and breaks away when mature.",
      table: {
        columns: ["Method", "Organism", "What happens"],
        rows: [
          { cells: ["Fragmentation", "Spirogyra", "The filament breaks into pieces that each grow"] },
          { cells: ["Regeneration", "Planaria, Hydra", "Each cut piece grows into a whole organism"] },
          { cells: ["Budding", "Hydra", "An outgrowth grows into a young one and detaches"] },
        ],
      },
      practiceSet: [
        { prompt: "Name an alga that reproduces by breaking into pieces.", answer: "Spirogyra" },
        { prompt: "What is the orderly change of a cell mass into tissues during regeneration called?", answer: "Development" },
        { prompt: "Why is regeneration not the same as reproduction?", answer: "Most organisms do not depend on being cut up to make new individuals" },
      ],
      pyqExampleId: "0bbf87c2-3beb-4a5f-8538-b9a018bf5f3f",
      traps: [
        {
          title: "Earthworm as the regeneration answer",
          body: "The textbook example of regeneration is Planaria (or Hydra). The earthworm in the option list reproduces sexually.",
        },
        {
          title: "Fragmentation and regeneration mixed up",
          body: "In fragmentation the organism breaks up ON ITS OWN when mature (Spirogyra). In regeneration a piece regrows after the body is CUT (Planaria).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsrp-spores",
      name: "Spore formation in Rhizopus",
      intuition:
        "Leave bread in a damp place and a white cottony mould grows on it. Tiny round heads on its threads are full of spores, each one able to start a new mould.",
      definition:
        "- The bread mould **Rhizopus** grows thread-like **hyphae**. These are not reproductive parts.\n" +
        "- Tiny blob-on-a-stick structures, the **sporangia**, contain cells called **spores**.\n" +
        "- Each spore can grow into a new Rhizopus.\n" +
        "- Spores have **thick walls** that protect them until they reach another **moist surface**, where they begin to grow.\n" +
        "- **How the organism gains:** a sporangium releases a very large number of spores, so it spreads fast; the thick wall lets spores survive bad conditions; light spores are carried far by air.",
      table: {
        columns: ["Benefit of spores", "Why"],
        rows: [
          { cells: ["Fast increase in number", "Each sporangium holds many spores"] },
          { cells: ["Survival in bad conditions", "Each spore has a thick protective wall"] },
          { cells: ["Spread to new places", "Spores are tiny and light, so air carries them"] },
        ],
      },
      practiceSet: [
        { prompt: "What are the thread-like parts of bread mould called?", answer: "Hyphae" },
        { prompt: "Which structure of Rhizopus contains the spores?", answer: "The sporangium" },
        { prompt: "When does a spore begin to grow?", answer: "When it comes in contact with a moist surface" },
      ],
      pyqExampleId: "3df6631f-8a17-4055-8a78-59b82e287c1b",
      traps: [
        {
          title: "Hyphae as the reproductive part",
          body: "The threads (hyphae) only spread over the bread. The SPORANGIA hold the spores that make new individuals.",
        },
        {
          title: "Benefits with no example",
          body: "\"Explain with example\" wants the organism named: Rhizopus, the bread mould. Benefits alone lose a mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsrp-plant-parts",
      name: "Vegetative propagation and tissue culture",
      intuition:
        "A gardener can grow a new money-plant from a cut piece of stem in water. Roots, stems and leaves of many plants grow into whole plants this way, and a laboratory can do it from a few cells.",
      definition:
        "- **Vegetative propagation:** a **root, stem or leaf** of a plant grows into a new plant under the right conditions, with no seeds.\n" +
        "- **Layering** and **grafting** use it to grow sugarcane, roses and grapes on farms.\n" +
        "- A **potato** grows shoots from the buds in its notches; **Bryophyllum** drops buds from the notches of its leaf margin, which grow in the soil.\n" +
        "- **Tissue culture:** cells from the **growing tip** go into an artificial medium and form a **callus**; a second medium with **hormones** turns it into **plantlets**, which are then planted in soil.\n" +
        "- **Why it is practised:** see the table. Give two reasons and two example plants.",
      table: {
        columns: ["Reason", "Detail"],
        rows: [
          { cells: ["Plants without seeds can be grown", "Banana, orange, rose and jasmine have lost the capacity to make seeds"] },
          { cells: ["Earlier flowers and fruits", "The plant does not start from a seed"] },
          { cells: ["Same qualities as the parent", "All the new plants are genetically similar to the parent"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two methods farmers use to grow sugarcane or grapes from a parent plant.", answer: "Layering and grafting" },
        { prompt: "From which part of a plant are cells taken for tissue culture?", answer: "From the growing tip" },
        { prompt: "What does the callus form when it is placed in a medium with hormones?", answer: "Plantlets" },
      ],
      pyqExampleId: "8ba55dcf-b15b-4f23-a374-f78d904ee1e4",
      traps: [
        {
          title: "Different from the parent",
          body: "Plants grown by vegetative propagation are genetically SIMILAR to the parent. That is why the blank on this is filled with \"similar\".",
        },
        {
          title: "Reasons with no example plants",
          body: "\"Write two examples also\" wants plant names: rose and grapes by layering or grafting, or banana and jasmine, which make no seeds.",
        },
        {
          title: "Tissue culture plantlets straight from cells",
          body: "The cells first make a CALLUS in the artificial medium. Only in the second medium, with hormones, do plantlets form.",
        },
      ],
    },
  ],
};
