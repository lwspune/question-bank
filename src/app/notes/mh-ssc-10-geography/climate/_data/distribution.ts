import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_CL_DISTRIBUTION_NOTE: SubtopicNote = {
  subtopicName: "Temperature and Rainfall Distribution",
  title: "Temperature and Rainfall Distribution: Reading the Maps and Graphs of Both Countries",
  oneLineDefinition:
    "In Brazil the coast gets orographic rain and the land beyond the escarpment is a dry rain shadow, while the north is hot; in India rain is heaviest in Meghalaya and lightest at Jaisalmer, and temperatures run from 50° C to minus 48° C.",
  whyItMatters:
    "Ten questions, six of them from board papers: the name of Brazil's rain shadow region (2022), the type of climate of northern Brazil (2025), orographic rain on Brazil's coast and negligible temperature differences near the equator (both 2026), and odd one out items on India's wettest and driest places (2024 and 2026). The book's maps and graphs carry the numbers the board asks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssycl-brazil-rain",
      name: "Rain in Brazil: the escarpment and the Drought Quadrilateral",
      intuition:
        "Wind from the sea hits the steep edge of the highlands, climbs, cools and rains on the coast. By the time it gets over the top it has little left, so the land behind stays dry.",
      definition:
        "- Parts of the **Brazilian highlands** extend up to the northern coast. The **escarpments** act as an obstruction to the winds blowing from the sea and cause **orographic** rainfall in the **coastal region**.\n" +
        "- **Beyond the highlands**, the effect of these winds gets reduced, so the rainfall is **minimal**. This region is a **rainshadow region**, called the **'Drought Quadrilateral'**.\n" +
        "- The **Amazon valley** receives around **2000 mm** of rainfall, while the **north-eastern coast** receives **1000 to 1200 mm**.\n\n" +
        "**The book's cross-section of Brazil (north to south)** gives the annual average temperature and rainfall of each region, listed in the table.",
      table: {
        columns: ["Region on the cross-section", "Temperature", "Rainfall"],
        rows: [
          { cells: ["Guyana Highlands", "21° C", "1600 mm"] },
          { cells: ["Amazon Basin", "28° C", "2000 mm"] },
          { cells: ["Paraguay-Parana Basin", "21° C", "1500 mm"] },
          { cells: ["Brazilian Highlands (beyond the escarpment)", "23° C", "600 mm"] },
          { cells: ["Coastal areas (seaward of the escarpment)", "27° C", "1200 mm"], pyqExampleId: "d8e38572-2270-498e-b35f-1c9ed67dd406", noteAmber: "Board 2026 asked which type of rainfall the coast gets (Orographic)." },
        ],
      },
      pyqExampleId: "d8e38572-2270-498e-b35f-1c9ed67dd406",
      selfCheckExample: {
        prompt: "On the cross-section, the Brazilian Highlands get far less rain than the coastal areas just east of them. Explain why.",
        steps: [
          "Winds from the sea strike the escarpment and rise, giving orographic rain on the coast.",
          "Beyond the highlands their effect is reduced, so rainfall is minimal there: a rain shadow.",
        ],
        answer: "The escarpment makes the sea winds drop their rain on the coast; beyond it they have little effect, so the Highlands lie in a rain shadow, the Drought Quadrilateral.",
      },
      practiceSet: [
        { prompt: "What is the rain shadow region of north-eastern Brazil called in the book?", answer: "The Drought Quadrilateral" },
        { prompt: "About how much rainfall does the Amazon valley receive?", answer: "Around 2000 mm" },
        { prompt: "How much rainfall does the north-eastern coast of Brazil receive?", answer: "1000 to 1200 mm" },
      ],
      traps: [
        {
          title: "Give the book's name: Drought Quadrilateral",
          body: "When asked for the name of Brazil's rain shadow region, write **'Drought Quadrilateral'**, the name the chapter gives it. Caatinga is the name of its thorny shrub vegetation on the vegetation map.",
        },
        {
          title: "Coast wet, interior dry",
          body: "The rain falls **on the seaward side** of the escarpment. The north-eastern part of the Brazilian Highlands, behind it, receives very less rainfall. Do not reverse the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssycl-brazil-temp",
      name: "Temperature in Brazil and the four city graphs",
      intuition:
        "Close to the equator the sun is strong all year, so a city there is hot in every month and its graph stays flat. Far to the south the year has a cool part and a warm part, so the graph swings.",
      definition:
        "- The **northern part** of Brazil is **hot**, while temperatures in the **southern part** are comparatively lower. Seasonal variations are found in this pattern.\n" +
        "- The **average temperature** in the **Amazon valley** is **25° to 28° C**. The climate is **cooler in the Highlands**, and the coast has a **mild and humid** climate.\n" +
        "- **Near the equator** at the Brazilian coast, temperature **does not vary much**; differences in temperature there are **negligible**.\n\n" +
        "**Reading the book's graphs of four Brazilian cities** (bars = monthly rainfall, lines = maximum and minimum temperature):\n" +
        "- **Manaus** (Amazon valley, near the equator): both temperature lines stay high and nearly flat through the year, so the **range of temperature is small**.\n" +
        "- **Porto Alegre** (far south): temperature falls a lot in the middle of the year and rises again at its end, so it has the **largest range**; its rain is spread through the year.\n" +
        "- **Manaus, Belem and Rio de Janeiro** get their heaviest rain in the first months of the year, so **Brazil's rainy season** falls around December to April.",
      table: {
        columns: ["Region or city", "Temperature pattern from the book"],
        rows: [
          { cells: ["Northern Brazil", "Hot"], pyqExampleId: "de8c62c2-b534-46fa-bd42-5e1d3ac10259", noteAmber: "Board 2025 asked: northern part of Brazil has ____ type of climate (hot)." },
          { cells: ["Amazon valley", "25° to 28° C on average"] },
          { cells: ["Coast near the equator", "Negligible differences in temperature"], pyqExampleId: "dabd4989-af41-4391-b40f-dfb6a831e6bc", noteAmber: "Board 2026 asked this as right or wrong (Right)." },
          { cells: ["Highlands", "Cooler"] },
          { cells: ["Manaus", "Hot all year, small range"] },
          { cells: ["Porto Alegre", "Cool in mid-year, largest range of the four cities"] },
        ],
      },
      pyqExampleId: "de8c62c2-b534-46fa-bd42-5e1d3ac10259",
      selfCheckExample: {
        prompt: "Why is there not much difference in the range of temperature at Manaus?",
        steps: [
          "Manaus lies in the Amazon valley, close to the equator, in the hot northern part of Brazil.",
          "Near the equator the temperature does not vary much; the Amazon valley stays at 25° to 28° C.",
        ],
        answer: "Manaus is near the equator, where temperature does not vary much through the year, so its range of temperature is small.",
      },
      practiceSet: [
        { prompt: "Which part of Brazil has comparatively lower temperatures?", answer: "The southern part" },
        { prompt: "Of Manaus, Belem, Rio de Janeiro and Porto Alegre, which city shows the largest range of temperature on the book's graphs?", answer: "Porto Alegre" },
        { prompt: "What kind of climate does the coast of Brazil have?", answer: "Mild and humid" },
      ],
      traps: [
        {
          title: "Small range means near the equator",
          body: "A city whose maximum and minimum lines stay close and flat (Manaus) is near the equator. Do not call it a city of extreme climate: its range is the smallest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssycl-india-extremes",
      name: "India's hottest, coldest, wettest and driest places",
      intuition:
        "India stretches from hot plains and deserts to snowy mountains and wet hills, so its records sit at both ends: some of the wettest places on Earth and a desert that gets almost nothing.",
      definition:
        "**Temperature:** the sunrays are perpendicular up to the **Tropic of Cancer**, so average temperatures are higher throughout the year, and temperatures **increase towards the south**. In winters temperatures drop to **minus 40° Celsius** in Jammu and Kashmir and parts of the Himalayas.\n\n" +
        "**Do you know? (from the book):**\n" +
        "- **Ganganagar** in Rajasthan soars to **50° C** in June.\n" +
        "- **Kargil** town often experiences temperatures as low as **minus 48° C** in winter.\n" +
        "- **Mawsynram (11,872 mm)** and **Cherrapunji (11,777 mm)** in the East Khasi Hill district of **Meghalaya** are the **wettest places** not only in India but also in the world.\n" +
        "- **Jaisalmer** in western Rajasthan is the **driest part of India**, receiving **less than 120 mm** of rainfall annually.\n" +
        "- **Tamil Nadu** receives maximum rainfall during the retreating monsoon season.\n\n" +
        "**Reading the book's graphs of four Indian cities:** **Mumbai's** two temperature lines stay close, so its range is small (an equable climate), and it gets very heavy rain in the monsoon months; **Delhi's** lines swing far apart between winter and summer, so its range is large (an extreme climate); **Chennai** gets most of its rain at the end of the year.",
      table: {
        columns: ["Record", "Place", "Figure from the book"],
        rows: [
          { cells: ["Wettest in India and the world", "Mawsynram, Meghalaya", "11,872 mm"] },
          { cells: ["Wettest in India and the world", "Cherrapunji, Meghalaya", "11,777 mm"], pyqExampleId: "489ac0cb-6231-483c-9757-bfb8f11f2e60", noteAmber: "Board 2024 asked the odd one out among high-rainfall regions (Western part of Rajasthan)." },
          { cells: ["Driest", "Jaisalmer, western Rajasthan", "Less than 120 mm a year"], pyqExampleId: "61d05ece-a305-4f04-adee-bfba9747e1bc", noteAmber: "Board 2026 asked the odd one out among heavy-rainfall places (Jaisalmer)." },
          { cells: ["Hottest", "Ganganagar, Rajasthan", "50° C in June"] },
          { cells: ["Coldest", "Kargil", "As low as minus 48° C in winter"] },
        ],
      },
      pyqExampleId: "489ac0cb-6231-483c-9757-bfb8f11f2e60",
      selfCheckExample: {
        prompt: "Ganganagar and Kargil are both in north-western India. What extreme does each reach, and in which season?",
        steps: [
          "Ganganagar in Rajasthan soars to 50° C in June, in the hot weather season.",
          "Kargil often drops as low as minus 48° C in winter.",
        ],
        answer: "Ganganagar reaches 50° C in June (summer); Kargil falls to minus 48° C in winter.",
      },
      practiceSet: [
        { prompt: "In which district are Mawsynram and Cherrapunji?", answer: "East Khasi Hill district of Meghalaya" },
        { prompt: "Which city's graph in the book shows a small range of temperature: Delhi or Mumbai?", answer: "Mumbai" },
        { prompt: "Which part of India is the driest, and how much rain does it receive?", answer: "Jaisalmer in western Rajasthan, less than 120 mm a year" },
      ],
      traps: [
        {
          title: "Quote the book's figure for Jaisalmer",
          body: "Jaisalmer receives **less than 120 mm** of rain a year. Do not round it to a figure the book does not give.",
        },
        {
          title: "Mawsynram is wetter than Cherrapunji",
          body: "Mawsynram gets **11,872 mm** and Cherrapunji **11,777 mm**. Both are wettest in the world, but Mawsynram leads.",
        },
      ],
    },
  ],
};
