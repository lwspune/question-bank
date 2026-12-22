import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CR_RANCIDITY_NOTE: SubtopicNote = {
  subtopicName: "Corrosion and Rancidity",
  title: "Corrosion and Rancidity: Oxidation in Daily Life",
  oneLineDefinition:
    "Oxidation spoils things around us: metals corrode when air and moisture attack them, and fats and oils in food turn rancid when they are oxidised.",
  whyItMatters:
    "2 questions: why packets of chips are flushed with nitrogen (2023) and what rancidity is, with two ways to prevent it (2025). Rancidity was also asked in 2024, filed with oxidation and reduction. The present NCERT chapter leaves this topic out, but the Karnataka paper has asked it three years running, so learn the short answers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktscr-stale-food",
      name: "Rancidity and how food is protected",
      intuition:
        "Open a packet of chips that has been lying about for weeks and it smells and tastes stale. Oxygen of the air has slowly reacted with the oil in it. Every way of preventing this simply keeps oxygen away or slows the reaction.",
      definition:
        "- **Rancidity:** fats and oils in food are **oxidised** when kept for a long time, and their **smell and taste change**.\n" +
        "- **Prevention:** add **antioxidants** to food that contains fats and oils; keep food in **airtight containers**; flush packets with **nitrogen**, an unreactive gas that pushes out oxygen; keep food in a **refrigerator**, where the low temperature slows oxidation.\n" +
        "- **Corrosion** is oxidation of a metal: a metal is attacked by moisture, air or acids around it. Iron gets a reddish brown coat of **rust**, silver turns **black** and copper gets a **green** coat.\n" +
        "- Corrosion damages car bodies, bridges, iron railings and ships, and anything made of metal, especially iron.\n" +
        "- The present NCERT book leaves this topic out, but the Karnataka paper asked rancidity in 2023, 2024 and 2025: give it a short, sure answer.",
      table: {
        columns: ["Method", "How it slows rancidity"],
        rows: [
          { cells: ["Adding antioxidants", "They prevent the oxidation of fats and oils"] },
          { cells: ["Airtight containers", "Air cannot reach the food"] },
          { cells: ["Flushing packets with nitrogen", "Nitrogen is unreactive and replaces oxygen"], pyqExampleId: "332f6d76-282b-4064-afa4-c1df71cbd379", noteAmber: "Asked as a reason question in 2023" },
          { cells: ["Refrigeration", "Low temperature slows the oxidation"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of chemical reaction causes rancidity?", answer: "Oxidation of fats and oils" },
        { prompt: "What is corrosion?", answer: "A metal being slowly attacked by moisture, air or acids around it, as in the rusting of iron" },
        { prompt: "Give the colour of the coat formed when silver corrodes.", answer: "Black" },
      ],
      pyqExampleId: "209961ac-70e5-4198-9bd0-1faed1e7926b",
      traps: [
        {
          title: "Nitrogen as a preservative that reacts",
          body: "Nitrogen does not react with the chips. It is used because it is UNREACTIVE and keeps oxygen out of the packet.",
        },
        {
          title: "A definition with no oxidation in it",
          body: "\"Food goes bad when kept long\" earns nothing. The definition must say that fats and oils are OXIDISED and that their smell and taste change.",
        },
        {
          title: "Two methods that are the same idea",
          body: "For \"two methods\", give two different ones, for example antioxidants AND nitrogen flushing, not \"airtight box\" and \"closed box\".",
        },
      ],
    },
  ],
};
