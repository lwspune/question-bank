import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GIP_CLIMATE_NOTE: SubtopicNote = {
  subtopicName: "Climate, Seasons and Soils of India",
  title: "Climate, Seasons and Soils of India",
  oneLineDefinition:
    "The four seasons India's weather office counts, the winds that bring rain or heat in each, where the rain falls heavily or hardly at all, and the soils that come out of it.",
  whyItMatters:
    "Nine questions in the bank, every one of them EASY: five from the June shifts and four from the May shifts. Each asks which wind or season does a named thing, which region gets the most or the least rain, or which soil suits cotton. These are the quickest marks in the chapter if the pairs are learnt.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugipcl-seasons",
      name: "The four seasons and their winds",
      intuition:
        "India's year is not spring, summer, autumn and winter. It is a cool dry winter, a hot dry summer, a long wet monsoon and a short season when the monsoon pulls back. " +
        "Each season has its own wind, and RRB names the wind and asks for the season, or the other way round.",
      definition:
        "The India Meteorological Department counts **four seasons**:\n" +
        "- **Winter (cold weather)**, about December to February. **Western Disturbances**, low-pressure systems from the **Mediterranean** carried east by the westerly jet stream, bring **winter rain** to Punjab, Haryana and nearby areas (good for the rabi crop) and snow to the western Himalaya.\n" +
        "- **Summer (hot weather or pre-monsoon)**, about March to May. The **Loo**, a hot, dry, dusty afternoon wind, blows over the **northern plains** in May and June. Pre-monsoon showers have local names: **mango showers** in Kerala and Karnataka, **Kalbaisakhi** (Nor'westers) in West Bengal and Assam.\n" +
        "- **Rainy season (south-west monsoon)**, about June to September.\n" +
        "- **Post-monsoon (retreating monsoon)**, about October to December.\n" +
        "**Spring is not one of the four.**",
      table: {
        columns: ["Wind or shower", "Season", "Where"],
        rows: [
          { cells: ["Western Disturbances", "Winter", "North-west India"], pyqExampleId: "2cd97b5f-4379-401c-8a3f-e3992b4b9e1d" },
          { cells: ["Loo", "Summer", "Northern plains"], pyqExampleId: "aeb180e7-b89f-4c99-aa65-d8f17f3281a0" },
          { cells: ["Mango showers", "Summer (pre-monsoon)", "Kerala and Karnataka"] },
          { cells: ["Kalbaisakhi", "Summer (pre-monsoon)", "West Bengal and Assam"] },
        ],
      },
      pyqExampleId: "2cd97b5f-4379-401c-8a3f-e3992b4b9e1d",
      selfCheckExample: {
        prompt: "Which crop season gains from the winter rain of north-west India, and what brings that rain?",
        steps: [
          "Winter rain in Punjab and Haryana comes from the Western Disturbances, which start over the Mediterranean.",
          "Crops sown in winter are rabi crops, so the rain helps the rabi crop.",
        ],
        answer: "The rabi crop; the rain comes from the Western Disturbances.",
      },
      practiceSet: [
        { prompt: "How many seasons does the India Meteorological Department count?", answer: "Four" },
        { prompt: "What is the hot, dry wind of the northern plains in May and June called?", answer: "The Loo" },
        { prompt: "What are the pre-monsoon showers of Kerala and Karnataka called?", answer: "Mango showers" },
        { prompt: "From which sea region do the Western Disturbances come?", answer: "The Mediterranean" },
      ],
      traps: [
        {
          title: "No spring in the official list",
          body: "The four seasons are **winter, summer, the south-west monsoon and the post-monsoon**. Spring is a word from poems and calendars, not from the weather office.",
        },
        {
          title: "The Loo is a summer wind",
          body: "The **Loo** blows in the **hot weather season**, before the monsoon arrives. It does not belong to the cold season or to the retreating monsoon.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugipcl-monsoon",
      name: "Monsoon branches and where the rain falls",
      intuition:
        "The summer monsoon comes from the south-west and splits in two around the peninsula. One arm hits the Western Ghats head on; the other sweeps up the Bay of Bengal into the north-east. " +
        "In winter the wind turns round and blows from the north-east, and that is when Tamil Nadu gets most of its rain.",
      definition:
        "The rain pattern:\n" +
        "- The **Arabian Sea branch** of the south-west monsoon strikes the **Western Ghats** and soaks the **west coast**.\n" +
        "- The **Bay of Bengal branch** brings rain to the **north-east** and up the Ganga plains.\n" +
        "- The **Coromandel coast (Tamil Nadu)** gets most of its rain from **October to December**, from the **north-east (retreating) monsoon**, which picks up moisture over the Bay of Bengal.\n" +
        "- **Over 200 cm a year**: the **western slopes of the Western Ghats**, the north-east and the Andaman and Nicobar Islands. **Mawsynram** in Meghalaya is among the wettest places on Earth.\n" +
        "- **Rain shadow**: the **interior Deccan**, behind the Ghats, gets far less.\n" +
        "- **Very little rain**: the **Thar**, with an **arid and semi-arid** climate, and **Ladakh**, a cold desert.",
      table: {
        columns: ["Region", "Rain", "Why"],
        rows: [
          { cells: ["West coast", "Heavy, June to September", "Arabian Sea branch meets the Ghats"], pyqExampleId: "dccad9a2-7dbf-4647-b1cb-65530f96f8ae" },
          { cells: ["Western Ghats, windward side", "Over 200 cm", "Faces the south-west monsoon"], pyqExampleId: "7df3e8f0-cbad-4ba6-b0fd-2465d96ed985" },
          { cells: ["Coromandel coast", "Most in October to December", "North-east monsoon"], pyqExampleId: "41879ab4-44f2-4466-b851-7aa56ab612e0" },
          { cells: ["Interior Deccan", "Low", "Rain shadow of the Ghats"] },
          { cells: ["Thar desert", "Very low", "Arid and semi-arid climate"], pyqExampleId: "66b89181-3cce-4f3e-a4ce-d5122c97c8f4" },
        ],
      },
      pyqExampleId: "41879ab4-44f2-4466-b851-7aa56ab612e0",
      selfCheckExample: {
        prompt: "Which branch of the summer monsoon brings heavy rain to Meghalaya and Assam?",
        steps: [
          "The south-west monsoon splits into an Arabian Sea branch and a Bay of Bengal branch.",
          "The Arabian Sea branch waters the west coast; the Bay of Bengal branch sweeps north into the north-east.",
        ],
        answer: "The Bay of Bengal branch of the south-west monsoon.",
      },
      practiceSet: [
        { prompt: "Which part of the Deccan lies in the rain shadow of the Western Ghats?", answer: "The interior Deccan plateau" },
        { prompt: "In which months does Tamil Nadu get most of its rain?", answer: "October to December" },
        { prompt: "Which branch of the south-west monsoon strikes the Western Ghats?", answer: "The Arabian Sea branch" },
        { prompt: "What kind of climate does the Thar desert have?", answer: "Arid and semi-arid" },
        { prompt: "Which cold desert region of India gets very little rain?", answer: "Ladakh" },
      ],
      traps: [
        {
          title: "Tamil Nadu's rain comes in winter",
          body: "The **Coromandel coast** stays fairly dry in the summer monsoon, because it lies in the lee of the Ghats. Its main rain comes from the **north-east monsoon** in **October to December**, not from Western Disturbances.",
        },
        {
          title: "The windward slope gets the rain",
          body: "Over 200 cm falls on the **western, windward** slopes of the Ghats. The **interior Deccan** on the other side lies in the **rain shadow** and gets much less.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugipcl-soils",
      name: "The main soil types and their crops",
      intuition:
        "A soil is the rock below it, broken down by the weather above it. Lava rock in a dry plateau gives a sticky black soil; heavy rain and heat wash out a soil until only iron and aluminium are left. " +
        "Match the soil to its rock and its rain, and the crop follows.",
      definition:
        "The soils RRB asks about:\n" +
        "- **Alluvial**: laid down by rivers, the **most widespread** soil, across the northern plains and the deltas. Good for wheat, rice and sugarcane.\n" +
        "- **Black (regur)**: formed from the **Deccan basalt** lava rock. Clayey, it **holds moisture** for long, and is rich in lime and magnesium, so it is ideal for **cotton** and is called **black cotton soil**.\n" +
        "- **Red**: red from **iron oxide**, on the old crystalline rocks of the eastern and southern Deccan.\n" +
        "- **Laterite**: formed by heavy **leaching** in places of high rain and heat. Suited to **tea, coffee and cashew**.\n" +
        "- **Arid (desert)**: sandy and often saline, in western Rajasthan.",
      table: {
        columns: ["Soil", "Formed from or by", "Suits"],
        rows: [
          { cells: ["Alluvial", "River deposits", "Wheat, rice, sugarcane"] },
          { cells: ["Black (regur)", "Deccan basalt lava", "Cotton"], pyqExampleId: "55356e9b-a8bc-4a56-ac51-67ee9d7117da" },
          { cells: ["Red", "Old crystalline rock, iron oxide", "Millets, pulses, groundnut"] },
          { cells: ["Laterite", "Leaching under heavy rain", "Tea, coffee, cashew"] },
        ],
      },
      pyqExampleId: "55356e9b-a8bc-4a56-ac51-67ee9d7117da",
      selfCheckExample: {
        prompt: "Which soil forms by heavy leaching under high rain and heat, and which plantation crop suits it?",
        steps: [
          "Heavy rain washes the minerals out of the soil, leaving iron and aluminium behind. That is laterite.",
          "Laterite suits plantation crops such as tea, coffee and cashew.",
        ],
        answer: "Laterite soil; it suits crops such as tea, coffee and cashew.",
      },
      practiceSet: [
        { prompt: "From which rock is black soil formed?", answer: "Deccan basalt (lava) rock" },
        { prompt: "Which is the most widespread soil of India?", answer: "Alluvial soil" },
        { prompt: "What gives red soil its colour?", answer: "Iron oxide" },
        { prompt: "What is black soil also called?", answer: "Regur, or black cotton soil" },
      ],
      traps: [
        {
          title: "Cotton wants black soil, not alluvial",
          body: "Alluvial soil is the most widespread, but **cotton** is tied to **black (regur)** soil, because its clay holds moisture through the dry months.",
        },
        {
          title: "Laterite comes from leaching, not lava",
          body: "**Black** soil comes from **lava** rock. **Laterite** comes from heavy rain **leaching** a soil in a hot place. Do not swap the two causes.",
        },
      ],
    },
  ],
};
