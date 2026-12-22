import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Patterns of Biodiversity",
  title: "Patterns of Biodiversity: Gradients, Area and Hotspots",
  oneLineDefinition:
    "Why species are richest near the equator and at low altitudes, how species count grows with area, and which four biodiversity hotspots lie in India.",
  whyItMatters:
    "4 questions, all from the 2026 shifts. Three ask why the tropics are rich (which factor does NOT favour speciation, why frugivores are many, which biome sits where on a temperature and rainfall chart) and one asks which region is NOT an Indian hotspot.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-gradients",
      name: "Latitude, altitude and area",
      intuition:
        "Think of the tropics as a place where nature has had a long, calm run: no ice ages wiping the slate, warm days all year, fruit on some tree every month. Calm and plenty give species time to split into new ones. Climb a mountain or travel to the poles and the seasons turn harsh, so fewer species make it.",
      definition:
        "- **Latitudinal gradient:** species richness is high at **lower latitudes** and falls steadily **towards the poles** (arid, semi-arid and aquatic habitats aside). It is greatest in tropical rain forests such as the **Amazon** (40,000 plant, 1300 bird and 427 mammal species).\n" +
        "- **Why the tropics are rich:** overall **stability** over millions of years, **fewer climatic changes** through the year, **plenty of sunlight**, no periodic glaciations as at the poles, and fewer migrations (so less gene flow). More intense sunlight, warmer temperatures and higher annual rainfall add to it.\n" +
        "- With food always available, animals can specialise: **fruits all year** in rain forests support far more **frugivores** than temperate regions.\n" +
        "- **Altitudinal gradient:** diversity is higher at **low altitudes**. Higher up, climatic change and **drastic seasonal variations** lower it.\n" +
        "- **Species area relation (Alexander von Humboldt):** richness rises with area, up to a limit. \\(\\log S = \\log C + Z \\log A\\), a straight line on a log scale. **Z is 0.1 to 0.2** for small areas; for whole continents the line is steeper.",
      table: {
        columns: ["Feature", "Tropics, low latitude", "Poles or high altitude"],
        rows: [
          { cells: ["Climate through the year", "Stable, little change", "Drastic seasonal variation"] },
          { cells: ["Past disturbance", "Few drastic events", "Periodic glaciations"] },
          { cells: ["Sunlight, warmth and rain", "Intense sunlight, warm, high rainfall", "Weaker sunlight, cold"] },
          {
            cells: ["Food for fruit eaters", "Fruit through the year", "Fruit only in some seasons"],
            noteAmber: "10 May 2026 Shift I: frugivores are many in rain forests because fruit is available all year; constant climate and rainfall are true but not the reason asked.",
            pyqExampleId: "b360690d-5345-42a5-b09a-ff6504300208",
          },
          {
            cells: ["Biome on a temperature and rainfall chart", "Tropical forest: hot, very wet", "Arctic and alpine tundra: very cold, dry"],
            noteAmber: "10 May 2026 Shift I: the hot, wettest corner of the chart is tropical forest; the coldest corner is arctic and alpine tundra.",
            pyqExampleId: "c1f20745-a01a-4828-87f6-f4f9c2096530",
          },
        ],
      },
      pyqExampleId: "26e940fb-3281-4fd5-8f3c-c636c0a1ada2",
      selfCheckExample: {
        prompt: "A hill has 300 plant species at its foot and 40 near its snowy top. Give the book's reason for the drop.",
        steps: [
          "The top is at a higher altitude than the foot.",
          "At higher altitudes the climate changes and seasons vary drastically.",
          "Harsh, changing conditions lower species diversity.",
        ],
        answer: "Altitudinal gradient: drastic seasonal variation at the top lowers species diversity.",
      },
      practiceSet: [
        { prompt: "In which direction does species richness fall from the equator?", answer: "Towards the poles" },
        { prompt: "Which rain forest does the book use as the richest example?", answer: "The Amazon rain forest" },
        { prompt: "What is the range of Z in the species area relation for small areas?", answer: "0.1 to 0.2" },
        { prompt: "Is species diversity higher at low or high altitude?", answer: "Low altitude" },
      ],
      traps: [
        {
          title: "Drastic seasons do NOT favour speciation",
          body: "In a 'which does NOT favour speciation' question, stability, little climatic change and plenty of sunlight all favour it. **Drastic seasonal variation** is the odd one out: it belongs to the poles and high altitudes.",
        },
        {
          title: "True fact, wrong reason",
          body: "Warmer temperature and higher rainfall are true of rain forests, so they tempt. For **frugivores** the reason is **fruit all year**; read what the stem asks for.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-hotspots",
      name: "Biodiversity hotspots of India",
      intuition:
        "A hotspot is a crowded shelf in nature's library: many species packed into a small space. Guarding these few shelves saves far more books than guarding the same area anywhere else.",
      definition:
        "- **Hotspots** are regions with **high species richness and high density** of biodiversity. Conservationists have identified **about 34** worldwide.\n" +
        "- **India has four:** the **Western Ghats**, the **Indo-Burma region**, **Sundaland** and the **Eastern Himalayas**.\n" +
        "- Protecting these hotspots could cut the extinction rate by **almost 30%**. They need legal protection besides awareness.\n" +
        "- The book takes up hotspots under in situ conservation (protection at home).",
      table: {
        columns: ["Region", "Indian hotspot?", "Note"],
        rows: [
          { cells: ["Western Ghats", "Yes", "Also high in ecosystem and amphibian diversity"] },
          { cells: ["Eastern Himalayas", "Yes", "Mountain hotspot of the north east"] },
          { cells: ["Indo-Burma region", "Yes", "Shared with the countries to the east"] },
          { cells: ["Sundaland", "Yes", "The one students most often forget"] },
          { cells: ["Rann of Kutch", "No", "Low variety of ecosystems"] },
        ],
      },
      pyqExampleId: "a4c646e6-4017-4307-9dc9-e70b501356ee",
      selfCheckExample: {
        prompt: "Suppose 500 species were expected to die out over some period without protection. By the book's estimate for protecting hotspots, about how many would be lost if they were protected?",
        steps: [
          "Protecting hotspots could cut the extinction rate by almost 30%.",
          "Saved: 30% of 500 = 150.",
          "Lost: 500 − 150 = 350.",
        ],
        answer: "About 350 species.",
      },
      practiceSet: [
        { prompt: "About how many biodiversity hotspots are identified worldwide?", answer: "34" },
        { prompt: "Name India's four biodiversity hotspots.", answer: "Western Ghats, Indo-Burma region, Sundaland and Eastern Himalayas" },
        { prompt: "By about how much could protecting hotspots reduce the extinction rate?", answer: "Almost 30%" },
        { prompt: "Which two features mark out a hotspot?", answer: "High species richness and high density of biodiversity" },
      ],
      traps: [
        {
          title: "A dry or icy region is the decoy",
          body: "When three options are the Himalayas, the Western Ghats and Indo-Burma, the fourth (the **Rann of Kutch**, a desert or a cold region) is the one that is **not** a hotspot. Remember **Sundaland** as the fourth real one.",
        },
      ],
    },
  ],
};
