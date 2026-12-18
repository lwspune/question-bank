import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_PO_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Population Growth and Composition",
  title: "Population Growth and Composition: Size, Growth Rate and the Age and Sex Pyramid",
  oneLineDefinition:
    "Population is a resource; India is second in the world and still growing though its growth rate is falling, while Brazil's growth has slowed sharply and its population is getting older.",
  whyItMatters:
    "Eight questions, seven of them from board papers: India's rank by population (2020), five items reading the age and sex pyramid of India (2020), the proportion of youth in India (2025), and why population is an important resource (2026). Know how to read a pyramid: age groups on one axis, percentage of males and females on the other.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssypo-size-growth",
      name: "Population as a resource, and how fast it grows",
      intuition:
        "People are what turn land, water and minerals into a living for a country, but what they can do depends on their health, schooling and skills. How fast their numbers grow decides how much a country must plan for.",
      definition:
        "**Population is an important resource** of any country. The **qualitative aspects** of a population are important for a nation's **economic and social progress**.\n\n" +
        "**Size:** India's population is around **121 crores** (Census 2011), the **second** most populous in the world; Brazil's is around **19 crores** (Census 2010), **5th** in the world.\n\n" +
        "**Growth rate (from the book's graphs):**\n" +
        "- **India:** the growth rate was **higher till 1971**, then **stabilized**, and is **now declining**, but the population is **still growing**. From **2001 to 2011**, India's population **increased by 18.2 crores**.\n" +
        "- **Brazil:** the growth rate has **reduced considerably**; Brazil's population **may not increase in the next two decades**.\n" +
        "- A growth rate line going **down** does **not** mean the population is decreasing. It means the growth is **less than in the previous decade**.\n\n" +
        "**Census:** India counts its people **every ten years at the start of a decade** (1961, 1971, ...); Brazil's **IBGE** (Brazilian Institute of Geography and Statistics) does so **every ten years at the end of a decade** (1960, 1970, ...). The **first census** of both countries was in **1872**.",
      table: {
        columns: ["Point", "India", "Brazil"],
        rows: [
          { cells: ["Population", "Around 121 crores (2011)", "Around 19 crores (2010)"] },
          { cells: ["World rank", "Second", "Fifth"], pyqExampleId: "83b46083-036d-4f3c-957f-d631754d3b22", noteAmber: "Board 2020 asked: populationwise India is ____ largest (second)." },
          { cells: ["Growth rate", "Higher till 1971, stable, now declining; population still growing", "Reduced considerably; may not increase in the next two decades"] },
          { cells: ["Census year", "Start of the decade (1961, 1971, ...)", "End of the decade (1960, 1970, ...), by IBGE"] },
          { cells: ["First census", "1872", "1872"] },
        ],
      },
      pyqExampleId: "83b46083-036d-4f3c-957f-d631754d3b22",
      selfCheckExample: {
        prompt: "The growth rate line of Brazil goes steadily down on the graph. Does this mean Brazil's population is decreasing?",
        steps: [
          "A falling growth rate means each decade adds fewer people than the decade before.",
          "The population still grows, only more slowly.",
        ],
        answer: "No. It means the growth is less than in the previous decade; the population is not yet decreasing.",
      },
      practiceSet: [
        { prompt: "By how much did India's population increase from 2001 to 2011?", answer: "By 18.2 crores" },
        { prompt: "Which organisation carries out the census in Brazil?", answer: "IBGE, the Brazilian Institute of Geography and Statistics" },
        { prompt: "In which year was the first census of both India and Brazil carried out?", answer: "1872" },
        { prompt: "Why is population called an important resource?", answer: "Its qualitative aspects are important for a nation's economic and social progress" },
      ],
      traps: [
        {
          title: "A falling growth rate is still growth",
          body: "India's growth rate is declining, but its **population is still growing**. Writing \"India's population is decreasing\" misreads the graph.",
        },
        {
          title: "Start or end of the decade",
          body: "India's census years are **1961, 1971, ...** (start of the decade); Brazil's are **1960, 1970, ...** (end of the decade).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypo-pyramid",
      name: "The age and sex pyramid",
      intuition:
        "Stack each age group's bar on the one below and you get a shape. A wide base means many children, so the population is young; a base that is no wider than the middle means the population is getting older.",
      definition:
        "An **age and sex pyramid** (population pyramid) shows the **age** and **sex** of a population. It is used to study the age and sex related aspects of a region's population, such as the **proportion of children, youth and old people**.\n" +
        "- The **age groups** run up the vertical axis in **5-year classes** (0-4, 5-9, 10-14, ... up to 100+).\n" +
        "- The **percentage of population** runs along the horizontal axis: **males** on the **left**, **females** on the **right**.\n\n" +
        "**What the book's pyramids (2016) show:**\n" +
        "- The number of **young people** is more in **both** countries.\n" +
        "- The proportion of **children** is **more in India**.\n" +
        "- The proportion of people **above 80 years** is **more in Brazil**.\n" +
        "- **Brazil's** population is **getting slowly older**; in India the **proportion of youth is more**, so India has a **higher working population**.\n" +
        "- India's pyramid is widest at the **10-14** age group and narrows steadily above it.",
      table: {
        columns: ["Part of the pyramid", "What it tells you"],
        rows: [
          { cells: ["Vertical axis", "Age groups, a class interval of 5 years"], pyqExampleId: "fbb9e764-d77d-40b8-b445-2322d63eee73", noteAmber: "Board 2020 asked the class interval on the Y axis." },
          { cells: ["Horizontal axis", "Percentage of population: males left, females right"] },
          { cells: ["Wide base", "Many children: a young population (India)"] },
          { cells: ["Wider top", "More old people: an ageing population (Brazil, more people above 80)"] },
          { cells: ["Large youth share", "A higher working population (India)"] },
        ],
      },
      pyqExampleId: "fbb9e764-d77d-40b8-b445-2322d63eee73",
      selfCheckExample: {
        prompt: "Which country has a higher proportion of old-age people, India or Brazil, and what does this tell you?",
        steps: [
          "The pyramids show more people above 80 years in Brazil than in India.",
          "The book says Brazil's population is getting slowly older.",
        ],
        answer: "Brazil; its population is getting slowly older, while India has a larger share of children and youth.",
      },
      practiceSet: [
        { prompt: "On an age and sex pyramid, on which side are males shown?", answer: "On the left" },
        { prompt: "Why does India have a higher working population?", answer: "Because the proportion of youth in India is more" },
        { prompt: "What is another name for the age and sex pyramid?", answer: "Population pyramid" },
      ],
      traps: [
        {
          title: "The class interval is the step between groups",
          body: "Age groups 0-4, 5-9, 10-14 step by **5 years**, so the class interval is **5 years**, not 4.",
        },
        {
          title: "Youth is India's, old age is Brazil's",
          body: "\"Country with higher proportion of youth: Brazil\" is a wrong pair. India has more youth; Brazil has more people above 80.",
        },
      ],
    },
  ],
};
