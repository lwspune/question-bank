import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_AG_CROPS_NOTE: SubtopicNote = {
  subtopicName: "Major Crops",
  title: "Major Crops of India",
  oneLineDefinition:
    "India's major crops are the food grains (rice, wheat, maize, millets, pulses) and the crops grown mainly for sale or for industry (sugarcane, oilseeds, tea, coffee, rubber, cotton, jute).",
  whyItMatters:
    "5 questions. Three are 1-mark MCQs: a leguminous crop (2023), India's rank in sugarcane (2024) and the staple food crop (2025). The 2025 paper also set a 2-mark question on two millets, with two commercial crops as its OR.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxag-food-grains",
      name: "Rice, wheat, maize and millets",
      intuition:
        "Think of what is on the plate across India: rice in the east and south, wheat rotis in the north and north-west, and jowar, bajra or ragi rotis in the drier lands. Each grain grows where its rainfall and temperature suit it.",
      definition:
        "- **Rice** is the **staple food crop** of most people in India. India is the **second largest producer of rice after China**. It is a **kharif** crop needing high temperature (above 25 °C), high humidity and rainfall above 100 cm; drier areas grow it with irrigation.\n" +
        "- **Wheat** is the **second most important cereal**, the main food crop of the north and north-west. A **rabi** crop, it needs a cool growing season, bright sunshine at ripening and 50 to 75 cm of rain spread over the season. Its two zones are the **Ganga-Satluj plains** and the **black soil region of the Deccan**.\n" +
        "- **Maize** is used as both **food and fodder**. A kharif crop, it needs 21 °C to 27 °C and grows well in old alluvial soil.\n" +
        "- **Millets: jowar, bajra and ragi.** They are called **coarse grains** but have very high food value: **ragi** is rich in iron, calcium, other micronutrients and roughage. **Jowar** is the **third most important food crop** by area and production.",
      table: {
        columns: ["Crop", "Season", "Main states"],
        rows: [
          { cells: ["Rice", "Kharif", "Assam, West Bengal, coastal Odisha, Andhra Pradesh, Tamil Nadu, Kerala, Uttar Pradesh, Bihar"], noteAmber: "Board 2025 asked the main staple food crop: paddy (rice).", pyqExampleId: "8cf9d9b0-391d-4691-be9f-117dc68c14fa" },
          { cells: ["Wheat", "Rabi", "Punjab, Haryana, Uttar Pradesh, Madhya Pradesh, Bihar, Rajasthan"] },
          { cells: ["Maize", "Kharif (also rabi in Bihar)", "Karnataka, Madhya Pradesh, Uttar Pradesh, Bihar, Andhra Pradesh, Telangana"] },
          { cells: ["Jowar", "Rain-fed millet", "Maharashtra, Karnataka, Andhra Pradesh, Madhya Pradesh"], pyqExampleId: "de10f09f-5566-4471-9759-cf279ee09049" },
          { cells: ["Bajra", "Millet of sandy and shallow black soils", "Rajasthan, Uttar Pradesh, Maharashtra, Gujarat, Haryana"] },
          { cells: ["Ragi", "Millet of dry regions", "Karnataka, Tamil Nadu, Himachal Pradesh, Uttarakhand, Sikkim, Jharkhand, Arunachal Pradesh"] },
        ],
        caption: "Madhya Pradesh appears for wheat, maize and jowar: a useful fact for an MP Board answer.",
      },
      selfCheckExample: {
        prompt: "Give two conditions wheat needs to grow well.",
        steps: [
          "A cool growing season with bright sunshine when the grain ripens.",
          "50 to 75 cm of annual rainfall spread evenly over the growing season.",
        ],
        answer: "A cool season with bright sunshine at ripening, and 50 to 75 cm of evenly spread rain",
      },
      practiceSet: [
        { prompt: "Which country produces more rice than India?", answer: "China" },
        { prompt: "Which millet is very rich in iron and calcium?", answer: "Ragi" },
        { prompt: "Which crop is used both as food and as fodder?", answer: "Maize" },
      ],
      pyqExampleId: "de10f09f-5566-4471-9759-cf279ee09049",
      traps: [
        {
          title: "Tea as a staple food",
          body: "A staple food is what most people eat every day. In India that is rice (paddy). Tea, jute and rubber are grown for sale or industry.",
        },
        {
          title: "Maize or wheat listed as a millet",
          body: "The three millets of the book are jowar, bajra and ragi. Maize and wheat are cereals but not millets.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxag-pulses",
      name: "Pulses: the leguminous crops",
      intuition:
        "Dal is the protein on a vegetarian plate. The plants that give it also feed the soil, because their roots take nitrogen from the air. That is why a farmer sows pulses between other crops.",
      definition:
        "- India is the **largest producer and the largest consumer of pulses** in the world.\n" +
        "- Pulses are the **major source of protein** in a vegetarian diet.\n" +
        "- Major pulses: **tur (arhar), urad, moong, masur, peas and gram**.\n" +
        "- They need **less moisture** and survive even in dry conditions.\n" +
        "- Being **leguminous crops**, all of them **except arhar** restore soil fertility by **fixing nitrogen from the air**. So they are mostly grown **in rotation** with other crops.\n" +
        "- Main states: **Madhya Pradesh**, Rajasthan, Maharashtra, Uttar Pradesh and Karnataka.",
      table: {
        columns: ["Pulse", "Season"],
        rows: [
          { cells: ["Tur (arhar)", "Kharif"] },
          { cells: ["Moong", "Kharif"] },
          { cells: ["Urad", "Kharif"] },
          { cells: ["Gram", "Rabi"], noteAmber: "Board 2023 asked which crop is leguminous: pulses.", pyqExampleId: "21c29637-bac2-4a67-9715-07aaf528ffa7" },
          { cells: ["Peas", "Rabi"] },
        ],
        caption: "Jowar and millets are cereals and sesamum is an oilseed, so none of them is leguminous.",
      },
      selfCheckExample: {
        prompt: "Why are pulses usually grown in rotation with other crops?",
        steps: [
          "Pulses are leguminous: their roots fix nitrogen from the air into the soil.",
          "This restores the soil's fertility for the next crop.",
        ],
        answer: "They fix nitrogen and restore soil fertility",
      },
      practiceSet: [
        { prompt: "Which pulse does not fix nitrogen in the soil?", answer: "Arhar (tur)" },
        { prompt: "Name two major pulse-producing states of India.", answer: "Madhya Pradesh and Rajasthan (or Maharashtra, Uttar Pradesh, Karnataka)" },
        { prompt: "Pulses are the main source of which nutrient in a vegetarian diet?", answer: "Protein" },
      ],
      pyqExampleId: "21c29637-bac2-4a67-9715-07aaf528ffa7",
      traps: [
        {
          title: "All pulses fix nitrogen",
          body: "The book makes one exception: arhar (tur). All the other pulses fix nitrogen from the air.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxag-cash-crops",
      name: "Sugarcane, oilseeds, beverages and fibres",
      intuition:
        "Some crops go to a factory or a market rather than straight to the kitchen: cane to the sugar mill, cotton to the textile mill, jute to the bag maker, tea leaves to the processing shed. These are the crops grown mainly for sale.",
      definition:
        "- **Sugarcane:** a tropical and subtropical crop of hot, humid climate (21 °C to 27 °C, 75 cm to 100 cm of rain). India is the **second largest producer after Brazil**. It gives sugar, gur (jaggery), khandsari and molasses.\n" +
        "- **Oilseeds** cover about 12 per cent of the total cropped area: groundnut, mustard, coconut, sesamum (til), soyabean, castor, cotton seed, linseed, sunflower. **Groundnut** is a kharif crop and gives about half of the major oilseeds.\n" +
        "- **Tea** is an example of plantation farming, a beverage crop first brought by the British. It needs a warm, moist, frost-free climate all year and abundant, cheap, skilled labour. India was the second largest producer after China in 2018.\n" +
        "- **Coffee:** the **Arabica** variety, first brought from **Yemen**, was first grown on the **Baba Budan Hills**. Today it is grown in the Nilgiri in Karnataka, Kerala and Tamil Nadu.\n" +
        "- **Rubber:** an equatorial crop needing over 200 cm of rain and over 25 °C; an important industrial raw material.\n" +
        "- **Cotton:** a kharif crop of the drier parts of the **black cotton soil of the Deccan**, needing 210 frost-free days and bright sunshine. **Jute** is the **golden fibre**, grown on flood plains, used for gunny bags, mats and ropes.",
      table: {
        columns: ["Crop", "Main use", "Main states"],
        rows: [
          { cells: ["Sugarcane", "Sugar, gur, khandsari, molasses", "Uttar Pradesh, Maharashtra, Karnataka, Tamil Nadu, Bihar"], noteAmber: "Board 2024 asked India's rank in sugarcane: second, after Brazil.", pyqExampleId: "e1693a90-2191-4083-b146-4d3a5196c795" },
          { cells: ["Tea", "Beverage", "Assam, Darjeeling and Jalpaiguri (West Bengal), Tamil Nadu, Kerala"] },
          { cells: ["Coffee", "Beverage", "Karnataka, Kerala, Tamil Nadu"] },
          { cells: ["Rubber", "Industrial raw material", "Kerala, Tamil Nadu, Karnataka, Andaman and Nicobar Islands, Garo hills of Meghalaya"] },
          { cells: ["Cotton", "Raw material of the cotton textile industry", "Maharashtra, Gujarat, Madhya Pradesh, Karnataka, Telangana"], pyqExampleId: "73c0ba9c-eb87-4de3-812f-14552a097895" },
          { cells: ["Jute", "Gunny bags, mats, ropes, carpets", "West Bengal, Bihar, Assam, Odisha, Meghalaya"] },
        ],
        caption: "When asked for commercial crops, name crops grown mainly for sale, such as cotton, sugarcane, jute, tea or coffee.",
      },
      selfCheckExample: {
        prompt: "Name two fibre crops of India and one use of each.",
        steps: [
          "Cotton: raw material for the cotton textile industry.",
          "Jute: used to make gunny bags, mats and ropes.",
        ],
        answer: "Cotton for textiles; jute for gunny bags",
      },
      practiceSet: [
        { prompt: "Which fibre is called the golden fibre?", answer: "Jute" },
        { prompt: "From which country was the Arabica coffee variety first brought to India?", answer: "Yemen" },
        { prompt: "How much rainfall does rubber need?", answer: "More than 200 cm" },
      ],
      pyqExampleId: "73c0ba9c-eb87-4de3-812f-14552a097895",
      traps: [
        {
          title: "China for sugarcane",
          body: "China is ahead of India in rice and tea. In sugarcane the country ahead of India is Brazil.",
        },
        {
          title: "Food grains as commercial crops",
          body: "Jowar, bajra and gram are grown mostly as food. For commercial crops give the clear examples, crops grown mainly to sell: cotton, sugarcane, jute, tea or coffee.",
        },
        {
          title: "Cotton as a rabi crop",
          body: "Cotton is a kharif crop that takes 6 to 8 months to mature. It grows on the black soil of the Deccan.",
        },
      ],
    },
  ],
};
