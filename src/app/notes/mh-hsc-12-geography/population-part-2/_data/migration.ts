import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P2_MIGRATION_NOTE: SubtopicNote = {
  subtopicName: "Migration: Types and Causes",
  title: "Migration: Types, Causes, Push and Pull Factors",
  oneLineDefinition:
    "What migration is, its types by region, duration and will, the physical, economic, social and political causes, and push and pull factors.",
  whyItMatters:
    "Fifteen questions, seven from board papers: chains on the types of migration (2024, 2026), the growth of rural to urban migration (2024), a note on its reasons (2026) and Mumbai on the map (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp2-migration-types",
      name: "Types of migration",
      intuition:
        "Moving to the next town, to another country, for a season or for good: each is migration, sorted by where, how long and whether by choice.",
      definition:
        "**Migration** is the movement of an individual or group from one place to another, across a political boundary, for a short or long time or permanently. It may be **planned or sudden**, **voluntary or involuntary**.\n\n" +
        "- **By region:** **internal** (within the country, e.g. to Mumbai from other states) and **external** or **international** (to another country, e.g. abroad for higher education).\n" +
        "- **By duration:** **short-term** or **seasonal** (sugarcane cutters in Maharashtra; tribes moving for fodder) and **long-term** (Indians in the USA and Great Britain). If the person never returns, it is **permanent**.\n" +
        "- **By will:** **voluntary** and **involuntary (forced)**.\n\n" +
        "A short family trip of a few days is **not migration**: there is no change of residence.",
      table: {
        columns: ["Basis", "Types", "Example"],
        rows: [
          { cells: ["Region", "Internal, external", "Village to Mumbai; India to Australia"], pyqExampleId: "84a4945d-78b3-40e5-9a8d-5625f3b89f1a" },
          { cells: ["Duration", "Short-term (seasonal), long-term, permanent", "Sugarcane harvest labour; settling in the USA"] },
          { cells: ["Will", "Voluntary, forced", "Job offer; refugees from war"], pyqExampleId: "fff1e630-b448-4aa6-b1f3-f9f09c4586ce" },
        ],
      },
      pyqExampleId: "21e1092e-eb1b-4ea2-bdc4-0486ae4669ee",
      selfCheckExample: {
        prompt: "Labourers go to the sugarcane fields at harvest and return to the city when the work ends. What type of migration is this?",
        steps: ["They move for a limited time tied to a season.", "They return when the season's work ends."],
        answer: "Short-term, seasonal migration.",
      },
      practiceSet: [
        { prompt: "Why is migration not always permanent?", answer: "Short-term and seasonal migrants return home when the work or season ends" },
        { prompt: "Which Indian city attracts a very large number of migrants?", answer: "Mumbai" },
      ],
      traps: [
        {
          title: "Long-term is not permanent",
          body: "A migrant who returns after many years made a **long-term** move. Only one who **never returns** made a **permanent** move.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp2-push-pull",
      name: "Causes of migration: push and pull factors",
      intuition:
        "Some things push people out of a place, like drought or war. Others pull them towards a place, like jobs and colleges.",
      definition:
        "**Causes of migration:**\n\n" +
        "- **Physical:** earthquakes, volcanic eruptions, droughts, floods.\n" +
        "- **Economic:** jobs, business, a better standard of living.\n" +
        "- **Social:** discrimination, education, health and medical facilities, marriage.\n" +
        "- **Political:** war or political trouble; people seek refuge in another country.\n\n" +
        "A person stays while their financial, physical and psychological needs are met. **Push factors** drive people **out** of the donor region (fewer jobs, war, drought, pollution). **Pull factors** draw them **into** the recipient region (education, employment).",
      table: {
        columns: ["Push factors (donor region)", "Pull factors (recipient region)"],
        rows: [
          { cells: ["Fewer jobs, low wages", "Employment opportunities"], pyqExampleId: "f25f5e05-e1ae-42cf-884c-4866bae5daab" },
          { cells: ["Drought, floods, earthquakes", "Safety, water and services"] },
          { cells: ["War, persecution", "Peace, security"] },
          { cells: ["Lack of schools and hospitals", "Education and medical facilities"] },
        ],
      },
      pyqExampleId: "c76ebf16-995a-42e9-86b1-7d067c2d824d",
      selfCheckExample: {
        prompt: "A farmer leaves a drought-hit village for a nearby city where he finds work. Name the push factor and the pull factor.",
        steps: ["Drought drove him out of the village.", "Work drew him to the city."],
        answer: "Push: drought. Pull: employment in the city.",
      },
      practiceSet: [
        { prompt: "Choose the reason of migration: natural disasters, internal migration, external migration, voluntary migration.", answer: "Natural disasters" },
        { prompt: "Is marriage a social or an economic cause of migration?", answer: "A social cause" },
      ],
      traps: [
        {
          title: "A type is not a cause",
          body: "Internal, external and voluntary are **types** of migration. Drought, jobs, marriage and war are **causes**. Pick from the right list.",
        },
      ],
    },
  ],
};
