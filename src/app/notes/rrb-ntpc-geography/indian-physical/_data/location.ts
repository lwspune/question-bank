import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GIP_LOCATION_NOTE: SubtopicNote = {
  subtopicName: "Location, Neighbours and Islands",
  title: "Location, Neighbours and Islands",
  oneLineDefinition:
    "Which countries touch India and along which States, how long each land border is, and how the Andaman and Nicobar and Lakshadweep island groups are laid out.",
  whyItMatters:
    "Nine questions in the bank: five on neighbours (direction, border length, the one ASEAN land neighbour, which territory touches Afghanistan) and four on the islands, two of them on Barren Island.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgiplo-neighbours",
      name: "Land and sea neighbours",
      intuition:
        "India has seven land neighbours and two island neighbours across the sea. Most questions pin one of them by a direction, a border length or the States it touches, so learn the countries as one list sorted by border length.",
      definition:
        "- India lies wholly in the **Northern Hemisphere**. The mainland runs from about **8°4′ N to 37°6′ N** and **68°7′ E to 97°25′ E**, and the **Tropic of Cancer** passes almost through its middle.\n" +
        "- The land border is about **15,100 km** long and touches **seven** countries.\n" +
        "- **Bangladesh** has the longest border with India, not China. **Afghanistan** has the shortest.\n" +
        "- **Pakistan** is the neighbour to the **north-west**; Nepal and Bhutan lie to the north; China to the north and north-east; Myanmar and Bangladesh to the east.\n" +
        "- **Myanmar** is the only member of **ASEAN** that shares a land border with India, so it is the land route of the Act East policy.\n" +
        "- Across the sea to the south lie **Sri Lanka** (across the Palk Strait and the Gulf of Mannar) and the **Maldives** (south of Lakshadweep).\n" +
        "- Since the 2019 reorganisation the 106 km border with Afghanistan falls in the Union Territory of **Ladakh** (in the Gilgit-Baltistan area India claims).",
      table: {
        columns: ["Neighbour", "Land border (km)", "Indian States and UTs on the border"],
        rows: [
          { cells: ["Bangladesh", "4,096", "West Bengal, Assam, Meghalaya, Tripura, Mizoram"] },
          { cells: ["China", "3,488", "Ladakh, Himachal Pradesh, Uttarakhand, Sikkim, Arunachal Pradesh"] },
          { cells: ["Pakistan", "3,323", "Gujarat, Rajasthan, Punjab, Jammu and Kashmir, Ladakh"], pyqExampleId: "2ccc541e-c148-4f43-893f-940222976015" },
          { cells: ["Nepal", "1,751", "Uttarakhand, Uttar Pradesh, Bihar, West Bengal, Sikkim"] },
          { cells: ["Myanmar", "1,643", "Arunachal Pradesh, Nagaland, Manipur, Mizoram"] },
          { cells: ["Bhutan", "699", "Sikkim, West Bengal, Assam, Arunachal Pradesh"] },
          { cells: ["Afghanistan", "106", "Ladakh"], pyqExampleId: "5ad72e8a-46a4-41bc-b7fd-98f599ce1bfd" },
        ],
      },
      pyqExampleId: "b6b67c30-4501-4e75-9015-96aef4012104",
      selfCheckExample: {
        prompt: "Put Nepal, Myanmar and Bhutan in order of the length of their land border with India, longest first, and name the one State that borders both Myanmar and Bangladesh.",
        steps: [
          "Nepal 1,751 km, Myanmar 1,643 km, Bhutan 699 km.",
          "Mizoram appears in both the Myanmar list and the Bangladesh list.",
        ],
        answer: "Nepal, then Myanmar, then Bhutan. Mizoram borders both Myanmar and Bangladesh.",
      },
      practiceSet: [
        { prompt: "Which country has the longest land border with India?", answer: "Bangladesh (about 4,096 km)" },
        { prompt: "Which country has the shortest land border with India?", answer: "Afghanistan (106 km)" },
        { prompt: "Name India's two island neighbours to the south across the sea.", answer: "Sri Lanka and the Maldives" },
        { prompt: "Which line of latitude passes almost through the middle of India?", answer: "The Tropic of Cancer" },
        { prompt: "Name the four Indian States that border Myanmar.", answer: "Arunachal Pradesh, Nagaland, Manipur and Mizoram" },
      ],
      traps: [
        {
          title: "China's border is not the longest",
          body: "China is the biggest neighbour, so students guess it has the longest border. **Bangladesh** has the longest land border with India, about 4,096 km, against China's 3,488 km.",
        },
        {
          title: "Afghanistan touches Ladakh, not Jammu and Kashmir",
          body: "Older books put the Afghanistan border in Jammu and Kashmir. Since the 2019 reorganisation that area falls in the Union Territory of **Ladakh**, so a question set after 2019 wants Ladakh.",
        },
        {
          title: "Bhutan and Nepal are not ASEAN members",
          body: "Bhutan, Nepal and Bangladesh are SAARC members. **Myanmar** is the only ASEAN country with a land border with India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiplo-islands",
      name: "Island groups and the channels between them",
      intuition:
        "India's islands come in two very different groups. In the Bay of Bengal, the Andaman and Nicobar Islands are the tops of a drowned mountain chain and carry India's only active volcano. In the Arabian Sea, Lakshadweep is a scatter of small coral islands.",
      definition:
        "- **Andaman and Nicobar Islands** (Bay of Bengal): a long chain of islands with a total area of about **8,249 sq km**. The Andaman group lies to the north, the Nicobar group to the south.\n" +
        "- **Barren Island**, east of the main Andaman islands, is India's **only active volcano**. **Narcondam** is a dormant volcano in the same sea.\n" +
        "- **Indira Point** on Great Nicobar is the southernmost point of India.\n" +
        "- **Lakshadweep** (Arabian Sea): small **coral** islands and atolls, about 32 sq km in all, capital **Kavaratti**. It has no volcano.\n" +
        "- Each channel is named after the parallel of latitude it lies near, so the number places it: **Ten Degree** lies furthest north and **Six Degree** furthest south.",
      table: {
        columns: ["Channel or strait", "Separates", "Water body"],
        rows: [
          { cells: ["Duncan Passage", "South Andaman and Little Andaman", "Bay of Bengal"] },
          { cells: ["Ten Degree Channel", "Little Andaman and Car Nicobar (the Andaman group from the Nicobar group)", "Bay of Bengal"], pyqExampleId: "6d259e3a-51e4-4a84-9c03-901a3b1514bb" },
          { cells: ["Six Degree Channel", "Great Nicobar and Sumatra (Indonesia)", "Indian Ocean"] },
          { cells: ["Nine Degree Channel", "The main Lakshadweep islands and Minicoy", "Arabian Sea"] },
          { cells: ["Eight Degree Channel", "Minicoy and the Maldives", "Arabian Sea"] },
          { cells: ["Palk Strait", "Tamil Nadu and Sri Lanka", "Bay of Bengal side, north of the Gulf of Mannar"] },
        ],
      },
      pyqExampleId: "1bdf7d71-a812-47a8-964a-1a68c19d4f19",
      selfCheckExample: {
        prompt: "A ship sails south from Car Nicobar to Great Nicobar and then on to Sumatra. Which channel does it cross on the last leg, and in which Union Territory did its trip start?",
        steps: [
          "Car Nicobar and Great Nicobar are both in the Nicobar group, part of the Andaman and Nicobar Islands.",
          "The water between Great Nicobar and Sumatra is the Six Degree Channel.",
        ],
        answer: "The Six Degree Channel; the trip started in the Andaman and Nicobar Islands.",
      },
      practiceSet: [
        { prompt: "Where is India's only active volcano?", answer: "Barren Island, in the Andaman and Nicobar Islands" },
        { prompt: "What kind of islands make up Lakshadweep?", answer: "Small coral islands and atolls" },
        { prompt: "Which channel separates Minicoy from the Maldives?", answer: "The Eight Degree Channel" },
        { prompt: "On which island is Indira Point, the southernmost point of India?", answer: "Great Nicobar" },
        { prompt: "Which strait lies between Tamil Nadu and Sri Lanka?", answer: "The Palk Strait" },
        { prompt: "About how large is the total area of the Andaman and Nicobar Islands?", answer: "About 8,249 sq km" },
      ],
      traps: [
        {
          title: "Ten Degree and Nine Degree are in different seas",
          body: "The **Ten Degree Channel** is in the Bay of Bengal, between Little Andaman and Car Nicobar. The **Nine Degree Channel** is in the Arabian Sea, between the Lakshadweep islands and Minicoy. The numbers are close; the seas are not.",
        },
        {
          title: "Lakshadweep has no volcano",
          body: "Barren Island is in the **Andaman and Nicobar Islands**. Lakshadweep and Minicoy are coral islands, so an option naming them for the volcano is wrong.",
        },
      ],
    },
  ],
};
