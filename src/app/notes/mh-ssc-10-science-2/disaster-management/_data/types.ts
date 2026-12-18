import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_DM_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Disasters",
  title: "Types of Disasters",
  oneLineDefinition:
    "A disaster is a sudden event that causes huge loss of life and property; the book sorts disasters into Geophysical, Biological and Man made, and maps their effects on the environment, health, the economy, administration and society.",
  whyItMatters:
    "17 questions, seven of them from board papers: pick the man-made disaster (2019), write two effects of a disaster shown in a picture (a railway accident in 2020, a flood in 2025), a volcano is a geological disaster, find the odd one out, and the meaning of disaster with examples (all three in 2022), and the type and effect of terrorism, forest fire and theft (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2dm-disaster",
      name: "What a disaster is: natural and man made",
      intuition:
        "A disaster comes all of a sudden and leaves huge losses behind. Some come from nature and cannot be stopped; others come from what people do, and those can be avoided.",
      definition:
        "- The United Nations defines a disaster as **the sudden event that leads to the huge loss of life and property**. The words **huge** and **sudden** are the important ones.\n" +
        "- As a disaster occurs suddenly, it **cannot be predicted**, so precautions are not possible. It affects economic, social, cultural, political, law and administration areas of life, and has **long term effects on society**.\n" +
        "- **Natural disasters**: floods, wet and dry famine, cyclones, earthquakes, volcanoes. Their avoidance is impossible, but the **loss out of them can be minimized**.\n" +
        "- **Man-made disasters** arise when the environment is damaged by the use of natural resources for our development. **Man-made disasters can be avoided.**\n" +
        "- No two disasters are alike: their period and their reasons differ. Some are **short term**, some **long term**.\n" +
        "- **Catastrophic** disasters cause total chaos, yet life returns to normal within a short time. Disasters of **long duration** are those whose after-effects are severe or grow worse with time.",
      table: {
        columns: ["Kind of disaster", "Examples in the book"],
        rows: [
          { cells: ["Natural", "Floods, wet and dry famine, cyclones, earthquakes, volcanoes"] },
          {
            cells: ["Man made", "War, terrorism, bomb blast, unknown poisonous gases, accidents"],
            pyqExampleId: "9e9308d9-4a40-4178-b1b0-61eae305f9cb",
            noteAmber: "Board 2019: leakage of toxic gases is the man-made one among earthquake, flood and meteoroid.",
          },
          { cells: ["Catastrophic", "Cyclones in Odisha, earthquakes of Gujarat and Latur, cyclones in coastal Andhra Pradesh"] },
          {
            cells: ["Long duration", "Famine, problems of crop, strikes of workers, rising levels of oceans, desertification"],
            pyqExampleId: "f3978cf5-f281-4109-afb4-0485bb75785d",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which two words in the United Nations definition of a disaster are important, and why can precautions not be taken?",
        steps: [
          "The definition: the sudden event that leads to the huge loss of life and property.",
          "The important words are sudden and huge.",
          "Because a disaster occurs suddenly, it cannot be predicted, so precautions are not possible.",
        ],
        answer: "Sudden and huge; it cannot be predicted",
      },
      practiceSet: [
        { prompt: "Name two natural disasters given in the book.", answer: "Any two of floods, wet and dry famine, cyclones, earthquakes, volcanoes" },
        { prompt: "Which kind of disaster can be avoided: natural or man made?", answer: "Man made" },
        { prompt: "Give one example of a disaster whose impact lasts for a long duration.", answer: "Famine (or desertification, rising levels of oceans, strikes of workers)" },
      ],
      pyqExampleId: "d6b2cd33-8fd7-41e5-abea-96ebb3cd21ed",
      traps: [
        {
          title: "A definition without its key words",
          body: "Write the UN definition with both key words: a sudden event that leads to huge loss of life and property.",
        },
        {
          title: "Catastrophic means long lasting",
          body: "A catastrophic disaster (the Latur earthquake) causes total chaos, but life returns to normal within a short time. Long-duration disasters are those like famine whose effects grow with time.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2dm-classify",
      name: "The book's chart of types of disasters",
      intuition:
        "The chart has three big heads. Geophysical disasters come from the earth and the air, Biological ones from plants and animals, and Man made ones from human action.",
      definition:
        "- **Geophysical** disasters have two branches: **Geological** (from the earth) and **Atmospheric** (from the weather and the sky).\n" +
        "- **Biological** disasters have two branches: **Plant** and **Animal**.\n" +
        "- **Man made** disasters have two branches: poisonous gases, atomic tests, unplanned action and accidents; and **International** ones such as war and terrorism.\n" +
        "- To classify a disaster, find it in the chart and name **both** the main type and the branch, for example: soil erosion is a Geophysical disaster of the Geological type.\n" +
        "- A disaster not named in the chart goes by its cause: a purely human act (theft) is Man made; famine is a natural disaster of long duration.",
      table: {
        columns: ["Main type", "Branch", "Examples in the chart"],
        rows: [
          { cells: ["Geophysical", "Geological", "Earthquake, volcano, tsunami, land-slides, land-fall, erosion, alkalization, flooding"] },
          { cells: ["Geophysical", "Atmospheric", "Hot and cold waves, snow-storms, snow fall, cyclones, hail storm, drought, flood, meteorite, sun spots"] },
          {
            cells: ["Biological", "Plant", "Forest fire, fungal disease spreading (Blister), weeds (aquatic, carrot grass, common grass)"],
            pyqExampleId: "6e2a6df4-1956-4ba6-b419-aadd3839b4b7",
          },
          {
            cells: ["Biological", "Animal", "Infectious viruses and bacteria (cholera, malaria, hepatitis, plague), insects, bite of poisonous animals"],
            pyqExampleId: "480f0678-ae87-4cfc-82de-4d711c6c1599",
          },
          { cells: ["Man made", "Gases and accidents", "Unknown poisonous gases, atomic test, unplanned action, accident"] },
          {
            cells: ["Man made", "International", "War, fire, bomb blast, forced migration, terrorism, rapes, child labour"],
            pyqExampleId: "55b03a01-a15b-4688-932e-6f5dc98ae0a3",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Identify the type of disaster: (a) tsunami (b) carrot grass (c) bomb blast.",
        steps: [
          "Tsunami is in the Geological branch of Geophysical disasters.",
          "Carrot grass is a weed, in the Plant branch of Biological disasters.",
          "Bomb blast is in the International branch of Man made disasters.",
        ],
        answer: "(a) Geophysical, Geological (b) Biological, Plant (c) Man made, International",
      },
      practiceSet: [
        { prompt: "A hail storm belongs to which main type and branch?", answer: "Geophysical, Atmospheric" },
        { prompt: "Cholera belongs to which main type and branch?", answer: "Biological, Animal" },
        { prompt: "An atomic test is which type of disaster?", answer: "Man made" },
        { prompt: "Name two Geological disasters other than an earthquake.", answer: "Any two of tsunami, land-slides, land-fall, erosion, alkalization, flooding" },
      ],
      pyqExampleId: "6ff3b916-aac9-44fd-9969-44a523710138",
      traps: [
        {
          title: "Forest fire as atmospheric",
          body: "The chart puts forest fire first in the Plant branch: it is a Biological disaster.",
        },
        {
          title: "Only the main type",
          body: "For 'identify the type', name the main type and the branch (Biological, Animal for hepatitis), not just one word.",
        },
        {
          title: "Flood in one branch only",
          body: "The chart names flooding under Geological and flood under Atmospheric: both are Geophysical.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2dm-effects",
      name: "Effects of disaster",
      intuition:
        "A disaster does not hurt only the place where it strikes. It reaches the environment, people's health, money, offices and leaders, so write its effects area by area.",
      definition:
        "- The book's concept map sorts the effects of a disaster into **Environmental, Medical, Economic, Administrative / Professional, Social and Political** effects.\n" +
        "- **Economic**: the effect depends on the disaster and the economy. If a **port** is destroyed, the huge cost of rebuilding it hurts the economy for a long time.\n" +
        "- **Social**: if local leadership is not strong enough, citizens become confused, and this affects their part in rescue and rehabilitation.\n" +
        "- **Administrative**: if local governing bodies are hit, the departments cannot answer the problems of the disaster, and the entire system collapses.\n" +
        "- For a picture question, first **name the disaster**, then write its effects from two or more areas of the map.",
      table: {
        columns: ["Disaster or area", "Effects the book names"],
        rows: [
          { cells: ["Environmental", "Partial or complete collapsing of buildings, drying out of water sources, contamination of water, stinky pollution from decomposing corpses of humans and animals"] },
          { cells: ["Medical", "Injuries, emotional or mental stress, increase in epidemics, death of victims"] },
          { cells: ["Economic", "Sudden increase in fund expenditure, shortage of funds for other sectors, decrease in productivity"] },
          { cells: ["Administrative / Professional", "Stress on workers, collapsing of the transport system, shortage of facilities"] },
          {
            cells: ["Flood", "Collapsing of bridges, flooding of coastal villages, shortage of food"],
            pyqExampleId: "c5080f03-be89-4714-b1a2-626fb4719f4b",
            noteAmber: "Board 2025 showed a flood picture and asked two effects.",
          },
          { cells: ["Earthquake", "Collapsing of houses, cracks developing in land"] },
          { cells: ["Forest fire and drought", "Adversely affect the environment"] },
          {
            cells: ["Railway accident", "Injuries and death of passengers, mental stress, collapse of the transport system, sudden expenditure"],
            pyqExampleId: "2e13a39f-69d3-4d34-b1d8-9a9c90fdd16e",
            noteAmber: "Board 2020 showed a railway accident and asked two effects.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Write one environmental and one medical effect of an earthquake.",
        steps: [
          "Environmental: houses and buildings collapse and cracks develop in the land.",
          "Medical: people are injured, suffer mental stress, and some die.",
        ],
        answer: "Collapsing of houses (environmental); injuries or deaths (medical)",
      },
      practiceSet: [
        { prompt: "Name two medical effects of a disaster.", answer: "Any two of injuries, emotional or mental stress, increase in epidemics, death of victims" },
        { prompt: "Why does the destruction of a port hurt the economy for a long time?", answer: "Rebuilding it needs huge expenses" },
        { prompt: "What happens in a disaster if local leadership is weak?", answer: "Citizens become confused, and their part in rescue and rehabilitation suffers" },
      ],
      pyqExampleId: "19153550-0ca5-4353-b271-9696d5dda816",
      traps: [
        {
          title: "Effects from one area only",
          body: "Two effects from two areas (say, loss of life and collapse of transport) read better than two ways of saying loss of life.",
        },
        {
          title: "Not naming the disaster in the picture",
          body: "Start a picture answer by naming the disaster shown; the effects must fit that disaster.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2dm-manmade",
      name: "Why man-made disasters have increased",
      intuition:
        "Most of today's disasters grow out of human needs and greed: more people, more chemicals, more atomic power, and more conflict between groups.",
      definition:
        "- Most disasters have occurred in the **Asian continent** and the **Pacific Ocean** region. Conditions of natural imbalance have arisen from the **greed of economic progress** of human beings.\n" +
        "- Such disasters have **increased after World War II**: old problems have become fierce, countries face instability, and harmful chemicals and atomic plants have spread.\n" +
        "- In the **Chernobyl** atomic energy plant (Ukraine), used only for electricity, a blast caused **radiation leakage**; its ill-effects are still felt there.\n" +
        "- Some disasters come from **our own unawareness**. Warning symbols around us (the book shows FLAMMABLE LIQUID, FLAMMABLE GAS and EXPLOSIVES signs) **cannot be ignored**: they help us avoid mishaps.",
      table: {
        columns: ["Reason", "What the book says"],
        rows: [
          { cells: ["Old problems have become fierce", "Increasing population and its increasing needs are now at the extreme end"] },
          { cells: ["Instability in the country", "Economic inequality, racial and religious differences; terrorism, abduction and social differences are now routine"] },
          { cells: ["Harmful chemicals", "Banned in developed countries, but such chemicals are still made in developing and poor countries"] },
          { cells: ["Atomic energy plants", "Risk of radiation leakage is increasing due to carelessness, as at Chernobyl"] },
          {
            cells: ["Ignoring warning symbols", "Fire, explosion or poisoning can follow when a warning sign is ignored"],
            pyqExampleId: "a7dc980c-f9db-413a-9672-5b0b88467158",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What happened at Chernobyl, and what lesson does the book draw from it?",
        steps: [
          "A blast in the atomic energy plant at Chernobyl, Ukraine, caused radiation leakage, and its ill-effects are still felt.",
          "Many countries now have atomic energy, and carelessness raises the risk of leakage.",
          "So disaster management has become the foremost need of almost all nations.",
        ],
        answer: "Radiation leakage after a blast; disaster management is now a need of every nation",
      },
      practiceSet: [
        { prompt: "Name two reasons for instability in a country given in the book.", answer: "Any two of economic inequality, racial differences, religious differences" },
        { prompt: "In which continent have most disasters occurred?", answer: "Asia (with the Pacific Ocean region)" },
        { prompt: "Why must warning symbols not be ignored?", answer: "They help us avoid mishaps caused by our own unawareness" },
      ],
      pyqExampleId: "86061d3f-82c9-40fe-9382-1997b031e1a5",
      traps: [
        {
          title: "Chernobyl as a weapon test",
          body: "The Chernobyl plant was used only for electricity generation; the leakage followed a blast in the plant.",
        },
        {
          title: "Chemicals are banned everywhere",
          body: "The book says harmful chemicals are banned in developed countries but are still made in developing and poor countries.",
        },
      ],
    },
  ],
};
