import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_WR_HARVESTING_NOTE: SubtopicNote = {
  subtopicName: "Rainwater Harvesting",
  title: "Rainwater Harvesting",
  oneLineDefinition:
    "Rainwater harvesting catches and stores rain where it falls, through old methods and new rooftop systems.",
  whyItMatters:
    "12 questions. Six came from 2023 passage sets on old methods, rooftop harvesting and Rajasthan; 2024 and 2026 asked about bamboo drip irrigation in Meghalaya; three are NCERT exercise questions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxwr-traditional",
      name: "Traditional methods by region",
      intuition:
        "Each place built what its land and rain allowed: channels in hills, tanks in deserts, bamboo pipes where streams run steep.",
      definition:
        "Water harvesting was seen as a viable alternative to multi-purpose projects, socially, economically and environmentally. Ancient people knew their rainfall and soils and used rain, ground, river and flood water.",
      table: {
        columns: ["Method", "Region", "What it does"],
        rows: [
          { cells: ["Guls or kuls", "Western Himalayas", "Diversion channels for farming"] },
          { cells: ["Inundation channels", "Flood plains of Bengal", "Irrigate fields with flood water"] },
          { cells: ["Khadins and johads", "Jaisalmer and other parts of Rajasthan", "Hold rain water and moisten the soil"] },
          {
            cells: ["Bamboo drip irrigation", "Meghalaya", "Carries stream water in bamboo pipes, drops it near plant roots"],
            noteAmber: "Board 2024 and 2026 asked the state with bamboo drip irrigation.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "For about how long has bamboo drip irrigation been used, and what finally reaches a plant?",
        steps: ["It is a 200 year old system.", "About 18 to 20 litres enter the pipes and reduce to 20 to 80 drops a minute at the plant."],
        answer: "About 200 years; 20 to 80 drops a minute.",
      },
      practiceSet: [
        { prompt: "What are the diversion channels of the Western Himalayas called?", answer: "Guls or kuls" },
        { prompt: "Which structure is found in Jaisalmer for soaking the fields?", answer: "Khadin" },
      ],
      pyqExampleId: "1377aca2-dcf2-4215-a939-d62ca08c3a5e",
      traps: [
        {
          title: "Swapping regions",
          body: "Kuls belong to the hills, inundation channels to Bengal, khadins and johads to Rajasthan.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxwr-rooftop",
      name: "Rooftop harvesting and modern adaptations",
      intuition:
        "Your roof is already a rain collector. Add a pipe, a filter and a tank and it becomes a private water supply.",
      definition:
        "- Rain on a sloping roof runs through a **pipe** to an underground **tanka**, or is filtered through sand and bricks to a sump, and the extra water recharges a well.\n" +
        "- The **first spell of rain** is not collected, since it cleans the roof and pipes.\n" +
        "- In **Bikaner, Phalodi and Barmer** almost all houses had tankas; the water (palar pani) is prized as pure, and rooms near the tank stay cool.\n" +
        "- In western Rajasthan it is now declining because of the **Indira Gandhi Canal**.\n" +
        "- **Gendathur** (Mysuru, Karnataka): nearly 200 households; about 50,000 litres a house a year.\n" +
        "- **Shillong:** nearly every home has one, meeting 15 to 25 per cent of needs.\n" +
        "- **Tamil Nadu:** first state to make it compulsory for all houses.",
      formula: {
        label: "Path of the water",
        latex: "\\text{roof} \\rightarrow \\text{pipe} \\rightarrow \\text{filter} \\rightarrow \\text{tank and recharge well}",
      },
      authoredExample: {
        prompt: "Why is Shillong an interesting case of rooftop harvesting? Give two points.",
        steps: [
          "Cherrapunji and Mawsynram, 55 km away, get the highest rainfall in the world.",
          "Yet Shillong faces acute water shortage, so nearly every house harvests rain from its roof.",
        ],
        answer: "It lies near the wettest places but is still short of water, so roofs supply part of its need.",
      },
      selfCheckExample: {
        prompt: "Why do many households of western Rajasthan still keep their tankas although canal water is available?",
        steps: ["They do not like the taste of tap water."],
        answer: "They prefer the taste of stored rain water.",
      },
      practiceSet: [
        { prompt: "Which state made rooftop harvesting compulsory with penalties for defaulters?", answer: "Tamil Nadu" },
        { prompt: "What is the purest form of natural water called in Rajasthan?", answer: "Palar pani" },
      ],
      pyqExampleId: "2492a503-6f0b-47fe-a6c8-b1192d6bc47f",
      traps: [
        {
          title: "Saying the practice has grown in western Rajasthan",
          body: "It has declined there, because the perennial Indira Gandhi Canal supplies water.",
        },
      ],
    },
  ],
};
