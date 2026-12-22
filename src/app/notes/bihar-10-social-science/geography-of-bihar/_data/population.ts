import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GB_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population of Bihar and India",
  title: "Population of Bihar and India",
  oneLineDefinition:
    "Density of population is the number of people per square kilometre; by the 2011 census India was the second most populous country in the world, and Bihar was the most densely populated state, with Sheohar its densest district.",
  whyItMatters:
    "3 questions, all from the 2025 paper: a short answer on what density of population means, and MCQs on India's world rank in population and on the Bihar district with the highest density. Learn the definition with its formula, and the census figures for Bihar and India.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxgb-density",
      name: "Density of population",
      intuition:
        "Two rooms may hold the same number of students, but the smaller room feels far more crowded. Density measures that crowding for a country or a district: how many people share each square kilometre.",
      definition:
        "- **Density of population** is the number of people living on each **square kilometre** of area.\n" +
        "- It is found by dividing the total population by the total area.\n" +
        "- Fertile plains with plenty of water, such as the Ganga plain, hold dense populations; hills, forests and deserts hold thin ones.\n" +
        "- By the **2011 census**, India's density was **382** persons per sq km, and **Bihar's was 1,106**, the highest of all the states.",
      formula: {
        label: "Density of population",
        latex: "\\text{density} = \\frac{\\text{total population}}{\\text{total area in sq km}}",
      },
      authoredExample: {
        prompt: "A district has a population of 24,00,000 and an area of 1,600 sq km. Find its density of population.",
        steps: [
          "Given: population = 24,00,000; area = 1,600 sq km.",
          "\\(\\text{density} = \\frac{2400000}{1600} = 1500\\).",
        ],
        answer: "1,500 persons per sq km",
      },
      selfCheckExample: {
        prompt: "A state has 6 crore people living on 1,20,000 sq km. What is its density, and is it more or less crowded than Bihar?",
        steps: [
          "\\(\\text{density} = \\frac{60000000}{120000} = 500\\) persons per sq km.",
          "Bihar's density is 1,106, so this state is far less crowded than Bihar.",
        ],
        answer: "500 persons per sq km; less crowded than Bihar",
      },
      practiceSet: [
        { prompt: "A town of 90,000 people covers 45 sq km. What is its density?", answer: "2,000 persons per sq km" },
        { prompt: "In what unit is density of population written?", answer: "Persons per square kilometre" },
        { prompt: "Which has the higher density: Bihar or India as a whole?", answer: "Bihar (1,106 against India's 382 persons per sq km)" },
      ],
      pyqExampleId: "3d88a7a7-ea8a-4ec1-ab4c-3b3f69556f13",
      traps: [
        {
          title: "Dividing area by population",
          body: "Density is population divided by area, so the answer is in persons per sq km. Area divided by population gives a tiny number with no sense to it.",
        },
        {
          title: "Defining density as the total population",
          body: "A large population is not the same as a high density. Density always brings in the area: how many people live on each square kilometre.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxgb-census",
      name: "Census facts on India and Bihar",
      intuition:
        "Every ten years India counts all its people in the census. A few of those numbers are asked again and again, so learn them as a set, India's beside Bihar's.",
      definition:
        "- **India** had about **121 crore** people in 2011, the **second largest** population in the world after **China**.\n" +
        "- **Bihar** had about **10.4 crore** people, the **third largest** among the states after Uttar Pradesh and Maharashtra.\n" +
        "- **Density:** Bihar 1,106 persons per sq km, the highest among the states; India 382.\n" +
        "- **Within Bihar:** **Sheohar** had the highest density, about 1,882 persons per sq km, and **Kaimur** the lowest.\n" +
        "- **Sex ratio** (women per 1,000 men): Bihar 918, India 943.\n" +
        "- **Literacy:** Bihar about 61.8 per cent, the lowest among the states; India about 74 per cent.",
      table: {
        columns: ["Measure", "Bihar", "India"],
        rows: [
          { cells: ["Population", "About 10.4 crore, third among states", "About 121 crore, second in the world"], noteAmber: "Board 2025 asked India's world rank in population: second, after China." },
          { cells: ["Density (persons per sq km)", "1,106, highest among states", "382"] },
          {
            cells: ["Densest district of Bihar", "Sheohar, about 1,882", "Lowest in Bihar: Kaimur"],
            noteAmber: "Board 2025 asked which Bihar district has the highest density: Sheohar, not Patna.",
          },
          { cells: ["Sex ratio (women per 1,000 men)", "918", "943"] },
          { cells: ["Literacy rate", "About 61.8 per cent", "About 74 per cent"] },
        ],
      },
      practiceSet: [
        { prompt: "Which country had a larger population than India in the last census year?", answer: "China" },
        { prompt: "Which district of Bihar had the lowest density of population?", answer: "Kaimur" },
        { prompt: "What does a sex ratio of 918 mean?", answer: "There are 918 women for every 1,000 men" },
      ],
      pyqExampleId: "ed735e79-8b45-4dc6-92a3-cedd4bffc94f",
      traps: [
        {
          title: "Patna named as the densest district",
          body: "Patna is the capital and very crowded, but Sheohar, a small district, has the highest density in Bihar.",
        },
        {
          title: "India ranked first by the census figures",
          body: "By the census figures China was still ahead, so India stood second. India passed China only in later years, so read which year the question names.",
        },
      ],
    },
  ],
};
