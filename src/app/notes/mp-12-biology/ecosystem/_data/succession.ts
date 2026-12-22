import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EC_SUCCESSION_NOTE: SubtopicNote = {
  subtopicName: "Ecological Succession",
  title: "Ecological Succession",
  oneLineDefinition:
    "Ecological succession is the gradual, predictable change of communities in an area until a stable climax forms; on bare rock it begins with lichens and ends in a forest.",
  whyItMatters:
    "1 question, a 2023 written answer (the OR of the pond question): describe ecological succession on bare rocks. The present NCERT book has dropped this section, so spend less time on it, but learn the five stages from lichens to trees.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbec-rocksere",
      name: "Succession on bare rock: lichens to forest",
      intuition:
        "A bare granite hill near Jabalpur holds no soil and no water. Lichens are the only settlers that can cling there. Over many years they crumble the rock into a thin film of soil, and every group that follows adds a little more, until trees can root.",
      definition:
        "- **Ecological succession** is the gradual and fairly predictable change in the **species composition** of an area, ending in a **climax community** that is in near equilibrium with its environment. The species that first invade a bare area are the **pioneer species**; the whole series of communities is a **sere**, and each one a **seral stage**.\n" +
        "- **Primary succession** starts where no life or soil existed before, such as **bare rock**, cooled lava or a new pond. Succession in a dry area is **xerarch**; in water it is **hydrarch**.\n" +
        "- **Succession on bare rock (xerarch), stage by stage:**\n" +
        "- **1. Lichens (pioneers)**: they secrete acids that dissolve and weather the rock, starting soil formation.\n" +
        "- **2. Mosses**: small plants such as bryophytes grow on the thin soil and, as they die, add organic matter to it.\n" +
        "- **3. Herbs and grasses**: they take over as the soil deepens and holds more water.\n" +
        "- **4. Shrubs**: they shade out the herbs.\n" +
        "- **5. Trees**: they form a forest, the **climax community**.\n" +
        "- Through the stages the habitat changes from **xeric** (very dry) to **mesic** (medium moisture).\n" +
        "- This section was in the older NCERT book; the present rationalised book has dropped it.",
      table: {
        columns: ["Stage", "Community", "What it does"],
        rows: [
          { cells: ["Pioneer", "Lichens", "Dissolve rock with acids, begin soil"] },
          { cells: ["Second", "Mosses", "Add organic matter to the thin soil"] },
          { cells: ["Third", "Herbs and grasses", "Deepen the soil and hold water"] },
          { cells: ["Fourth", "Shrubs", "Replace herbs as shade increases"] },
          { cells: ["Climax", "Trees (forest)", "Stable community, mesic habitat"] },
        ],
      },
      selfCheckExample: {
        prompt: "A landslide strips a hillside down to bare rock. Name the type of succession that follows, its pioneers and its climax.",
        steps: [
          "No soil or life is left on bare rock, so the succession is primary.",
          "It starts in a dry place, so it is xerarch.",
          "Lichens are the pioneers, and the sere ends in a forest.",
        ],
        answer: "Primary xerarch succession; lichens are the pioneers and a forest is the climax",
      },
      practiceSet: [
        { prompt: "What is the final, stable community of a succession called?", answer: "The climax community" },
        { prompt: "Name the pioneers of succession in water.", answer: "Phytoplankton" },
        { prompt: "How does the habitat change during succession on bare rock?", answer: "From very dry (xeric) to medium moisture (mesic)" },
      ],
      pyqExampleId: "83e8abb2-ed12-425a-97ba-919b1627fad1",
      traps: [
        {
          title: "Lichens first, mosses second",
          body: "Mosses cannot grow on bare rock. Lichens come first and make the soil the mosses need.",
        },
        {
          title: "Climax is the end, not a stage you skip",
          body: "A full answer ends with trees forming the climax forest and the habitat turning mesic. Stopping at shrubs leaves the sere unfinished.",
        },
      ],
    },
  ],
};
