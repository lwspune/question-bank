import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_SFI_ORGANISATIONS_NOTE: SubtopicNote = {
  subtopicName: "Organisations, Institutes and City Titles",
  title: "Organisations, Institutes and City Titles",
  oneLineDefinition:
    "The regional groupings India is in and the one it is not, the UN goals and summits with their years, the ICAR institutes and their cities, and the titles Indian cities are known by.",
  whyItMatters:
    "This page holds 5 questions, four EASY and one MODERATE, each from a different shift of March 2026. Three ask about a grouping or a UN goal, one the city of an ICAR institute and one the title of a city. Each is a single pairing, so a learnt table answers it in seconds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbsfior-groupings",
      name: "Regional groupings and India's place in them",
      intuition:
        "RRB asks two things about a grouping: is India in it, and when did India join. India is a founding member of most of the groupings around it, but not of ASEAN, where it is only a partner. Learn that one exception and the year India joined the SCO, and most of these questions are done.",
      definition:
        "**ASEAN** (Association of Southeast Asian Nations):\n" +
        "- Founded on **8 August 1967** at **Bangkok** by five countries: **Indonesia, Malaysia, the Philippines, Singapore and Thailand**.\n" +
        "- Later members: **Brunei, Vietnam, Laos, Myanmar and Cambodia**, making ten; **Timor-Leste** became the eleventh in **October 2025**.\n" +
        "- Its secretariat is in **Jakarta**. **India is not a member**: it is a **dialogue partner**, and its **Act East Policy** is built around ASEAN.\n\n" +
        "**SCO** (Shanghai Cooperation Organisation):\n" +
        "- Founded in **2001** at **Shanghai** by China, Russia, Kazakhstan, Kyrgyzstan, Tajikistan and Uzbekistan; its secretariat is in **Beijing**.\n" +
        "- India was an **observer from 2005** and became a **full member in 2017**, at the **Astana** summit, together with **Pakistan**. Iran joined in 2023 and Belarus in 2024.\n\n" +
        "**Groupings India helped found**: **SAARC** (1985, secretariat Kathmandu), **BIMSTEC** (1997, secretariat Dhaka), the **G20** (1999) and **BRICS** (first summit 2009).",
      table: {
        columns: ["Grouping", "India's place", "Year to know", "Remember"],
        rows: [
          { cells: ["ASEAN", "Not a member; a dialogue partner", "Founded 1967", "Secretariat in Jakarta; Myanmar, Thailand and Indonesia are members"], pyqExampleId: "0a7b14f2-f7f6-4cc0-b03d-3468b3da2d43" },
          { cells: ["SCO", "Full member", "India joined in 2017", "Founded 2001 at Shanghai; India an observer from 2005"], pyqExampleId: "f03b4afe-10aa-4d72-8c35-8c06eb803007" },
          { cells: ["SAARC", "Founding member", "Founded 1985", "Eight South Asian members; secretariat in Kathmandu"] },
          { cells: ["BIMSTEC", "Founding member", "Founded 1997", "Seven Bay of Bengal countries; secretariat in Dhaka"] },
          { cells: ["G20", "Founding member", "Founded 1999", "India held the presidency in 2023; summit in New Delhi"] },
          { cells: ["BRICS", "Founding member", "First summit 2009", "South Africa joined in 2010"] },
        ],
      },
      pyqExampleId: "0a7b14f2-f7f6-4cc0-b03d-3468b3da2d43",
      selfCheckExample: {
        prompt: "In which city is the secretariat of BIMSTEC?",
        steps: [
          "BIMSTEC groups the countries around the Bay of Bengal.",
          "Its permanent secretariat is in the capital of Bangladesh.",
        ],
        answer: "Dhaka.",
      },
      practiceSet: [
        { prompt: "In which year did India become a full member of the Shanghai Cooperation Organisation?", answer: "2017" },
        { prompt: "In which city was ASEAN founded in 1967?", answer: "Bangkok" },
        { prompt: "In which city is the SAARC secretariat?", answer: "Kathmandu" },
        { prompt: "Which country became a full member of the SCO in 2017 along with India?", answer: "Pakistan" },
        { prompt: "Which Indian foreign policy is built around ties with ASEAN?", answer: "The Act East Policy" },
      ],
      traps: [
        {
          title: "Myanmar and Thailand are in both, India only in one",
          body: "Myanmar and Thailand belong to **both ASEAN and BIMSTEC**. India is a founding member of **BIMSTEC** but is **not a member of ASEAN**; it is only a dialogue partner.",
        },
        {
          title: "2017 is India's membership, not its first link",
          body: "India joined the SCO as an **observer in 2005** and as a **full member in 2017**. A question on full membership wants **2017**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbsfior-goals",
      name: "UN goals and summits with their years",
      intuition:
        "Every option in a UN goals question is a year, and most of the wrong years belong to another real summit. So learn the summits as one short timeline: each year then rules out an option instead of confusing you.",
      definition:
        "The timeline:\n" +
        "- **1992**: the **Rio Earth Summit** at Rio de Janeiro, which gave **Agenda 21**.\n" +
        "- **1997**: the **Kyoto Protocol**, the first treaty with binding emission cuts for rich countries.\n" +
        "- **2000**: the **Millennium Development Goals**, **8 goals** to be met by **2015**.\n" +
        "- **2012**: **Rio+20**, the UN Conference on Sustainable Development, which began the work on new goals.\n" +
        "- **2015**: the **Sustainable Development Goals**, adopted by all UN members, India among them, in **September 2015**: **17 goals** and **169 targets** to be met by **2030** (hence \"Agenda 2030\"). The **Paris Agreement** on climate was adopted in **December 2015** at COP21.\n" +
        "- **2018**: **NITI Aayog** published the first **SDG India Index**, which scores the states.",
      table: {
        columns: ["Milestone", "Year", "Remember"],
        rows: [
          { cells: ["Rio Earth Summit", "1992", "Gave Agenda 21"] },
          { cells: ["Kyoto Protocol", "1997", "Binding emission cuts for rich countries"] },
          { cells: ["Millennium Development Goals", "2000", "8 goals, due by 2015"] },
          { cells: ["Rio+20 conference", "2012", "Began the work on the new goals"] },
          { cells: ["Sustainable Development Goals", "2015", "17 goals and 169 targets, due by 2030"], pyqExampleId: "0b000bf5-81bd-403a-a137-5386efca2d81" },
          { cells: ["Paris Agreement", "2015", "Adopted at COP21 in December"] },
          { cells: ["SDG India Index", "2018", "Published by NITI Aayog"] },
        ],
      },
      pyqExampleId: "0b000bf5-81bd-403a-a137-5386efca2d81",
      selfCheckExample: {
        prompt: "How many goals did the Millennium Development Goals have?",
        steps: [
          "The Millennium Development Goals came first, in 2000, and ran to 2015.",
          "They were fewer than the 17 that replaced them.",
        ],
        answer: "Eight.",
      },
      practiceSet: [
        { prompt: "How many Sustainable Development Goals are there?", answer: "17" },
        { prompt: "By which year are the Sustainable Development Goals to be met?", answer: "2030" },
        { prompt: "In which year was the Rio Earth Summit held?", answer: "1992" },
        { prompt: "Which body publishes the SDG India Index?", answer: "NITI Aayog" },
        { prompt: "At which climate conference was the Paris Agreement adopted?", answer: "COP21" },
      ],
      traps: [
        {
          title: "2030 is the deadline, not the year of adoption",
          body: "The Sustainable Development Goals were **adopted in 2015** and are due by **2030**. \"Agenda 2030\" names the deadline.",
        },
        {
          title: "Rio+20 did not adopt the goals",
          body: "The **2012 Rio+20** conference only began the work on new goals. The **17 SDGs** themselves were adopted in **2015**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbsfior-icar",
      name: "ICAR institutes and their cities",
      intuition:
        "The Indian Council of Agricultural Research runs a long list of institutes, and a question names one and offers four cities. The coast gives the first clue for fisheries: the sea institutes sit on the coast, the river ones near the Ganga. The wrong options are often real cities with a different institute, so learn each pairing whole.",
      definition:
        "**ICAR** itself was set up in **1929** and has its headquarters in **New Delhi**.\n\n" +
        "**Fisheries institutes**:\n" +
        "- **Central Institute of Fisheries Education (CIFE)**: **Mumbai** (at Versova), a deemed university for fisheries teaching.\n" +
        "- **Central Marine Fisheries Research Institute (CMFRI)**: **Kochi**, Kerala, for sea fisheries.\n" +
        "- **Central Inland Fisheries Research Institute (CIFRI)**: **Barrackpore**, West Bengal, for rivers and lakes.\n" +
        "- **Central Institute of Freshwater Aquaculture (CIFA)**: **Bhubaneswar**, Odisha, for fish farming.\n\n" +
        "**Crop and dairy institutes**: the **National Dairy Research Institute** at **Karnal** (Haryana), the **National Rice Research Institute** at **Cuttack** (Odisha), the **Central Potato Research Institute** at **Shimla** and the **Central Tuber Crops Research Institute** at **Thiruvananthapuram**.\n\n" +
        "Not ICAR: the **National Institute of Oceanography** at **Dona Paula, Goa**, is a CSIR laboratory.",
      table: {
        columns: ["Institute", "City", "State", "Remember"],
        rows: [
          { cells: ["ICAR headquarters", "New Delhi", "Delhi", "Set up in 1929"] },
          { cells: ["Central Institute of Fisheries Education", "Mumbai", "Maharashtra", "A deemed university, at Versova"], pyqExampleId: "877731b5-94f8-4c38-af20-8c095c5f60ce" },
          { cells: ["Central Marine Fisheries Research Institute", "Kochi", "Kerala", "Sea fisheries"] },
          { cells: ["Central Inland Fisheries Research Institute", "Barrackpore", "West Bengal", "Rivers and lakes"] },
          { cells: ["Central Institute of Freshwater Aquaculture", "Bhubaneswar", "Odisha", "Fish farming in fresh water"] },
          { cells: ["National Dairy Research Institute", "Karnal", "Haryana", "Dairying; a deemed university"] },
          { cells: ["National Rice Research Institute", "Cuttack", "Odisha", "Formerly the Central Rice Research Institute"] },
          { cells: ["Central Potato Research Institute", "Shimla", "Himachal Pradesh", "Potato research"] },
          { cells: ["Central Tuber Crops Research Institute", "Thiruvananthapuram", "Kerala", "Cassava and other tubers"] },
        ],
      },
      pyqExampleId: "877731b5-94f8-4c38-af20-8c095c5f60ce",
      selfCheckExample: {
        prompt: "In which city is the ICAR National Dairy Research Institute?",
        steps: [
          "The dairy institute is in Haryana.",
          "Its city is Karnal.",
        ],
        answer: "Karnal.",
      },
      practiceSet: [
        { prompt: "In which city is the Central Marine Fisheries Research Institute?", answer: "Kochi" },
        { prompt: "In which city is the National Rice Research Institute?", answer: "Cuttack" },
        { prompt: "In which city is the Central Potato Research Institute?", answer: "Shimla" },
        { prompt: "In which city is the headquarters of ICAR?", answer: "New Delhi" },
        { prompt: "In which city is the Central Tuber Crops Research Institute?", answer: "Thiruvananthapuram" },
      ],
      traps: [
        {
          title: "Fisheries education is Mumbai, marine research is Kochi",
          body: "The **Central Institute of Fisheries Education** is in **Mumbai**. The **Central Marine Fisheries Research Institute** is in **Kochi**. The two names look alike, so learn them apart.",
        },
        {
          title: "Kerala's two institutes are in two cities",
          body: "Kerala has **CMFRI at Kochi** and the **tuber crops institute at Thiruvananthapuram**. Do not pick Thiruvananthapuram for a fisheries institute just because it is the capital.",
        },
        {
          title: "The Goa ocean institute is not ICAR",
          body: "The **National Institute of Oceanography** at Dona Paula, Goa, belongs to **CSIR**, not ICAR. Panaji is a wrong answer for an ICAR fisheries institute.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbsfior-titles",
      name: "Indian cities and their titles",
      intuition:
        "A city title nearly always names what the city is famous for: a colour, a crop, an industry or a landscape. Ask what the title describes, and the city that is best known for that thing is the answer.",
      definition:
        "Titles that come from an **industry**:\n" +
        "- **Bengaluru**: the **Silicon Valley of India**, for its IT and software firms; also called the **Garden City**.\n" +
        "- **Chennai**: the **Detroit of India**, for its car factories.\n" +
        "- **Surat**: the **Diamond City**, for diamond cutting and polishing.\n" +
        "- **Jamshedpur**: the **Steel City**, home of the Tata steel works.\n\n" +
        "Titles that come from a **colour, a crop or a place**:\n" +
        "- **Jaipur** is the **Pink City**, **Jodhpur** the **Blue City** and **Udaipur** the **City of Lakes**.\n" +
        "- **Nagpur** is the **Orange City** and **Hyderabad** the **City of Pearls**.\n" +
        "- **Kolkata** is the **City of Joy** and **Shillong** the **Scotland of the East**.",
      table: {
        columns: ["City", "Title", "Why"],
        rows: [
          { cells: ["Bengaluru", "Silicon Valley of India", "IT and software firms"], pyqExampleId: "9b4704cb-eb68-48ff-9f03-41ea3c831d58" },
          { cells: ["Chennai", "Detroit of India", "Car factories"] },
          { cells: ["Surat", "Diamond City", "Diamond cutting and polishing"] },
          { cells: ["Jamshedpur", "Steel City", "Tata steel works"] },
          { cells: ["Jaipur", "Pink City", "Pink-painted old city"] },
          { cells: ["Jodhpur", "Blue City", "Blue-painted houses"] },
          { cells: ["Udaipur", "City of Lakes", "Lakes Pichola and Fateh Sagar"] },
          { cells: ["Nagpur", "Orange City", "Orange orchards"] },
          { cells: ["Hyderabad", "City of Pearls", "The pearl trade"] },
          { cells: ["Shillong", "Scotland of the East", "Hills, mist and pine forests"] },
        ],
      },
      pyqExampleId: "9b4704cb-eb68-48ff-9f03-41ea3c831d58",
      selfCheckExample: {
        prompt: "Which Indian city is called the Detroit of India?",
        steps: [
          "Detroit is the old car-making city of the USA, so the title marks India's car-making city.",
          "That is Chennai.",
        ],
        answer: "Chennai.",
      },
      practiceSet: [
        { prompt: "Which city is known as the Diamond City of India?", answer: "Surat" },
        { prompt: "Which city is known as the Orange City?", answer: "Nagpur" },
        { prompt: "Which city is called the Scotland of the East?", answer: "Shillong" },
        { prompt: "Which Rajasthan city is known as the City of Lakes?", answer: "Udaipur" },
        { prompt: "Which city is known as the City of Pearls?", answer: "Hyderabad" },
      ],
      traps: [
        {
          title: "Hyderabad's title is pearls, not silicon",
          body: "Hyderabad is a big IT centre too, but its title is the **City of Pearls**. The **Silicon Valley of India** is **Bengaluru**.",
        },
        {
          title: "Pink is Jaipur, blue is Jodhpur",
          body: "Two Rajasthan cities have colour titles: **Jaipur** is the **Pink City** and **Jodhpur** is the **Blue City**.",
        },
      ],
    },
  ],
};
