import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_AG_SEASONS_NOTE: SubtopicNote = {
  subtopicName: "Cropping Pattern and Seasons",
  title: "Cropping Seasons: Rabi, Kharif and Zaid",
  oneLineDefinition:
    "India has three cropping seasons: rabi crops are sown in winter and cut in summer, kharif crops are sown with the monsoon and cut in autumn, and zaid crops fill the short summer gap.",
  whyItMatters:
    "3 questions, all one-mark MCQs: Aus as a kind of rice (2024), the season of groundnut (2025) and the season in which rabi crops are sown (2026). One of these comes every year, so learn each season with its months and crops.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxag-three-seasons",
      name: "Rabi, kharif and zaid",
      intuition:
        "Walk past one field in Bihar through the year. Paddy is planted when the rains come and cut after they leave. Wheat or gram goes in as the nights turn cold and is cut in the April heat. In the hot weeks after that, a farmer with water grows melons and cucumbers.",
      definition:
        "- **Rabi:** sown in **winter, October to December**; harvested in **summer, April to June**. Crops: **wheat, barley, peas, gram and mustard**. Punjab, Haryana, Himachal Pradesh, Jammu and Kashmir, Uttarakhand and Uttar Pradesh are the main rabi states. Winter rain from **western temperate cyclones** helps these crops.\n" +
        "- **Kharif:** sown with the **onset of the monsoon**; harvested in **September and October**. Crops: **paddy, maize, jowar, bajra, tur (arhar), moong, urad, cotton, jute, groundnut and soyabean**.\n" +
        "- **Zaid:** a short season in the **summer months between rabi and kharif**. Crops: **watermelon, muskmelon, cucumber, vegetables and fodder crops**.\n" +
        "- **Sugarcane** takes almost a year to grow, so it does not fit one season.\n" +
        "- Oilseeds differ: **groundnut** is a kharif crop, **linseed and mustard** are rabi crops.",
      table: {
        columns: ["Season", "Sown", "Harvested", "Crops"],
        rows: [
          { cells: ["Rabi", "Winter, October to December", "Summer, April to June", "Wheat, barley, peas, gram, mustard"], noteAmber: "Board 2026 asked in which season rabi crops are sown: winter.", pyqExampleId: "ad4f8f90-a9a1-4d9b-b827-74e74154802f" },
          { cells: ["Kharif", "Onset of the monsoon", "September and October", "Paddy, maize, jowar, bajra, cotton, jute, groundnut, soyabean"], noteAmber: "Board 2025 asked the season of groundnut (peanut): kharif.", pyqExampleId: "cfb381da-5a48-471b-b869-4f71f1919dbb" },
          { cells: ["Zaid", "Summer, between rabi and kharif", "Summer", "Watermelon, muskmelon, cucumber, vegetables, fodder"] },
        ],
        caption: "For a season MCQ, recall when the crop is sown: winter means rabi, the monsoon means kharif.",
      },
      selfCheckExample: {
        prompt: "Barley is sown in November. Which season does it belong to, and in which months is it harvested?",
        steps: [
          "November lies in the October to December sowing window of winter.",
          "Winter-sown crops are rabi crops, cut in summer.",
        ],
        answer: "Rabi; harvested April to June",
      },
      practiceSet: [
        { prompt: "In which months are kharif crops harvested?", answer: "September and October" },
        { prompt: "Name two zaid crops.", answer: "Watermelon and cucumber (or muskmelon, vegetables, fodder crops)" },
        { prompt: "Is mustard a rabi or a kharif crop?", answer: "Rabi" },
      ],
      pyqExampleId: "ad4f8f90-a9a1-4d9b-b827-74e74154802f",
      traps: [
        {
          title: "Rabi sown in summer",
          body: "Rabi crops are sown in winter and harvested in summer. Students often swap the two because the word summer appears in the definition.",
        },
        {
          title: "Groundnut as rabi because it is an oilseed",
          body: "Mustard and linseed are rabi oilseeds, but groundnut is a kharif crop, sown with the monsoon.",
        },
        {
          title: "Sugarcane as a zaid crop",
          body: "Sugarcane stays in the field for almost a year. Zaid crops are short summer crops like watermelon and cucumber.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxag-paddy-crops",
      name: "Aus, Aman and Boro: three paddy crops a year",
      intuition:
        "Where rain and river water are plentiful, a farmer does not stop at one paddy harvest. In Assam, West Bengal and Odisha the same fields give paddy three times in one year, and each crop has its own name.",
      definition:
        "- In **Assam, West Bengal and Odisha**, **three crops of paddy** are grown in a year: **Aus, Aman and Boro**.\n" +
        "- All three are **rice**, not wheat or millet.\n" +
        "- **Aus** is the **autumn** crop, **Aman** the main **winter** crop and **Boro** the **summer** crop.\n" +
        "- Rice is a **kharif** crop that needs high temperature (above 25 °C), high humidity and annual rainfall above 100 cm. Areas with less rain grow it with irrigation.\n" +
        "- Main rice regions: Assam, West Bengal, coastal Odisha, Andhra Pradesh, Telangana, Tamil Nadu, Kerala, the Konkan coast of Maharashtra, Uttar Pradesh and **Bihar**. Punjab and Haryana now grow it too.",
      table: {
        columns: ["Name", "What it is"],
        rows: [
          { cells: ["Aus", "Autumn paddy crop"], noteAmber: "Board 2024 asked what Aus is a type of: rice.", pyqExampleId: "2d2693b5-373d-4565-8cda-5998c157c123" },
          { cells: ["Aman", "Winter paddy crop, the main one"] },
          { cells: ["Boro", "Summer paddy crop"] },
        ],
        caption: "Aus, Aman and Boro always mean rice. If an option says wheat or maize, it is the trap.",
      },
      selfCheckExample: {
        prompt: "Name the three states where three paddy crops are grown in one year.",
        steps: [
          "The book names the states with plenty of rain and water for paddy all year.",
          "They are Assam, West Bengal and Odisha.",
        ],
        answer: "Assam, West Bengal and Odisha",
      },
      practiceSet: [
        { prompt: "Boro is a crop of which grain?", answer: "Rice (paddy)" },
        { prompt: "How much annual rainfall does rice need?", answer: "Above 100 cm" },
        { prompt: "Name the three paddy crops of West Bengal.", answer: "Aus, Aman and Boro" },
      ],
      pyqExampleId: "2d2693b5-373d-4565-8cda-5998c157c123",
      traps: [
        {
          title: "Aus taken for a millet",
          body: "Aus, Aman and Boro are names of paddy (rice) crops. Jowar, bajra and ragi are the millets.",
        },
        {
          title: "Three crops of paddy in Punjab",
          body: "The book names Assam, West Bengal and Odisha for three paddy crops a year. Punjab and Haryana appear in the book only as states that have recently taken up paddy.",
        },
      ],
    },
  ],
};
