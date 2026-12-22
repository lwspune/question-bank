import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GIE_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population, Census and Urbanisation",
  title: "Population, Census and Urbanisation",
  oneLineDefinition:
    "How India counts its people, what makes a population grow, the figures of Census 2011 for density, growth and literacy State by State, and the four language families.",
  whyItMatters:
    "Nine questions in the bank: two on the census and the parts of population growth, three on density and growth by State, three on literacy, and one on a language family.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbgiepo-growth",
      name: "The census and how a population grows",
      intuition:
        "A population changes in only two ways. People are born or die, and people move in or move out. Every growth question is one of these four numbers, added and taken away.",
      definition:
        "- India counts its people once every ten years. The count is done under the **Census Act, 1948**, run by the **Registrar General and Census Commissioner** under the Ministry of Home Affairs.\n" +
        "- The **first census** was taken in **1872**, but not across the country on the same dates. The **first synchronous census** (the whole country at one time) came in **1881**.\n" +
        "- **Natural growth** = births minus deaths.\n" +
        "- **Actual growth** = natural growth plus **net migration** (people who moved in minus people who moved out).\n" +
        "- The **growth rate** over a period is the change divided by the starting population, times 100. Over ten years it is the **decadal growth rate**.\n" +
        "- Moving from a village to a town inside India (urbanisation) changes where people live, not how many there are, so it is **not** a part of the country's growth.",
      formula: {
        label: "Parts of population growth",
        latex:
          "\\text{Actual growth} = (\\text{Births} - \\text{Deaths}) + (\\text{In-migration} - \\text{Out-migration}) \\qquad \\text{Growth rate} = \\frac{P_2 - P_1}{P_1} \\times 100",
        symbols: [
          { symbol: "\\(P_1\\)", meaning: "population at the start of the period" },
          { symbol: "\\(P_2\\)", meaning: "population at the end of the period" },
        ],
      },
      authoredExample: {
        prompt:
          "A town of 50,000 people records 1,200 births and 400 deaths in a year. In the same year 900 people move in and 300 move out. Find its actual growth and its growth rate for the year.",
        steps: [
          "Natural growth: \\(1200 - 400 = 800\\).",
          "Net migration: \\(900 - 300 = 600\\).",
          "Actual growth: \\(800 + 600 = 1400\\) people.",
          "Growth rate: \\(\\frac{1400}{50000} \\times 100 = 2.8\\%\\).",
        ],
        answer: "1,400 people, a growth rate of 2.8%",
      },
      pyqExampleId: "e53e953a-7240-4841-9726-de03e7464230",
      selfCheckExample: {
        prompt:
          "A district had 2,00,000 people at one census and 2,30,000 at the next, ten years later. What is its decadal growth rate?",
        steps: [
          "Change: \\(230000 - 200000 = 30000\\).",
          "Rate: \\(\\frac{30000}{200000} \\times 100 = 15\\%\\).",
        ],
        answer: "15%",
      },
      practiceSet: [
        { prompt: "Under which Act is India's ten-yearly census conducted?", answer: "The Census Act, 1948" },
        { prompt: "In which year did India hold its first synchronous census, covering the whole country at one time?", answer: "1881" },
        { prompt: "Natural growth of a population is the difference between which two figures?", answer: "Births and deaths" },
        { prompt: "A village records 800 births and 300 deaths in a year, nobody moves in and 200 people leave. What is its actual growth?", answer: "300 people (\\(800 - 300 - 200\\))" },
        { prompt: "Name the four numbers that together make up the actual growth of a population.", answer: "Births, deaths, in-migration and out-migration" },
      ],
      traps: [
        {
          title: "1872 is the first census, 1948 is the Act",
          body: "The first census was taken in **1872** and the first synchronous one in **1881**. The law that every census after independence runs under is the **Census Act, 1948**. A question on the Act wants 1948.",
        },
        {
          title: "Urbanisation is not a growth component",
          body: "Births, deaths and migration across the border of the area change its size. People moving from villages to towns inside the country only change where they live, so the **urbanisation rate** is not a part of actual growth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiepo-density",
      name: "Census 2011: size, density and growth by State",
      intuition:
        "RRB asks for the extremes: the most crowded State, the emptiest, the fastest growing and the one that shrank. Learn the top and the bottom of each list and the rest of the options fall away.",
      definition:
        "- **Density** is people per square kilometre. India's density in 2011 was **382**.\n" +
        "- India had about **121 crore** people in 2011, and the decadal growth from 2001 was **17.7%**, down from about 21.5% in the decade before.\n" +
        "- The thinly peopled States are hilly or forested: **Arunachal Pradesh** has the lowest density of all, then Mizoram and Sikkim.\n" +
        "- **Nagaland** was the **only** State whose population fell between 2001 and 2011.\n" +
        "- Among Union Territories, **Dadra and Nagar Haveli** grew the fastest, with Daman and Diu just behind; both drew workers to their industries.",
      table: {
        columns: ["Measure (Census 2011)", "Answer", "Figure"],
        rows: [
          { cells: ["India's density", "All India", "382 per sq km"] },
          { cells: ["Highest density, State", "Bihar", "1,106 per sq km"] },
          { cells: ["Highest density, Union Territory", "Delhi", "11,320 per sq km"] },
          { cells: ["Lowest density, State", "Arunachal Pradesh", "17 per sq km"], pyqExampleId: "9a13c850-07b8-4f78-b226-d13900050e3e" },
          { cells: ["India's decadal growth, 2001 to 2011", "All India", "17.7%"] },
          { cells: ["Highest growth, State", "Meghalaya", "about 28%"] },
          { cells: ["Highest growth, Union Territory", "Dadra and Nagar Haveli", "about 55.9%"], pyqExampleId: "eb5d51c0-e35d-4f50-bb35-62916f113647" },
          { cells: ["Negative growth (the only State)", "Nagaland", "about minus 0.6%"] },
          { cells: ["Lowest positive growth, large State", "Kerala", "about 4.9%"] },
          { cells: ["Sex ratio, highest and lowest State", "Kerala and Haryana", "1,084 and 879 women per 1,000 men"] },
          { cells: ["Share of people in towns", "All India", "about 31%"] },
        ],
      },
      pyqExampleId: "e333d4ef-9df8-424f-9f78-04f9264806c3",
      selfCheckExample: {
        prompt: "By Census 2011, which State had the highest population density, and which State had the highest decadal growth rate?",
        steps: [
          "Density is highest in Bihar, at 1,106 people per square kilometre.",
          "Growth from 2001 to 2011 was highest in Meghalaya, at about 28%.",
        ],
        answer: "Bihar for density; Meghalaya for growth.",
      },
      practiceSet: [
        { prompt: "What was India's population density in Census 2011?", answer: "382 people per square kilometre" },
        { prompt: "Which Union Territory had the highest population density in Census 2011?", answer: "Delhi" },
        { prompt: "Which State had the highest sex ratio in Census 2011?", answer: "Kerala (1,084 women per 1,000 men)" },
        { prompt: "What was India's decadal population growth rate between 2001 and 2011?", answer: "About 17.7%" },
        { prompt: "Which State had the lowest sex ratio in Census 2011?", answer: "Haryana (879)" },
      ],
      traps: [
        {
          title: "Kerala grew slowly but did grow",
          body: "Kerala had the lowest growth among the large States, about 4.9%, but it was still positive. The one State with a fall in population between 2001 and 2011 is **Nagaland**.",
        },
        {
          title: "Lowest density is Arunachal Pradesh, not Mizoram or Sikkim",
          body: "All three are hill States with few people per square kilometre, but **Arunachal Pradesh** at 17 is the lowest. Among Union Territories the lowest is the Andaman and Nicobar Islands.",
        },
        {
          title: "The fastest growing territory is not the fastest growing State",
          body: "Dadra and Nagar Haveli grew by about 55.9%, far above any State. Among the States the top figure is **Meghalaya**, about 28%. Read whether the question says State or Union Territory.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiepo-literacy",
      name: "Literacy in Census 2011",
      intuition:
        "Literacy rose for everyone between 2001 and 2011, but women started lower and climbed faster. So the gap between men and women shrank, and that one idea answers most literacy questions.",
      definition:
        "- A person aged **seven or more** who can read and write with understanding in any language counts as literate.\n" +
        "- India's literacy: **64.8%** in 2001 and **74.0%** in 2011.\n" +
        "- Men: **75.3%** to **82.1%**, a rise of about 6.9 points. Women: **53.7%** to **65.5%**, a rise of about 11.8 points.\n" +
        "- So **female literacy rose faster**, and the male-female gap **fell** from about **21.6** points to about **16.7** points.\n" +
        "- **Kerala** has the highest literacy among States and **Bihar** the lowest. Eight States were above 80% in 2011; the table lists them with three States that sit below 80 and often appear beside them in the options.",
      table: {
        columns: ["State", "Literacy 2011", "Above 80%?"],
        rows: [
          { cells: ["Kerala", "94.0%", "Yes (highest)"] },
          { cells: ["Mizoram", "91.3%", "Yes"] },
          { cells: ["Goa", "88.7%", "Yes"] },
          { cells: ["Tripura", "87.2%", "Yes"] },
          { cells: ["Himachal Pradesh", "82.8%", "Yes"] },
          { cells: ["Maharashtra", "82.3%", "Yes"] },
          { cells: ["Sikkim", "81.4%", "Yes"] },
          { cells: ["Tamil Nadu", "80.1%", "Yes, only just"] },
          { cells: ["Haryana", "75.6%", "No"] },
          { cells: ["Odisha", "72.9%", "No"] },
          { cells: ["Assam", "72.2%", "No"] },
          { cells: ["Bihar", "61.8%", "No (lowest)"] },
        ],
      },
      pyqExampleId: "4c7016f4-0548-4f1a-af96-b6e7bf700083",
      selfCheckExample: {
        prompt:
          "In a district, male literacy rose from 70% to 76% and female literacy from 50% to 60% over ten years. Did the gap between men and women widen or narrow, and by how many points?",
        steps: [
          "Gap at the start: \\(70 - 50 = 20\\) points.",
          "Gap at the end: \\(76 - 60 = 16\\) points.",
          "Women gained 10 points and men 6, so the gap fell by 4.",
        ],
        answer: "It narrowed, by 4 points.",
      },
      practiceSet: [
        { prompt: "What was India's overall literacy rate in Census 2011?", answer: "About 74.0%" },
        { prompt: "Which State had the lowest literacy rate in Census 2011?", answer: "Bihar (61.8%)" },
        { prompt: "From what age does the census count a person as literate or not?", answer: "Seven years and above" },
        { prompt: "What was female literacy in India in Census 2011?", answer: "About 65.5%" },
        { prompt: "Which State had the second highest literacy in Census 2011, after Kerala?", answer: "Mizoram (91.3%)" },
      ],
      traps: [
        {
          title: "The gap narrowed, it did not close",
          body: "Female literacy rose faster than male literacy, so the gap fell from about 21.6 to about 16.7 points. It did not become zero, and male literacy did not fall: both rose.",
        },
        {
          title: "Tamil Nadu is just above 80, Assam well below",
          body: "Tamil Nadu's 80.1% clears the 80% line by a hair. Assam (72.2%), Odisha (72.9%) and Haryana (75.6%) do not, so a pair holding any of them fails an 'above 80%' question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiepo-languages",
      name: "India's four language families",
      intuition:
        "Every Indian language belongs to one of four families. Sort by region first: the North and West speak Indo-Aryan, the South Dravidian, the Himalaya and the North-East mostly Tibeto-Burman, and a few tribal belts Austric.",
      definition:
        "- **Indo-Aryan**, a branch of the Indo-European family: about **73%** of Indians. Hindi, Bengali, Marathi, Gujarati, Punjabi, Odia and **Assamese**.\n" +
        "- **Dravidian**: about **20%**. Tamil, Telugu, Kannada and Malayalam, plus tribal Gondi and Kurukh.\n" +
        "- **Austric** (Austro-Asiatic): about **1.4%**. Santhali, Mundari, Ho and **Khasi**.\n" +
        "- **Sino-Tibetan**, through its **Tibeto-Burman** branch: about **0.9%**. Bodo, Garo, Lepcha, Mizo, Manipuri (Meitei) and the Naga languages.\n" +
        "- Speed move: a North-Eastern tribal language is usually Tibeto-Burman, but check for Khasi (Austric) and Assamese (Indo-Aryan), the two exceptions RRB likes.",
      table: {
        columns: ["Family", "Share of speakers", "Languages"],
        rows: [
          { cells: ["Indo-Aryan (Indo-European)", "about 73%", "Hindi, Bengali, Marathi, Assamese, Odia"], pyqExampleId: "07120423-f27b-493a-a319-14d44d2f437b" },
          { cells: ["Dravidian", "about 20%", "Tamil, Telugu, Kannada, Malayalam, Gondi"] },
          { cells: ["Austric (Austro-Asiatic)", "about 1.4%", "Santhali, Mundari, Ho, Khasi"] },
          { cells: ["Tibeto-Burman (Sino-Tibetan)", "about 0.9%", "Bodo, Garo, Lepcha, Mizo, Manipuri"] },
        ],
      },
      pyqExampleId: "07120423-f27b-493a-a319-14d44d2f437b",
      selfCheckExample: {
        prompt: "Khasi and Garo are both spoken in Meghalaya. To which language family does each belong?",
        steps: [
          "Khasi is a Mon-Khmer language, part of the Austric family.",
          "Garo is a Tibeto-Burman language, part of the Sino-Tibetan family.",
        ],
        answer: "Khasi is Austric; Garo is Tibeto-Burman.",
      },
      practiceSet: [
        { prompt: "To which language family does Santhali belong?", answer: "Austric (Austro-Asiatic)" },
        { prompt: "Which language family is spoken by the largest share of Indians?", answer: "Indo-Aryan, of the Indo-European family (about 73%)" },
        { prompt: "To which language family does Kannada belong?", answer: "Dravidian" },
        { prompt: "Lepcha is spoken in Sikkim. Which language family is it part of?", answer: "Tibeto-Burman (Sino-Tibetan)" },
        { prompt: "Which language family has the smallest share of speakers in India?", answer: "Sino-Tibetan (about 0.9%)" },
      ],
      traps: [
        {
          title: "Assamese is Indo-Aryan, though Assam is in the North-East",
          body: "Bodo, also spoken in Assam, is Tibeto-Burman. **Assamese** is an Indo-Aryan language, a sister of Bengali and Odia.",
        },
        {
          title: "Khasi is Austric, not Tibeto-Burman",
          body: "Meghalaya has both. **Garo** is Tibeto-Burman; **Khasi** belongs to the Austric family with Santhali and Mundari.",
        },
      ],
    },
  ],
};
