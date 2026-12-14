import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_TRANSPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Transpiration",
  title: "Transpiration: Types, Significance and a Necessary Evil",
  oneLineDefinition:
    "Loss of water as vapour from the aerial parts of a plant: cuticular, lenticular and stomatal transpiration, its advantages and why it is called a necessary evil.",
  whyItMatters:
    "Five questions, two from the board: transpiration with a diagram of the dicot stomatal apparatus (2025), and transpiration with the starch-sugar mechanism of stomatal opening (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-transpiration-types",
      name: "Transpiration and its types",
      intuition:
        "A plant keeps only about 5 out of every 100 drops it absorbs. Almost all the rest leaves as vapour, mostly through the stomata of the leaves.",
      definition:
        "Only about **5%** of absorbed water is used for growth; **95%** is surplus. Of the surplus, about **1%** is lost as liquid (**guttation**, through **hydathodes**) and **99%** as vapour.\n\n" +
        "**Transpiration** is the loss of water in the form of **vapour** from aerial parts of the plant, mostly from leaves (**foliar transpiration**). It is of three types:\n" +
        "- **Cuticular:** through the waxy **cuticle** by simple diffusion; **8 to 10%**; all day; rate inversely proportional to cuticle thickness.\n" +
        "- **Lenticular:** through **lenticels** in bark and woody fruits (absent in leaves); only **0.1 to 1%**; very slow.\n" +
        "- **Stomatal:** through **stomata**; **90 to 93%**; by **day** only (desert plants are an exception).\n\n" +
        "Leaves by stomatal position: **epistomatic** (upper surface, hydrophytes such as lotus), **hypostomatic** (lower surface, xerophytes such as *Nerium*), **amphistomatic** (both surfaces, mesophytes such as grass). **Stomatal frequency** is the number of stomata per unit leaf area.\n\n" +
        "**Advantages:** removes excess water; helps passive absorption of water and minerals; drives ascent of sap; allows gaseous exchange; keeps cells turgid; **cools** the leaf. **Disadvantage:** excess transpiration causes wilting, injury or death.",
      table: {
        columns: ["Type", "Share of transpiration", "Through"],
        rows: [
          { cells: ["Stomatal", "90 to 93%", "Stomata"], pyqExampleId: "a4092fc8-4e05-4ec1-97c6-7792ca9f052b" },
          { cells: ["Cuticular", "8 to 10%", "Cuticle"] },
          { cells: ["Lenticular", "0.1 to 1%", "Lenticels"] },
          { cells: ["Role of transpiration", "Cooling, ascent of sap, absorption", "Whole plant"], pyqExampleId: "ffd6c628-c656-4d49-8d2c-8fb55540744d" },
        ],
      },
      pyqExampleId: "3258a564-3161-4aad-b6c3-3c69acef7845",
      selfCheckExample: {
        prompt: "Water drops appear at the leaf tips of grass early in the morning. Is this transpiration?",
        steps: ["The water is lost as liquid, not vapour.", "It comes out through hydathodes."],
        answer: "No. It is guttation.",
      },
      practiceSet: [
        { prompt: "Which type of transpiration contributes most?", answer: "Stomatal (90 to 93%)" },
        { prompt: "Where are lenticels absent?", answer: "In leaves" },
        { prompt: "Give two advantages of transpiration.", answer: "Any two: removes excess water, helps absorption, ascent of sap, gaseous exchange, cooling" },
      ],
      traps: [
        {
          title: "Guttation is liquid, transpiration is vapour",
          body: "**Guttation** = loss of **liquid** water through **hydathodes**. **Transpiration** = loss of **vapour**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpw-necessary-evil",
      name: "A necessary evil, and factors that speed it up",
      intuition:
        "To take in carbon dioxide the stomata must open, and once open, water escapes. The plant cannot have one without the other.",
      definition:
        "**Curtis (1926)** called transpiration **a necessary evil**:\n" +
        "- It is an **evil** because it wastes about 95% of absorbed water and too much of it causes wilting.\n" +
        "- It is **necessary** because stomata must stay **open** by day for the gaseous exchange of **photosynthesis and respiration**. If stomatal transpiration stopped, productivity would fall. So it cannot be avoided.\n\n" +
        "Transpiration **increases** when water vapour can leave the leaf faster: for example at **low atmospheric pressure** (high altitudes), in dry air, wind and high temperature.",
      table: {
        columns: ["Why necessary", "Why evil"],
        rows: [
          { cells: ["Stomata must be open for gas exchange", "About 95% of absorbed water is lost"] },
          { cells: ["Drives ascent of sap and cools the leaf", "Excess causes wilting and injury"] },
          { cells: ["Low atmospheric pressure", "Transpiration increases"], pyqExampleId: "585030a7-0d04-42df-a259-150e649e916d" },
        ],
      },
      pyqExampleId: "66483bf3-56b1-4578-a49a-a817c4a719aa",
      selfCheckExample: {
        prompt: "If a plant's stomata were closed all day to save water, what would it lose?",
        steps: ["Closed stomata stop the entry of carbon dioxide.", "Photosynthesis and productivity fall."],
        answer: "Gaseous exchange for photosynthesis and respiration, and so its productivity.",
      },
      practiceSet: [
        { prompt: "Who called transpiration a necessary evil?", answer: "Curtis (1926)" },
        { prompt: "Due to low atmospheric pressure, the rate of transpiration will ...", answer: "Increase" },
      ],
      traps: [
        {
          title: "Low pressure, more transpiration",
          body: "Lower **atmospheric pressure** makes vapour leave the leaf **faster**, so transpiration **increases**, not decreases.",
        },
      ],
    },
  ],
};
