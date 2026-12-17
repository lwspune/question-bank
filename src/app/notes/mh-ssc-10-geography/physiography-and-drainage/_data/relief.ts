import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_PD_RELIEF_NOTE: SubtopicNote = {
  subtopicName: "Mountains, Plateaus and Plains",
  title: "Mountains, Plateaus and Plains: Himalayas, Peninsula and the Brazilian Highlands",
  oneLineDefinition:
    "India has the young fold Himalayas, the flat North Indian Plains and the old plateaus of the Peninsula; Brazil has the extensive Brazilian Highlands, the Great Escarpment, the Amazon plains and the Pantanal wetland.",
  whyItMatters:
    "Eighteen questions, eleven of them from board papers: Brazil's highest peak, named, matched or marked (2020, 2022, 2024, 2025), the North Indian Plains in detail (2022), the Himalayas in detail and a short note on the escarpment (2024), the Pantanal as a match and as the odd one out among plateau regions (2025, 2026), marking the Aravalis and the Sunderbans as right or wrong (2026). Pico de Neblina is the single most asked fact of this chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssypd-himalayas",
      name: "The Himalayas",
      intuition:
        "The Himalayas are not one wall but several parallel walls, each younger than the one behind it. The youngest, the Siwaliks, stands in front, nearest the plains.",
      definition:
        "- The Himalayas is **one of the young fold mountains in the world** and a **major mountain system of the Asian continent**.\n" +
        "- It extends from the **Pamir Knot in Tajikistan** to the east. In India it extends from **Jammu and Kashmir to Arunachal Pradesh**.\n" +
        "- It is **not a single mountain range**: there are **many parallel ranges**.\n" +
        "- **From south to north:** the **Siwaliks** (the southernmost and the **youngest**), the **Lesser Himalayas**, the **Greater Himalayas (Himadri)** and the **Trans Himalayan ranges**. These ranges are **young to old** respectively.\n" +
        "- **From west to east:** the **Western (Kashmir) Himalayas**, the **Central (Kumaun) Himalayas** and the **Eastern (Assam) Himalayas**.\n" +
        "- On figure 3.1 the land above 6000 m lies in the **north** of India.\n" +
        "- Most major Himalayan rivers originate from **glaciers** (taught with the rivers).",
      table: {
        columns: ["Range (south to north)", "Age"],
        rows: [
          { cells: ["Siwaliks", "Youngest; the southernmost range"], pyqExampleId: "0c4c2deb-cfcb-479b-966d-b79bc8efa296" },
          { cells: ["Lesser Himalayas", "Older than the Siwaliks"] },
          { cells: ["Greater Himalayas (Himadri)", "Older still"] },
          { cells: ["Trans Himalayan ranges", "Oldest; the northernmost"], pyqExampleId: "b34c2761-0387-498b-98f1-8099774f7045", noteAmber: "Board 2024 asked detailed information on the Himalayas." },
        ],
      },
      pyqExampleId: "b34c2761-0387-498b-98f1-8099774f7045",
      selfCheckExample: {
        prompt: "Name the three divisions of the Himalayas from west to east, with their other names.",
        steps: ["The western part is the Kashmir Himalayas.", "The central part is the Kumaun Himalayas; the eastern part is the Assam Himalayas."],
        answer: "Western (Kashmir), Central (Kumaun) and Eastern (Assam) Himalayas.",
      },
      practiceSet: [
        { prompt: "Which is the southernmost and youngest range of the Himalayas?", answer: "The Siwaliks" },
        { prompt: "What is another name for the Greater Himalayas?", answer: "Himadri" },
        { prompt: "From where to where do the Himalayas extend in India?", answer: "From Jammu and Kashmir to Arunachal Pradesh" },
      ],
      traps: [
        {
          title: "Young to old means south to north",
          body: "The Siwaliks in the **south** are the **youngest**; the Trans Himalayan ranges in the **north** are the oldest. Do not reverse the order.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-plains",
      name: "The North Indian Plains",
      intuition:
        "Rivers coming down from the Himalayas dropped their load for ages and built a flat, fertile floor between the mountains and the plateau. That floor is the North Indian Plains.",
      definition:
        "- The North Indian Plains lie **between the Himalaya Mountains in the north and the Peninsula in the south**, and extend from **Rajasthan and Punjab in the west to Assam in the east**.\n" +
        "- They are **mostly a flat, low lying area**, divided into two parts by the Aravalis.\n" +
        "- **East of the Aravalis:** the basin of the river Ganga, the **Ganga Plains**, which **slope eastward**. Most of **West Bengal and Bangladesh** together form the **delta of the Ganga-Brahmaputra system**, the **Sunderbans**, considered to be the **world's largest delta**.\n" +
        "- **The western part** is occupied by **desert**, the **Thar Desert or Marusthali**, covering most of **Rajasthan**.\n" +
        "- **North of the desert** lie the **plains of Punjab**, west of the Aravalis and Delhi ranges. They were formed by the **depositional work of the river Sutluj and its tributaries**, they **slope towards the west**, and their **very fertile soil** supports a lot of agriculture.",
      table: {
        columns: ["Part", "Where", "Key facts"],
        rows: [
          { cells: ["Ganga Plains", "East of the Aravalis", "Basin of the Ganga; slope eastward"], pyqExampleId: "a53b8b2c-d86f-4d9e-9940-d7f58b76e5f4", noteAmber: "Board 2022 asked the characteristics of the North Indian Plains." },
          { cells: ["Sunderbans", "Most of West Bengal and Bangladesh", "Delta of the Ganga-Brahmaputra system; the world's largest delta"], pyqExampleId: "fccfa90d-c340-4b6a-b130-05bc59cbb3c7", noteAmber: "Board 2026: right or wrong (right)." },
          { cells: ["Thar Desert (Marusthali)", "The west; most of Rajasthan", "Desert"] },
          { cells: ["Punjab Plains", "North of the desert, west of the Aravalis", "Built by the Sutluj and its tributaries; slope west; very fertile"] },
        ],
      },
      pyqExampleId: "fccfa90d-c340-4b6a-b130-05bc59cbb3c7",
      selfCheckExample: {
        prompt: "In which direction do the Punjab Plains slope, and which river built them?",
        steps: ["The Punjab Plains were formed by the depositional work of the Sutluj and its tributaries.", "Their slope is towards the west."],
        answer: "They slope towards the west; built by the Sutluj and its tributaries.",
      },
      practiceSet: [
        { prompt: "What is another name for the Thar Desert?", answer: "Marusthali" },
        { prompt: "In which direction do the Ganga Plains slope?", answer: "Eastward" },
        { prompt: "Between which two divisions do the North Indian Plains lie?", answer: "The Himalayas in the north and the Peninsula in the south" },
      ],
      traps: [
        {
          title: "The two plains slope opposite ways",
          body: "The **Ganga Plains slope east**, towards the Bay of Bengal; the **Punjab Plains slope west**. The Aravalis separate the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-peninsula",
      name: "The Peninsula and its plateaus",
      intuition:
        "South of the plains, India rises into old, hard plateau land, edged by hill ranges on the north, the middle and both coasts.",
      definition:
        "- **The area lying to the south of the North Indian Plains and tapering towards the Indian Ocean is called the Indian Peninsula.** It consists of **many plateaus and hill ranges**.\n" +
        "- The **Aravalis** in the north are the **oldest fold mountains** here. On figure 3.1 they run diagonally across **Rajasthan**, from the south-west towards Delhi in the north-east; the **Mewar (Mewad) Plateau** lies at their foothills on the east and the **Marwar Plateau** on the west.\n" +
        "- A **series of plateaus borders the plains**: on figure 3.1, the Mewar, Malwa, Bundelkhand and Baghelkhand plateaus lie between the Aravalis and the Chhota Nagpur Plateau.\n" +
        "- The **Vindhya and Satpuda ranges** lie in the central part.\n" +
        "- The hilly regions of the **Western Ghats (Sahyadris)** and the **Eastern Ghats** edge the Deccan Plateau, which includes the **Maharashtra, Telangana and Karnataka plateaus**.\n" +
        "- **Like Brazil, India too has an ancient plateau**: the Peninsula, as Brazil has its old highlands.\n\n" +
        "To mark the Aravalis, draw the mountain symbol as a narrow belt running diagonally across Rajasthan, name it and show it in the index.",
      table: {
        columns: ["Part of the Peninsula", "Fact from the book or figure 3.1"],
        rows: [
          { cells: ["Aravalis", "Oldest fold mountains; across Rajasthan, south-west to north-east"], pyqExampleId: "d9c12895-0f49-43ee-b8d1-e798f78afaef", noteAmber: "Board 2026 asked to mark the Aravalis on India." },
          { cells: ["Plateau at the Aravali foothills", "Mewar (Mewad) Plateau"], pyqExampleId: "400185fe-03b5-4c70-b086-1d63d23b9686" },
          { cells: ["Plateaus from south to north", "Karnataka, Maharashtra, Bundelkhand"], pyqExampleId: "405b460b-43a5-4fdf-a03c-f22a4f8125a0" },
          { cells: ["Central ranges", "Vindhyas and Satpudas"] },
          { cells: ["Edges", "Western Ghats (Sahyadris) and Eastern Ghats"], pyqExampleId: "040e397e-502a-4f57-ad3e-6bd00f21bcfc" },
          { cells: ["What India shares with Brazil", "An ancient plateau"], pyqExampleId: "1685ee2f-c906-4893-b15b-bf7a22800754" },
        ],
      },
      pyqExampleId: "d9c12895-0f49-43ee-b8d1-e798f78afaef",
      selfCheckExample: {
        prompt: "Which plateau lies at the foothills of the Aravalis on their eastern side?",
        steps: ["On figure 3.1 the Aravali Range runs across Rajasthan.", "The Mewar (Mewad) Plateau lies along its eastern foot, the Marwar Plateau on its west."],
        answer: "The Mewar (Mewad) Plateau.",
      },
      practiceSet: [
        { prompt: "Which are the oldest fold mountains of the Peninsula?", answer: "The Aravalis" },
        { prompt: "Name the two ranges in the central part of the Peninsula.", answer: "The Vindhyas and the Satpudas" },
        { prompt: "Name the hill ranges that lie to the west of the Deccan Plateau.", answer: "The Western Ghats (Sahyadris)" },
      ],
      traps: [
        {
          title: "Oldest here, youngest there",
          body: "The **Aravalis** are the **oldest** fold mountains of the Peninsula; the **Himalayas** are **young** fold mountains. A question on \"old fold mountains\" in India wants the Aravalis.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-brazil-highlands",
      name: "Brazil's highlands, highest peak and plains",
      intuition:
        "Brazil's high ground is old and worn down, so even its highest peak is far lower than the Himalayas. The low ground is the vast forested Amazon basin and the swampy Pantanal.",
      definition:
        "**The Highlands:**\n" +
        "- Southern Brazil is occupied by an extensive plateau: the **Brazilian Highlands, Brazilian Shield or Brazilian Plateau**. The Brazilian and Guyana Highlands together form the **core of the South American continent**.\n" +
        "- A **shield** is the core of a continent, made of **igneous crystalline and high grade metamorphic rocks**, from **580 million to 2 billion years** old.\n" +
        "- The **highest peak of Brazil, Pico de Neblina, is 3014 m high** and lies on the **border between Brazil and Venezuela**, in the Guyana Highlands.\n" +
        "- The east and south of the Brazilian Highlands are **more than 1000 m** high; elsewhere they are **500 to 1000 m**. They **slope gently towards the north**, and the Amazon's tributaries flowing over them make **rapids and waterfalls**. The eastern slope is steep: the **escarpment**.\n\n" +
        "**The Plains:** only two areas: the **Amazon basin** in the north and the **Paraguay and Parana source region** in the south-west.\n" +
        "- **Amazon plains:** the **largest plain land** of Brazil, between the two highlands, **sloping eastwards**; about **1300 km wide in the west**, narrowing to **240 km** where the highlands come closest; mostly **tropical rainforest**, largely inaccessible because of **frequent flooding and dense undergrowth**.\n" +
        "- **Pantanal:** one of the **largest wetlands in the world**, a region of **swamps and marshes** to the south-west of the highlands, in north-western Mato Grosso do Sul, extending into Argentina. It lies in the source region of the Paraguay (sloping south) and the Parana (sloping south-west).",
      table: {
        columns: ["Feature", "Fact from the book"],
        rows: [
          { cells: ["Highest peak", "Pico de Neblina, 3014 m, on the Brazil and Venezuela border"], pyqExampleId: "067d1f22-af40-4802-842a-f7a77ef71791", noteAmber: "Board 2020, 2022, 2024 and 2025 asked this: name it, match it or mark it." },
          { cells: ["Great Escarpment", "790 m; very steep from Sao Paulo to Porto Alegre; causes a rain shadow"], pyqExampleId: "ad98b323-9f85-46b2-9c85-27a5df536aa3", noteAmber: "Board 2024 asked a short note on the escarpment." },
          { cells: ["Pantanal", "One of the largest wetlands in the world; swamps and marshes"], pyqExampleId: "f4285538-38a2-467c-b934-fba1aa1023ba", noteAmber: "Board 2025: match Brazil with Pantanal." },
          { cells: ["Not a plateau", "The Pantanal, among Maharashtra, Karnataka and Telangana"], pyqExampleId: "e0f0d8c2-9b94-4d71-b8cd-924870deb490", noteAmber: "Board 2026 asked this odd one out." },
          { cells: ["Amazon plains", "Largest plain of Brazil; slope east; tropical rainforest"] },
          { cells: ["Brazilian Shield", "Ancient rocks, 580 million to 2 billion years old"] },
        ],
      },
      pyqExampleId: "f4285538-38a2-467c-b934-fba1aa1023ba",
      selfCheckExample: {
        prompt: "Why do the tributaries of the Amazon that flow over the Brazilian Highlands form rapids and waterfalls?",
        steps: [
          "The Brazilian Highlands slope towards the north, down to the Amazon basin.",
          "Rivers flowing down this slope over the plateau edge drop in steps.",
        ],
        answer: "Because they flow down the northward slope of the highlands to the low Amazon basin.",
      },
      practiceSet: [
        { prompt: "How high is Pico de Neblina, and on which border does it lie?", answer: "3014 m; on the border between Brazil and Venezuela" },
        { prompt: "What is the width of the Amazon basin where the two highlands come closest?", answer: "About 240 km" },
        { prompt: "Name the two areas of plains in Brazil.", answer: "The Amazon basin in the north and the Paraguay and Parana source region in the south-west" },
      ],
      traps: [
        {
          title: "Pico de Neblina is 3014 m",
          body: "Write the book's height, **3014 m**, and place the peak on the **Venezuela border** in the far north, not in the Brazilian Highlands of the south.",
        },
        {
          title: "Swamp, not plateau",
          body: "Among plateau regions, the **Pantanal** is the odd one out: it is a low wetland of swamps and marshes. Maharashtra, Karnataka and Telangana are plateaus of India.",
        },
      ],
    },
  ],
};
