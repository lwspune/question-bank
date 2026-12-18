import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_EC_SUCCESSION_NOTE: SubtopicNote = {
  subtopicName: "Ecological Succession",
  title: "Ecological Succession",
  oneLineDefinition:
    "The gradual, predictable change in the species of an area, from pioneer species through seral stages to a stable climax community, on bare rock (xerarch) or in water (hydrarch).",
  whyItMatters:
    "1 UP Board question, in 2025: what plant succession is, with an example. Name the pioneer species of each kind and the final climax community.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbec-succession",
      name: "Succession: pioneers, seral stages and the climax community",
      intuition:
        "Bare rock or a new pond does not stay empty. A few hardy species arrive first and slowly change the place, making soil or filling the water, so that other species can move in and replace them. Step by step the community changes until a stable one is reached that stays.",
      definition:
        "- **Ecological succession** is the gradual and fairly **predictable change in the species composition** of a given area.\n" +
        "- The species that invade a bare area first are the **pioneer species**. The series of communities that replace one another is a **sere**, and each stage is a **seral stage**.\n" +
        "- The final stable community, in near equilibrium with its environment, is the **climax community**.\n" +
        "- **Primary succession** begins where no life existed before (bare rock, cooled lava, a newly made pond); it is very slow. **Secondary succession** begins where life was lost (abandoned farmland, a burnt or cut forest, a flooded area); it is faster because soil is already present.\n" +
        "- **Xerarch** succession (on bare rock): **lichens** are the pioneers; they secrete acids that dissolve rock and begin soil formation, followed by mosses, herbs, shrubs and finally a forest.\n" +
        "- **Hydrarch** succession (in water): **phytoplankton** are the pioneers, followed by submerged plants, floating plants, reed swamp, marsh meadow, scrub and finally a forest. Both lead to **mesic** (medium water) conditions.",
      table: {
        columns: ["Type", "Starts in", "Pioneer species", "Ends in"],
        rows: [
          { cells: ["Xerarch", "Bare rock (dry)", "Lichens", "Forest climax"] },
          { cells: ["Hydrarch", "Water", "Phytoplankton", "Forest climax"] },
          { cells: ["Secondary", "Area where life was lost", "Depends on the area; usually herbs", "Climax, reached faster"] },
        ],
      },
      selfCheckExample: {
        prompt: "A field is left uncultivated for many years and weeds, then shrubs, then trees appear in turn. Is this primary or secondary succession, and why is it faster than succession on bare rock?",
        steps: [
          "The field once had life and still has soil, so this is secondary succession.",
          "Soil is already present, so plants need not wait for rock to break down; it proceeds faster.",
        ],
        answer: "Secondary succession; it is faster because soil is already present",
      },
      practiceSet: [
        { prompt: "What are the pioneer species on a bare rock?", answer: "Lichens" },
        { prompt: "What is a climax community?", answer: "The final stable community of a succession, in near equilibrium with its environment" },
        { prompt: "What is a seral stage?", answer: "Each of the communities that replace one another during succession" },
      ],
      pyqExampleId: "ad9eb91e-2c11-4b47-80df-5be598f9dfe2",
      traps: [
        {
          title: "Primary has no soil, secondary has soil",
          body: "Primary succession starts on a surface with no soil and no earlier life. Secondary succession starts where life was destroyed but soil remains.",
        },
        {
          title: "Both seres end in mesic conditions",
          body: "Xerarch succession moves from dry towards medium water conditions and hydrarch from wet towards medium; both end in a mesic climax.",
        },
      ],
    },
  ],
};
