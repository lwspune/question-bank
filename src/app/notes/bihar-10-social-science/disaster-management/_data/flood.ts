import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DM_FLOOD_NOTE: SubtopicNote = {
  subtopicName: "Flood and Drought",
  title: "Flood and Drought",
  oneLineDefinition:
    "North Bihar floods almost every year from rivers coming down from Nepal, while south Bihar suffers from drought when the monsoon fails; each has its own causes, damages and ways of control.",
  whyItMatters:
    "9 questions, the biggest page of the chapter, three in each of 2024, 2025 and 2026. Five are written answers: the damage floods do (2024), the causes of drought (2024 and 2025), ways to reduce floods (2025) and how floods make land fertile (2026). Four are MCQs: the most flood-prone part of Bihar, the Sorrow of Bengal (2025) and the state it floods (2026), and the year of Bihar's severe drought.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxdm-floods",
      name: "Floods: where, why and what they do",
      intuition:
        "The rivers of north Bihar are born in the Himalayas of Nepal. In the monsoon they come down fast, full of water and silt, onto a flat plain. The water spreads over the fields and villages. It drowns crops and homes, yet when it goes it leaves fresh silt behind.",
      definition:
        "- A **flood** is when a river overflows its banks and water covers land that is usually dry.\n" +
        "- **North Bihar** is the most flood-prone part of the state. Rivers from Nepal such as the **Kosi, Gandak, Bagmati and Kamla** flood it almost every year.\n" +
        "- The **Kosi** often changes its course and is called the **Sorrow of Bihar**. The **Damodar** flooded **West Bengal** so often that it was called the **Sorrow of Bengal**, until the **Damodar Valley Corporation** built dams on it.\n" +
        "- **Causes:** heavy monsoon rain, rivers full of silt that raise their own beds, cutting of forests in the hills, and breaches in embankments.\n" +
        "- **Damage:** people and animals die; houses, roads, bridges and railway lines are destroyed; crops are ruined and good soil is washed away; drinking water gets polluted and diseases such as cholera spread; people lose their homes.\n" +
        "- **Benefit:** flood water carries fine silt from upstream. When it goes down it leaves a fresh layer of **alluvium** on the fields, so river plains stay fertile.",
      table: {
        columns: ["River", "Its name", "Where it floods"],
        rows: [
          { cells: ["Kosi", "Sorrow of Bihar", "North Bihar"], pyqExampleId: "1c52d8bb-52ca-458c-a447-9d0f903e9d8d", noteAmber: "Board 2024 asked which part of Bihar is most flood-prone: the north." },
          { cells: ["Damodar", "Sorrow of Bengal", "West Bengal"], pyqExampleId: "01452abd-2efc-4d40-a378-8400bfed6f45", noteAmber: "Board 2025 asked which river is the Sorrow of Bengal; 2026 asked the state it floods." },
          { cells: ["Gandak, Bagmati, Kamla", "Rivers from Nepal", "North Bihar"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write three kinds of damage a flood does to farming.",
        steps: [
          "Standing crops are drowned and rot.",
          "Fertile topsoil is washed away from some fields.",
          "Farm animals die and stored grain is spoilt.",
        ],
        answer: "Crops are ruined, topsoil is washed away, and animals and stored grain are lost",
      },
      practiceSet: [
        { prompt: "Which river is called the Sorrow of Bihar?", answer: "The Kosi" },
        { prompt: "Name two rivers that flood north Bihar.", answer: "The Kosi and the Gandak (also the Bagmati and the Kamla)" },
        { prompt: "Which disease often spreads after a flood, and why?", answer: "Cholera, because drinking water gets polluted" },
      ],
      pyqExampleId: "fc5f4536-ce12-4b11-a467-016333c34569",
      traps: [
        {
          title: "Kosi and Damodar mixed up",
          body: "The Kosi is the Sorrow of Bihar. The Damodar is the Sorrow of Bengal and floods West Bengal.",
        },
        {
          title: "South Bihar as the flood zone",
          body: "Floods hit north Bihar, where the rivers come from Nepal. South Bihar is the part more likely to face drought.",
        },
        {
          title: "Floods only do harm",
          body: "When asked how floods help, write that they leave fresh alluvium that renews the soil. Do not write only about the damage.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxdm-flood-control",
      name: "Ways to reduce floods: a written answer",
      intuition:
        "Fight a flood at three places: up in the hills where the water starts, along the river where it flows, and in the villages where it lands. One point for each place, plus warning and readiness, makes a full answer.",
      definition:
        "- **In the catchment:** plant trees on the hills so the soil holds rain and less runs off.\n" +
        "- **On the river:** build dams and reservoirs to store extra water; build embankments; remove silt so the river bed stays deep.\n" +
        "- **On the land:** do not build homes in the flood plain; keep drains and channels clear; build houses on raised plinths.\n" +
        "- **Warning and readiness:** give early flood warnings, keep boats, food and medicine ready, and train people for rescue.",
      formula: {
        label: "The order of a flood-control answer",
        latex: "\\text{catchment} \\rightarrow \\text{river} \\rightarrow \\text{flood plain} \\rightarrow \\text{warning and relief}",
      },
      authoredExample: {
        prompt: "A village stands on low land beside a river that floods every few years. Suggest three things the village can do to reduce the harm.",
        steps: [
          "Build new houses on raised platforms, or on higher ground away from the river.",
          "Keep the village drains clear so water can flow away quickly.",
          "Arrange a warning system and keep boats, dry food and medicines ready before the monsoon.",
        ],
        answer: "Raise houses or move to higher ground, keep drains clear, and prepare warnings and relief before the rains",
      },
      selfCheckExample: {
        prompt: "How does planting trees in the hills reduce floods in the plains?",
        steps: [
          "Tree roots hold the soil and the forest floor soaks up rain.",
          "So less water and silt rush down into the rivers at once.",
        ],
        answer: "Trees hold the soil and soak up rain, so less water and silt reach the rivers quickly",
      },
      practiceSet: [
        { prompt: "Why is desilting a river bed useful?", answer: "A deeper bed can carry more water, so the river overflows less" },
        { prompt: "Give one measure to reduce floods that is taken before the monsoon begins.", answer: "Early warning and relief planning (or repairing embankments)" },
        { prompt: "Why should houses not be built on a flood plain?", answer: "A flood plain is the land the river covers when it floods" },
      ],
      pyqExampleId: "244b30bf-afb9-4d23-a1e8-a5a4061a4171",
      traps: [
        {
          title: "Only dams in the answer",
          body: "Dams are one point. A full answer adds trees in the catchment, keeping homes off the flood plain, desilting and early warning.",
        },
        {
          title: "Embankments as a complete cure",
          body: "Embankments can break, and a breach floods land suddenly. Write them as one measure among several.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxdm-drought",
      name: "Drought: causes and kinds",
      intuition:
        "A drought does not arrive in a day. The rain is late, then it is short, then the wells go low and the fields crack. By the time people call it a drought, months have passed. That is why it is a slow disaster.",
      definition:
        "- A **drought** is a long period with much less water than normal, so crops, animals and people suffer.\n" +
        "- **Causes:** the monsoon fails or comes very late; rainfall is low or unevenly spread over time and place; forests are cut, so the land holds less water; groundwater is over-used and there is too little irrigation; high temperatures dry the soil faster.\n" +
        "- **Kinds:** meteorological (too little rain), hydrological (rivers, ponds and wells run low) and agricultural (soil too dry for crops).\n" +
        "- **In Bihar:** the south of the state is more prone to drought. Bihar faced a severe drought and famine in **1966**, when the monsoon failed over large parts of the state.\n" +
        "- **Ways to fight it:** rainwater harvesting, check dams and ponds, drip and sprinkler irrigation, crops that need less water, and planting trees.",
      table: {
        columns: ["Kind of drought", "What runs short"],
        rows: [
          { cells: ["Meteorological", "Rainfall"] },
          { cells: ["Hydrological", "Water in rivers, ponds, wells and the ground"] },
          { cells: ["Agricultural", "Moisture in the soil for crops"] },
        ],
      },
      selfCheckExample: {
        prompt: "How does over-use of groundwater make a drought worse?",
        steps: [
          "Pumping more water than the rain puts back lowers the water table.",
          "Wells and hand pumps then dry up when the rain fails.",
        ],
        answer: "It lowers the water table, so wells dry up in a dry year",
      },
      practiceSet: [
        { prompt: "Which part of Bihar is more prone to drought?", answer: "South Bihar" },
        { prompt: "Name two ways to fight drought.", answer: "Rainwater harvesting and drip irrigation (also check dams, low-water crops)" },
        { prompt: "Why is drought called a slow disaster?", answer: "It builds up over months as the rain keeps failing" },
      ],
      pyqExampleId: "eac1a155-a558-4143-8b8f-0d2af101ff42",
      traps: [
        {
          title: "Drought means no rain at all",
          body: "A drought is much LESS water than normal, often from late or uneven rain. Some rain may still fall.",
        },
        {
          title: "Only low rain given as a cause",
          body: "Low rain is one cause. Add uneven rain, cutting forests, over-use of groundwater and high temperatures for a full answer.",
        },
      ],
    },
  ],
};
