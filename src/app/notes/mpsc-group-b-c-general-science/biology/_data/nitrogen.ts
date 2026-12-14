import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_NITROGEN_NOTE: SubtopicNote = {
  subtopicName: "Nitrogen Fixation and Biofertilisers",
  title: "Nitrogen Fixation and Biofertilisers",
  oneLineDefinition:
    "Rhizobium and leghaemoglobin, free-living Azotobacter, blue-green algae in rice fields, green manure, what nitrifying bacteria do, and commensalism.",
  whyItMatters:
    "Eleven questions in the bank, five of them asking which organism fixes nitrogen and where. Learn the three fixers and their crops.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbini-fixers",
      name: "The nitrogen fixers",
      intuition:
        "Three kinds of microbe pull nitrogen from the air: Rhizobium inside legume roots, Azotobacter free in the soil, blue-green algae in wet rice fields.",
      definition:
        "- **Rhizobium** lives in the **root nodules of legumes**; the red pigment there is **leghaemoglobin**.\n" +
        "- **Azotobacter** fixes nitrogen **on its own** (asymbiotically).\n" +
        "- **Blue-green algae**, such as **Nostoc and Anabaena**, are used in **waterlogged rice fields**.\n" +
        "- **Nitrifying bacteria** turn **\\(\\text{NH}_4^+\\) into \\(\\text{NO}_3^-\\)**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Microbe that lets legumes take nitrogen from air", "Rhizobium only"], pyqExampleId: "ae9adb32-275a-46fc-a0b0-9b35e1c5a996" },
          { cells: ["Pigment in legume root nodules", "Leghaemoglobin"], pyqExampleId: "d6e6244f-0e92-4b92-b4b6-28c7bd91285a" },
          { cells: ["Asymbiotic nitrogen fixer", "Azotobacter"], pyqExampleId: "6b4ef9f3-809e-496c-b28c-386aa1314bec" },
          { cells: ["Nitrogen fixers in rice fields", "Nostoc and Anabaena"], pyqExampleId: "48a452a3-66c7-4a11-a25b-04bee55973d6" },
          { cells: ["Biofertiliser added in rice fields", "Blue-green algae"], pyqExampleId: "94aa39ad-edd5-421a-b558-92349cf01220" },
          { cells: ["Nitrifying bacteria convert", "\\(\\text{NH}_4^+\\) to \\(\\text{NO}_3^-\\)"], pyqExampleId: "e0dbe00f-9162-4e6f-a863-fbab89f7971a" },
        ],
      },
      pyqExampleId: "48a452a3-66c7-4a11-a25b-04bee55973d6",
      selfCheckExample: {
        prompt: "A farmer grows wheat, not a legume, and wants a bacterial nitrogen fixer. Rhizobium or Azotobacter?",
        steps: ["Rhizobium works only inside legume nodules.", "Azotobacter fixes nitrogen freely in the soil."],
        answer: "Azotobacter.",
      },
      practiceSet: [
        { prompt: "What pigment colours root nodules red?", answer: "Leghaemoglobin" },
        { prompt: "Which fixer lives free in the soil?", answer: "Azotobacter" },
      ],
      traps: [
        {
          title: "Rhizobium needs a partner",
          body: "Rhizobium fixes nitrogen only in a legume's nodules, so it is **not** asymbiotic. The free-living fixer is **Azotobacter**.",
        },
        {
          title: "Nitrification is not fixation",
          body: "\\(\\text{N}_2\\) to \\(\\text{NH}_4^+\\) is **fixation**; \\(\\text{NO}_3^-\\) to \\(\\text{N}_2\\) is denitrification. **Nitrifying** bacteria make \\(\\text{NH}_4^+\\) into \\(\\text{NO}_3^-\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbini-biofertilisers",
      name: "Biofertilisers and green manure",
      intuition:
        "Biofertilisers are living microbes that enrich the soil; green manure is a crop ploughed back in.",
      definition:
        "- **Biofertilisers** (जैविक खते) bring about **nutrient enrichment** of the soil.\n" +
        "- Bacterial and algal fertilisers are biofertilisers; **green manure is not**.\n" +
        "- ***Sesbania*** (**dhaincha**) is grown as **green manure** in rotation with cereals.\n" +
        "- **Commensalism**: one species gains and the other is **neither harmed nor helped**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Biofertilisers bring about", "Nutrient enrichment of the soil"], pyqExampleId: "89a9c99d-9b1b-4857-bd87-99df39742fec" },
          { cells: ["Not a biofertiliser", "Green manure"], pyqExampleId: "1c887f06-fa78-4908-9406-77ba7c722e94" },
          { cells: ["Green manure grown in rotation with cereals", "Sesbania (dhaincha)"], pyqExampleId: "9dd19ccc-7af6-4340-91c3-986cb5393e79" },
          { cells: ["One gains, other neither harmed nor helped", "Commensalism"], pyqExampleId: "64939d6f-8897-45dc-9e49-f2e27df08c09" },
        ],
      },
      pyqExampleId: "1c887f06-fa78-4908-9406-77ba7c722e94",
      selfCheckExample: {
        prompt: "Both species in a partnership gain. What is it called?",
        steps: ["Commensalism helps only one side.", "When both gain it is mutualism."],
        answer: "Mutualism.",
      },
      practiceSet: [{ prompt: "Which plant is a common green manure?", answer: "Dhaincha (Sesbania)" }],
      traps: [
        {
          title: "Green manure is a plant, not a microbe",
          body: "Biofertilisers are **living microbes**. Green manure is a crop ploughed in, so it is the one that is **not** a biofertiliser.",
        },
        {
          title: "Commensalism is not amensalism",
          body: "In **amensalism** one is harmed and the other unaffected. In **commensalism** one **gains** and the other is unaffected.",
        },
      ],
    },
  ],
};
