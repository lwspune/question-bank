import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_AG_SEASONS_NOTE: SubtopicNote = {
  subtopicName: "Cropping Pattern and Seasons",
  title: "Cropping Pattern and Seasons",
  oneLineDefinition:
    "India has three cropping seasons, rabi, kharif and zaid, each with its own sowing time, harvest time and crops.",
  whyItMatters:
    "2 questions. The 2024 paper asked, for 3 marks as an OR, to describe India's cropping pattern. The 2025 paper asked, in one mark, about rabi crops. Learn each season with its months and five crops.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxag-three-seasons",
      name: "Rabi, kharif and zaid",
      intuition:
        "Think of the farm year in three parts. Seeds sown as the winter chill sets in are rabi. Seeds sown when the monsoon rain arrives are kharif. In the short hot gap between the two, farmers grow quick summer crops: zaid.",
      definition:
        "- India's physical variety and its many cultures show in its farming, so many food and fibre crops, vegetables, fruits and spices are grown.\n" +
        "- India has **three cropping seasons**: rabi, kharif and zaid.\n" +
        "- Assam, West Bengal and Odisha raise paddy **three times a year**, as **Aus, Aman and Boro**.\n" +
        "- **Sugarcane** does not fit one season: it takes almost a year to grow.",
      table: {
        columns: ["Season", "Sown", "Harvested", "Main crops"],
        rows: [
          { cells: ["Rabi", "Winter, October to December", "Summer, April to June", "Wheat, barley, peas, gram, mustard"] },
          {
            cells: ["Kharif", "With the onset of the monsoon", "September to October", "Paddy, maize, jowar, bajra, tur, moong, urad, cotton, jute, groundnut, soyabean"],
            noteAmber: "Board 2024 asked the cropping pattern for 3 marks: give all three seasons with months and crops.",
          },
          { cells: ["Zaid", "Short summer season between rabi and kharif", "Within the summer months", "Watermelon, muskmelon, cucumber, vegetables, fodder crops"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which three paddy crops do Assam, West Bengal and Odisha raise each year?",
        steps: ["These states grow paddy three times a year.", "The three crops are called Aus, Aman and Boro."],
        answer: "Aus, Aman and Boro",
      },
      practiceSet: [
        { prompt: "In which season are watermelon and cucumber grown?", answer: "Zaid" },
        { prompt: "When are kharif crops harvested?", answer: "In September to October" },
        { prompt: "Which crop takes almost a year to grow?", answer: "Sugarcane" },
      ],
      pyqExampleId: "75a8fbfc-b534-443c-be7a-19cb9dfb3e64",
      traps: [
        {
          title: "Kharif sown in winter",
          body: "Kharif crops are sown with the monsoon. Rabi crops are the ones sown in winter.",
        },
        {
          title: "Forgetting zaid",
          body: "India has three seasons, not two. The short summer zaid season between rabi and kharif earns a point of its own.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxag-rabi",
      name: "Rabi crops and the states that lead them",
      intuition:
        "Rabi crops like wheat need a cool season to grow. The north and north-west of India get a little winter rain from western cyclones, and the Green Revolution gave them irrigation and good seed, so these states lead in rabi crops.",
      definition:
        "- **Rabi crops** are sown in winter (October to December) and harvested in summer (April to June).\n" +
        "- Main rabi crops: **wheat, barley, peas, gram and mustard**.\n" +
        "- They grow in large parts of India, but the north and north-west lead: Punjab, Haryana, Himachal Pradesh, Jammu and Kashmir, Uttarakhand and Uttar Pradesh.\n" +
        "- **Two reasons:** winter rain brought by **western temperate cyclones**, and the **Green Revolution**, which did well in Punjab, Haryana, western Uttar Pradesh and **parts of Rajasthan**.\n" +
        "- Among oilseeds, linseed and mustard are rabi crops; groundnut is kharif.",
      formula: {
        label: "The rabi calendar",
        latex: "\\text{sow: October to December} \\rightarrow \\text{harvest: April to June}",
      },
      authoredExample: {
        prompt: "Why are the north-western states important for wheat and other rabi crops?",
        steps: [
          "Western temperate cyclones bring rain in the winter months, when rabi crops grow.",
          "Irrigation, good seed and fertilisers of the Green Revolution worked best in Punjab, Haryana, western Uttar Pradesh and parts of Rajasthan.",
          "Both together help these crops do well there.",
        ],
        answer: "Winter rain from western temperate cyclones and the success of the Green Revolution there.",
      },
      selfCheckExample: {
        prompt: "Sort these into rabi and kharif: gram, jowar, mustard, cotton.",
        steps: ["Gram and mustard are sown in winter: rabi.", "Jowar and cotton are sown with the monsoon: kharif."],
        answer: "Rabi: gram, mustard; kharif: jowar, cotton.",
      },
      practiceSet: [
        { prompt: "Is linseed a rabi or a kharif crop?", answer: "Rabi" },
        { prompt: "What brings winter rain that helps rabi crops in the north-west?", answer: "Western temperate cyclones" },
        { prompt: "Name two rabi pulses or grains other than wheat.", answer: "Gram and barley (also peas)" },
      ],
      pyqExampleId: "25af6769-9eb8-46ed-8407-e4c2b9241263",
      traps: [
        {
          title: "Rabi harvested in winter",
          body: "Rabi crops are sown in winter but harvested in summer, from April to June.",
        },
        {
          title: "Groundnut as a rabi oilseed",
          body: "Groundnut is a kharif crop. The rabi oilseeds in the book are linseed and mustard.",
        },
      ],
    },
  ],
};
