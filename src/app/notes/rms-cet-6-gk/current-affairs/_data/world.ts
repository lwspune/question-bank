import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CA_WORLD_NOTE: SubtopicNote = {
  subtopicName: "World: Leaders and Events",
  title: "World: Leaders and Events",
  oneLineDefinition:
    "World questions ask who leads a country or the UN, which country hosted a summit, or the name of a storm, project or space find in the news.",
  whyItMatters:
    "Nine questions are here: two EASY, four MODERATE and three HARD. Five ask about people (leaders of France, the US, Japan and the UN, and a film director) and four about events (the G20 host, a hurricane, an oil field and an asteroid).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6cawo-leaders",
      name: "World leaders",
      intuition:
        "Learn each big country's leader with the date they took office. Past leaders are the usual wrong options, so the date is what tells them apart.",
      definition:
        "- The **UN Secretary-General** leads the United Nations for a 5-year term. **António Guterres** of Portugal took office in 2017; before him came **Ban Ki-moon** and **Kofi Annan**.\n" +
        "- In the US, **Joe Biden** (Democratic Party) was President from 2021 to 2025, and **Donald Trump** (Republican Party) took office again in January 2025.\n" +
        "- **Sanae Takaichi** became Japan's **first woman Prime Minister** in October 2025.",
      table: {
        columns: ["Country", "Leader", "Took office"],
        rows: [
          { cells: ["France (President)", "Emmanuel Macron", "2017"] },
          { cells: ["United Kingdom (Prime Minister)", "Keir Starmer", "July 2024"] },
          { cells: ["United States (President)", "Donald Trump", "January 2025"] },
          { cells: ["Japan (Prime Minister)", "Sanae Takaichi", "October 2025"] },
        ],
        caption: "Leaders change. Check the list again in the months before your exam.",
      },
      selfCheckExample: {
        prompt: "Who took office as President of France in 2017?",
        steps: ["Find France in the table."],
        answer: "Emmanuel Macron",
      },
      practiceSet: [
        { prompt: "Who took office as US President in January 2025?", answer: "Donald Trump" },
        { prompt: "Who became UK Prime Minister in July 2024?", answer: "Keir Starmer" },
        { prompt: "Which country is António Guterres from?", answer: "Portugal" },
        { prompt: "Who was UN Secretary-General just before António Guterres?", answer: "Ban Ki-moon" },
      ],
      pyqExampleId: "fde8bdea-903f-4741-bfc8-ee823d107881",
      traps: [
        {
          title: "Candidate and winner",
          body: "A question may ask who stood for a party, not who won. Read whether it asks for the candidate or the President.",
        },
        {
          title: "First woman to hold a post",
          body: "When a question says first woman, check the country: many countries had a woman leader long before others did.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6cawo-events",
      name: "Summits, storms and space",
      intuition:
        "The G20 host changes every year, storms get a new name each season, and space finds come with new words. Learn the host list and the words.",
      definition:
        "- The **G20** is a group of 19 countries plus the European Union and the African Union. A different member hosts its summit each year.\n" +
        "- A big storm has a different name by ocean: **hurricane** in the Atlantic and east Pacific, **typhoon** in the west Pacific, **cyclone** in the Indian Ocean.\n" +
        "- A **quasi-moon** is an asteroid that circles the Sun in step with the Earth, so it seems to travel with us. It is not a real moon.",
      table: {
        columns: ["G20 summit", "Host"],
        rows: [
          { cells: ["2022", "Indonesia (Bali)"] },
          { cells: ["2023", "India (New Delhi)"] },
          { cells: ["2024", "Brazil (Rio de Janeiro)"] },
          { cells: ["2025", "South Africa (Johannesburg)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which country hosted the G20 summit in 2023?",
        steps: ["Read the table."],
        answer: "India",
      },
      practiceSet: [
        { prompt: "Which country hosted the G20 summit in 2024?", answer: "Brazil" },
        { prompt: "What is a big storm in the Bay of Bengal called?", answer: "A cyclone" },
        { prompt: "What is a big storm near Japan called?", answer: "A typhoon" },
        { prompt: "In which city did India hold its G20 summit?", answer: "New Delhi" },
      ],
      pyqExampleId: "7de75b6c-9dee-461d-b547-cf3e583761a6",
      traps: [
        {
          title: "Last year's host in the options",
          body: "The options often list the hosts of the years around the one asked. Match the exact year.",
        },
        {
          title: "Storm names come back as options",
          body: "Storms from earlier years are listed beside the right one. Tie the name to the year asked.",
        },
      ],
    },
  ],
};
