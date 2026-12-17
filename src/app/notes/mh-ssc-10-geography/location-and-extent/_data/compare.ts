import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_LE_COMPARE_NOTE: SubtopicNote = {
  subtopicName: "India and Brazil — A Comparative Overview",
  title: "India and Brazil: A Comparative Overview",
  oneLineDefinition:
    "Both India and Brazil are federal republics, but India is parliamentary and in the northern and eastern hemispheres, while Brazil is presidential and lies mostly in the southern and wholly in the western hemisphere.",
  whyItMatters:
    "Three questions, two of them from board papers: the type of government India and Brazil share, asked in two 2025 sittings, and the exercise question on how the two differ in location. Keep one comparison table in your head; the whole chapter is built on it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyle-government",
      name: "India and Brazil side by side",
      intuition:
        "The book keeps putting the two countries next to each other. A comparison answer earns marks only when each point names both countries.",
      definition:
        "From the book's 'Do you know?' box and the chapter's headings:\n" +
        "- **India** has a **federal parliamentary republic** type of government; **Brazil** has a **federal presidential republic** type.\n" +
        "- So the type of government both countries have is **republic**.\n" +
        "- India celebrates its Independence Day on **August 15**, Brazil on **September 7**.\n\n" +
        "**The book's clue box** to identify the two countries: India is the **second largest populated country in the world**, **famous for spices**, and **cricket** is popular there. Brazil is **famous for Samba dance**, known as the **'coffee pot' of the world**, and **football** is very popular there.",
      table: {
        columns: ["Point", "India", "Brazil"],
        rows: [
          { cells: ["Capital", "New Delhi", "Brasilia"] },
          { cells: ["Type of government", "Federal parliamentary republic", "Federal presidential republic"], pyqExampleId: "b326d538-8e07-4a59-93a6-ed58b90765ab", noteAmber: "Board 2025 asked the type both have (republic), in two sittings." },
          { cells: ["Independence Day", "August 15", "September 7"] },
          { cells: ["Known for", "Spices; cricket; second largest population", "Samba dance; coffee; football"] },
          { cells: ["Size", "Smaller (2.41% of world land)", "Larger (fifth in area)"] },
        ],
      },
      pyqExampleId: "b326d538-8e07-4a59-93a6-ed58b90765ab",
      selfCheckExample: {
        prompt: "Which country is known as the 'coffee pot' of the world, and which sport is very popular there?",
        steps: ["The book's clue box lists 'coffee pot' among Brazil's clues.", "Football is very popular in Brazil."],
        answer: "Brazil; football.",
      },
      practiceSet: [
        { prompt: "On which date does India celebrate its Independence Day?", answer: "August 15" },
        { prompt: "Which dance is Brazil famous for?", answer: "Samba" },
      ],
      traps: [
        {
          title: "One side only is half an answer",
          body: "In a comparison, write each point for **both** countries: \"India is parliamentary, whereas Brazil is presidential\". Describing only one country earns half.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyle-location-difference",
      name: "How the two differ in location",
      intuition:
        "The two countries are almost opposites on the globe: one north and east, the other mostly south and west.",
      definition:
        "**India** is located in the **northern and eastern hemispheres**, in the **southern part of the Asian continent**.\n\n" +
        "**Brazil** lies in the **western hemisphere**, in the **northern part of the South American continent**; **some part lies in the northern hemisphere and most of it in the southern hemisphere**.\n\n" +
        "**So they differ in three ways:** east against west of the Prime Meridian; wholly north against mostly south of the Equator; and the south of their continent against the north of it.",
      table: {
        columns: ["Way they differ", "India", "Brazil"],
        rows: [
          { cells: ["East or west", "Eastern hemisphere", "Western hemisphere"], pyqExampleId: "09a017e0-4c09-4dc3-8ddb-5323131b5ae6" },
          { cells: ["North or south", "Wholly northern hemisphere", "Mostly southern, a small part northern"] },
          { cells: ["Place in the continent", "Southern part of Asia", "Northern part of South America"] },
        ],
      },
      pyqExampleId: "09a017e0-4c09-4dc3-8ddb-5323131b5ae6",
      selfCheckExample: {
        prompt: "In which part of their own continents do India and Brazil lie?",
        steps: ["India lies in the southern part of Asia.", "Brazil lies in the northern part of South America."],
        answer: "India in the south of Asia; Brazil in the north of South America.",
      },
      practiceSet: [
        { prompt: "Which of the two countries lies in the western hemisphere?", answer: "Brazil" },
        { prompt: "Which of the two countries lies wholly north of the Equator?", answer: "India" },
      ],
      traps: [
        {
          title: "Name the line for each difference",
          body: "East or west is about the **Prime Meridian**; north or south is about the **Equator**. Say which line you mean, or the difference is unclear.",
        },
      ],
    },
  ],
};
