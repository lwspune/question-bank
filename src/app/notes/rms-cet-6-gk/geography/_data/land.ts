import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GE_LAND_NOTE: SubtopicNote = {
  subtopicName: "Mountains, Rivers, Soils and Forests",
  title: "Mountains, Rivers, Soils and Forests",
  oneLineDefinition:
    "India's land has old and young mountains, rivers that start in the mountains and end in a sea, soils that come from rock and rivers, and forests that change with rain and height.",
  whyItMatters:
    "Nine questions are here: three EASY, five MODERATE and one HARD. Three are about mountains (the oldest range, an old fold range, and what mountains give us), three about rivers (Agra's river, the Ganga in Bangladesh, the states a river flows through) and three about soils and forests (the soil from lava, a tree that is not tropical, the state with the most forest).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6gela-mountains",
      name: "Mountains",
      intuition:
        "Fold mountains form when rock layers are pushed and bent. Old fold mountains have been worn down for millions of years, so they are low and rounded; young fold mountains are high with sharp peaks.",
      definition:
        "- The **Aravallis** (Rajasthan) are India's **oldest** mountains, an **old fold** range. Their highest point is **Guru Shikhar** on Mount Abu.\n" +
        "- The **Himalayas** are **young fold** mountains, in three ranges: the **Himadri** (highest), the **Himachal** and the **Shivaliks** (outermost and lowest). The **Zaskar** range is also young.\n" +
        "- Mountains give us **fresh water** (rivers start from their snow and springs), **timber** from their forests, grass for animals, and places to visit.",
      table: {
        columns: ["Range", "Where", "Remember"],
        rows: [
          { cells: ["Aravalli", "Rajasthan to Delhi", "oldest; old fold"] },
          { cells: ["Himalayas", "the north", "youngest and highest; young fold"] },
          { cells: ["Vindhya", "north of the Narmada", "separates north and south India"] },
          { cells: ["Satpura", "between the Narmada and the Tapi", "a range of hills in central India"] },
          { cells: ["Western Ghats (Sahyadri)", "along the west coast", "heavy rain on their western side"] },
          { cells: ["Nilgiri hills", "where the Western and Eastern Ghats meet", "the Blue Mountains of Tamil Nadu"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the world's highest mountain peak?",
        steps: ["It is in the Himalayas, on the border of Nepal and China."],
        answer: "Mount Everest",
      },
      practiceSet: [
        { prompt: "What is the highest point of the Aravallis?", answer: "Guru Shikhar" },
        { prompt: "Which range lies between the Narmada and the Tapi?", answer: "The Satpura" },
        { prompt: "What is another name for the Western Ghats?", answer: "Sahyadri" },
        { prompt: "Which is the outermost and lowest range of the Himalayas?", answer: "The Shivaliks" },
      ],
      pyqExampleId: "43556b2b-442a-439d-a038-58fa8cd6b5b6",
      traps: [
        {
          title: "Old and high are not the same",
          body: "The oldest mountains are low because they have worn down. The highest mountains are the youngest.",
        },
        {
          title: "A peak is not a range",
          body: "Guru Shikhar is one peak; the Aravalli is the whole range. Read whether the question asks for a range, a peak or a hill station.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6gela-rivers",
      name: "Rivers",
      intuition:
        "Follow each river from where it starts to where it ends. The states and cities on the way, and the river's other names, come from that path.",
      definition:
        "- The **Ganga** starts at the **Gangotri** glacier and flows to the Bay of Bengal. In **Bangladesh** its main stream is called the **Padma**.\n" +
        "- The **Yamuna** starts at **Yamunotri**, flows past **Delhi** and **Agra**, and joins the Ganga at **Prayagraj**.\n" +
        "- The **Chambal** rises in Madhya Pradesh, flows through Rajasthan and joins the Yamuna in Uttar Pradesh.\n" +
        "- The **Narmada** and the **Tapi** flow **west** into the Arabian Sea. Most other big rivers flow east to the Bay of Bengal.",
      table: {
        columns: ["City", "River"],
        rows: [
          { cells: ["Delhi, Agra", "Yamuna"] },
          { cells: ["Varanasi, Patna", "Ganga"] },
          { cells: ["Guwahati, Dibrugarh", "Brahmaputra"] },
          { cells: ["Srinagar", "Jhelum"] },
          { cells: ["Lucknow", "Gomti"] },
          { cells: ["Hyderabad", "Musi"] },
        ],
      },
      selfCheckExample: {
        prompt: "On which river is Varanasi?",
        steps: ["Read the table."],
        answer: "The Ganga",
      },
      practiceSet: [
        { prompt: "Which river is called the Dakshin Ganga?", answer: "The Godavari" },
        { prompt: "Which two big rivers flow west into the Arabian Sea?", answer: "The Narmada and the Tapi" },
        { prompt: "On which river is Srinagar?", answer: "The Jhelum" },
        { prompt: "At which city do the Ganga and the Yamuna meet?", answer: "Prayagraj" },
      ],
      pyqExampleId: "f8e13251-9b83-49df-b4dc-be334c5d11e5",
      traps: [
        {
          title: "A river changes name across borders",
          body: "The Brahmaputra is the Tsangpo in Tibet and the Jamuna in Bangladesh. Read which country the question names.",
        },
        {
          title: "Neighbouring state in the options",
          body: "When asked where a river does not flow, check each state against the river's path from start to end.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6gela-soils",
      name: "Soils and forests",
      intuition:
        "A soil is made from the rock below it or from what rivers bring. Forests follow rain and height: thick evergreen forest where rain is heavy, leaf-shedding forest where it is moderate, and needle-leaved trees high in the cold mountains.",
      definition:
        "- **Tropical forests** grow in hot places: evergreen (mahogany, ebony, rosewood) and deciduous, which shed leaves in the dry season (sal, teak, arjuna).\n" +
        "- **Mountain forests** grow in the cold Himalayas: **deodar (cedar)**, pine and fir.\n" +
        "- **Mangroves** grow in salty coastal water; the Sundarbans are named after the sundari tree.\n" +
        "- **Madhya Pradesh** has the largest forest area of any state; **Mizoram** has the largest share of its land under forest.",
      table: {
        columns: ["Soil", "Where", "Remember"],
        rows: [
          { cells: ["Alluvial", "river plains of the north and the deltas", "brought by rivers; India's most common soil"] },
          { cells: ["Black (regur)", "the Deccan plateau", "formed from lava rock; good for cotton"] },
          { cells: ["Red", "Tamil Nadu, Karnataka, Odisha", "red from iron in it"] },
          { cells: ["Laterite", "places with heavy rain and heat", "rain washes the goodness out"] },
          { cells: ["Desert", "Rajasthan", "sandy, holds little water"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which soil is found in the deserts of Rajasthan?",
        steps: ["Read the table."],
        answer: "Desert (sandy) soil",
      },
      practiceSet: [
        { prompt: "Black soil is best for which crop?", answer: "Cotton" },
        { prompt: "Which soil covers the river plains of north India?", answer: "Alluvial soil" },
        { prompt: "Which state has the largest share of its land under forest?", answer: "Mizoram" },
        { prompt: "The Sundarbans are named after which tree?", answer: "The sundari tree" },
      ],
      pyqExampleId: "bd3428e0-39cf-46fb-8fbe-667c6973e777",
      traps: [
        {
          title: "Largest forest area and largest forest share",
          body: "A big state can have the most forest by area while a small state has more of its own land covered. Read which one is asked.",
        },
        {
          title: "Evergreen is not one kind of forest",
          body: "Hot, wet tropical forests are evergreen, and so are cold mountain forests of needle-leaved trees. Decide by the place: heat and heavy rain, or cold and height.",
        },
      ],
    },
  ],
};
