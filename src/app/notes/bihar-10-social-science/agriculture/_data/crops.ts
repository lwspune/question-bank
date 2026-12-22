import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_AG_CROPS_NOTE: SubtopicNote = {
  subtopicName: "Major Crops",
  title: "Major Crops and the Climate Each Needs",
  oneLineDefinition:
    "Each major crop of India grows where its temperature, rainfall and soil suit it: rice and rubber need heat and heavy rain, wheat a cool season, cotton a long frost-free spell, and tea a warm, moist, frost-free climate.",
  whyItMatters:
    "1 question so far: a 2026 MCQ on the temperature range tea needs. The same MCQ can be set on rice, maize, sugarcane, rubber or cotton, so learn each crop's climate as a pair of facts: temperature and rainfall.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxag-crop-climate",
      name: "Climate needs of the major crops",
      intuition:
        "A crop is fussy, like a guest who wants the room just right. Tea wants warmth and showers all year with no frost. Cotton wants sunshine and little rain. Rubber wants a hot, very wet place. Match each crop to its room and the MCQ answers itself.",
      definition:
        "- **Tea** is a **plantation** crop and a beverage crop first brought to India by the **British**. It grows in tropical and sub-tropical climates on **deep, fertile, well-drained soil rich in humus**. It needs a **warm, moist, frost-free** climate all through the year, about **20 °C to 30 °C**, with **frequent showers** spread over the year so that tender leaves keep growing.\n" +
        "- Tea is **labour-intensive**: it needs plenty of cheap, skilled labour, and the leaves are processed inside the tea garden to keep them fresh.\n" +
        "- **Tea states:** Assam, the Darjeeling and Jalpaiguri hills of West Bengal, Tamil Nadu and Kerala. India was the **second largest producer of tea after China** in 2018.\n" +
        "- **Coffee:** the **Arabica** variety, first brought from **Yemen**, was first grown on the **Baba Budan Hills**; today it is grown in the **Nilgiri** hills of Karnataka, Kerala and Tamil Nadu.\n",
      table: {
        columns: ["Crop", "Temperature", "Rainfall or water", "Main states"],
        rows: [
          { cells: ["Tea", "Warm, frost-free, about 20 °C to 30 °C", "Frequent showers all through the year", "Assam, West Bengal, Tamil Nadu, Kerala"], noteAmber: "Board 2026 asked the temperature range tea needs.", pyqExampleId: "43a9c948-4ddc-4180-a1bd-4af8b0bd8e42" },
          { cells: ["Rice", "High, above 25 °C, with high humidity", "Above 100 cm a year", "West Bengal, Uttar Pradesh, Bihar, Assam, coastal Odisha"] },
          { cells: ["Wheat", "Cool growing season, bright sun at ripening", "50 to 75 cm, spread over the season", "Punjab, Haryana, Uttar Pradesh, Madhya Pradesh, Bihar"] },
          { cells: ["Maize", "21 °C to 27 °C", "Kharif crop; also grown in rabi in Bihar", "Karnataka, Madhya Pradesh, Uttar Pradesh, Bihar"] },
          { cells: ["Sugarcane", "21 °C to 27 °C, hot and humid", "75 cm to 100 cm", "Uttar Pradesh, Maharashtra, Karnataka, Bihar"] },
          { cells: ["Rubber", "Above 25 °C", "More than 200 cm", "Kerala, Tamil Nadu, Karnataka"] },
          { cells: ["Cotton", "High, with 210 frost-free days", "Light rain or irrigation", "Black soil of the Deccan plateau"] },
        ],
        caption: "Read the options against the crop: a range in the twenties fits tea, maize and sugarcane; above 25 °C with very heavy rain fits rubber.",
      },
      selfCheckExample: {
        prompt: "Which crop needs more than 200 cm of rain and a temperature above 25 °C?",
        steps: [
          "Rice needs over 100 cm of rain, but more than 200 cm with steady heat suits an equatorial crop.",
          "That crop is rubber.",
        ],
        answer: "Rubber",
      },
      practiceSet: [
        { prompt: "Which crop needs 210 frost-free days and bright sunshine?", answer: "Cotton" },
        { prompt: "Why is tea processed inside the tea garden?", answer: "To keep the leaves fresh" },
        { prompt: "From which country was the Arabica coffee variety first brought?", answer: "Yemen" },
      ],
      pyqExampleId: "43a9c948-4ddc-4180-a1bd-4af8b0bd8e42",
      traps: [
        {
          title: "Tea in a frosty place",
          body: "Tea bushes need a frost-free climate all year. A cold hill with frost harms the tender leaves the crop is grown for.",
        },
        {
          title: "Tea needs one heavy monsoon",
          body: "Tea needs frequent showers spread over the whole year, not one burst of rain. That is what keeps new leaves coming.",
        },
        {
          title: "Rice rainfall given as 50 to 75 cm",
          body: "50 to 75 cm is wheat's rainfall. Rice needs more than 100 cm, or irrigation where rain is less.",
        },
      ],
    },
  ],
};
