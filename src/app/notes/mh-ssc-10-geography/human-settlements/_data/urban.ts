import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_HS_URBAN_NOTE: SubtopicNote = {
  subtopicName: "Rural and Urban Settlements",
  title: "Rural and Urban Settlements: Urbanisation in India and Brazil",
  oneLineDefinition:
    "Urbanisation is measured as the percentage of urban population to total population: 31.16 per cent in India in 2011, against about 86 per cent in Brazil.",
  whyItMatters:
    "Thirty-four questions, thirty of them from board papers, the busiest page of the chapter. The board printed a bar or line graph of urbanisation with reading questions in 2022, 2024, 2025 and 2026: India 1961 to 2011 in 2024, Brazil 1960 to 2010 in the other three. It also asked the most urbanised state, Goa (2020, 2022 and 2026), and map marking in Brazil: Brasilia, Rio de Janeiro, Amapa and the least urbanised states (2020 and 2024 to 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyhs-urban-india",
      name: "Urbanisation in India",
      intuition:
        "Count how many people out of every hundred live in towns and cities. In India in 2011 it was about thirty-one: most Indians still live in villages.",
      definition:
        "The **level of urbanisation** is measured in terms of the **percentage of urban population to total population**.\n\n" +
        "- The growth of urbanisation in India has been **slow**. The level in **2011 was 31.16%**, quite low compared with developed countries.\n" +
        "- At the same time the **urban population is increasing**: the **expansion of urban centres** and the **emergence of new towns** have played a significant role.\n" +
        "- Urbanisation has been more in the **southern part** than in the northern part of India.\n" +
        "- **Goa** is the **most urbanised state**, with **62%** of its population in urban areas. **Delhi** is more than **80%** urban.\n" +
        "- **Tamil Nadu, Maharashtra, Gujarat and Kerala** are more urbanised. **Himachal Pradesh, Jammu Kashmir, Uttarakhand, Bihar and Rajasthan** have low levels.\n\n" +
        "**A long tradition:** Indraprastha (Delhi), Mithila, Varanasi, Harappa, Mohenjodaro, Ujjain and Pratishthan (Paithan) were urban settlements of earlier times.\n\n" +
        "The table below is the book's Census 2011 data for a choropleth map of urban population.",
      table: {
        columns: ["Urban population (per cent)", "States and UTs in the category (Census 2011)"],
        rows: [
          { cells: ["0 to 20", "Himachal Pradesh, Bihar, Assam, Odisha"] },
          { cells: ["21 to 40", "Meghalaya, Uttar Pradesh, Arunachal Pradesh, Chhattisgarh, Jharkhand, Rajasthan, Sikkim, Tripura, Jammu and Kashmir, Nagaland, Manipur, Uttarakhand, West Bengal, Andhra Pradesh, Haryana, A and N Islands, Punjab, Karnataka, Madhya Pradesh"] },
          { cells: ["41 to 60", "Gujarat, Maharashtra, Dadra and Nagar Haveli, Kerala, Tamil Nadu, Mizoram"] },
          { cells: ["61 to 80", "Goa, Puducherry, Daman and Diu, Lakshadweep"], pyqExampleId: "ba7d5a25-75ca-4d79-9936-ec75e3784d85", noteAmber: "Board 2020, 2022 and 2026 asked about Goa, the most urbanised state." },
          { cells: ["81 to 100", "Chandigarh, NCT of Delhi"], pyqExampleId: "965a005e-633d-4390-8330-e9cba86df7ec", noteAmber: "The book's exercise asks why urbanisation is low outside Delhi and Chandigarh." },
        ],
      },
      pyqExampleId: "ba7d5a25-75ca-4d79-9936-ec75e3784d85",
      selfCheckExample: {
        prompt: "State whether right or wrong: Urbanisation in India has been more in the northern part than in the southern part.",
        steps: [
          "The book says urbanisation has been more in the southern part than in the northern part.",
          "Tamil Nadu, Maharashtra, Gujarat and Kerala are more urbanised; Himachal Pradesh, Uttarakhand and Bihar are low.",
        ],
        answer: "Wrong. Urbanisation in India has been more in the southern part than in the northern part.",
      },
      practiceSet: [
        { prompt: "What was the level of urbanisation in India in 2011?", answer: "31.16 per cent" },
        { prompt: "Name the two things that have increased India's urban population.", answer: "Expansion of the urban centres and emergence of new towns" },
        { prompt: "Name three urban settlements of earlier times in India.", answer: "Any three: Indraprastha (Delhi), Mithila, Varanasi, Harappa, Mohenjodaro, Ujjain, Pratishthan (Paithan)" },
        { prompt: "Name two states of India with low levels of urbanisation.", answer: "Any two: Himachal Pradesh, Jammu Kashmir, Uttarakhand, Bihar, Rajasthan" },
      ],
      traps: [
        {
          title: "Slow growth, rising numbers",
          body: "The book calls the **growth of urbanisation in India slow**, with a level of only 31.16% in 2011. What is rising is the urban population, through the expansion of urban centres and new towns. Use both ideas in a reason on India's urbanisation.",
        },
        {
          title: "Most urbanised state is Goa",
          body: "Goa is the most urbanised **state** (62%). Delhi is more than 80% urban, but it is the NCT of Delhi, not a state. Do not write Delhi for this question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssyhs-india-trend",
      name: "Reading India's urbanisation graph, 1961 to 2011",
      intuition:
        "Each bar or point is the urban share in one census year. The gap between two neighbouring values is how much urbanisation grew in that decade.",
      definition:
        "Figure 7.5 of the book, **India: trend of urbanisation (1961 to 2011)**, in per cent:\n" +
        "- 1961: 18.0, 1971: 18.2, 1981: 23.3\n" +
        "- 1991: 25.7, 2001: 27.8, 2011: 31.2\n\n" +
        "**Reading it:**\n" +
        "- The data interval is **10 years**.\n" +
        "- The **highest level** is in **2011**. The **largest rise** is from **1971 to 1981**. The **smallest rise** is from **1961 to 1971**.\n" +
        "- Inference: urbanisation in India has risen in every decade, but **slowly**.\n\n" +
        "**Drawing a simple bar graph:** years on the X-axis, percentage of urban population on the Y-axis with a suitable scale (for example 1 cm = 5 per cent). Draw bars of equal width with equal gaps, shade them alike, and write the title, the scale and the index.",
      formula: {
        label: "Increase over a period",
        latex: "\\text{Increase} = \\text{Value at the end} - \\text{Value at the start}",
      },
      authoredExample: {
        prompt: "By how much did urbanisation in India increase from 1971 to 1981?",
        steps: [
          "Value at the end (1981) \\(= 23.3\\) per cent",
          "Value at the start (1971) \\(= 18.2\\) per cent",
          "Increase \\(= 23.3 - 18.2 = 5.1\\)",
        ],
        answer: "Urbanisation increased by 5.1 per cent from 1971 to 1981.",
      },
      selfCheckExample: {
        prompt: "Which shows the larger rise in India's urbanisation: 1991 to 2001, or 2001 to 2011?",
        steps: [
          "1991 to 2001: \\(27.8 - 25.7 = 2.1\\)",
          "2001 to 2011: \\(31.2 - 27.8 = 3.4\\)",
          "\\(3.4 > 2.1\\)",
        ],
        answer: "2001 to 2011 (a rise of 3.4 per cent).",
      },
      practiceSet: [
        { prompt: "What was the percentage of urbanisation in India in 2001?", answer: "27.8 per cent" },
        { prompt: "By how much did India's urbanisation rise over the whole period 1961 to 2011?", answer: "\\(31.2 - 18.0 = 13.2\\) per cent" },
        { prompt: "What inference can you draw about India's urbanisation from the graph?", answer: "It has risen in every decade, but slowly" },
      ],
      pyqExampleId: "1227f947-d483-4dae-9dea-c099fa1ea98d",
      traps: [
        {
          title: "Highest level or largest rise?",
          body: "\"In which decade was urbanisation the highest?\" can mean the highest level (the last decade, ending in 2011) or the largest rise (1971 to 1981). Write the decade with its figure so the examiner sees which you mean.",
        },
        {
          title: "Subtract in the right order",
          body: "Increase = later value minus earlier value. Writing \\(18.2 - 23.3\\) gives a minus sign and loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyhs-urban-brazil",
      name: "Urbanisation in Brazil and its map",
      intuition:
        "Brazil is the opposite of India: most Brazilians live in cities, and the cities crowd the south-east coast while the forested north stays rural.",
      definition:
        "- Brazil is one of the few **developing countries** which is **highly urbanised**. Today about **86%** of its population lives in urban areas.\n" +
        "- Its substantial urban growth is **unique** and is one of the factors behind its **rapid economic growth** today.\n" +
        "- The definition of 'urban' is **not very clear** in Brazil.\n" +
        "- Rapid urbanisation happened mainly in the **South and South-east**, with **Sao Paulo** emerging as a major metropolitan and industrial area.\n" +
        "- Because growth is in few parts, the government is promoting the **\"Go West\" policy**, to reduce pressure on the crowded areas and reduce regional imbalance.\n\n" +
        "**Reading the book's map (figure 7.6):** urbanisation has occurred more in the **coastal states** than in the interior. Sao Paulo, Goias and Minas Gerais have more urban population than the states in the North. In the **Amazon basin** and the **Brazilian highlands** population is less, so urbanisation is also less. **Manaus**, a port at the confluence of the **Negro and the Amazon**, is urbanised.",
      table: {
        columns: ["On the map of Brazil", "What the book shows"],
        rows: [
          { cells: ["91 to 100 per cent urban", "Sao Paulo, Rio de Janeiro, Espirito Santo, Goias"], pyqExampleId: "9244b095-6e19-45c8-8f5f-a9ac29d2500c", noteAmber: "Board 2026 asked to mark Rio de Janeiro: a city on the south-eastern coast." },
          { cells: ["Amapa", "81 to 90 per cent urban; a small state in the extreme north, on the Atlantic coast at the mouth of the Amazon"], pyqExampleId: "3d9332dc-4513-4182-93b4-2ea4e97f5c0f", noteAmber: "Board 2020 and 2025 asked to mark the highly urbanised state in the North." },
          { cells: ["Least urbanised states (51 to 60 per cent)", "Para, Maranhao and Piaui, in the north and north-east"], pyqExampleId: "c6ad68d6-3814-49c6-aafa-1dd65a7c0c38", noteAmber: "The book's exercise names Para as least urbanised; board 2026 asked to mark the states with the lowest urban population." },
          { cells: ["Brasilia", "The capital, in the interior near the centre of the country"], pyqExampleId: "d471da66-12c3-45eb-9154-3e7e710460c4", noteAmber: "Board 2024 and 2025 asked to mark the capital." },
          { cells: ["Manaus", "A port at the confluence of the Negro and the Amazon, urbanised inside the Amazon basin"] },
        ],
      },
      pyqExampleId: "3d9332dc-4513-4182-93b4-2ea4e97f5c0f",
      selfCheckExample: {
        prompt: "Name three states of Brazil which, the book says, have more urban population than the states in the North.",
        steps: [
          "Urbanisation in Brazil is greater in the coastal and south-eastern states than in the interior.",
          "The book names Sao Paulo, Goias and Minas Gerais.",
        ],
        answer: "Sao Paulo, Goias and Minas Gerais.",
      },
      practiceSet: [
        { prompt: "About what percentage of Brazil's population lives in urban areas today?", answer: "About 86 per cent" },
        { prompt: "Which policy is the government of Brazil promoting to reduce regional imbalance?", answer: "The \"Go West\" policy" },
        { prompt: "In which part of Brazil did rapid urbanisation mainly happen?", answer: "The South and South-east" },
        { prompt: "Where does Manaus stand?", answer: "At the confluence of the Negro and the Amazon" },
      ],
      traps: [
        {
          title: "Developing, yet highly urbanised",
          body: "Brazil is a developing country, but it is **far more urbanised** than India (about 86% against 31.16%). Do not assume a developing country must be mostly rural.",
        },
        {
          title: "Amapa is urban, Para is not",
          body: "Both lie in the north, but on the book's map **Amapa** is in the 81 to 90 per cent band while **Para** is in the lowest band. The exercise answer for the least urbanised state is Para.",
        },
        {
          title: "Locate in words when you mark",
          body: "For a map question, mark the place and give the index. To learn it, fix each place by its neighbours: Rio de Janeiro on the south-eastern coast, Brasilia in the interior near the centre, Amapa at the mouth of the Amazon in the extreme north.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssyhs-brazil-trend",
      name: "Reading Brazil's urbanisation graph, 1960 to 2010",
      intuition:
        "Brazil's urban share climbs every decade, but each climb is a little smaller than the one before. Reading a graph is mostly finding these climbs.",
      definition:
        "The book's table, **Brazil: percentage of urban population (1960 to 2010)**:\n" +
        "- 1960: 47.1, 1970: 56.8, 1980: 66.0\n" +
        "- 1990: 74.6, 2000: 81.5, 2010: 84.6\n\n" +
        "**Reading it:**\n" +
        "- The data interval is **10 years** (one decade).\n" +
        "- The **least** urbanisation is in **1960**; the highest in **2010**.\n" +
        "- The rise in each decade: 9.7, 9.2, 8.6, 6.9, 3.1. Urbanisation was **fastest from 1960 to 1970** and **slowest from 2000 to 2010**.\n" +
        "- The urban share rises in every decade, but the **rate of increase falls** after 1970.\n\n" +
        "**Drawing it:** a **simple line graph** plots each year's value and joins the points; a **simple bar graph** draws one bar a year, of equal width and equally spaced, shaded alike. Both need a title, a scale on each axis (for example 1 cm = 10 per cent) and an index.",
      formula: {
        label: "Rise in one decade",
        latex: "\\text{Rise} = \\text{Value at the end of the decade} - \\text{Value at the start}",
      },
      authoredExample: {
        prompt: "Find the increase in Brazil's urban population from 1960 to 1970.",
        steps: [
          "Value in 1970 \\(= 56.8\\) per cent",
          "Value in 1960 \\(= 47.1\\) per cent",
          "Increase \\(= 56.8 - 47.1 = 9.7\\)",
        ],
        answer: "The urban population increased by 9.7 per cent from 1960 to 1970.",
      },
      selfCheckExample: {
        prompt: "By how much did Brazil's urban share grow over the whole period from 1960 to 2010?",
        steps: [
          "Value in 2010 \\(= 84.6\\) per cent; value in 1960 \\(= 47.1\\) per cent",
          "Growth \\(= 84.6 - 47.1 = 37.5\\)",
        ],
        answer: "37.5 per cent.",
      },
      practiceSet: [
        { prompt: "What is the interval of the data in Brazil's urban population table?", answer: "10 years" },
        { prompt: "Which year shows the least urbanisation in Brazil?", answer: "1960 (47.1 per cent)" },
        { prompt: "Find the increase in Brazil's urban population from 1990 to 2000.", answer: "\\(81.5 - 74.6 = 6.9\\) per cent" },
      ],
      pyqExampleId: "d895c71c-21f1-4b78-ba37-16e5d537d07d",
      traps: [
        {
          title: "Draw the graph that is asked",
          body: "The board asked a simple **bar** graph in 2022 and 2025 and a simple **line** graph in 2026 for the same data. A line graph drawn for a bar graph question loses the marks; so does a missing title, scale or index.",
        },
        {
          title: "A falling rate is not falling urbanisation",
          body: "Brazil's urban share rises in every decade. \"Which decade shows a decrease in the rate of urbanisation?\" asks for the decade with the **smallest rise**, not a decade when the share went down.",
        },
      ],
    },
  ],
};
