import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SSE_PARKS_SPACE_NOTE: SubtopicNote = {
  subtopicName: "Protected Areas and Space Missions",
  title: "Protected Areas and Space Missions",
  oneLineDefinition:
    "Which state holds each lion, tiger and bird reserve SSC asks about, which Indian rocket is which and how many stages it has, and which agency flew each famous mission.",
  whyItMatters:
    "Nine questions in the bank: one from the 2024 shifts and eight from the 2025 shifts, six EASY and three MODERATE. Five ask where a reserve, sanctuary or grassland is, and four ask about ISRO's rockets or a space mission. Every one is a single pairing, so one sure fact per name is enough.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslsseps-reserves",
      name: "Lion, tiger and rhino reserves with their states",
      intuition:
        "A park question names a reserve and offers four states, or names an animal and offers four parks. Tie each park to its state and to the one animal it is famous for. Then the four options are four different places on the map, and only one of them fits.",
      definition:
        "The reserves to know:\n" +
        "- **Gir National Park and Sanctuary**, Junagadh district, **Gujarat**: the only place in the world where the **Asiatic lion** lives in the wild.\n" +
        "- **Kaziranga National Park**, **Assam**: the **one-horned rhinoceros**; a UNESCO World Heritage Site.\n" +
        "- **Sundarbans National Park**, **West Bengal**: mangrove forest of the Ganga delta, home of the **Royal Bengal tiger**.\n" +
        "- **Dudhwa National Park**, Lakhimpur Kheri, **Uttar Pradesh**: on the Nepal border, known for the **swamp deer** (barasingha) and tigers.\n" +
        "- **Jim Corbett National Park**, **Uttarakhand**: India's **first national park**, set up in **1936** as Hailey National Park.\n" +
        "- **Rajasthan's tiger reserves**: **Ranthambore** (Sawai Madhopur), **Sariska** (Alwar), **Mukundra Hills** (Kota) and **Ramgarh Vishdhari** (Bundi), notified in **2022** as the state's fourth.",
      table: {
        columns: ["Reserve", "State", "Known for"],
        rows: [
          { cells: ["Gir", "Gujarat", "Asiatic lion, its only wild home"] },
          { cells: ["Kaziranga", "Assam", "One-horned rhinoceros"] },
          { cells: ["Sundarbans", "West Bengal", "Royal Bengal tiger in mangroves"] },
          { cells: ["Dudhwa", "Uttar Pradesh", "Swamp deer, on the Nepal border"] },
          { cells: ["Jim Corbett", "Uttarakhand", "First national park, 1936"] },
          { cells: ["Ranthambore", "Rajasthan", "Tiger reserve, Sawai Madhopur"] },
          { cells: ["Sariska", "Rajasthan", "Tiger reserve, Alwar"] },
          { cells: ["Ramgarh Vishdhari", "Rajasthan", "Tiger reserve, Bundi, 2022"] },
        ],
      },
      pyqExampleId: "fc8754e2-14ac-45f4-88eb-d6a0a60010a9",
      selfCheckExample: {
        prompt: "Which national park is the best-known home of the one-horned rhinoceros?",
        steps: [
          "The one-horned rhinoceros lives in the grassland of the Brahmaputra valley.",
          "The park there is in Assam.",
        ],
        answer: "Kaziranga National Park.",
      },
      practiceSet: [
        { prompt: "In which state is Gir National Park?", answer: "Gujarat" },
        { prompt: "In which state is Dudhwa National Park?", answer: "Uttar Pradesh" },
        { prompt: "Which is India's first national park?", answer: "Jim Corbett National Park, Uttarakhand (1936)" },
        { prompt: "In which district of Rajasthan is Sariska Tiger Reserve?", answer: "Alwar" },
        { prompt: "Which big cat is the Sundarbans best known for?", answer: "The Royal Bengal tiger" },
      ],
      tricks: [
        {
          title: "Place the four options on the map",
          body: "Before you recall the park, name the state of each option. A Rajasthan reserve rules out Karnataka, Odisha and Jharkhand at once if you know Rajasthan's tiger reserves, and a Gujarat animal rules out every park in the east.",
        },
      ],
      traps: [
        {
          title: "The Asiatic lion lives only in Gujarat",
          body: "Wild **Asiatic lions** live only in and around **Gir** in **Gujarat**. A tiger park such as the Sundarbans or Kaziranga is the wrong answer to a lion question.",
        },
        {
          title: "Dudhwa is in Uttar Pradesh, not Uttarakhand",
          body: "**Dudhwa** is in **Uttar Pradesh**, on the border with Nepal. The park in **Uttarakhand** is **Jim Corbett**. The two states sound alike, so check which one the option names.",
        },
        {
          title: "Rajasthan has more than Ranthambore",
          body: "**Rajasthan** has several tiger reserves, among them **Ranthambore**, **Sariska**, **Mukundra Hills** and **Ramgarh Vishdhari**. A reserve you have not heard of can still be in Rajasthan, so do not rule the state out because Ranthambore is not an option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsseps-birds",
      name: "Bird sanctuaries, wetlands and grasslands",
      intuition:
        "Bird sanctuaries usually sit on a lake or a wetland, and many of them are Ramsar sites. SSC picks a less famous one and offers four states that are neighbours of each other, so learn each sanctuary with its district as well as its state.",
      definition:
        "The places:\n" +
        "- **Parvati Arga Bird Sanctuary**, Gonda district, **Uttar Pradesh**: two oxbow lakes, Parvati and Arga; a **Ramsar site**.\n" +
        "- **Sakkarakottai** and **Therthangal** bird sanctuaries, Ramanathapuram district, **Tamil Nadu**: both named **Ramsar sites in 2025**.\n" +
        "- **Hesaraghatta grasslands**, on the northern edge of **Bengaluru**, **Karnataka**: a home of grassland birds, part of it a conservation reserve.\n" +
        "- **Keoladeo National Park** (Bharatpur), **Rajasthan**, and **Chilika Lake**, **Odisha**: India's **first two Ramsar sites**, listed in **1981**.\n" +
        "- **Ranganathittu Bird Sanctuary**, Mandya district near Srirangapatna, **Karnataka**, on the Kaveri.\n" +
        "- **Vedanthangal Bird Sanctuary**, Chengalpattu district, **Tamil Nadu**.\n" +
        "- **Salim Ali Bird Sanctuary**, Chorao island, **Goa**.\n\n" +
        "The **Ramsar Convention** on wetlands was signed in **1971** at **Ramsar, Iran**. World Wetlands Day is **2 February**.",
      table: {
        columns: ["Place", "District or city", "State", "Remember"],
        rows: [
          { cells: ["Parvati Arga Bird Sanctuary", "Gonda", "Uttar Pradesh", "Two oxbow lakes; Ramsar site"] },
          { cells: ["Sakkarakottai Bird Sanctuary", "Ramanathapuram", "Tamil Nadu", "Ramsar site, 2025"] },
          { cells: ["Therthangal Bird Sanctuary", "Ramanathapuram", "Tamil Nadu", "Ramsar site, 2025"] },
          { cells: ["Hesaraghatta grasslands", "Bengaluru", "Karnataka", "Grassland birds"] },
          { cells: ["Keoladeo National Park", "Bharatpur", "Rajasthan", "First Ramsar site, 1981"] },
          { cells: ["Chilika Lake", "Puri, Khordha and Ganjam", "Odisha", "First Ramsar site, 1981"] },
          { cells: ["Ranganathittu Bird Sanctuary", "Mandya", "Karnataka", "On the Kaveri"] },
          { cells: ["Salim Ali Bird Sanctuary", "Chorao island", "Goa", "Named after the ornithologist"] },
        ],
      },
      pyqExampleId: "bb2a7669-949d-41f2-8d29-47993edf23bf",
      selfCheckExample: {
        prompt: "Which two wetlands became India's first Ramsar sites, and in which year?",
        steps: [
          "India joined the Ramsar Convention and listed its first two sites together.",
          "They were the bird park at Bharatpur in Rajasthan and the lagoon in Odisha.",
        ],
        answer: "Keoladeo National Park and Chilika Lake, in 1981.",
      },
      practiceSet: [
        { prompt: "In which city are the Hesaraghatta grasslands?", answer: "Bengaluru, Karnataka" },
        { prompt: "In which state are the Sakkarakottai and Therthangal bird sanctuaries?", answer: "Tamil Nadu" },
        { prompt: "On which river is the Ranganathittu Bird Sanctuary?", answer: "The Kaveri" },
        { prompt: "In which country was the Ramsar Convention on wetlands signed?", answer: "Iran (at Ramsar, 1971)" },
        { prompt: "In which state is the Salim Ali Bird Sanctuary?", answer: "Goa" },
      ],
      traps: [
        {
          title: "Ramanathapuram's sanctuaries are in Tamil Nadu",
          body: "**Sakkarakottai** and **Therthangal** are in **Ramanathapuram**, **Tamil Nadu**. Karnataka's best-known bird sanctuary is **Ranganathittu**, so a Karnataka option is the near miss.",
        },
        {
          title: "Bharatpur's park is Keoladeo",
          body: "The famous bird park at **Bharatpur**, **Rajasthan**, is **Keoladeo National Park**. It is not a Gujarat or Madhya Pradesh park, and it was one of the first two Ramsar sites, with **Chilika**.",
        },
        {
          title: "The Ramsar Convention is named after a city in Iran",
          body: "**Ramsar** is a city in **Iran**, where the wetlands treaty was signed in **1971**. It is not a person and not an Indian place.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsseps-rockets",
      name: "ISRO's launch vehicles and their stages",
      intuition:
        "ISRO's rockets came in a line, each bigger than the last: SLV-3, ASLV, PSLV, GSLV and LVM3, with the small SSLV added later. SSC asks a rocket's other name or how many stages it has, so learn each rocket with its stage count and its best-known payload.",
      definition:
        "The rockets, oldest first:\n" +
        "- **SLV-3** (Satellite Launch Vehicle): India's first rocket, **four** solid stages. On **18 July 1980** it put the **Rohini** satellite into orbit; **A. P. J. Abdul Kalam** led the project.\n" +
        "- **ASLV** (Augmented SLV): **five** solid stages, flown from 1987 to 1994.\n" +
        "- **PSLV** (Polar Satellite Launch Vehicle): **four** stages, solid and liquid in turn. It launched **Chandrayaan-1**, the **Mars Orbiter Mission** and **Aditya-L1**.\n" +
        "- **GSLV** (Geosynchronous SLV, the Mk II): **three** stages, the third a **cryogenic** stage. Its first flight, **GSLV-D1** in **April 2001**, carried **GSAT-1**.\n" +
        "- **LVM3** (Launch Vehicle Mark-3), earlier called **GSLV Mk III**: ISRO's **heaviest** rocket, **three** stages (two solid strap-on boosters, a liquid core stage, a cryogenic upper stage). It launched **Chandrayaan-2** and **Chandrayaan-3**.\n" +
        "- **SSLV** (Small Satellite Launch Vehicle): **three** solid stages for small satellites; first flight 2022.\n\n" +
        "Every one of them flies from the **Satish Dhawan Space Centre**, **Sriharikota**, Andhra Pradesh.",
      table: {
        columns: ["Rocket", "Full name", "Stages", "Remember"],
        rows: [
          { cells: ["SLV-3", "Satellite Launch Vehicle", "Four, all solid", "Rohini into orbit, 1980"] },
          { cells: ["ASLV", "Augmented Satellite Launch Vehicle", "Five, all solid", "Flown 1987 to 1994"] },
          { cells: ["PSLV", "Polar Satellite Launch Vehicle", "Four, solid and liquid in turn", "Chandrayaan-1, Mars Orbiter, Aditya-L1"] },
          { cells: ["GSLV Mk II", "Geosynchronous Satellite Launch Vehicle", "Three, the third cryogenic", "First flight GSLV-D1, 2001"] },
          { cells: ["LVM3", "Launch Vehicle Mark-3 (GSLV Mk III)", "Three, with two strap-ons", "Heaviest; Chandrayaan-2 and 3"] },
          { cells: ["SSLV", "Small Satellite Launch Vehicle", "Three solid stages", "Small satellites, from 2022"] },
        ],
      },
      pyqExampleId: "1123efd4-69f8-4159-9a52-0d9890a3dc85",
      selfCheckExample: {
        prompt: "Which was India's first satellite launch vehicle, and which satellite did it put into orbit in 1980?",
        steps: [
          "The line of Indian rockets starts with the Satellite Launch Vehicle, SLV-3.",
          "Its successful flight of 18 July 1980 carried a Rohini satellite.",
        ],
        answer: "SLV-3, which put Rohini into orbit.",
      },
      practiceSet: [
        { prompt: "How many stages does the PSLV have?", answer: "Four" },
        { prompt: "Which satellite did GSLV-D1 carry on the first GSLV flight in 2001?", answer: "GSAT-1" },
        { prompt: "Which Indian rocket had five solid stages?", answer: "The ASLV (Augmented Satellite Launch Vehicle)" },
        { prompt: "What kind of engine runs the third stage of the GSLV Mk II?", answer: "A cryogenic engine" },
        { prompt: "From which place do ISRO's rockets launch?", answer: "Sriharikota (Satish Dhawan Space Centre), Andhra Pradesh" },
      ],
      tricks: [
        {
          title: "Count the stages by the rocket's age",
          body: "The two oldest rockets used only solid fuel and needed many stages: SLV-3 four, ASLV five. PSLV has four. The geosynchronous rockets (GSLV Mk II, LVM3) and the small SSLV have three. A stage count of six fits none of them.",
        },
      ],
      traps: [
        {
          title: "LVM3 is a GSLV, not a PSLV",
          body: "**LVM3** is the new name of the **GSLV Mk III**. The **PSLV** is a different, four-stage rocket that carried Chandrayaan-1 and the Mars Orbiter Mission.",
        },
        {
          title: "SLV-3 had four stages, the ASLV five",
          body: "**SLV-3**, India's first rocket, had **four** solid stages. The **ASLV** that followed added one and had **five**. Do not give SLV-3 the ASLV's count.",
        },
        {
          title: "Strap-on boosters do not add a stage",
          body: "The **GSLV Mk II** has four liquid **strap-on boosters** around its first stage, but they fire with that stage, so the rocket still has **three** stages. Do not add the boosters to the count.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsseps-missions",
      name: "Space missions and their agencies",
      intuition:
        "A mission question asks the year, the rocket or the agency. For India's missions, fix the year and the rocket together. For a foreign mission, first name each option's country (JAXA is Japan, CNES is France), then pick the agency that flew it.",
      definition:
        "India's missions:\n" +
        "- **Aryabhata**: India's **first satellite**, launched on **19 April 1975** by a **Soviet** rocket.\n" +
        "- **Chandrayaan-1**: launched **22 October 2008** by PSLV-C11; it found signs of **water** on the Moon.\n" +
        "- **Mars Orbiter Mission (Mangalyaan)**: launched **5 November 2013** by **PSLV-C25**; reached Mars orbit on **24 September 2014**, making India the first Asian country to orbit Mars and the first country to do it on its first try.\n" +
        "- **Chandrayaan-3**: launched **14 July 2023** by LVM3; landed near the Moon's **south pole** on **23 August 2023**, now **National Space Day**.\n" +
        "- **Aditya-L1**: India's first mission to study the **Sun**, launched **2 September 2023** by PSLV-C57, to the **L1** point.\n\n" +
        "Agencies and missions abroad:\n" +
        "- **NASA** (United States): the **Parker Solar Probe** (2018), which flies through the Sun's outer **corona**; **Voyager 1** (1977); with ESA, the **Hubble** telescope (1990).\n" +
        "- **JAXA** is Japan's agency, **CNES** France's, **ESA** Europe's, **Roscosmos** Russia's and **CNSA** China's.\n" +
        "- **ISRO** was set up on **15 August 1969**; its head office is in **Bengaluru**.",
      table: {
        columns: ["Mission", "Agency", "Launched", "Remember"],
        rows: [
          { cells: ["Aryabhata", "ISRO", "1975", "First Indian satellite, Soviet rocket"] },
          { cells: ["Chandrayaan-1", "ISRO", "2008", "PSLV-C11; water on the Moon"] },
          { cells: ["Mars Orbiter Mission", "ISRO", "2013", "PSLV-C25; in Mars orbit 2014"] },
          { cells: ["Chandrayaan-3", "ISRO", "2023", "Landed near the south pole, 23 August"] },
          { cells: ["Aditya-L1", "ISRO", "2023", "First Indian Sun mission"] },
          { cells: ["Parker Solar Probe", "NASA", "2018", "Flies through the Sun's corona"] },
          { cells: ["Voyager 1", "NASA", "1977", "Flew past Jupiter and Saturn"] },
        ],
      },
      pyqExampleId: "83a80815-23c0-42c6-b32a-30aac55e3e26",
      selfCheckExample: {
        prompt: "Which Indian spacecraft landed near the Moon's south pole, and on what date?",
        steps: [
          "Chandrayaan-2's lander was lost in 2019, so the landing came on the next mission.",
          "Chandrayaan-3 touched down on 23 August 2023, the day India now marks as National Space Day.",
        ],
        answer: "Chandrayaan-3, on 23 August 2023.",
      },
      practiceSet: [
        { prompt: "In which year was India's first satellite, Aryabhata, launched?", answer: "1975" },
        { prompt: "Which country's space agency is JAXA?", answer: "Japan" },
        { prompt: "Which rocket launched Aditya-L1?", answer: "The PSLV (PSLV-C57)" },
        { prompt: "In which city is ISRO's head office?", answer: "Bengaluru" },
        { prompt: "Which country's space agency is CNES?", answer: "France" },
      ],
      traps: [
        {
          title: "The launch year is not the arrival year",
          body: "The **Mars Orbiter Mission** left Earth in **2013** and reached Mars in **2014**. Read whether the question asks when it was launched or when it entered orbit.",
        },
        {
          title: "A Sun probe can be American or Indian",
          body: "The **Parker Solar Probe** is **NASA**'s, launched in 2018. India's Sun mission is **Aditya-L1** (2023). Match the mission's name before you pick the agency.",
        },
        {
          title: "Aryabhata went up on a Soviet rocket",
          body: "**Aryabhata** was India's satellite, but it was launched by the **Soviet Union** in 1975. India's own first launch into orbit was **SLV-3** with Rohini in 1980.",
        },
      ],
    },
  ],
};
