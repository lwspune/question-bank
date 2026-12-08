import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_CP_FARMING_NOTE: SubtopicNote = {
  subtopicName: "Crop Production",
  title: "Crop Production",
  oneLineDefinition:
    "Growing a crop runs through fixed steps (preparing the soil, sowing, adding manure, watering, weeding, harvesting and storing), and keeping the soil fertile means returning the nutrients each crop takes out.",
  whyItMatters:
    "All nine questions of the chapter are on this page: four name a step in growing a crop (ploughing, sowing by hand, weedicides, fumigation in storage), and five are about keeping the soil fertile (fertilisers, compost, fallow land, what lowers fertility, micronutrients).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9cpfa-steps",
      name: "Steps in growing a crop",
      intuition:
        "A farmer's year follows the same order every season: loosen the soil, put in the seed, feed and water the crop, pull out the weeds, cut the crop, separate the grain and keep it safe from pests and damp.",
      definition:
        "- **Ploughing (tilling)**: loosening and turning the soil, with a plough or a hoe; then **levelling**.\n" +
        "- **Sowing**: by hand, scattering seeds is **broadcasting**; a **seed drill** sows at the right depth and spacing. Rice is often **transplanted** from a nursery.\n" +
        "- **Weeding**: removing weeds by hand or with **weedicides** (2,4-D).\n" +
        "- **Harvesting** (cutting), **threshing** (separating grain from chaff), **winnowing**.\n" +
        "- **Storage**: dry grain, keep it in bins or silos, and protect it by **fumigation** (chemicals that kill pests); at home, dried neem leaves.",
      table: {
        columns: ["Chemical", "Kills"],
        rows: [
          { cells: ["Weedicide (herbicide)", "Weeds"] },
          { cells: ["Insecticide", "Insects"] },
          { cells: ["Fungicide", "Fungi"] },
          { cells: ["Pesticide", "Pests in general"] },
          { cells: ["Fumigant", "Pests in stored grain"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is separating grain from the chaff after cutting called?",
        steps: ["It comes right after harvesting."],
        answer: "Threshing",
      },
      practiceSet: [
        { prompt: "Which tool sows seeds at the right depth and spacing?", answer: "A seed drill" },
        { prompt: "Which crop is usually transplanted from a nursery?", answer: "Rice (paddy)" },
        { prompt: "Name a weedicide.", answer: "2,4-D" },
        { prompt: "Which plant's dried leaves protect stored grain at home?", answer: "Neem" },
      ],
      pyqExampleId: "c818ebeb-7382-4ceb-9e58-071d1635fff1",
      traps: [
        {
          title: "Pesticide for every chemical",
          body: "Weeds are plants, so they need a WEEDicide. Insecticides and fungicides kill other pests.",
        },
        {
          title: "Mixing up broadcasting and seed drilling",
          body: "Scattering seed by hand is broadcasting; the seed drill is a tool that places each seed in a row.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9cpfa-soil",
      name: "Manure, fertilisers and soil fertility",
      intuition:
        "Every harvest carries nutrients out of the field. Put them back, by manure, fertiliser, a season of rest, or a pulse crop whose roots add nitrogen, and the soil stays rich. Crop after crop with nothing returned leaves it poor.",
      definition:
        "- **Manure**: natural, from rotting plant and animal waste; **compost** is decomposed organic waste. It improves soil texture and adds humus.\n" +
        "- **Fertilisers**: factory-made chemicals rich in one nutrient (urea, NPK). Quick, but overuse harms the soil.\n" +
        "- **Fallow**: leaving a field uncultivated for a season so it recovers. **Crop rotation**: a cereal then a pulse (legume), which adds nitrogen.\n" +
        "- **Intensive agriculture** without rest or manure lowers fertility.\n" +
        "- **Macronutrients** (needed in large amounts): N, P, K, calcium, magnesium, **sulphur**. **Micronutrients** (tiny amounts): iron, zinc, boron, copper, manganese, chlorine.",
      table: {
        columns: ["Manure", "Fertiliser"],
        rows: [
          { cells: ["Natural", "Made in factories"] },
          { cells: ["Adds humus, improves texture", "Adds no humus"] },
          { cells: ["Rich in many nutrients a little", "Rich in one or a few nutrients"] },
          { cells: ["Slow, lasting", "Quick, overuse harms soil"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is iron needed by plants in large or tiny amounts?",
        steps: ["It is in the micronutrient list."],
        answer: "Tiny amounts (a micronutrient)",
      },
      practiceSet: [
        { prompt: "Name a fertiliser rich in nitrogen.", answer: "Urea" },
        { prompt: "Why is a pulse crop grown after wheat?", answer: "Its root nodules add nitrogen to the soil" },
        { prompt: "What does manure add to soil that fertiliser does not?", answer: "Humus" },
        { prompt: "Is potassium a macronutrient or a micronutrient?", answer: "A macronutrient" },
      ],
      pyqExampleId: "5838788e-3e84-48a0-b9f1-c61d1fea2b5a",
      traps: [
        {
          title: "Calling every nutrient a micronutrient",
          body: "Plants need calcium and magnesium in fair amounts, so they are macronutrients, not micronutrients. Check the list before you answer.",
        },
        {
          title: "Thinking more fertiliser is always better",
          body: "Too much fertiliser spoils the soil and pollutes water. Manure and rotation keep fertility for the long run.",
        },
      ],
    },
  ],
};
