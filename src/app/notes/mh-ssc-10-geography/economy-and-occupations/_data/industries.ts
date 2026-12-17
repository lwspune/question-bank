import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_EO_INDUSTRIES_NOTE: SubtopicNote = {
  subtopicName: "Minerals, Industries and Manufacturing",
  title: "Minerals, Industries and Manufacturing: Mining and Industry in Brazil and India",
  oneLineDefinition:
    "Brazil mines mainly in its mineral-rich east and highlands and builds industry in the south and south-east, while India's industries cluster near raw materials, power and big cities.",
  whyItMatters:
    "Seven questions, six of them from board papers: salt-producing states of India (2020), limits on mining in Brazil's interior and Digboi on the map of India (2022), the share of secondary activities in GDP (2025), and the coal regions of Brazil on the map and Brazil's industries in detail (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyeo-mining",
      name: "Mining in Brazil and India",
      intuition:
        "A mine needs three things: a known deposit, a way to reach it and a way to carry the ore out. Brazil's east has all three; its forested interior does not.",
      definition:
        "**Brazil:**\n" +
        "- The **eastern part** is rich in **iron ore, manganese, nickel, copper, bauxite, tungsten, diamonds**, etc.\n" +
        "- **Limitations in the interior:** **inaccessibility**, **lack of knowledge of potential reserves** and **dense forests**.\n" +
        "- Because of increasing demand in the country, mining has developed well in the **highland region**.\n" +
        "- On the book's map of major primary activities (figure 8.3), manganese, bauxite and iron ore lie in the east and the highlands, and **coal** in the **far south**.\n\n" +
        "**India:**\n" +
        "- The **Chhota Nagpur plateau** is a big storehouse of minerals; mining is the main occupation of the people there.\n" +
        "- **Coal:** Korba in Chhattisgarh and eastern Maharashtra.\n" +
        "- **Mineral oil wells:** Digboi in Assam, Mumbai High in the Arabian Sea near Maharashtra, Kalol and Koyali in Gujarat. Oil and natural gas reserves have been found at the mouth of the river Godavari.\n" +
        "- **Marble** and such stones: Rajasthan, and Cuddapah in Andhra Pradesh.",
      table: {
        columns: ["Place", "Mineral or mining fact"],
        rows: [
          { cells: ["Eastern Brazil and its highlands", "Iron ore, manganese, nickel, copper, bauxite, tungsten, diamonds"] },
          { cells: ["Interior and west of Brazil", "Little mining: inaccessible, reserves not known, dense forests"], pyqExampleId: "df13ef58-1b8a-46ac-b19c-f537c128b0d7", noteAmber: "Board 2022 asked this reason; the book's exercise asks it for the western part." },
          { cells: ["Far south of Brazil", "Coal (on the book's map)"], pyqExampleId: "400ffadb-1bc7-4cfb-aa15-45be1ed92859", noteAmber: "Board 2026 asked to mark the coal producing regions of Brazil." },
          { cells: ["Chhota Nagpur plateau", "A big storehouse of different minerals"] },
          { cells: ["Korba (Chhattisgarh), eastern Maharashtra", "Coal"] },
          { cells: ["Digboi (Assam), Mumbai High, Kalol and Koyali (Gujarat)", "Mineral oil wells"], pyqExampleId: "eb32cda5-17d9-4ef4-a9a4-826c0a446c44", noteAmber: "Board 2022 asked to mark the Digboi oil refinery in Assam on the map of India." },
          { cells: ["Rajasthan, Cuddapah (Andhra Pradesh)", "Marble and similar stones"] },
        ],
      },
      pyqExampleId: "df13ef58-1b8a-46ac-b19c-f537c128b0d7",
      selfCheckExample: {
        prompt: "Name four minerals found in the eastern part of Brazil.",
        steps: [
          "The book lists the minerals of eastern Brazil.",
          "They are iron ore, manganese, nickel, copper, bauxite, tungsten and diamonds.",
        ],
        answer: "Any four: iron ore, manganese, nickel, copper, bauxite, tungsten, diamonds.",
      },
      practiceSet: [
        { prompt: "Which plateau is a big storehouse of minerals in India?", answer: "The Chhota Nagpur plateau" },
        { prompt: "Where is coal mined in Chhattisgarh?", answer: "Korba" },
        { prompt: "Where have reserves of mineral oil and natural gas been found in the east of India?", answer: "At the mouth of the river Godavari" },
      ],
      traps: [
        {
          title: "Three limitations, in the book's words",
          body: "Mining is limited in Brazil's interior (the western part) because of **inaccessibility**, **lack of knowledge of potential reserves** and **dense forests**. Give all three.",
        },
        {
          title: "Coal is in the south",
          body: "On the book's map Brazil's coal lies in the **far south**, while iron ore, manganese and bauxite are in the east and the highlands. Do not shade the Amazon basin for coal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyeo-industries",
      name: "Industries in Brazil and India",
      intuition:
        "Heavy industry settles where its raw material and power are close; industries that need no particular raw material settle near big cities. That one idea explains most of the map.",
      definition:
        "**Brazil:**\n" +
        "- **Major industries:** iron and steel, **automobile assembly**, **petroleum processing**, chemicals and **cement**.\n" +
        "- **Technology-based industries** have been the most dynamic in recent years, but have not outpaced traditional industries.\n" +
        "- **Food processing** (sugar), **cotton textiles**, **silk** and **woollen** industries have developed well.\n" +
        "- Most large industries are concentrated in the **south and south-east**. The **north-east** is traditionally the poorest part, but is beginning to attract new investment.\n\n" +
        "**India:**\n" +
        "- The distribution of industries is **highly uneven**, partly because raw materials and power are unevenly spread, and partly because enterprises and finance are concentrated in **large towns**.\n" +
        "- **Jharkhand, Orissa, Chhattisgarh, Madhya Pradesh**, parts of Rajasthan, Karnataka and Tamil Nadu hold most metallic minerals, so the **north-eastern part of the peninsula** has heavy metallurgical industries and almost all the **steel centres**, helped by coal, refractory materials and cheap power from the **Damodar Valley Corporation** and thermal projects.\n" +
        "- **Agro-based** industries (cotton, jute, sugar) are in the raw-material areas; **forest-based** industries (paper, plywood, matches, resins, lac) are in forest areas; Kerala's coast has **coir, copra and fish canning**.\n" +
        "- **Refineries:** Koyali, Digboi, Noonmati and Bongaigaon near the oil areas; **Mathura and Barauni** in the interior.\n" +
        "- **Salt:** Gujarat, Rajasthan and Tamil Nadu produce the bulk.\n" +
        "- Engineering, electricals, automobile, fertiliser and consumer industries, which need no particular raw material, are found all over the country, mostly near **big cities**.",
      table: {
        columns: ["Point", "Brazil", "India"],
        rows: [
          { cells: ["Main industries", "Iron and steel, automobile assembly, petroleum processing, chemicals, cement, sugar, textiles", "Steel and metals, cotton, jute, sugar, paper, refineries, cement, engineering"], pyqExampleId: "85ef2119-069b-4e80-8693-ece8730b2e38", noteAmber: "Board 2026 asked a detailed answer on Brazil's industries." },
          { cells: ["Where concentrated", "South and south-east", "Near raw materials and power (north-eastern peninsula), and near big cities"] },
          { cells: ["Industries based on local raw materials", "Sugar and cotton textiles", "Salt in Gujarat, Rajasthan and Tamil Nadu; coir, copra and fish canning on Kerala's coast"], pyqExampleId: "b61141e1-457c-4839-927f-0770a2c7f266", noteAmber: "Board 2020: Bihar was the odd man out among salt-producing states." },
          { cells: ["Secondary sector share of GDP (2016)", "27.5%", "26%"], pyqExampleId: "e4227516-e507-46ff-9241-90ea803d0f07", noteAmber: "Board 2025 asked where the share of secondary activities in GDP is more: Brazil." },
        ],
      },
      pyqExampleId: "85ef2119-069b-4e80-8693-ece8730b2e38",
      selfCheckExample: {
        prompt: "Mathura and Barauni refineries are not near the coast or an oil field. Where are the other refineries named in the book located?",
        steps: [
          "The book names Koyali, Digboi, Noonmati and Bongaigaon refineries.",
          "These are situated close to the petroleum-producing areas.",
        ],
        answer: "Koyali, Digboi, Noonmati and Bongaigaon are close to the petroleum-producing areas.",
      },
      practiceSet: [
        { prompt: "Name three forest-based industries of India.", answer: "Any three: paper, plywood, matches, resins, lac" },
        { prompt: "Where are most of the large industries of Brazil concentrated?", answer: "In the south and south-east" },
        { prompt: "Which industries are concentrated on the coastal belt of Kerala?", answer: "Coir, copra and fish canning" },
      ],
      traps: [
        {
          title: "Rajasthan makes salt, Bihar does not",
          body: "The book names **Gujarat, Rajasthan and Tamil Nadu** as producing the bulk of India's salt. Rajasthan has no coast, yet it is a salt state; Bihar is not.",
        },
        {
          title: "Two reasons for uneven industry",
          body: "India's industries are unevenly spread because (1) raw materials and power are unevenly distributed and (2) enterprises, finance and other conditions are concentrated in large towns. Give both.",
        },
      ],
    },
  ],
};
