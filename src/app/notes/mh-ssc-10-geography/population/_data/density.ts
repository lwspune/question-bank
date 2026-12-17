import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_PO_DENSITY_NOTE: SubtopicNote = {
  subtopicName: "Distribution and Density of Population",
  title: "Distribution and Density of Population: Where People Live in India and Brazil",
  oneLineDefinition:
    "India packs about 121 crore people at 382 per sq. km, crowded in the northern plains and big cities; Brazil has about 19 crore at about 23 per sq. km, most of them within 300 km of the eastern coast.",
  whyItMatters:
    "Twenty-nine questions, fifteen of them from board papers: reading the book's population density map of India (2024), marking a high-density southern state or Himachal Pradesh (2022 and 2026), the factor that decides distribution (2024), the factors affecting India's distribution as a long answer (2024), Brazil's rank and continent (2024 and 2025), reasons on Brazil's eastern coast (2020), land per person (2025) and India's high density (2026), and a right or wrong on western Brazil (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssypo-india-distribution",
      name: "India's population and what spreads it unevenly",
      intuition:
        "People settle where life is easy: flat land, good soil and water to farm, and later jobs in industry and trade. Where life is hard, in mountains, deserts and thick forests, few people stay.",
      definition:
        "- India's population is around **121 crores** according to **Census 2011**. India is the **second most populous** country in the world.\n" +
        "- India occupies only **2.41 per cent** of the land area of the world but supports **17.5 per cent** of the world's population.\n" +
        "- India's average **population density** is **382 persons per sq. km** (Census 2011).\n\n" +
        "In India, population is **very unevenly distributed**. **Physiography and climate** play an important role:\n" +
        "- **Dense:** because of **fertile land, plain land and availability of water**, settlements have been established for many centuries. **Farming, industries and trade** concentrated people in a few places, for example the **northern plains**, Delhi, Kolkata, Mumbai, Pune, Bengaluru and Chennai.\n" +
        "- **Sparse:** in **mountainous hilly regions, dry desert areas and dense forest areas**, because of **inaccessibility, absence of facilities and tough life**.",
      table: {
        columns: ["Factor", "Favourable or unfavourable", "Example from the book"],
        rows: [
          { cells: ["Plain land (physiography)", "Favourable", "The northern plains"], pyqExampleId: "42d3f920-8926-4de0-ae9c-e2b520ef35fd", noteAmber: "Board 2024 asked which factor affects distribution (physiographic)." },
          { cells: ["Fertile land and water", "Favourable", "Settlements established for many centuries"] },
          { cells: ["Industries and trade", "Favourable", "Delhi, Kolkata, Mumbai, Pune, Bengaluru, Chennai"] },
          { cells: ["Mountainous, hilly land", "Unfavourable", "Inaccessible, few facilities, tough life"] },
          { cells: ["Dry desert", "Unfavourable", "Sparse density"] },
          { cells: ["Dense forest", "Unfavourable", "Sparse density"] },
        ],
      },
      pyqExampleId: "42d3f920-8926-4de0-ae9c-e2b520ef35fd",
      selfCheckExample: {
        prompt: "Why is population density high in the Ganga plains?",
        steps: [
          "The plains have fertile land, plain land and water, so settlements have been established there for many centuries.",
          "Farming, industries and trade then concentrated even more people there.",
        ],
        answer: "Because fertile, level land and plenty of water drew settlements for centuries, and farming, industries and trade concentrated people there.",
      },
      practiceSet: [
        { prompt: "What share of the world's land area does India occupy?", answer: "Only 2.41 per cent" },
        { prompt: "What share of the world's population does India support?", answer: "17.5 per cent" },
        { prompt: "Give three reasons why density is sparse in mountainous and desert areas.", answer: "Inaccessibility, absence of facilities and tough life" },
        { prompt: "Classify as favourable or unfavourable for population: cultivable land, lack of roads.", answer: "Cultivable land is favourable; lack of roads is unfavourable" },
      ],
      traps: [
        {
          title: "Physiography decides where; sex ratio describes who",
          body: "Physiography and climate decide **where** people live. Sex ratio, literacy and life expectancy describe the **composition** of a population, not its distribution.",
        },
        {
          title: "North-west India is sparse, not dense",
          body: "The northern **plains** are dense; the dry **north-western** desert is sparse. \"The north-western part of India is densely populated\" is **Wrong**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypo-india-map",
      name: "Reading India's population maps",
      intuition:
        "A dot map counts people, a shaded map compares crowding. One tells you how many live in a state, the other how tightly they are packed.",
      definition:
        "The book shows India's population (2011) on two maps:\n" +
        "- **Distribution map:** a **dot map**, in which **one dot = 2 lakh people**. Dots crowd thickly over the northern plains and thin out in the mountains and the desert.\n" +
        "- **Density map:** states shaded by the number of **people per sq. km**, in **four classes**: **less than 100**, **101 to 250**, **251 to 500** and **more than 500**.\n\n" +
        "On the density map, the states of the **northern plains** (Uttar Pradesh, Bihar, West Bengal) and **Kerala** and **Tamil Nadu** in the south are in the **more than 500** class; **Madhya Pradesh** is in **101 to 250**; hilly states such as **Jammu and Kashmir, Arunachal Pradesh** and **Mizoram** are in the **less than 100** class.",
      table: {
        columns: ["Density class (per sq. km)", "Examples on the book's map"],
        rows: [
          { cells: ["More than 500", "Uttar Pradesh, Bihar, West Bengal; Kerala and Tamil Nadu in the south"], pyqExampleId: "165d3aaf-2ec4-4b5d-b4a7-8139d9608773", noteAmber: "Board 2024 asked for two southern states above 500." },
          { cells: ["251 to 500", "Maharashtra, Gujarat, Karnataka"] },
          { cells: ["101 to 250", "Madhya Pradesh"], pyqExampleId: "58af7e35-6437-4f08-b984-07dac7669213", noteAmber: "Board 2024 asked the density of Madhya Pradesh." },
          { cells: ["Less than 100", "Jammu and Kashmir, Arunachal Pradesh, Mizoram"], pyqExampleId: "f6e136be-6ba0-4a31-877b-117381abe37e", noteAmber: "Board 2024 asked the density of Mizoram." },
        ],
      },
      pyqExampleId: "9bc135a0-628e-4e75-8005-c2a80db09fae",
      selfCheckExample: {
        prompt: "On a dot map where one dot stands for 2 lakh people, a state shows 30 dots. About how many people live there?",
        steps: [
          "Population = number of dots × value of one dot.",
          "30 × 2 lakh = 60 lakh.",
        ],
        answer: "About 60 lakh people.",
      },
      practiceSet: [
        { prompt: "What does one dot stand for on the book's population distribution map of India?", answer: "2 lakh people" },
        { prompt: "In which density class is Kerala on the book's map?", answer: "More than 500 people per sq. km" },
        { prompt: "Name the four density classes used on the book's map of India.", answer: "Less than 100, 101 to 250, 251 to 500 and more than 500 people per sq. km" },
      ],
      traps: [
        {
          title: "Say what a map shows in full",
          body: "\"What does the map show?\" wants the subject, the place and the year: the **population density of India (2011)**, in people per sq. km. \"It shows India\" earns nothing.",
        },
        {
          title: "Dot map counts, density map compares",
          body: "A crowded dot map shows **how many** people; the density map shows **how many per sq. km**. A big state can have many dots and still a modest density.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypo-brazil",
      name: "Brazil's population and its distribution",
      intuition:
        "Brazil's people hug the Atlantic coast, where farming and industry grew. Inland, the hot, wet, thick Amazon forest keeps people out.",
      definition:
        "- Brazil is the **most populated country** in the **South American** continent.\n" +
        "- With around **19 crores** (Census 2010), it **ranks 5th in the world**, and it is also **5th in area**.\n" +
        "- Brazil occupies **5.6 %** of the world's land and has **2.78 %** of the world's population, so its density is around **23 persons per sq. km**.\n\n" +
        "Distribution is **very uneven**:\n" +
        "- The **majority** of Brazilians are concentrated **within 300 kilometres of the eastern coastal plain**, where **agriculture and industries** have flourished; higher density is found here.\n" +
        "- The interior **Amazon Basin** is **very sparsely populated**: **unfavourable climate, heavy rainfall, inaccessibility and dense forests** are barriers to settlement, so settlements occur only in a few places.\n" +
        "- The **central and western** part is **less populated**; density in the **highlands** is **moderate**.\n\n" +
        "The book's density map of Brazil (2010) uses five classes: less than 50, 51 to 100, 101 to 150, 151 to 300 and more than 300 per sq. km; its dot map uses one dot = 2,00,000 people.",
      table: {
        columns: ["Point", "Fact from the book"],
        rows: [
          { cells: ["Continent", "Most populated country of South America"] },
          { cells: ["Population (2010)", "Around 19 crores"] },
          { cells: ["World rank", "5th in population and 5th in area"], pyqExampleId: "b98f15a2-4313-4a11-b3ca-0e3fc4db9616", noteAmber: "Board 2025 asked Brazil's rank in population." },
          { cells: ["Share of world land and people", "5.6 % of land, 2.78 % of people"] },
          { cells: ["Density", "Around 23 persons per sq. km"] },
          { cells: ["Dense region", "Within 300 km of the eastern coastal plain"] },
          { cells: ["Sparse region", "Interior Amazon Basin; central and western Brazil"], pyqExampleId: "a627ebd4-47a4-4d85-ab70-88c6cdde9566", noteAmber: "Board 2026 asked if the western part is densely populated (Wrong)." },
        ],
      },
      pyqExampleId: "b98f15a2-4313-4a11-b3ca-0e3fc4db9616",
      selfCheckExample: {
        prompt: "Why is the density of population sparse in the Amazon basin?",
        steps: [
          "The book names four barriers to settlement in the Amazon interior.",
          "Unfavourable climate, heavy rainfall, inaccessibility and dense forests.",
        ],
        answer: "Because unfavourable climate, heavy rainfall, inaccessibility and dense forests are barriers to human settlement, so settlements occur in only a few places.",
      },
      practiceSet: [
        { prompt: "Within how many kilometres of the eastern coastal plain do most Brazilians live?", answer: "300 kilometres" },
        { prompt: "What is the average density of population in Brazil?", answer: "Around 23 persons per sq. km" },
        { prompt: "How is the density of population in the highlands of Brazil described?", answer: "Moderate" },
      ],
      traps: [
        {
          title: "East is crowded, west is empty",
          body: "Brazil's people cluster on the **eastern** coastal plain. \"The western part of Brazil is densely populated\" is **Wrong**: the central and western part is less populated.",
        },
        {
          title: "Fifth twice",
          body: "Brazil is **5th** in the world in **population** and also **5th** in **area**. India is **second** in population.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssypo-density-calc",
      name: "Working out and comparing density",
      intuition:
        "Density is sharing land among people. Put many people on a small piece of land and each gets very little; spread a few people over a huge land and each gets a lot.",
      definition:
        "**Density of population** is the number of people living in **one square kilometre** of area.\n\n" +
        "- India: **2.41 %** of the world's land for **17.5 %** of its people, so density is high: **382** per sq. km.\n" +
        "- Brazil: **5.6 %** of the world's land for only **2.78 %** of its people, so density is very low: about **23** per sq. km.\n" +
        "- Low density means **more land per person**. That is why per capita land availability is more in Brazil than in India.",
      formula: {
        label: "Density of population",
        latex: "\\(\\text{Density} = \\dfrac{\\text{Total population}}{\\text{Area in sq. km}}\\)",
        symbols: [
          { symbol: "\\(\\text{Density}\\)", meaning: "persons per square kilometre" },
        ],
      },
      authoredExample: {
        prompt: "A district has a population of 6 lakh on an area of 2,000 sq. km. Find its density and say whether it is above or below India's average of 382.",
        steps: [
          "Given: population = 6,00,000; area = 2,000 sq. km.",
          "\\(\\text{Density} = \\dfrac{600000}{2000}\\)",
          "\\(= 300\\) persons per sq. km",
          "300 is less than 382.",
        ],
        answer: "300 persons per sq. km, below India's average density.",
      },
      pyqExampleId: "13ad2380-29c0-4a02-b372-74e6408ed4cb",
      selfCheckExample: {
        prompt: "A square of 1 sq. km shows 12 people and another square of 1 sq. km shows 4 people. Classify the two squares.",
        steps: [
          "Each square is 1 sq. km, so the count of people is the density.",
          "12 per sq. km is denser than 4 per sq. km, three times as dense.",
        ],
        answer: "The first square (12 per sq. km) is densely populated; the second (4 per sq. km) is sparsely populated.",
      },
      practiceSet: [
        { prompt: "A town has 50,000 people on 25 sq. km. Find its density.", answer: "2,000 persons per sq. km", method: "50000 ÷ 25 = 2000" },
        { prompt: "Which country has more land per person, India or Brazil? Give the reason in one line.", answer: "Brazil, because its density is only about 23 per sq. km against India's 382" },
        { prompt: "A region of 400 sq. km has 1,60,000 people. Is it denser than India's average?", answer: "Yes; its density is 400 per sq. km, above 382", method: "160000 ÷ 400 = 400" },
      ],
      traps: [
        {
          title: "Divide people by area, not area by people",
          body: "\\(\\text{Density} = \\dfrac{\\text{population}}{\\text{area}}\\). Dividing the other way gives land per person, a different quantity.",
        },
        {
          title: "Use both shares in the reason",
          body: "For Brazil's low density, quote **both** shares: **5.6 %** of the world's land but only **2.78 %** of its people. One share alone does not explain density.",
        },
      ],
    },
  ],
};
