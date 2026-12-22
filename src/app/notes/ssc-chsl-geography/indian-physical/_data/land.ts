import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_GIP_LAND_NOTE: SubtopicNote = {
  subtopicName: "Location, Relief and Islands of India",
  title: "Location, Relief and Islands of India",
  oneLineDefinition:
    "Where India lies on the globe, how long its coast is and which States sit on it, the channels between its islands, the three Himalayan ranges, the belts of the northern plains and the old plateau of the south.",
  whyItMatters:
    "Six questions in the bank, five from the 2024 shifts and one from the 2025 shifts. Two ask about the coast and the coastal States, one about an island channel, one about a Himalayan range and two about the plains and the plateau. Each one pairs a name with a place, so learn the pairs in the order the land runs: north to south, coast to coast.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslgipla-coast",
      name: "India's place on the globe, its coast and the coastal States",
      intuition:
        "India sits wholly north of the equator and east of Greenwich, with the Tropic of Cancer running across its middle. Its long coast is shared by nine mainland States, and each of them has its own official language.",
      definition:
        "- **Latitude**: from about 8°4′N to 37°6′N. **Longitude**: from about 68°7′E to 97°25′E.\n" +
        "- The **Tropic of Cancer** (23°30′N) cuts the country into two nearly equal halves. It passes through **eight States**: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.\n" +
        "- **Standard Meridian**: 82°30′E, through Mirzapur in Uttar Pradesh. The sun rises about **two hours** earlier in Arunachal Pradesh than in western Gujarat.\n" +
        "- **Area**: about 3.28 million square kilometres, about 2.4% of the world's land, the **seventh largest** country. The land frontier is about **15,200 km** long, and the longest border is with **Bangladesh**.\n" +
        "- **Coastline**: the old figure of **7,516.6 km** (measured in 1970) was revised in 2024, with a new way of measuring, to **11,098.81 km**. **Gujarat** has the longest coastline of any State on both counts.\n" +
        "- **Southernmost point**: Indira Point on Great Nicobar. The mainland ends at **Kanyakumari**.",
      table: {
        columns: ["Coastal State", "Official language", "Coast"],
        rows: [
          { cells: ["Gujarat", "Gujarati", "Arabian Sea"] },
          { cells: ["Maharashtra", "Marathi", "Arabian Sea"] },
          { cells: ["Goa", "Konkani", "Arabian Sea"], pyqExampleId: "7e87204a-6a86-4f31-8d45-808e4dbd0950" },
          { cells: ["Karnataka", "Kannada", "Arabian Sea"] },
          { cells: ["Kerala", "Malayalam", "Arabian Sea"] },
          { cells: ["Tamil Nadu", "Tamil", "Bay of Bengal"] },
          { cells: ["Andhra Pradesh", "Telugu", "Bay of Bengal"] },
          { cells: ["Odisha", "Odia", "Bay of Bengal"] },
          { cells: ["West Bengal", "Bengali", "Bay of Bengal"] },
        ],
      },
      pyqExampleId: "10428a62-37f5-4780-a1f7-8b3b0ba8d3a6",
      selfCheckExample: {
        prompt: "The Tropic of Cancer crosses India. Name the two States it passes through in the north-east.",
        steps: [
          "The line enters from Gujarat in the west and runs east through Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand and West Bengal.",
          "After Bangladesh it crosses India again in the north-east, through Tripura and then Mizoram.",
        ],
        answer: "Tripura and Mizoram",
      },
      practiceSet: [
        { prompt: "Which Indian State has the longest coastline?", answer: "Gujarat" },
        { prompt: "Through which town does India's Standard Meridian (82°30′E) pass?", answer: "Mirzapur, Uttar Pradesh" },
        { prompt: "What is the official language of Kerala?", answer: "Malayalam" },
        { prompt: "Through how many Indian States does the Tropic of Cancer pass?", answer: "Eight" },
        { prompt: "With which neighbour does India share its longest land border?", answer: "Bangladesh" },
      ],
      traps: [
        {
          title: "The coastline figure changed in 2024",
          body: "Older books give **7,516.6 km**. The figure measured again in 2024 is **11,098.81 km**. The coast did not grow: it was measured in finer detail. If a question says \"revised\" or \"new\", pick the larger figure.",
        },
        {
          title: "Goa speaks Konkani, Karnataka speaks Kannada",
          body: "The two names look alike. **Konkani** is the official language of **Goa**, **Kannada** of **Karnataka**. In a match question, fix the pair you are surest of (Kerala and Malayalam) and strike out every option that breaks it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgipla-islands",
      name: "The island groups and the channels between them",
      intuition:
        "India's islands come in two groups: the Andaman and Nicobar Islands in the Bay of Bengal and the Lakshadweep in the Arabian Sea. The channels between them are named after the line of latitude they lie near, so a channel's number tells you how far south it is.",
      definition:
        "- **Andaman and Nicobar Islands** (Bay of Bengal): the Andamans lie to the north, the Nicobars to the south. **Barren Island** here is India's only active volcano. **Saddle Peak** in North Andaman is the highest point. The capital, Port Blair, was renamed **Sri Vijaya Puram** in 2024.\n" +
        "- **Lakshadweep** (Arabian Sea): small **coral** islands off Kerala. The capital is **Kavaratti**. **Minicoy** is the island at the southern end.\n" +
        "- A channel with a bigger number lies further north: the Ten Degree Channel is in the Bay of Bengal, the Nine and Eight Degree Channels in the Arabian Sea.\n" +
        "- **Palk Strait** lies between Tamil Nadu and Sri Lanka, with the **Gulf of Mannar** to its south.",
      table: {
        columns: ["Water body", "Sea", "What lies on each side"],
        rows: [
          { cells: ["Coco Channel", "Bay of Bengal", "North Andaman and the Coco Islands of Myanmar"] },
          { cells: ["Duncan Passage", "Bay of Bengal", "South Andaman and Little Andaman"] },
          { cells: ["Ten Degree Channel", "Bay of Bengal", "The Andaman group and the Nicobar group"], pyqExampleId: "5b866d6c-b4e8-4b1c-9900-bf4aa3c149fc" },
          { cells: ["Great Channel (Six Degree)", "Bay of Bengal", "Great Nicobar and Sumatra in Indonesia"] },
          { cells: ["Nine Degree Channel", "Arabian Sea", "Minicoy and the main Lakshadweep group"] },
          { cells: ["Eight Degree Channel", "Arabian Sea", "Minicoy and the Maldives"] },
          { cells: ["Palk Strait", "Bay of Bengal", "Tamil Nadu and Sri Lanka"] },
        ],
      },
      pyqExampleId: "5b866d6c-b4e8-4b1c-9900-bf4aa3c149fc",
      selfCheckExample: {
        prompt: "Which water body lies between Great Nicobar and the Indonesian island of Sumatra?",
        steps: [
          "Great Nicobar is the last island of the Nicobar group, at India's southern tip.",
          "The water between it and Sumatra is the Great Channel, also called the Six Degree Channel.",
        ],
        answer: "The Great Channel (Six Degree Channel)",
      },
      practiceSet: [
        { prompt: "Which channel separates Minicoy from the Maldives?", answer: "The Eight Degree Channel" },
        { prompt: "Which water body lies between South Andaman and Little Andaman?", answer: "The Duncan Passage" },
        { prompt: "Where is India's only active volcano?", answer: "Barren Island, in the Andaman and Nicobar Islands" },
        { prompt: "What is the capital of Lakshadweep?", answer: "Kavaratti" },
        { prompt: "Which strait lies between Tamil Nadu and Sri Lanka?", answer: "The Palk Strait" },
      ],
      traps: [
        {
          title: "The Nine Degree Channel is in the Arabian Sea",
          body: "The **Ten Degree Channel** is the one in the Bay of Bengal, between the Andamans and the Nicobars. The **Nine** and **Eight Degree** Channels are near Lakshadweep, on either side of Minicoy.",
        },
        {
          title: "Lakshadweep is coral, the Andamans are not",
          body: "**Lakshadweep** is made of small **coral** islands in the Arabian Sea. The **Andaman and Nicobar** Islands are the tops of a drowned mountain chain in the Bay of Bengal, and one of them, Barren Island, is a volcano.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgipla-himalaya",
      name: "The three ranges of the Himalayas",
      intuition:
        "Walk from the plains north into the Himalayas and the ranges rise in three steps: low hills of loose sediment first, then the middle range of hill stations, then the snow wall of the highest peaks.",
      definition:
        "The Himalayas are young fold mountains made of **three parallel ranges**, highest in the north:\n" +
        "- **Himadri** (the Great or Inner Himalaya): the most continuous range, about **6,000 m** high on average, with the highest peaks (Everest, Kanchenjunga). Its core is granite and it is snow-covered all year.\n" +
        "- **Himachal** (the Lesser Himalaya): about 3,700 to 4,500 m. Its main ranges are the **Pir Panjal** (the longest), the **Dhaula Dhar** and the **Mahabharat** of Nepal. The Kashmir, Kangra and Kullu valleys and most hill stations are here.\n" +
        "- **Shiwaliks** (the Outer Himalaya): the **outermost** and lowest range, about 900 to 1,100 m, made of **unconsolidated sediments** brought down by rivers from the north. The flat valleys between the Himachal and the Shiwaliks are called **duns**: Dehra Dun, Kotli Dun, Patli Dun.\n" +
        "- North of the Himadri lie the **Trans-Himalayan** ranges: the **Karakoram**, Ladakh and Zaskar.",
      table: {
        columns: ["Range", "Other name", "Height", "Remember"],
        rows: [
          { cells: ["Himadri", "Great or Inner Himalaya", "About 6,000 m on average", "The highest peaks, snow all year"] },
          { cells: ["Himachal", "Lesser Himalaya", "3,700 to 4,500 m", "Pir Panjal, Dhaula Dhar, hill stations"] },
          { cells: ["Shiwaliks", "Outer Himalaya", "900 to 1,100 m", "Loose sediments, duns such as Dehra Dun"], pyqExampleId: "396ba104-73ba-49b4-85e6-103b4286fab7" },
        ],
      },
      pyqExampleId: "396ba104-73ba-49b4-85e6-103b4286fab7",
      selfCheckExample: {
        prompt: "The Pir Panjal belongs to which range of the Himalayas?",
        steps: [
          "The Pir Panjal is not snow-bound all year and is not made of loose sediment.",
          "It is the longest range of the middle step, the Himachal or Lesser Himalaya.",
        ],
        answer: "The Himachal (Lesser Himalaya)",
      },
      practiceSet: [
        { prompt: "What are the flat longitudinal valleys between the Lesser Himalaya and the Shiwaliks called?", answer: "Duns" },
        { prompt: "Which is the most continuous and highest range of the Himalayas?", answer: "The Himadri (Great Himalaya)" },
        { prompt: "In which Himalayan range are most of the hill stations found?", answer: "The Himachal (Lesser Himalaya)" },
        { prompt: "Name one Trans-Himalayan range north of the Himadri.", answer: "The Karakoram (also the Ladakh or Zaskar range)" },
        { prompt: "What is the average height of the Himadri?", answer: "About 6,000 metres" },
      ],
      traps: [
        {
          title: "Kanchenjunga is a peak, not a range",
          body: "**Kanchenjunga** is a peak of the **Himadri**. The **Pir Panjal** and **Dhaula Dhar** are ranges of the **Himachal**. When an option list mixes peaks and ranges, a question about a range rules the peaks out first.",
        },
        {
          title: "Outer means lowest, not highest",
          body: "The **outer** range is the one nearest the plains, the **Shiwaliks**, and it is the lowest. The **inner** range, the **Himadri**, is the highest. Do not read \"outer\" as \"top\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgipla-plains",
      name: "The belts of the northern plains and the old peninsular plateau",
      intuition:
        "The northern plains are young: rivers built them from silt brought down from the Himalayas. The peninsular plateau is very old: it is a broken piece of a southern supercontinent. Learn the plains as belts you cross walking south from the hills.",
      definition:
        "**The northern plains**, built by the Indus, the Ganga and the Brahmaputra and their tributaries, run in four belts from the foot of the hills southwards:\n" +
        "- **Bhabar**: a narrow belt (about 8 to 16 km wide) of **pebbles** at the foot of the Shiwaliks. Streams sink into it and vanish.\n" +
        "- **Terai**: south of the Bhabar, where the streams come up again. It is **wet and marshy**, with thick forest and wildlife.\n" +
        "- **Bhangar**: the **older alluvium**, lying above the flood level like a terrace. It forms the **largest part** of the plains, and its soil holds lime nodules called **kankar**.\n" +
        "- **Khadar**: the **newer alluvium** of the flood plains, laid down again almost every year, very fertile.\n" +
        "- The land between two rivers is a **doab**.\n\n" +
        "**The peninsular plateau** is one of the oldest landmasses on Earth, made of old crystalline, igneous and metamorphic rocks. It is a block of **Gondwana land**, the southern supercontinent that once joined India with Africa, South America, Australia and Antarctica. North of the Narmada lie the **Central Highlands** (the Malwa plateau and, to the east, Chotanagpur); south of it lies the triangular **Deccan Plateau**, edged by the **Western Ghats** (higher and unbroken, highest peak **Anai Mudi**, 2,695 m) and the **Eastern Ghats** (broken by rivers, highest peak Mahendragiri, 1,501 m). The **Aravallis** of Rajasthan are among the oldest fold mountains in the world.",
      table: {
        columns: ["Belt", "Made of", "Where", "Remember"],
        rows: [
          { cells: ["Bhabar", "Pebbles and boulders", "Foot of the Shiwaliks", "Streams vanish"] },
          { cells: ["Terai", "Wet, marshy ground", "South of the Bhabar", "Streams reappear, thick forest"] },
          { cells: ["Bhangar", "Older alluvium", "Above the flood level", "Largest part, kankar nodules"], pyqExampleId: "299db888-63b7-4185-a6db-5f348755b1a6" },
          { cells: ["Khadar", "Newer alluvium", "The flood plains", "Renewed nearly every year"] },
        ],
      },
      pyqExampleId: "299db888-63b7-4185-a6db-5f348755b1a6",
      selfCheckExample: {
        prompt: "A farmer's field lies on the flood plain of the Ganga and gets fresh silt almost every year. Which belt of the northern plains is it on?",
        steps: [
          "Fresh silt every year means new alluvium.",
          "New alluvium of the flood plains is the khadar belt.",
        ],
        answer: "Khadar",
      },
      practiceSet: [
        { prompt: "In which belt of the northern plains do streams sink into pebbles and disappear?", answer: "The Bhabar" },
        { prompt: "Which belt of the northern plains is wet and marshy, with thick forests?", answer: "The Terai" },
        { prompt: "What is the land between two rivers called?", answer: "A doab" },
        { prompt: "What is the highest peak of the Western Ghats?", answer: "Anai Mudi (2,695 m)" },
        { prompt: "Which mountains of Rajasthan are among the oldest fold mountains in the world?", answer: "The Aravallis" },
      ],
      traps: [
        {
          title: "Bhangar is old, khadar is new",
          body: "**Bhangar** is the **older** alluvium above the flood level, with kankar. **Khadar** is the **newer** alluvium on the flood plains. The Bhabar and the Terai are not alluvium belts at all: one is pebbles, the other marsh.",
        },
        {
          title: "Gondwana had more than one continent",
          body: "The plateau was part of **Gondwana**, which held Africa, South America, Australia and Antarctica with India. **North America, Europe and Asia** made up **Laurasia**, the northern one. A Laurasia continent in the options can be struck out at once.",
        },
        {
          title: "The Western Ghats are the higher and unbroken ones",
          body: "The **Western Ghats** run unbroken along the west coast and are higher (Anai Mudi, 2,695 m). The **Eastern Ghats** are lower and cut into pieces by the east-flowing rivers (Mahendragiri, 1,501 m).",
        },
      ],
    },
  ],
};
