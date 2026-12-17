import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_TT_ECONOMY_NOTE: SubtopicNote = {
  subtopicName: "Tourism and the Economy",
  title: "Tourism and the Economy: Reading the Tourist and GDP Graphs of India and Brazil",
  oneLineDefinition:
    "India now receives more international tourists than Brazil and more of its people work in tourism, yet tourism's share of India's GDP is smaller, because India's population and GDP are both larger.",
  whyItMatters:
    "Sixteen questions, thirteen of them from the 2026 board papers, which printed the book's two graphs with reading questions: a line graph of international tourists in India and Brazil (1995 to 2015) and a bar graph of tourism's share of population and GDP (2016). The 2026 paper also asked whether tourism is an invisible trade. The rest are the book's exercise.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssytt-tourist-numbers",
      name: "Number of international tourists, 1995 to 2015",
      intuition:
        "Two lines start together in 1995. Brazil's jumps early and then stays almost flat; India's climbs steadily and shoots up after 2010.",
      definition:
        "Figure 9.1 of the book is a **line graph** (two lines on the same axes) of the **number of international tourists**, in lakhs, in Brazil and India from **1995 to 2015**.\n\n" +
        "- In **1995** both countries had about the same number (a little over 20 lakh).\n" +
        "- Brazil's number rose sharply by **2000** and then stayed nearly level up to 2010, rising a little by 2015. So in 2000 **Brazil** attracted more tourists.\n" +
        "- The number of international tourists in **India is constantly growing**, and the increase appears **more after 2010**; this increase is **consistent**. India passed Brazil around 2010.\n" +
        "- By **2015** India received far more international tourists than Brazil.",
      table: {
        columns: ["Year", "Brazil (about, lakh)", "India (about, lakh)"],
        rows: [
          { cells: ["1995", "22", "22"], pyqExampleId: "117fdadc-9074-4b34-bfff-2b34e082ab5c", noteAmber: "Board 2026 asked India's number in 1995." },
          { cells: ["2000", "53", "27"], pyqExampleId: "3c4edcb1-731c-4f6d-8bed-b71a3f982aa0", noteAmber: "Board 2026 asked which country attracted more tourists in 2000: Brazil." },
          { cells: ["2005", "54", "41"] },
          { cells: ["2010", "53", "58"], pyqExampleId: "abd307e0-05c2-41c9-a5c7-d6133758a607", noteAmber: "Board 2026 asked when India's number rose above Brazil's." },
          { cells: ["2015", "64", "133"] },
        ],
        caption: "Values read from the book's figure 9.1; read the graph printed in your paper.",
      },
      pyqExampleId: "3c4edcb1-731c-4f6d-8bed-b71a3f982aa0",
      selfCheckExample: {
        prompt: "From the line graph, about how many more international tourists did India receive than Brazil in 2015?",
        steps: [
          "India in 2015: about 133 lakh. Brazil in 2015: about 64 lakh.",
          "Difference \\(\\approx 133 - 64 = 69\\) lakh.",
        ],
        answer: "About 69 lakh more.",
      },
      practiceSet: [
        { prompt: "What type of graph is figure 9.1?", answer: "A line graph (two lines, one for each country)" },
        { prompt: "After which year does the increase in international tourists to India appear more?", answer: "After 2010" },
        { prompt: "In which period did the number of tourists in Brazil rise sharply?", answer: "Between 1995 and 2000" },
      ],
      traps: [
        {
          title: "Old tourism, new growth",
          body: "\"The development of tourism in India has begun recently\" is **wrong**. India's heritage has long given it tourism; what is recent is the faster rise in international tourists after 2010.",
        },
        {
          title: "Read the year asked",
          body: "In 2000 Brazil was ahead; in 2015 India was far ahead. Read the point exactly above the year in the question before you answer which country had more.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssytt-tourism-gdp",
      name: "Tourism and the economy, 2016",
      intuition:
        "A country with a huge population and a huge GDP can have many people in tourism and still find tourism a small slice of its income.",
      definition:
        "Figure 9.2 of the book, **Tourism and economy (2016)**, is a **bar graph** with two bars for each country: the **percentage of population engaged in tourism** and the **contribution of tourism to GDP**.\n\n" +
        "- **Brazil:** population engaged about 8%, contribution to GDP about 9.5%.\n" +
        "- **India:** population engaged about 9.3%, contribution to GDP about 8.5%.\n" +
        "- **Brazil's** tourism has the larger share in GDP. **India** has the larger share of population engaged in tourism but contributes less to GDP.\n\n" +
        "**The book's explanation:** this depends on the size of the population and the size of the GDP. India's population is more than Brazil's, and so is its GDP. Therefore tourism's contribution to India's GDP **appears less** than Brazil's, and its population engagement **seems higher**.",
      table: {
        columns: ["2016", "Brazil", "India"],
        rows: [
          { cells: ["Population engaged in tourism", "About 8%", "About 9.3%"], pyqExampleId: "ce6caaf8-c69d-457b-b5b4-5d020506d04d", noteAmber: "Board 2026 asked the percentage for India and the difference between the countries." },
          { cells: ["Contribution of tourism to GDP", "About 9.5%", "About 8.5%"], pyqExampleId: "62c59ef4-ad61-4e6d-a559-8ebee96ea55d", noteAmber: "Board 2026 asked which country's tourism has the larger share in GDP: Brazil." },
        ],
        caption: "Values read from the book's figure 9.2; read the graph printed in your paper.",
      },
      pyqExampleId: "62c59ef4-ad61-4e6d-a559-8ebee96ea55d",
      selfCheckExample: {
        prompt: "Which country has a larger population engaged in tourism but a smaller contribution of tourism to GDP? Give the book's reason.",
        steps: [
          "India's population bar is taller than Brazil's, but its GDP bar is shorter.",
          "India's population and GDP are both larger than Brazil's, so tourism's share of GDP appears less and its share of population seems higher.",
        ],
        answer: "India, because its population and GDP are both larger than Brazil's.",
      },
      practiceSet: [
        { prompt: "What type of graph is figure 9.2?", answer: "A bar graph (two bars for each country)" },
        { prompt: "What does figure 9.2 show?", answer: "The percentage of population engaged in tourism and the contribution of tourism to GDP of Brazil and India in 2016" },
        { prompt: "In which country is the percentage of population engaged in tourism higher?", answer: "India" },
      ],
      traps: [
        {
          title: "More tourists does not mean more GDP share",
          body: "India had more international tourists in 2015, yet tourism's share of its GDP is **less** than Brazil's. Explain with the size of the population and GDP, in the book's words.",
        },
        {
          title: "Match the bar to its index",
          body: "Each country has two bars. Check the index before reading: one bar is population engaged, the other is contribution to GDP.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssytt-invisible-trade",
      name: "Tourism as an invisible trade",
      intuition:
        "When a tourist from abroad pays for a hotel in India, India earns money, but no goods leave the country. Trade you cannot see is invisible trade.",
      definition:
        "- Tourism is an **important economic activity** in several regions of Brazil, and India receives a growing number of international tourists.\n" +
        "- In tourism the country sells **services** (travel, stay, food, sightseeing) to visitors from abroad and earns from them, but **no goods are exported**.\n" +
        "- Because the earning is real but no goods cross the border, **tourism is called an invisible trade**.",
      table: {
        columns: ["Statement", "Right or wrong"],
        rows: [
          { cells: ["Tourism is an invisible trade", "Right: it earns from services, not goods"], pyqExampleId: "c1cfe6d3-4538-4736-ad5d-5eb6468bbe94", noteAmber: "Board 2026 asked this right or wrong." },
          { cells: ["Tourism is an important economic activity in several regions of Brazil", "Right"] },
        ],
      },
      pyqExampleId: "c1cfe6d3-4538-4736-ad5d-5eb6468bbe94",
      selfCheckExample: {
        prompt: "A foreign tourist pays an Indian hotel and a guide. Does any goods trade take place? What kind of trade is it?",
        steps: [
          "The tourist pays for services; no goods leave India.",
          "Earning from services without exporting goods is invisible trade.",
        ],
        answer: "No goods are traded; it is invisible trade.",
      },
      practiceSet: [
        { prompt: "What does a country sell to tourists: goods or services?", answer: "Services such as travel, stay, food and sightseeing" },
      ],
      traps: [
        {
          title: "Right, with the reason",
          body: "For \"Tourism is an invisible trade\", write **Right** and the reason: the country earns from services sold to tourists, but no goods are exported.",
        },
      ],
    },
  ],
};
