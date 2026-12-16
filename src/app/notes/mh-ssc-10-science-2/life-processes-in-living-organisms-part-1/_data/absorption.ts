import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_ABSORPTION_NOTE: SubtopicNote = {
  subtopicName: "Osmosis, Diffusion and Absorption",
  title: "Dehydration, Osmosis, Diffusion and Absorption",
  oneLineDefinition:
    "Dehydration removes water from a substance, osmosis moves water through a semi-permeable membrane, diffusion spreads particles from where they are more to where they are fewer, and absorption takes a substance in.",
  whyItMatters:
    "One question, from the 2016 board paper, set on the older syllabus: which process turns grapes into raisins. The present book does not teach these terms in this chapter, so learn the four meanings quickly and move on.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l1-dehydration",
      name: "Telling four water processes apart",
      intuition:
        "Ask one question each time: is water leaving the thing, entering it through a membrane, simply spreading out, or being taken in? Each answer has its own name.",
      definition:
        "- **Dehydration** is the removal of water from a substance, for example by drying in the sun.\n" +
        "- **Osmosis** is the movement of water through a **semi-permeable membrane** into a more concentrated solution.\n" +
        "- **Diffusion** is the spreading of particles from a region of higher concentration to one of lower concentration; it needs no membrane.\n" +
        "- **Absorption** is the taking in of a substance, as when amino acids from digested food are absorbed into the body.\n" +
        "- This was asked in 2016 on the older syllabus; the present book does not cover it.",
      table: {
        columns: ["Process", "What happens", "Example"],
        rows: [
          { cells: ["Dehydration", "Water is removed", "Drying fresh fruit in the sun"] },
          { cells: ["Osmosis", "Water moves through a semi-permeable membrane", "Dry fruit swelling when kept in water"] },
          { cells: ["Diffusion", "Particles spread from more to less", "Oxygen and carbon dioxide moving in and out of plant cells"] },
          { cells: ["Absorption", "A substance is taken in", "Amino acids taken into the blood after digestion"] },
        ],
      },
      practiceSet: [
        { prompt: "Which process needs a semi-permeable membrane: osmosis or diffusion?", answer: "Osmosis" },
        { prompt: "Amino acids from digested food are taken into the body. Name the process.", answer: "Absorption" },
      ],
      pyqExampleId: "410e7e6b-412e-47ef-9380-c2ab5ecfd308",
      traps: [
        {
          title: "Choosing osmosis for drying",
          body: "Drying takes water OUT by evaporation: that is dehydration. Osmosis is water moving through a membrane.",
        },
      ],
    },
  ],
};
