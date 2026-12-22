import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GWH_REGIONS_NOTE: SubtopicNote = {
  subtopicName: "World Regions and Population",
  title: "World Regions and Population",
  oneLineDefinition:
    "The great lines of latitude and the canals, straits and railways that carry world trade, the natural regions and how each is farmed, and how geographers measure and map the world's people.",
  whyItMatters:
    "Twelve questions in the bank: three on lines, routes and waterways, four on natural regions and farming, two on how a population is measured and three on where people crowd and where their numbers grow.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgwhre-routes",
      name: "Lines of latitude, canals, straits and long railways",
      intuition:
        "Most route questions give you two seas and ask for the passage between them. Picture the map once: where each sea sits, and which narrow gap or cut joins it to its neighbour. Then the passage names itself.",
      definition:
        "- The **Equator** (0°) crosses three continents: **South America**, **Africa** and **Asia** (through the islands of Indonesia). It does not touch Europe, North America or Australia.\n" +
        "- The **Tropic of Cancer** (about 23.5° N) crosses **North America**, **Africa** and **Asia**, and passes through India.\n" +
        "- The **Tropic of Capricorn** (about 23.5° S) crosses **South America**, **Africa** and **Australia**.\n" +
        "- A **canal** is dug by people; a **strait** is a natural narrow sea between two pieces of land.\n" +
        "- The **Trans-Siberian Railway** is the longest railway line in the world. It runs across Russia from **Moscow** and **St. Petersburg** in the west to **Vladivostok** on the Pacific coast.",
      table: {
        columns: ["Passage", "Kind", "Joins", "Where"],
        rows: [
          { cells: ["Suez Canal", "Canal (opened 1869)", "Mediterranean Sea and Red Sea", "Egypt"] },
          { cells: ["Panama Canal", "Canal (opened 1914)", "Atlantic Ocean and Pacific Ocean", "Panama"] },
          { cells: ["Strait of Malacca", "Strait", "Indian Ocean (Andaman Sea) and South China Sea", "Between the Malay Peninsula and Sumatra"] },
          { cells: ["Bosporus", "Strait", "Black Sea and Sea of Marmara", "Istanbul, Turkey"] },
          { cells: ["Strait of Gibraltar", "Strait", "Atlantic Ocean and Mediterranean Sea", "Between Spain and Morocco"] },
          { cells: ["Strait of Hormuz", "Strait", "Persian Gulf and Gulf of Oman", "Between Iran and Oman"] },
          { cells: ["Bab-el-Mandeb", "Strait", "Red Sea and Gulf of Aden", "Between Yemen and the Horn of Africa"] },
          { cells: ["Trans-Siberian Railway", "Railway", "Moscow and St. Petersburg with Vladivostok", "Russia"], pyqExampleId: "76819ca7-95d4-4122-8718-f7fde36cd181" },
        ],
      },
      pyqExampleId: "f839460b-f5bc-48cc-bcd9-233e6240bbbc",
      selfCheckExample: {
        prompt: "A tanker loads oil in the Persian Gulf and takes the shortest sea route to a port on the Mediterranean Sea. Name the three passages it uses, in order.",
        steps: [
          "It leaves the Persian Gulf for the Gulf of Oman through the Strait of Hormuz.",
          "It goes round Arabia into the Gulf of Aden and enters the Red Sea through the Bab-el-Mandeb.",
          "It crosses from the Red Sea into the Mediterranean through the Suez Canal.",
        ],
        answer: "The Strait of Hormuz, then the Bab-el-Mandeb, then the Suez Canal.",
      },
      practiceSet: [
        { prompt: "Which canal joins the Atlantic Ocean and the Pacific Ocean?", answer: "The Panama Canal" },
        { prompt: "Which strait separates Spain from Morocco?", answer: "The Strait of Gibraltar" },
        { prompt: "Name the three continents crossed by the Tropic of Capricorn.", answer: "South America, Africa and Australia" },
        { prompt: "Which strait joins the Black Sea to the Sea of Marmara?", answer: "The Bosporus" },
        { prompt: "Which line of latitude passes through India: the Equator or the Tropic of Cancer?", answer: "The Tropic of Cancer" },
        { prompt: "Which strait lies between the Malay Peninsula and Sumatra?", answer: "The Strait of Malacca" },
      ],
      traps: [
        {
          title: "Suez and Panama join different waters",
          body: "The **Suez Canal** joins the Mediterranean Sea to the Red Sea. The **Panama Canal** joins the Atlantic Ocean to the Pacific Ocean. A question naming the Red Sea always wants Suez.",
        },
        {
          title: "The Bosporus is not the Mediterranean gateway",
          body: "The **Bosporus** links the Black Sea with the Sea of Marmara. The Atlantic enters the Mediterranean through the **Strait of Gibraltar**.",
        },
        {
          title: "The Equator misses India and Europe",
          body: "The Equator crosses only **South America, Africa and Asia** (through Indonesia). It passes far south of India; the line through India is the **Tropic of Cancer**.",
        },
        {
          title: "Moscow is the western end, not the eastern",
          body: "The Trans-Siberian Railway starts in the west at **Moscow** and St. Petersburg and ends in the east at **Vladivostok**, on the Pacific coast.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgwhre-belts",
      name: "Natural regions and how they are farmed",
      intuition:
        "Climate decides what grows, and what grows decides how people farm. Learn each natural region as one line: where it is, what plants it carries and what people grow or take from it.",
      definition:
        "- Going from the Equator towards the Poles, the forests change from **evergreen hardwoods** (rainforest) to **conifers** (taiga) and then to **no trees at all** (tundra).\n" +
        "- The **Amazon Basin** holds the largest tropical rainforest on Earth and about **10%** of the world's known species.\n" +
        "- **Intensive farming** puts much labour and many inputs on a small plot to get a **high output per hectare** (rice in the Ganga delta). **Extensive farming** spreads few inputs over a large area, so output per hectare is low even when the total harvest is huge (wheat on the Prairies).\n" +
        "- **Shifting cultivation** (clear a forest patch, farm it, move on) has local names: **jhum** in North-east India, **milpa** in Mexico and Central America, **ladang** in Malaysia and Indonesia, **roca** in Brazil.\n" +
        "- **Manila hemp** (abaca) is a fibre from the leaf stalks of a banana relative. It comes from the **Philippines**, named after Manila, its capital.",
      table: {
        columns: ["Natural region", "Where", "Plants", "Farming or use"],
        rows: [
          { cells: ["Equatorial rainforest", "Amazon Basin, Congo Basin, Indonesia", "Tall evergreen hardwoods such as mahogany and ebony", "Shifting cultivation; rubber and cocoa plantations"], pyqExampleId: "938cf06f-dc06-479f-8c95-4d645a444d7a" },
          { cells: ["Tropical grassland (savanna)", "East Africa, the Campos of Brazil, the Llanos of Venezuela", "Tall grass with scattered trees", "Herding of cattle"] },
          { cells: ["Hot desert", "Sahara, Kalahari, Arabia, Thar", "Thorny scrub; date palms at oases", "Farming only at oases and along rivers"] },
          { cells: ["Mediterranean", "Lands around the Mediterranean Sea, California, central Chile", "Evergreen shrubs", "Citrus fruit, grapes and olives"] },
          { cells: ["Temperate grassland", "Prairies, Steppes, Pampas, Downs, Veld", "Short grass, almost no trees", "Extensive wheat farming with machines"], pyqExampleId: "c5ba3bd1-8d63-45d0-a4f9-cc834aed5042" },
          { cells: ["Taiga", "Northern Eurasia and Canada", "Conifers: pine, spruce, fir, larch", "Softwood for timber and paper pulp"] },
          { cells: ["Tundra", "Coasts of the Arctic Ocean", "Mosses and lichens, no trees", "Reindeer herding, fishing and hunting"] },
        ],
      },
      pyqExampleId: "e1dc4ddc-eb4c-40e3-9bcd-6728c23885c6",
      selfCheckExample: {
        prompt: "On the Pampas of Argentina, one family runs a 2,000 hectare wheat farm with tractors and combine harvesters. Name the natural region and say whether this farming is intensive or extensive.",
        steps: [
          "The Pampas is the temperate grassland of South America.",
          "Few workers and inputs are spread over a very large area, so output per hectare is low.",
        ],
        answer: "Temperate grassland; the farming is extensive.",
      },
      practiceSet: [
        { prompt: "In which natural region do the Prairies and the Steppes lie?", answer: "Temperate grassland" },
        { prompt: "Which treeless region of mosses and lichens lies along the Arctic Ocean?", answer: "The tundra" },
        { prompt: "What is shifting cultivation called in North-east India?", answer: "Jhum" },
        { prompt: "Which natural region grows citrus fruit, grapes and olives?", answer: "The Mediterranean region" },
        { prompt: "The Congo Basin belongs to which natural region?", answer: "The equatorial rainforest" },
      ],
      traps: [
        {
          title: "Taiga is forest, tundra is not",
          body: "The **taiga** is the coniferous forest belt. North of it, the **tundra** is too cold for trees and carries only mosses and lichens.",
        },
        {
          title: "Steppes and Prairies are grasslands",
          body: "The Steppes, Prairies and Pampas are **temperate grasslands**, almost without trees. Do not place them in the forest belts.",
        },
        {
          title: "Intensive does not mean more machines",
          body: "Intensive farming is defined by **output per unit of land**. The big extensive wheat farms of the Prairies use more machines than the small intensive rice plots of Asia.",
        },
        {
          title: "Manila hemp is not a hemp plant",
          body: "Manila hemp, or abaca, comes from a **banana relative**, not from the hemp plant, and its home is the **Philippines**, not Malaysia or Indonesia.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbgwhre-measures",
      name: "Measuring a population",
      intuition:
        "Geographers compare places of very different sizes, so they never use raw totals. They divide: people by area for density, and births or deaths by the whole population for the rates, counted per thousand people.",
      definition:
        "- **Population density** = population ÷ area, in persons per sq km.\n" +
        "- **Crude birth rate (CBR)** = live births in a year for every **1,000** people in the population.\n" +
        "- **Crude death rate (CDR)** = deaths in a year for every 1,000 people.\n" +
        "- **Natural growth rate** = CBR − CDR. It is per 1,000, so divide by 10 to get a percentage. It leaves out migration.\n" +
        "- **Median age** is the age that splits the people into two equal halves: half are younger, half older. A low median age means a **young** population. **Niger** had the lowest median age in the world in 2024, about 15 years (UN estimate).\n" +
        "- **Sex ratio** in India is counted as the number of females per 1,000 males.",
      formula: {
        label: "Density, birth rate and natural growth",
        latex:
          "\\text{Density} = \\dfrac{\\text{Population}}{\\text{Area}} \\qquad \\text{CBR} = \\dfrac{\\text{Live births in a year}}{\\text{Mid-year population}} \\times 1000 \\qquad \\text{Natural growth} = \\text{CBR}-\\text{CDR}",
        symbols: [
          { symbol: "CBR", meaning: "crude birth rate, live births per 1,000 people a year" },
          { symbol: "CDR", meaning: "crude death rate, deaths per 1,000 people a year" },
        ],
      },
      authoredExample: {
        prompt: "A district has 18 lakh people living on 1,200 sq km. In one year it records 27,000 live births and 9,000 deaths. Find its density, its crude birth rate and its natural growth rate as a percentage.",
        steps: [
          "Density: 18,00,000 ÷ 1,200 = 1,500 persons per sq km.",
          "CBR: 27,000 ÷ 18,00,000 × 1,000 = 15 per 1,000.",
          "CDR: 9,000 ÷ 18,00,000 × 1,000 = 5 per 1,000.",
          "Natural growth: 15 − 5 = 10 per 1,000, which is 10 ÷ 10 = 1%.",
        ],
        answer: "1,500 persons per sq km; CBR 15 per 1,000; natural growth 1% a year.",
      },
      pyqExampleId: "4f681d5e-7840-4137-bd3c-3da913839f52",
      selfCheckExample: {
        prompt: "A town of 4,00,000 people has 10,000 live births and 3,200 deaths in a year. Find its crude birth rate, crude death rate and natural growth rate as a percentage.",
        steps: [
          "CBR: 10,000 ÷ 4,00,000 × 1,000 = 25 per 1,000.",
          "CDR: 3,200 ÷ 4,00,000 × 1,000 = 8 per 1,000.",
          "Natural growth: 25 − 8 = 17 per 1,000, which is 1.7%.",
        ],
        answer: "CBR 25, CDR 8, natural growth 1.7% a year.",
      },
      practiceSet: [
        { prompt: "A state has 6 crore people on 2,00,000 sq km. What is its population density?", answer: "300 persons per sq km", method: "6,00,00,000 ÷ 2,00,000" },
        { prompt: "A city of 50 lakh people records 1,10,000 live births in a year. What is its crude birth rate?", answer: "22 per 1,000", method: "1,10,000 ÷ 50,00,000 × 1,000" },
        { prompt: "A country has a crude birth rate of 30 and a crude death rate of 12. What is its natural growth rate as a percentage?", answer: "1.8%", method: "30 − 12 = 18 per 1,000, divided by 10" },
        { prompt: "In a country with a median age of 20 years, what share of the people is younger than 20?", answer: "Half" },
        { prompt: "How is sex ratio counted in India?", answer: "Females per 1,000 males" },
      ],
      traps: [
        {
          title: "Birth rate is per thousand, not per hundred",
          body: "The crude birth rate counts live births for every **1,000** people in a year. An option that says per hundred, or a percentage, is a different measure.",
        },
        {
          title: "Divide by everyone, not only by women",
          body: "The **crude** rate divides births by the **whole** population, men and children included. That is why it is called crude.",
        },
        {
          title: "Natural growth leaves out migration",
          body: "CBR minus CDR gives only **natural** growth. A city can grow much faster than that because people move into it.",
        },
        {
          title: "A low median age means a young country",
          body: "The country with the **lowest** median age is the **youngest**. Do not read a small median age as an old or shrinking population.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgwhre-crowds",
      name: "Where people crowd and where numbers grow",
      intuition:
        "People gather where farming is easy: flat land, fertile soil, a river and a kind climate. They stay away from land that is too cold, too dry, too high or too thickly forested. Check each option against those four and the answer usually stands alone.",
      definition:
        "- The densest belts are **river plains and deltas** with fertile soil and a farming climate: the Ganga plain, the plains of eastern China and the Nile valley.\n" +
        "- The emptiest lands are **too cold** (the Arctic, Siberia, northern Canada), **too dry** (the Sahara, inner Australia) or **too thickly forested and humid** (the Amazon).\n" +
        "- **Asia** holds about three in every five people on Earth.\n" +
        "- **India** passed China as the most populous country in **2023** (UN estimate).\n" +
        "- The UN's **World Population Prospects 2019** projected that more than half of the world's growth up to 2050 would come from **sub-Saharan Africa**, whose population was expected to roughly double. Most of the youngest countries by median age are also in sub-Saharan Africa.",
      table: {
        columns: ["Region", "Density", "Main reason"],
        rows: [
          { cells: ["Ganga plain, India", "Very high", "Flat alluvial soil, perennial rivers, monsoon farming"] },
          { cells: ["Plains of eastern China", "Very high", "River plains of the Yangtze and the Huang He, rice farming"] },
          { cells: ["Java, Indonesia", "Very high", "Fertile volcanic soil"] },
          { cells: ["Nile valley and delta, Egypt", "Very high along the river", "The only water in a desert; the land beyond is nearly empty"] },
          { cells: ["Western Europe", "High", "Industry, large cities and a mild climate"] },
          { cells: ["Amazon rainforest", "Low", "Dense forest, heat and humidity"] },
          { cells: ["Sahara Desert", "Very low", "Too dry to farm"] },
          { cells: ["Arctic tundra of Canada and Siberia", "Very low", "Too cold, with frozen ground"] },
        ],
      },
      pyqExampleId: "39e3176b-e1da-4fde-8e60-66516ffa7f5f",
      selfCheckExample: {
        prompt: "Of the Nile delta in Egypt, inner Australia and northern Siberia, which would you expect to be the most densely populated, and why are the other two nearly empty?",
        steps: [
          "The Nile delta has river water and fertile silt in a desert, so people crowd on it.",
          "Inner Australia is too dry, and northern Siberia is too cold, for easy farming.",
        ],
        answer: "The Nile delta; inner Australia is too dry and northern Siberia too cold.",
      },
      practiceSet: [
        { prompt: "Which continent holds about three in every five people on Earth?", answer: "Asia" },
        { prompt: "In which year did India pass China as the most populous country, by the UN estimate?", answer: "2023" },
        { prompt: "What makes the island of Java so densely populated?", answer: "Its fertile volcanic soil" },
        { prompt: "Why is the Amazon rainforest thinly populated?", answer: "Its dense forest, heat and humidity make settling and farming hard" },
        { prompt: "Which two river plains of eastern China carry very dense populations?", answer: "The plains of the Yangtze and the Huang He" },
      ],
      traps: [
        {
          title: "Rich in species is not rich in people",
          body: "The Amazon Basin holds about a tenth of the world's known species, yet it is **thinly populated**. Biodiversity and population density are different questions.",
        },
        {
          title: "India passed China in 2023",
          body: "By the UN estimate, **India** passed China as the most populous country in **2023**. A question set after that year wants India.",
        },
        {
          title: "Asia has the most people, Africa adds the most",
          body: "Asia holds the largest share of the world's people, but the UN's 2019 projection put **sub-Saharan Africa** as the source of more than half of the growth to 2050.",
        },
        {
          title: "Desert does not always mean empty",
          body: "Egypt is mostly desert, yet the **Nile valley and delta** are among the most crowded lands on Earth. Look for the river before ruling a dry country out.",
        },
      ],
    },
  ],
};
