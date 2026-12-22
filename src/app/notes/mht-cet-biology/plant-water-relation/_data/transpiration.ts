import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_TRANSPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Transpiration",
  title: "Transpiration: Cuticular, Lenticular and Stomatal, With Their Shares",
  oneLineDefinition:
    "Water lost as vapour through the cuticle, lenticels and stomata, the share and timing of each, guttation, and why transpiration is called a necessary evil.",
  whyItMatters:
    "6 questions: four from 2026 and two from 2025, every one EASY. The shifts ask the share of cuticular transpiration (8 to 10%), how its rate depends on cuticle thickness, where lenticels are absent (leaves), the rate and share of lenticular transpiration, and, twice, the plant whose stomata do NOT transpire by day (cactus).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-transpiration-sites",
      name: "The three sites of transpiration and their shares",
      intuition:
        "A leaf loses water through three openings of very different size: the big doors (stomata) let out almost all of it, the walls (cuticle) seep a little, and the tiny vents in bark (lenticels) barely leak.",
      definition:
        "- Hardly **5%** of the water roots absorb is used for growth; the remaining **95%** is surplus. Of the surplus, about **1%** is lost as **liquid** (**guttation**, through **hydathodes** or water stomata) and **99%** as **vapour** (**transpiration**).\n" +
        "- **Cuticular transpiration:** through the waxy **cutin** layer on leaves and stems, by simple diffusion, **throughout the day**. It gives **8 to 10%** of the total, and its rate is **inversely proportional to the thickness of the cuticle**.\n" +
        "- **Lenticular transpiration:** through **lenticels**, raised porous patches of loose **complementary cells** in the periderm and bark of woody stems and roots. Lenticels occur in the **bark of old stems** and the **pericarp of woody fruits**, but are **absent in leaves**. The rate is **very slow**, about **0.1 to 1.0%** of the total, and goes on throughout the day.\n" +
        "- **Stomatal transpiration:** through stomata of leaves and young stems: **90 to 93%** of the total, by **day only**.",
      table: {
        columns: ["Type", "Share of total", "When", "Note"],
        rows: [
          { cells: ["Stomatal", "90 to 93%", "Day only (except desert plants)", "The main route"] },
          {
            cells: ["Cuticular", "8 to 10%", "Throughout the day", "Thicker cuticle, less loss"],
            noteAmber: "9 April 2025 Shift II put 90 to 93 and 0.1 to 1, the other two types' shares, among the wrong ranges.",
            pyqExampleId: "504cfbfb-43be-4e98-bc76-fdd77d5788f8",
          },
          { cells: ["Lenticular", "0.1 to 1.0%", "Throughout the day", "Very slow; no lenticels in leaves"], pyqExampleId: "37174e93-b9c8-416a-9c6e-91e884260913" },
        ],
      },
      pyqExampleId: "86043770-dadd-4cc8-8a49-4cf095bea0e0",
      selfCheckExample: {
        prompt: "Plant P has a thick waxy cuticle and plant Q a thin one, and both have their stomata closed. Which loses more water through its cuticle?",
        steps: [
          "Cuticular transpiration is inversely proportional to the cuticle's thickness.",
          "The thinner cuticle lets more water out.",
        ],
        answer: "Plant Q.",
      },
      practiceSet: [
        { prompt: "Loss of water as liquid from leaf margins is called ...", answer: "Guttation" },
        { prompt: "Through which structures does guttation occur?", answer: "Hydathodes (water stomata)" },
        { prompt: "What is the waxy substance of the cuticle called?", answer: "Cutin" },
        { prompt: "About what share of the water absorbed by roots is used for growth?", answer: "Hardly 5%" },
      ],
      traps: [
        {
          title: "Each share with its own type",
          body: "Every percentage option is a real number from this page, set beside the wrong type. Fix the trio: stomatal **90 to 93**, cuticular **8 to 10**, lenticular **0.1 to 1**.",
        },
        {
          title: "Thicker cuticle, slower loss",
          body: "Cuticular transpiration falls as the cuticle thickens: **inversely**, not directly, proportional.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-stomatal-timing",
      name: "Stomatal transpiration by day, the desert exception, and the necessary evil",
      intuition:
        "Most plants open their stomata in daylight to take in carbon dioxide, and lose water as the price. Desert plants such as cactus cannot afford that price in the hot sun, so they keep their stomata shut by day.",
      definition:
        "- Leaves usually carry more stomata on the **lower surface**. Stomatal transpiration happens **only by day**; the **exception is desert plants** such as **cactus**, which keep stomata closed by day.\n" +
        "- **Stomatal frequency:** the number of stomata per unit leaf area. **Stomatal index:** the number of stomata in relation to the number of epidermal cells per unit area.\n" +
        "- **Advantages:** removes excess water, helps **passive absorption** of water and minerals, helps the **ascent of sap**, allows **gaseous exchange** through open stomata, keeps cells turgid, and **cools the leaf**.\n" +
        "- **Disadvantage:** too much transpiration causes **wilting**, injury and even death.\n" +
        "- **Curtis (1926)** called transpiration **'a necessary evil'**: stomata must stay open for photosynthesis and respiration, so the water loss cannot be avoided.",
      table: {
        columns: ["Plant", "Stomatal transpiration by day"],
        rows: [
          { cells: ["Mango", "Yes"] },
          { cells: ["Grass", "Yes"] },
          { cells: ["Lotus", "Yes"] },
          {
            cells: ["Cactus (desert plant)", "No, stomata closed by day"],
            noteAmber: "9 April 2025 Shift I set the same EXCEPT stem with lotus, mango and grass as the plants that do transpire by day.",
            pyqExampleId: "fcd44cf9-2898-4eba-af9b-553ac24a0b74",
          },
        ],
      },
      pyqExampleId: "c7ba596b-b0f6-4a2e-abbd-2dbe593cd6b6",
      selfCheckExample: {
        prompt: "Why can a farmer not simply stop his crop from transpiring to save water?",
        steps: [
          "Stopping stomatal transpiration means keeping the stomata closed.",
          "Closed stomata block the gas exchange that photosynthesis and respiration need, so productivity falls.",
        ],
        answer: "Transpiration is a necessary evil: the stomata must stay open for gas exchange.",
      },
      practiceSet: [
        { prompt: "Who called transpiration 'a necessary evil'?", answer: "Curtis (1926)" },
        { prompt: "On which surface of a leaf are stomata usually more numerous?", answer: "The lower surface" },
        { prompt: "What is stomatal frequency?", answer: "The number of stomata per unit area of leaf" },
        { prompt: "Give one advantage of transpiration to the leaf itself.", answer: "It cools the leaf" },
      ],
      traps: [
        {
          title: "Lotus is not the odd one",
          body: "Lotus grows in water and looks like an exception, so a hurried student picks it. Lotus transpires by day; the exception is the **desert plant, cactus**.",
        },
      ],
    },
  ],
};
