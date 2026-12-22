import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_ND_CYCLONES_NOTE: SubtopicNote = {
  subtopicName: "Cyclones and Floods",
  title: "Cyclones and Floods in India: Causes, Effects and Control",
  oneLineDefinition:
    "A cyclone is a storm of strong winds spiralling round a centre of low pressure, born over a warm sea. A flood is the spreading of water over land that is normally dry, caused by heavy rain, cyclones and the misuse of rivers and land.",
  whyItMatters:
    "3 questions, all written answers. A 2-mark answer in 2023 asked why the eastern coast of India gets more cyclones. Two 4-mark answers followed: justify that cyclones are hazardous (2024) and explain the causes of floods (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxnd-cyclone-coast",
      name: "What a cyclone is and why the east coast is hit",
      intuition:
        "Warm sea water heats the air above it. The warm, moist air rises fast and leaves low pressure below, so air rushes in from all sides and starts to spin. Over the warm Bay of Bengal this happens far more often than over the Arabian Sea.",
      definition:
        "- **Cyclone:** a system of very strong winds that blow in a spiral round a centre of low pressure. In the northern hemisphere they turn anticlockwise.\n" +
        "- **The eye** is the calm centre of the cyclone, with light winds and clear sky. The worst winds and rain are in the wall of cloud round it.\n" +
        "- Tropical cyclones form over **warm seas**. In India most of them form over the **Bay of Bengal**, fewer over the Arabian Sea.\n" +
        "- They come mainly in **October and November**, the season of the retreating monsoon, and also in May and June.\n" +
        "- **Why the east coast is more prone:** most cyclones form over the warm Bay of Bengal, east of India; the winds carry them westward onto the eastern coast; the coast is low and flat, so winds and storm surges push far inland.\n" +
        "- States most often hit: **Odisha, Andhra Pradesh, Tamil Nadu and West Bengal**. The Odisha super cyclone of October 1999 was one of the worst.",
      authoredExample: {
        prompt: "Why does the west coast of India get fewer cyclones than the east coast? (2 marks)",
        steps: [
          "Point 1: fewer cyclones form over the Arabian Sea than over the Bay of Bengal.",
          "Point 2: the cyclones of the Bay of Bengal move westward, so they reach the east coast and not the west.",
        ],
        answer: "The Arabian Sea breeds fewer cyclones, and the Bay of Bengal cyclones move west onto the eastern coast",
      },
      selfCheckExample: {
        prompt: "Name the calm centre of a cyclone, and the two months in which most cyclones strike India.",
        steps: [
          "The calm centre is the eye of the cyclone.",
          "Most cyclones come in October and November, after the monsoon starts to retreat.",
        ],
        answer: "The eye; October and November",
      },
      practiceSet: [
        { prompt: "In which direction do cyclone winds turn in the northern hemisphere?", answer: "Anticlockwise" },
        { prompt: "Name two Indian states often struck by cyclones from the Bay of Bengal.", answer: "Odisha and Andhra Pradesh (also Tamil Nadu, West Bengal)" },
        { prompt: "Over which kind of sea do tropical cyclones form?", answer: "Over warm seas" },
      ],
      pyqExampleId: "73b5f7ab-4438-4913-b127-90659358da06",
      traps: [
        {
          title: "The eye as the most dangerous part",
          body: "The eye is calm. The strongest winds and heaviest rain are in the cloud wall round the eye, so danger returns after the eye passes.",
        },
        {
          title: "Cyclones only in the summer monsoon",
          body: "Most Indian cyclones strike in October and November, the retreating monsoon season, with a second spell in May and June.",
        },
        {
          title: "Only one reason for the east coast",
          body: "A 2-mark answer needs two reasons: cyclones form in the Bay of Bengal east of India, and they move westward onto a low, flat coast.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxnd-cyclone-hazard",
      name: "Why cyclones are hazardous and how to reduce the harm",
      intuition:
        "A cyclone brings three dangers at once: wind that flattens houses, rain that floods fields, and the sea itself rising onto the land. Warnings and shelters cannot stop the storm, but they can save lives.",
      definition:
        "- **Strong winds** uproot trees and electric poles and destroy houses.\n" +
        "- **Heavy rain** causes floods.\n" +
        "- **Storm surge:** huge waves push sea water over the coast. Salt water spoils fertile land for years.\n" +
        "- People and animals lose their lives; crops, roads, bridges, railways and communication lines are damaged.\n" +
        "- Drinking water gets polluted and diseases spread. Fishermen lose boats and nets, and the economy of the region suffers.\n" +
        "- **Reducing the harm:** early warnings by the India Meteorological Department, moving people to cyclone shelters in time, strong houses, and belts of trees and mangroves along the coast that break the force of wind and waves.",
      table: {
        columns: ["Hazard", "What it does"],
        rows: [
          { cells: ["Strong winds", "Uproot trees and electric poles, destroy houses"] },
          { cells: ["Heavy rain", "Floods rivers and fields"] },
          { cells: ["Storm surge", "Sea water floods the coast and makes the soil salty"] },
          { cells: ["Damage to services", "Roads, bridges, railways, power and phone lines break"] },
          { cells: ["After the storm", "Polluted drinking water, disease, loss of livelihood"] },
        ],
        caption: "Board 2024 asked you to justify \"Cyclones are hazardous\" (4 marks): write four separate effects.",
      },
      selfCheckExample: {
        prompt: "Write two steps that reduce loss of life when a cyclone is forecast.",
        steps: [
          "Warn people early, using the forecast of the India Meteorological Department.",
          "Move people from the coast to cyclone shelters before the storm arrives.",
        ],
        answer: "Early warning and timely shift to cyclone shelters",
      },
      practiceSet: [
        { prompt: "What is a storm surge?", answer: "Huge waves that a cyclone pushes over the coast, flooding it with sea water" },
        { prompt: "How do mangroves along the coast help during a cyclone?", answer: "They break the force of the wind and waves" },
        { prompt: "Why does a coastal field give poor crops for years after a cyclone?", answer: "Sea water brought in by the storm surge makes the soil salty" },
      ],
      pyqExampleId: "f9f777b8-afe9-4f83-91f3-2cc2de6bf5e1",
      traps: [
        {
          title: "Listing only wind damage",
          body: "Wind is one hazard. A 4-mark answer also names flooding rain, the storm surge, loss of life and the damage that lasts after the storm.",
        },
        {
          title: "Saying cyclones can be stopped",
          body: "A cyclone cannot be stopped. What we can do is warn, evacuate and build strongly, so that the loss is smaller.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxnd-floods",
      name: "Causes of floods and their control",
      intuition:
        "A river can carry only so much water. Too much rain in too short a time, a river bed filled with silt, or bare hills that let rain rush down all at once, and the water spills over the banks.",
      definition:
        "- **Flood:** water spreading over land that is normally dry, when a river or the sea overflows.\n" +
        "- **Natural causes:** heavy and continuous rain in a short time; cloudbursts in hills; cyclones, which bring heavy rain and push sea water ashore; melting of snow and glaciers.\n" +
        "- **Human causes:** deforestation (rain runs off fast), silting of river beds (less room for water), blocking of natural drains and building on river banks, and bursting of dams or tanks or a sudden release of water from reservoirs.\n" +
        "- **Flood-prone rivers:** the Brahmaputra in Assam and the Kosi in Bihar. The Kosi is called the Sorrow of Bihar.\n" +
        "- **Control:** dams and reservoirs to hold extra water, embankments along rivers, planting trees in catchment areas, desilting river beds, keeping drains clear, and flood forecasting and warnings.",
      authoredExample: {
        prompt: "Suggest measures to control floods. (3 marks)",
        steps: [
          "Point 1: build dams and reservoirs to store the extra water of rivers.",
          "Point 2: build embankments along river banks and keep drains open.",
          "Point 3: plant trees in the catchment areas so that rain soaks in slowly.",
          "Point 4: remove silt from river beds and give early flood warnings.",
        ],
        answer: "Dams and reservoirs, embankments, afforestation, desilting and early warnings",
      },
      selfCheckExample: {
        prompt: "Sort these causes of floods into natural and human: cloudburst, deforestation, melting of glaciers, building on river banks.",
        steps: [
          "Natural: cloudburst and melting of glaciers.",
          "Human: deforestation and building on river banks.",
        ],
        answer: "Natural: cloudburst, melting glaciers. Human: deforestation, building on river banks",
      },
      practiceSet: [
        { prompt: "Which river is called the Sorrow of Bihar?", answer: "The Kosi" },
        { prompt: "How does silting of a river bed cause floods?", answer: "It makes the river shallower, so it holds less water and overflows" },
        { prompt: "How does deforestation make floods worse?", answer: "Without trees, rain water runs off quickly into the rivers instead of soaking into the ground" },
      ],
      pyqExampleId: "0217a018-6fa9-434b-a007-69b4a5faa9fc",
      traps: [
        {
          title: "Rain as the only cause",
          body: "Floods also come from deforestation, silting, blocked drains, building on river banks and dam bursts. A 4-mark answer that names only rain loses marks.",
        },
        {
          title: "Causes and control mixed up",
          body: "\"Explain the causes\" wants why floods happen. Dams and embankments are measures of control; do not write them as causes.",
        },
        {
          title: "Cyclones and floods as separate stories",
          body: "A cyclone is itself a cause of floods: its heavy rain and storm surge flood the coast. Name it among the causes.",
        },
      ],
    },
  ],
};
