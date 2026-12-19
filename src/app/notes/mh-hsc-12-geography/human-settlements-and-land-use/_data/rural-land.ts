import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_HS_RURAL_LAND_NOTE: SubtopicNote = {
  subtopicName: "Rural Land Use",
  title: "Rural Land Use and Land Use against Land Cover",
  oneLineDefinition:
    "The Land Record Department's nine classes of rural land use, why village land use revolves around agriculture, and the difference between land use and land cover.",
  whyItMatters:
    "Seven questions, five from board papers: a true or false (2024), a note on rural land use and land use against land cover (both 2025), a choice on rural land use (2025) and the reason it is tied to agriculture (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscghs-rural-land-use",
      name: "Classes of rural land use",
      intuition:
        "In a village almost every piece of land is fields, pasture, fallow, groves or forest, because farming is what the village lives on.",
      definition:
        "Land use in **rural areas revolves around agriculture**; in urban areas around residential and other economic activities. The **Land Record Department** classifies rural land as:\n\n" +
        "1. **Forests.**\n" +
        "2. **Non-agricultural uses:** settlements, roads, canals, industries, shops. It grows as secondary and tertiary activities expand.\n" +
        "3. **Barren and wastelands:** barren hills, deserts, ravines; cannot be cultivated with available technology.\n" +
        "4. **Permanent pastures and grazing lands:** mostly owned by the village **Panchayat** or government (**common property resources**).\n" +
        "5. **Miscellaneous tree crops and groves:** orchards and fruit trees, mostly private.\n" +
        "6. **Culturable wasteland:** left fallow for **more than five years**; can be reclaimed.\n" +
        "7. **Current fallow:** left uncultivated for **one agricultural year or less**, to rest the land.\n" +
        "8. **Fallow other than current fallow:** uncultivated for **more than a year but less than five**.\n" +
        "9. **Net sown area:** land actually cropped.\n\n" +
        "**Land use** is what people use the land for; **land cover** is the physical surface (forest, water, ice, rock, sand). Land cover can be read from **satellite imagery**; land use cannot be found from imagery alone.",
      table: {
        columns: ["Basis", "Barren and wastelands", "Non-agricultural uses"],
        rows: [
          { cells: ["Meaning", "Barren hills, deserts, ravines", "Settlements, roads, canals, industries"], pyqExampleId: "fb6c7078-c4bd-4a5b-bf70-ffaff721f2c6" },
          { cells: ["Can it be cropped?", "Not with available technology", "Already built on"] },
          { cells: ["Changes with", "Little change", "Grows as industry and services expand"] },
        ],
      },
      pyqExampleId: "0e78f9b8-91d5-4209-a139-94c3b30ad486",
      selfCheckExample: {
        prompt: "A field has been left uncultivated for seven years but can be reclaimed. Which land use class is it?",
        steps: ["Fallow for more than five years and reclaimable."],
        answer: "Culturable wasteland.",
      },
      practiceSet: [
        { prompt: "Choose the rural land use: industries, trade, recreational, forests.", answer: "Forests" },
        { prompt: "How long is land left uncultivated to count as current fallow?", answer: "One agricultural year or less" },
        { prompt: "Who owns most permanent pastures and grazing lands?", answer: "The village Panchayat or the government" },
      ],
      traps: [
        {
          title: "Land use is not land cover",
          body: "**Land cover** is what covers the surface (forest, water, rock). **Land use** is the human purpose (recreation, farming). A forest park has forest **cover** and recreational **use**.",
        },
        {
          title: "Count the fallow years",
          body: "One year or less: **current fallow**. One to five years: **fallow other than current**. Over five years: **culturable wasteland**.",
        },
      ],
    },
  ],
};
