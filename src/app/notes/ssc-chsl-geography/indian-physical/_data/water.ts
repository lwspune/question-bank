import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_GIP_WATER_NOTE: SubtopicNote = {
  subtopicName: "Rivers, Climate and Vegetation of India",
  title: "Rivers, Climate and Vegetation of India",
  oneLineDefinition:
    "The Himalayan rivers and their Tibetan names, the uplands that divide one river system from another, the peninsular rivers and their dams, how water is saved and traded, India's monsoon climate and where its forest types grow.",
  whyItMatters:
    "Six questions in the bank, all from the 2024 shifts. Two ask about the Himalayan rivers and the water divide between them, two about a dam and an idea of water use, and two about the climate and the forests. Most pair a river, a dam or a forest with its place, so the fastest move is to strike out the options from the wrong side of India first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslgipwa-rivers",
      name: "The Himalayan rivers, their Tibetan names and the water divides",
      intuition:
        "Three great rivers start within a short walk of each other near Lake Mansarovar in Tibet, then part ways: the Indus and the Sutlej go west to the Arabian Sea, the Brahmaputra goes east to the Bay of Bengal. Each has a Tibetan name that means the mouth of an animal.",
      definition:
        "- The Himalayan rivers are **perennial**: glaciers feed them in summer and the monsoon in the rains. The peninsular rivers are mostly **seasonal**, fed by rain alone.\n" +
        "- **Indus**: rises near **Lake Mansarovar** in Tibet, enters India in **Ladakh**, and reaches the **Arabian Sea** near Karachi. The **Jhelum, Chenab, Ravi, Beas and Sutlej** join it in Pakistan. Under the **Indus Water Treaty (1960)**, India may use about 20% of its water.\n" +
        "- **Ganga**: the **Bhagirathi** from the **Gangotri glacier** and the **Alaknanda** meet at **Devprayag**. The **Yamuna** joins it at Prayagraj. With the Brahmaputra it builds the **Sundarbans delta** on the Bay of Bengal.\n" +
        "- **Brahmaputra**: rises in Tibet east of Mansarovar, flows east as the **Tsangpo**, turns south round **Namcha Barwa** and enters **Arunachal Pradesh** as the **Dihang** (Siang). **Majuli**, a river island, lies in it in Assam.\n" +
        "- **Water divide**: high ground that sends rain into two different river systems. The **Delhi Ridge**, the northern end of the Aravallis, divides the **Indus** system from the **Ganga** system. In the peninsula, the **Western Ghats** are the main water divide.",
      table: {
        columns: ["River", "Rises", "Tibetan name", "Meaning", "Reaches"],
        rows: [
          { cells: ["Indus", "Near Lake Mansarovar", "Singi Khamban", "Lion's mouth", "Arabian Sea"], pyqExampleId: "3da14258-d538-42d3-97ea-880b44f94598" },
          { cells: ["Sutlej", "Rakas Tal, near Mansarovar", "Langchen Khambab", "Elephant's mouth", "Arabian Sea, through the Indus"] },
          { cells: ["Brahmaputra", "East of Mansarovar", "Tamchok Khambab, or Tsangpo", "Horse's mouth", "Bay of Bengal"] },
          { cells: ["Karnali (Ghaghara)", "Near Mansarovar", "Mapcha Khambab", "Peacock's mouth", "Bay of Bengal, through the Ganga"] },
        ],
      },
      pyqExampleId: "3da14258-d538-42d3-97ea-880b44f94598",
      selfCheckExample: {
        prompt: "At which place do the Bhagirathi and the Alaknanda meet to form the Ganga?",
        steps: [
          "The Bhagirathi comes down from the Gangotri glacier and the Alaknanda from further east.",
          "The two join at Devprayag in Uttarakhand, and from there the river is called the Ganga.",
        ],
        answer: "Devprayag",
      },
      practiceSet: [
        { prompt: "What is the Tibetan name of the Sutlej?", answer: "Langchen Khambab (Elephant's mouth)" },
        { prompt: "By what name does the Brahmaputra flow through Tibet?", answer: "The Tsangpo" },
        { prompt: "Which hills form the main water divide of peninsular India?", answer: "The Western Ghats" },
        { prompt: "In which year was the Indus Water Treaty signed?", answer: "1960" },
        { prompt: "Which river island of Assam lies in the Brahmaputra?", answer: "Majuli" },
      ],
      traps: [
        {
          title: "The Yamuna is inside the Ganga system",
          body: "A **water divide** separates two river systems. The Yamuna is a tributary of the Ganga, so nothing divides \"the Ganga and the Yamuna\". The **Delhi Ridge** separates the **Indus** system (west) from the **Ganga** system (east).",
        },
        {
          title: "Each Tibetan name has its own animal",
          body: "**Indus**: lion (Singi Khamban). **Sutlej**: elephant (Langchen Khambab). **Brahmaputra**: horse (Tamchok Khambab). **Karnali**: peacock (Mapcha Khambab). Tie the animal to the river, not the word \"Khambab\", which all four share.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgipwa-dams",
      name: "Peninsular rivers, their dams and the ways India uses water",
      intuition:
        "Most peninsular rivers rise in the Western Ghats and flow east to the Bay of Bengal. Only the Narmada and the Tapi flow west, along rift valleys. A dam question is a river question in disguise: place the river, and its dam follows.",
      definition:
        "- **East-flowing** rivers end in deltas on the Bay of Bengal: the **Mahanadi**, the **Godavari** (the largest peninsular river, rising near Nashik), the **Krishna** (rising near Mahabaleshwar), the **Pennar** (rising in the Nandi Hills of Karnataka) and the **Kaveri** (rising in the Brahmagiri range).\n" +
        "- **West-flowing** rivers end in estuaries on the Arabian Sea: the **Narmada** (rising at **Amarkantak**, flowing through a rift valley between the Vindhyas and the Satpuras) and the **Tapi** (rising in the Satpuras in Betul).\n" +
        "- **Jawaharlal Nehru** called the dams the \"temples of modern India\".\n" +
        "- **Virtual water**: the water used to make a good, such as a crop, which is traded hidden inside it. The idea came from the British geographer **John Anthony (Tony) Allan** in the early 1990s, and it won him the Stockholm Water Prize in 2008.\n" +
        "- **Rainwater harvesting**: **Tamil Nadu** was the first State to make rooftop rainwater harvesting compulsory for every house. Old ways of saving water include **guls or kuls** (channels in the western Himalayas), **tankas** (underground tanks in Rajasthan) and **bamboo drip irrigation** (Meghalaya).",
      table: {
        columns: ["Dam", "River", "State"],
        rows: [
          { cells: ["Bhakra Nangal", "Sutlej", "Himachal Pradesh and Punjab"] },
          { cells: ["Tehri", "Bhagirathi", "Uttarakhand"] },
          { cells: ["Hirakud", "Mahanadi", "Odisha"] },
          { cells: ["Sardar Sarovar", "Narmada", "Gujarat"] },
          { cells: ["Ukai", "Tapi", "Gujarat"] },
          { cells: ["Nagarjuna Sagar", "Krishna", "Telangana and Andhra Pradesh"] },
          { cells: ["Somasila", "Pennar", "Andhra Pradesh"], pyqExampleId: "5e57588e-db89-4fd1-9bff-1c5acd823686" },
          { cells: ["Mettur", "Kaveri", "Tamil Nadu"] },
        ],
      },
      pyqExampleId: "5e57588e-db89-4fd1-9bff-1c5acd823686",
      selfCheckExample: {
        prompt: "The Hirakud dam stands on which river, and in which State?",
        steps: [
          "Hirakud is in the east of the peninsula, near Sambalpur.",
          "The big east-flowing river there is the Mahanadi, in Odisha.",
        ],
        answer: "The Mahanadi, in Odisha",
      },
      practiceSet: [
        { prompt: "On which river is the Sardar Sarovar dam built?", answer: "The Narmada" },
        { prompt: "Which two peninsular rivers flow west through rift valleys?", answer: "The Narmada and the Tapi" },
        { prompt: "Which State first made rooftop rainwater harvesting compulsory for every house?", answer: "Tamil Nadu" },
        { prompt: "What are tankas, used in Rajasthan to store rainwater?", answer: "Underground tanks" },
        { prompt: "Who called dams the temples of modern India?", answer: "Jawaharlal Nehru" },
      ],
      traps: [
        {
          title: "The Pennar is not the Krishna",
          body: "Both reach the Bay of Bengal in Andhra Pradesh. The **Krishna** carries Nagarjuna Sagar and Srisailam; the smaller **Pennar**, further south near Nellore, carries **Somasila**. Learn each dam with its own river.",
        },
        {
          title: "The Narmada and the Tapi make no delta",
          body: "The **Narmada** and the **Tapi** flow **west** into the Arabian Sea and end in **estuaries**. The big deltas (Mahanadi, Godavari, Krishna, Kaveri) are all on the **east** coast.",
        },
        {
          title: "Virtual water is Allan's idea, not a Green Revolution one",
          body: "**Virtual water** came from the geographer **Tony Allan**. **M S Swaminathan** and **Norman Borlaug** are names of the **Green Revolution** (new seeds and more grain), a different story.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgipwa-climate",
      name: "India's monsoon climate and its forest types",
      intuition:
        "India's climate is set by two things: the monsoon winds, which bring most of the year's rain in a few months, and the Himalayas, which keep out the icy winds of Central Asia. How much rain a place gets then decides which forest grows there.",
      definition:
        "- India has a **monsoon** type of climate, the kind found mainly in **south and south-east Asia**.\n" +
        "- The **Tropic of Cancer** runs across the middle, so the south is **tropical** and the north **subtropical**.\n" +
        "- The **Himalayas** block the cold winds from Central Asia, so India's winters are **milder** than Central Asia's.\n" +
        "- **Coastal** places have small differences between summer and winter (the sea evens them out). The **interior** has hot summers and cold winters.\n" +
        "- **Four seasons**: the cold season (December to February), the hot season (March to May), the advancing monsoon (June to September) and the retreating monsoon (October and November). The south-west monsoon reaches the **Kerala** coast around **1 June**. The **Tamil Nadu** coast gets much of its rain in **October and November**.\n" +
        "- **Local winds and showers**: **loo** (a hot, dry summer wind over the northern plains), **mango showers** (pre-monsoon rain in Kerala and Karnataka), **Kalbaisakhi** (evening storms in West Bengal). **Western disturbances** bring winter rain to the north-west, which helps the rabi crop.\n" +
        "- **Mawsynram** in Meghalaya gets the highest average rainfall in the world.",
      table: {
        columns: ["Forest type", "Rainfall", "Trees", "Found in"],
        rows: [
          { cells: ["Tropical evergreen", "Over 200 cm", "Ebony, mahogany, rosewood, rubber", "Western Ghats, the north-east, Andaman"] },
          { cells: ["Tropical deciduous (monsoon)", "70 to 200 cm", "Teak, sal, sandalwood, shisham", "Most of the peninsula and the plains"] },
          { cells: ["Thorn and scrub", "Under 70 cm", "Babool, khair, cactus", "Rajasthan, Gujarat, the dry Deccan"] },
          { cells: ["Mangrove (tidal)", "Coastal deltas", "Sundari, and other salt-water trees", "Sundarbans, Bhitarkanika, Coringa, Pichavaram"], pyqExampleId: "e1129c30-17d4-4db1-8eca-8a37a5404270" },
        ],
      },
      pyqExampleId: "4b3cbde9-21ca-43cd-a532-2005b7233668",
      selfCheckExample: {
        prompt: "A forest grows where rain is about 120 cm a year and its trees shed their leaves in the dry season. Which forest type is it, and name one tree from it.",
        steps: [
          "120 cm falls between 70 and 200 cm, the range of the tropical deciduous (monsoon) forests.",
          "Their trees shed leaves in the dry months. Teak is one of them.",
        ],
        answer: "Tropical deciduous (monsoon) forest; teak (or sal)",
      },
      practiceSet: [
        { prompt: "Which hot, dry wind blows over the northern plains of India in summer?", answer: "The loo" },
        { prompt: "Which tree gives the Sundarbans mangrove forest its name?", answer: "The sundari tree" },
        { prompt: "In which State is the Coringa mangrove forest, in the Godavari delta?", answer: "Andhra Pradesh" },
        { prompt: "What are the pre-monsoon showers of Kerala and Karnataka called?", answer: "Mango showers" },
        { prompt: "Which place in Meghalaya gets the highest average rainfall in the world?", answer: "Mawsynram" },
      ],
      traps: [
        {
          title: "Mangroves need a coast",
          body: "Mangroves grow only where the tide brings salt water, in **coastal deltas**. A State with **no coastline** (Telangana, Rajasthan, Manipur) has none. Strike out the landlocked States first.",
        },
        {
          title: "The coast has the milder seasons",
          body: "The sea warms the coast in winter and cools it in summer, so **coastal** places have **smaller** differences of temperature. The **interior**, far from the sea, has the extremes.",
        },
        {
          title: "Tamil Nadu's rain comes late",
          body: "Most of India gets its rain from the **south-west** monsoon in June to September. The **Tamil Nadu** coast gets much of its rain in **October and November**, from the retreating monsoon.",
        },
      ],
    },
  ],
};
