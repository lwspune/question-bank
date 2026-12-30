import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AG_SEASONS_NOTE: SubtopicNote = {
  subtopicName: "Cropping Pattern and Seasons",
  title: "Cropping Pattern and Seasons",
  oneLineDefinition:
    "India has three cropping seasons, rabi, kharif and zaid, each with its own months and crops.",
  whyItMatters:
    "14 questions, thirteen from board papers of 2023 to 2026: features of the rabi and kharif seasons, how seasons differ, MCQs on which crop belongs where and a passage set.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxag-seasons",
      name: "Rabi, kharif and zaid",
      intuition:
        "Winter sowing, monsoon sowing and a short summer gap in between: the calendar explains everything else.",
      definition:
        "Winter rain from **western temperate cyclones** helps rabi crops, and the Green Revolution in Punjab, Haryana, western Uttar Pradesh and parts of Rajasthan has also raised their output. In Assam, West Bengal and Odisha three paddy crops are grown a year: **Aus, Aman and Boro**.",
      table: {
        columns: ["Point", "Rabi", "Kharif", "Zaid"],
        rows: [
          {
            cells: ["Sown", "Winter, October to December", "With the onset of monsoon", "Summer, between rabi and kharif"],
            noteAmber: "Board 2024 asked to differentiate kharif from zaid and rabi from kharif.",
          },
          { cells: ["Harvested", "April to June", "September and October", "Within the short summer season"] },
          {
            cells: ["Crops", "Wheat, barley, peas, gram, mustard", "Paddy, maize, jowar, bajra, arhar, moong, urad, cotton, jute, groundnut, soyabean", "Watermelon, muskmelon, cucumber, vegetables, fodder"],
          },
          { cells: ["Main regions", "North and north-west states", "Rice areas of the east, south and coast", "Where irrigation is available"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which three crops of paddy are grown in a year in West Bengal?",
        steps: ["Aus, Aman and Boro."],
        answer: "Aus, Aman and Boro",
      },
      practiceSet: [
        { prompt: "Which season is the short one between rabi and kharif?", answer: "Zaid" },
        { prompt: "What brings winter rain that helps rabi crops?", answer: "Western temperate cyclones" },
      ],
      pyqExampleId: "d0b38467-9425-4c6d-9f7c-0a804777a6b2",
      traps: [
        {
          title: "Treating zaid as a winter season",
          body: "Zaid is the short summer season that falls between rabi and kharif.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxag-season-crops",
      name: "Placing a crop in its season",
      intuition:
        "For a list of crops, strike out the ones you know are winter crops. What remains belongs to the other season.",
      definition:
        "- **Rabi:** wheat, barley, peas, gram, mustard.\n" +
        "- **Kharif:** paddy, maize, jowar, bajra, tur, moong, urad, cotton, jute, groundnut, soyabean.\n" +
        "- **Zaid:** watermelon, muskmelon, cucumber, vegetables, fodder.\n" +
        "- **Sugarcane** takes almost a year to grow.\n" +
        "- Rice is grown mainly in kharif, but paddy now grows in Punjab and Haryana too.",
      formula: {
        label: "Elimination test",
        latex: "\\text{any rabi crop in the list} \\Rightarrow \\text{not a kharif list}",
      },
      authoredExample: {
        prompt: "In July a farmer sows cotton and groundnut. Which season is this and when will the crops be harvested?",
        steps: [
          "July falls after the onset of the monsoon.",
          "Both crops are kharif crops.",
          "Kharif crops are harvested in September and October.",
        ],
        answer: "Kharif season; harvest in September and October (cotton may take 6 to 8 months).",
      },
      selfCheckExample: {
        prompt: "Which crop takes almost a full year to grow?",
        steps: ["Sugarcane."],
        answer: "Sugarcane",
      },
      practiceSet: [
        { prompt: "Is moong a rabi or a kharif crop?", answer: "Kharif" },
        { prompt: "Name a zaid vegetable fruit that grows on a vine.", answer: "Watermelon or muskmelon" },
      ],
      pyqExampleId: "f9a9edcc-7dca-48a7-a71f-b51e8b395300",
      traps: [
        {
          title: "Checking only the first crop in a list",
          body: "An option is right only if every crop in it belongs to the season asked. Test all of them.",
        },
      ],
    },
  ],
};
