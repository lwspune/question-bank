import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GWH_CONTINENTS_NOTE: SubtopicNote = {
  subtopicName: "Continents, Landmarks and World Records",
  title: "Continents, Landmarks and World Records",
  oneLineDefinition:
    "The seven continents with their size, hemispheres and nicknames, a few famous volcanoes, rivers and deltas, and the long railways and energy records RRB likes to ask.",
  whyItMatters:
    "Eight questions in the bank: six from the June shifts and two from the May shifts, seven of them EASY and one MODERATE. Four are about the continents alone, two of them on Antarctica and two on Australia; the other four name a landmark or a record and ask which country or continent holds it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugwhco-continents",
      name: "The seven continents and what each is known for",
      intuition:
        "Two lines cut the globe into hemispheres: the Equator into north and south, the Prime Meridian into east and west. " +
        "Where a continent sits against those two lines, how big it is and one striking fact about it settle almost every continent question.",
      definition:
        "Learn three things for each continent:\n" +
        "- **Size order** by area, largest first: **Asia**, Africa, North America, South America, Antarctica, Europe, **Australia** (the smallest).\n" +
        "- **Hemispheres.** **Australia** lies wholly **south** of the Equator and wholly **east** of the Prime Meridian. **Antarctica** is wholly southern but spreads across every longitude. **Europe** and **North America** are wholly northern. **Africa** is the only continent crossed by **both** the Equator and the Prime Meridian.\n" +
        "- **One record or nickname.** Antarctica is the **coldest** continent, almost all under an **ice sheet** about 2 km thick, which also gives it the **highest average height** of any continent. Australia is the **Island Continent**, because sea surrounds it on every side. Asia is the largest and the most populous.",
      table: {
        columns: ["Continent", "Size rank", "Hemispheres", "Known for"],
        rows: [
          { cells: ["Asia", "1 (largest)", "Mostly northern and eastern", "Largest area and most people"] },
          { cells: ["Africa", "2", "Crossed by both the Equator and the Prime Meridian", "The Sahara, the Nile"] },
          { cells: ["North America", "3", "Northern and western", "The Prairies, the Great Lakes"] },
          { cells: ["South America", "4", "Western, mostly southern", "The Amazon, the Andes"] },
          { cells: ["Antarctica", "5", "Wholly southern, every longitude", "Coldest, ice-covered, highest average height"], pyqExampleId: "02b9c64e-d0b3-4d74-a303-976cede24199" },
          { cells: ["Europe", "6", "Wholly northern", "Many countries on a small area"] },
          { cells: ["Australia", "7 (smallest)", "Wholly southern and eastern", "The Island Continent"], pyqExampleId: "3fae10ed-424d-4125-ad49-e39c2d742d22" },
        ],
      },
      pyqExampleId: "bf1ef25b-87bb-46ed-9346-c08179f29c16",
      selfCheckExample: {
        prompt: "Which continent is the only one crossed by both the Equator and the Prime Meridian?",
        steps: [
          "The Prime Meridian passes through Europe, Africa and Antarctica.",
          "The Equator passes through South America, Africa and Asia.",
          "Only Africa appears in both lists.",
        ],
        answer: "Africa.",
      },
      practiceSet: [
        { prompt: "Which is the largest continent by area?", answer: "Asia" },
        { prompt: "Which is the smallest continent by area?", answer: "Australia" },
        { prompt: "Why is Australia called the Island Continent?", answer: "Because the sea surrounds it on every side" },
        { prompt: "What gives Antarctica the highest average height of all the continents?", answer: "Its thick ice sheet, about 2 km deep on average" },
        { prompt: "Which continent lies wholly in the Southern Hemisphere yet spreads across every longitude?", answer: "Antarctica" },
      ],
      traps: [
        {
          title: "Highest average height is Antarctica, not Asia",
          body: "Asia holds Mount Everest, the highest **point**, but its plains and lowlands pull its average down. **Antarctica** has the highest **average** height, because its ice sheet is about 2 km thick.",
        },
        {
          title: "Two southern continents, only one wholly eastern",
          body: "Both Australia and Antarctica lie wholly south of the Equator. Only **Australia** is also wholly **east** of the Prime Meridian; Antarctica reaches every longitude, east and west.",
        },
        {
          title: "Island Continent is Australia, not Antarctica",
          body: "Antarctica is also ringed by sea, but the nickname **Island Continent** belongs to **Australia**. Antarctica's tags are **coldest** and **ice-covered**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugwhco-landmarks",
      name: "Famous volcanoes, rivers and deltas",
      intuition:
        "A landmark question gives you a name and asks for its country, or gives a record and asks for its holder. " +
        "Fix each name to one place on the map and the options from the wrong continent fall away at once.",
      definition:
        "Volcanoes:\n" +
        "- **Mount Etna**: on the east coast of **Sicily, Italy**. The highest active volcano of Europe and one of the busiest on Earth, erupting every few years.\n" +
        "- **Mount Vesuvius**: near **Naples, Italy**. Its eruption in 79 CE buried the Roman town of **Pompeii**.\n" +
        "- **Stromboli**: an island volcano off Italy, called the **Lighthouse of the Mediterranean** for its constant small eruptions.\n" +
        "- **Kilimanjaro**: in **Tanzania**, Africa's highest peak, a dormant volcano.\n" +
        "- **Mauna Loa**: on **Hawaii, USA**, the largest active volcano on Earth.\n\n" +
        "Rivers and deltas:\n" +
        "- The **Nile** (Africa) is usually given as the **longest** river; the **Amazon** (South America) carries the **most water**.\n" +
        "- The **Ganga-Brahmaputra delta** (India and Bangladesh) is the **largest delta** in the world. Most of **Bangladesh** stands on it, and its fertile silt feeds one of the densest populations on Earth.",
      table: {
        columns: ["Landmark", "Where", "Remember it for"],
        rows: [
          { cells: ["Mount Etna", "Sicily, Italy", "Europe's highest active volcano, erupts often"], pyqExampleId: "029c33a6-9856-484d-976c-13ac44a93677" },
          { cells: ["Mount Vesuvius", "Near Naples, Italy", "Buried Pompeii in 79 CE"] },
          { cells: ["Stromboli", "Island off southern Italy", "Lighthouse of the Mediterranean"] },
          { cells: ["Kilimanjaro", "Tanzania", "Africa's highest peak"] },
          { cells: ["Mauna Loa", "Hawaii, USA", "Largest active volcano on Earth"] },
          { cells: ["Nile", "North-east Africa", "Longest river"] },
          { cells: ["Amazon", "South America", "Most water of any river"] },
          { cells: ["Ganga-Brahmaputra delta", "India and Bangladesh", "Largest delta, crowded Bangladesh"], pyqExampleId: "24ac3c51-e3cb-41f6-9447-c0bacb85df44" },
        ],
      },
      pyqExampleId: "029c33a6-9856-484d-976c-13ac44a93677",
      selfCheckExample: {
        prompt: "Which volcano buried the Roman town of Pompeii, and in which country does it stand?",
        steps: [
          "Pompeii lay near the Bay of Naples.",
          "The volcano beside it is Mount Vesuvius, in Italy. (Etna is the other big Italian volcano, but it is on Sicily.)",
        ],
        answer: "Mount Vesuvius, Italy.",
      },
      practiceSet: [
        { prompt: "Which is the highest peak of Africa?", answer: "Kilimanjaro, in Tanzania" },
        { prompt: "Which river carries the most water in the world?", answer: "The Amazon" },
        { prompt: "Which is the largest delta in the world?", answer: "The Ganga-Brahmaputra delta" },
        { prompt: "Which Italian volcano is called the Lighthouse of the Mediterranean?", answer: "Stromboli" },
        { prompt: "Which is the largest active volcano on Earth?", answer: "Mauna Loa, on Hawaii" },
      ],
      traps: [
        {
          title: "Etna is Sicily, Vesuvius is Naples",
          body: "Both are Italian volcanoes. **Etna** stands on the island of **Sicily** and erupts often; **Vesuvius** stands on the mainland near **Naples** and is the one that buried **Pompeii**.",
        },
        {
          title: "Longest river and biggest river are different records",
          body: "The **Nile** is usually given as the **longest** river, but the **Amazon** carries far **more water** than any other river. Read whether the question asks for length or volume.",
        },
        {
          title: "Kilimanjaro is in Tanzania",
          body: "Kilimanjaro is often seen from Kenya, but the mountain itself stands in **Tanzania**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugwhco-records",
      name: "Long railways and the hydropower record",
      intuition:
        "A transcontinental railway is named for the land it crosses, so the question is really asking where its two ends are. " +
        "Know the end points and the continent follows.",
      definition:
        "Transcontinental railways:\n" +
        "- **Trans-Siberian Railway** (Russia): **St Petersburg and Moscow to Vladivostok**, the **longest** railway line in the world, crossing from Europe into Asia.\n" +
        "- **Orient Express**: **Paris to Istanbul**, through Strasbourg, Munich, Vienna, Budapest and Bucharest. Almost the whole line lies in **Europe**; only Istanbul touches Asia.\n" +
        "- **Canadian Pacific Railway**: **Montreal to Vancouver**, across Canada.\n" +
        "- **Union and Central Pacific**: **New York to San Francisco**, the first line across the USA.\n" +
        "- **Australian Trans-Continental Railway**: **Perth to Sydney**, west coast to east coast.\n\n" +
        "Hydropower: **China** has by far the largest installed hydropower capacity of any country (IRENA figures for 2025), and its **Three Gorges Dam** on the **Yangtze** is the biggest hydropower station in the world. Brazil, the USA and Canada come next, well behind.",
      table: {
        columns: ["Railway or record", "From and to, or holder", "Continent or country"],
        rows: [
          { cells: ["Trans-Siberian Railway", "St Petersburg and Moscow to Vladivostok", "Russia, Europe into Asia"] },
          { cells: ["Orient Express", "Paris to Istanbul", "Europe"], pyqExampleId: "4b0bab33-9b9a-4538-80c8-a1f50013b94d" },
          { cells: ["Canadian Pacific Railway", "Montreal to Vancouver", "Canada, North America"] },
          { cells: ["Union and Central Pacific", "New York to San Francisco", "USA, North America"] },
          { cells: ["Australian Trans-Continental Railway", "Perth to Sydney", "Australia"] },
          { cells: ["Largest hydropower capacity", "China", "Asia"], pyqExampleId: "07483061-0b5b-416f-8fe4-fb0612505416" },
          { cells: ["Three Gorges Dam", "Yangtze River", "China"] },
        ],
      },
      pyqExampleId: "4b0bab33-9b9a-4538-80c8-a1f50013b94d",
      selfCheckExample: {
        prompt: "A railway runs from Perth on one coast to Sydney on the other. Which continent does it cross?",
        steps: [
          "Perth is on the west coast and Sydney on the east coast of the same landmass.",
          "That line is the Australian Trans-Continental Railway.",
        ],
        answer: "Australia.",
      },
      practiceSet: [
        { prompt: "Which is the longest railway line in the world?", answer: "The Trans-Siberian Railway" },
        { prompt: "Which railway links Montreal and Vancouver?", answer: "The Canadian Pacific Railway" },
        { prompt: "Which country has the largest installed hydropower capacity in the world?", answer: "China" },
        { prompt: "On which river does the Three Gorges Dam stand?", answer: "The Yangtze" },
      ],
      traps: [
        {
          title: "Orient Express is European, Trans-Siberian is mostly Asian",
          body: "The **Orient Express** ran Paris to Istanbul, almost wholly in **Europe**. The **Trans-Siberian** starts in European Russia but most of its length runs across **Siberia, in Asia**.",
        },
        {
          title: "China, not Brazil, leads hydropower",
          body: "Brazil has very large dams and rivers, but **China**'s total installed hydropower capacity is far larger than any other country's.",
        },
      ],
    },
  ],
};
