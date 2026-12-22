import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_AG_SEASONS_NOTE: SubtopicNote = {
  subtopicName: "Cropping Pattern and Seasons",
  title: "Cropping Seasons: Rabi, Kharif and Zaid",
  oneLineDefinition:
    "India has three cropping seasons: rabi crops are sown in winter, kharif crops with the monsoon, and zaid crops in the short summer gap between the two.",
  whyItMatters:
    "1 question so far: the 2026 paper asked, for 2 marks, what a zaid crop is and two zaid crops. The same short answer can be set on rabi or kharif, so learn all three seasons together.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxag-seasons",
      name: "The three cropping seasons",
      intuition:
        "Follow a field through one year. Wheat goes in when winter starts and is cut in the heat of April. Paddy goes in when the monsoon rains arrive and is cut after they leave. In the few hot weeks between, a farmer with water grows melons and fodder.",
      definition:
        "- **Rabi:** sown in **winter, October to December**, harvested in **summer, April to June**. Crops: **wheat, barley, peas, gram, mustard**. Main states are in the north and north-west: Punjab, Haryana, Himachal Pradesh, Jammu and Kashmir, Uttarakhand, Uttar Pradesh. Winter rain from **western temperate cyclones** helps these crops, and so did the **green revolution** in Punjab, Haryana, western Uttar Pradesh and parts of Rajasthan.\n" +
        "- **Kharif:** sown with the **onset of the monsoon**, harvested in **September and October**. Crops: **paddy, maize, jowar, bajra, tur (arhar), moong, urad, cotton, jute, groundnut, soyabean**. Assam, West Bengal and Odisha grow three crops of paddy a year: **Aus, Aman and Boro**.\n" +
        "- **Zaid:** a **short season in the summer months, between rabi and kharif**. Crops: **watermelon, muskmelon, cucumber, vegetables and fodder crops**.\n" +
        "- **Sugarcane** takes almost a year to grow.",
      table: {
        columns: ["Season", "Sowing", "Harvest", "Main crops"],
        rows: [
          { cells: ["Rabi", "Winter, October to December", "Summer, April to June", "Wheat, barley, peas, gram, mustard"] },
          { cells: ["Kharif", "Onset of the monsoon", "September and October", "Paddy, maize, jowar, bajra, tur, moong, urad, cotton, jute, groundnut, soyabean"] },
          { cells: ["Zaid", "Short summer season between rabi and kharif", "Within the summer months", "Watermelon, muskmelon, cucumber, vegetables, fodder crops"], noteAmber: "Board 2026 asked what a zaid crop is, with two examples.", pyqExampleId: "7baf55df-0d74-4fbf-a121-a819be75b009" },
        ],
        caption: "A 2-mark answer on a season gives when it is sown and harvested, then two crops.",
      },
      selfCheckExample: {
        prompt: "A crop is sown in November and harvested in May. Name its season and two crops of that season.",
        steps: [
          "November falls in the October to December sowing window, and May in the April to June harvest.",
          "That is the rabi season.",
          "Two rabi crops: wheat and gram (or barley, peas, mustard).",
        ],
        answer: "Rabi; wheat and gram",
      },
      practiceSet: [
        { prompt: "In which months are kharif crops harvested?", answer: "September and October" },
        { prompt: "Name the three crops of paddy grown in a year in Assam, West Bengal and Odisha.", answer: "Aus, Aman and Boro" },
        { prompt: "Which winter weather helps the rabi crops of north-west India?", answer: "Rain from the western temperate cyclones" },
      ],
      pyqExampleId: "7baf55df-0d74-4fbf-a121-a819be75b009",
      traps: [
        {
          title: "Wheat as a kharif crop",
          body: "Wheat is sown in winter, so it is a rabi crop. Paddy, maize, jowar and cotton are the kharif crops.",
        },
        {
          title: "Rabi harvested in winter",
          body: "Rabi crops are sown in winter but harvested in summer, April to June. Kharif crops are the ones cut in September and October.",
        },
        {
          title: "Sugarcane as a zaid crop",
          body: "Sugarcane takes almost a year to grow. The zaid crops are short ones: watermelon, muskmelon, cucumber, vegetables and fodder.",
        },
      ],
    },
  ],
};
