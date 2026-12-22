import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GIE_PEOPLE_NOTE: SubtopicNote = {
  subtopicName: "Population, Census and Languages",
  title: "Population, Census and Languages",
  oneLineDefinition:
    "The figures from Census 2011 that the papers ask most (population, literacy, sex ratio and density, with the states at the top and bottom), the three ways to measure density, the history of the Census, and India's four language families.",
  whyItMatters:
    "Nineteen questions in the bank, from 15 different shifts, the biggest page of the chapter, with nine EASY and nine MODERATE. Most of them want one figure from Census 2011 or one state at the top or bottom of a list, so a short table learnt well covers nearly all of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugiepe-counts",
      name: "Census 2011: population and literacy",
      intuition:
        "Two numbers anchor everything: India had about 121 crore people in 2011, and 74.04% of them could read and write. Around those two, learn the order of the biggest states and the top and bottom of the literacy list.",
      definition:
        "- **Population 2011**: about **121 crore** (1,210 million). Growth in 2001 to 2011: about **17.7%**. **Census 2001** (reference date **1 March 2001**) had counted about **1,027 million** in its first figures.\n" +
        "- **Most populous states**: **Uttar Pradesh** (about 19.98 crore), then **Maharashtra** (11.24 crore), **Bihar** (10.41 crore) and **West Bengal** (9.13 crore). The least populous state is **Sikkim**.\n" +
        "- Uttar Pradesh also had the **largest child population (0 to 6 years)**, about 2.97 crore.\n" +
        "- **Literacy 2011**: **74.04%** (males 82.14%, females 65.46%). In 2001 it was 64.83%.\n" +
        "- **Highest literacy**: **Kerala** (about 94%) among states, **Lakshadweep** (about 92%) among Union Territories. **Lowest**: **Bihar** (about 64%) among states, **Dadra and Nagar Haveli** (about 76%) among Union Territories.",
      table: {
        columns: ["Census 2011 measure", "Figure or state"],
        rows: [
          { cells: ["India's population", "About 121 crore (1,210 million)"] },
          { cells: ["Most populous state", "Uttar Pradesh"], pyqExampleId: "64822939-999a-4832-8284-ff622078feb6" },
          { cells: ["Second most populous state", "Maharashtra"], pyqExampleId: "174ae782-fdb3-4579-b8db-64c1737c443d" },
          { cells: ["Largest child population (0 to 6)", "Uttar Pradesh"], pyqExampleId: "17d9ae40-3355-4794-acc8-bb3e39d3b877" },
          { cells: ["Literacy rate of India", "74.04%"], pyqExampleId: "2aa4fa13-e021-49ba-9a97-d66b40a5dcb0" },
          { cells: ["Highest literacy, state", "Kerala"], pyqExampleId: "03a16ee7-6cb0-45b7-9679-cd4436c1eb54" },
          { cells: ["Lowest literacy, Union Territory", "Dadra and Nagar Haveli"], pyqExampleId: "8e8c04d4-8504-4bf2-bea3-c870778aa3a0" },
          { cells: ["Population in Census 2001", "About 1,027 million (first figures)"], pyqExampleId: "88ca856d-93e0-425c-91c4-2fd2da29d552" },
        ],
      },
      pyqExampleId: "03a16ee7-6cb0-45b7-9679-cd4436c1eb54",
      selfCheckExample: {
        prompt: "Put these four states in order of their Census 2011 population, largest first: West Bengal, Bihar, Uttar Pradesh, Maharashtra.",
        steps: [
          "Uttar Pradesh is first, at about 20 crore.",
          "Maharashtra follows at about 11.2 crore, just ahead of Bihar at about 10.4 crore.",
          "West Bengal comes fourth at about 9.1 crore.",
        ],
        answer: "Uttar Pradesh, Maharashtra, Bihar, West Bengal",
      },
      practiceSet: [
        { prompt: "What was India's literacy rate in Census 2011?", answer: "74.04%" },
        { prompt: "Which state had the lowest literacy rate in Census 2011?", answer: "Bihar" },
        { prompt: "Which Union Territory had the highest literacy rate in Census 2011?", answer: "Lakshadweep" },
        { prompt: "Which state was the least populous in Census 2011?", answer: "Sikkim" },
        { prompt: "What was India's literacy rate in Census 2001?", answer: "64.83%" },
      ],
      traps: [
        {
          title: "64.83% is the literacy rate of 2001",
          body: "An option of **64.83%** is the **2001** literacy rate. The **2011** rate is **74.04%**.",
        },
        {
          title: "Bihar is third, not second",
          body: "**Maharashtra** (about 11.2 crore) is just ahead of **Bihar** (about 10.4 crore). The order is Uttar Pradesh, Maharashtra, Bihar, West Bengal.",
        },
        {
          title: "1,210 million belongs to 2011",
          body: "A question dated **1 March 2001** wants about **1,027 million**. **1,210 million** is the **2011** count.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiepe-sexratio",
      name: "Sex ratio",
      intuition:
        "Sex ratio is the number of females for every 1,000 males. India's ratio in 2011 was 943. Kerala is the one state with more women than men, and the north-west (Haryana, Punjab) sits at the bottom, for adults and for children alike.",
      definition:
        "- **Sex ratio**: females per 1,000 males. **India 2011: 943.**\n" +
        "- **Highest**: **Kerala** (1,084) among states; **Puducherry** (1,037) among Union Territories.\n" +
        "- **Lowest**: **Haryana** (879) among states; **Daman and Diu** (618), the lowest of all States and Union Territories.\n" +
        "- **Child sex ratio (0 to 6 years)**: India **919**. Lowest state **Haryana** (834), then Punjab (846).\n" +
        "- **Social groups**: **Scheduled Tribes 990**, well above the national figure; Scheduled Castes 945.",
      table: {
        columns: ["Census 2011 measure", "Figure or place"],
        rows: [
          { cells: ["Sex ratio of India", "943"] },
          { cells: ["Highest sex ratio, state", "Kerala, 1,084"] },
          { cells: ["Lowest sex ratio, state", "Haryana, 879"] },
          { cells: ["Lowest sex ratio, all States and UTs", "Daman and Diu, 618"], pyqExampleId: "c9fa0243-5e3b-4619-a1a7-04435577468a" },
          { cells: ["Lowest child sex ratio, state", "Haryana, 834"], pyqExampleId: "929fd457-2311-43a1-887c-5f3c0dd23658" },
          { cells: ["Sex ratio of Scheduled Tribes", "990"], pyqExampleId: "93e2bcd0-fb94-4a48-965e-09f1f83e092f" },
        ],
      },
      pyqExampleId: "929fd457-2311-43a1-887c-5f3c0dd23658",
      selfCheckExample: {
        prompt: "A list asks for the highest sex ratio among Kerala, Haryana, Puducherry and Punjab in Census 2011. Which is it, and is it a State or a Union Territory?",
        steps: [
          "Haryana and Punjab are near the bottom of the list.",
          "Puducherry (1,037) is the highest Union Territory, but Kerala (1,084) is higher still.",
        ],
        answer: "Kerala, a State, at 1,084",
      },
      practiceSet: [
        { prompt: "What was India's sex ratio in Census 2011?", answer: "943 females per 1,000 males" },
        { prompt: "Which state had the highest sex ratio in Census 2011?", answer: "Kerala" },
        { prompt: "Which Union Territory had the highest sex ratio in Census 2011?", answer: "Puducherry" },
        { prompt: "What was India's child sex ratio (0 to 6 years) in Census 2011?", answer: "919" },
        { prompt: "Which state had the lowest overall sex ratio in Census 2011?", answer: "Haryana" },
      ],
      traps: [
        {
          title: "Read State or Union Territory in the stem",
          body: "The lowest **state** is **Haryana** (879), but the lowest of **all States and Union Territories** is **Daman and Diu** (618). Chandigarh and Delhi are Union Territories too.",
        },
        {
          title: "Scheduled Tribes are above the national figure",
          body: "The **Scheduled Tribe** sex ratio (**990**) is well **above** India's 943. Do not pick a number below the national figure for this group.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrugiepe-density",
      name: "Population density and its three measures",
      intuition:
        "Density asks how crowded the land is. The plain measure divides people by all the land. Geographers also ask how crowded the farmland is, because a hilly or desert state may have few people overall but many for each field.",
      definition:
        "- **Arithmetic density**: total population divided by total area. This is the figure the Census reports. **India 2011: 382** persons per sq km.\n" +
        "- **Physiological density**: total population divided by **net cultivated area**. It shows the **pressure of the population on farmland**.\n" +
        "- **Agricultural density**: **agricultural** population (cultivators, farm labourers and their families) divided by **net cultivable area**.\n" +
        "- **Census 2011 extremes**: highest state **Bihar** (1,106), lowest state **Arunachal Pradesh** (17). Highest Union Territory **Delhi** (11,320), lowest **Andaman and Nicobar Islands** (46).\n" +
        "- **Why the plains are crowded**: the fertile **Ganga plain** (Uttar Pradesh, Bihar, West Bengal) was settled early and has farmed for thousands of years, while hills and deserts (Sikkim, Meghalaya, Rajasthan) hold few people.",
      formula: {
        label: "The three densities",
        latex:
          "\\text{Arithmetic} = \\dfrac{\\text{Total population}}{\\text{Total area}} \\quad \\text{Physiological} = \\dfrac{\\text{Total population}}{\\text{Net cultivated area}} \\quad \\text{Agricultural} = \\dfrac{\\text{Agricultural population}}{\\text{Net cultivable area}}",
      },
      authoredExample: {
        prompt:
          "A district has 24 lakh people on 3,000 sq km. Of that land, 1,500 sq km is under crops and 2,000 sq km could be farmed. 12 lakh of its people depend on farming. Find its arithmetic, physiological and agricultural densities.",
        steps: [
          "Arithmetic density \\(= \\dfrac{24{,}00{,}000}{3{,}000} = 800\\) persons per sq km.",
          "Physiological density \\(= \\dfrac{24{,}00{,}000}{1{,}500} = 1{,}600\\) persons per sq km of cropped land.",
          "Agricultural density \\(= \\dfrac{12{,}00{,}000}{2{,}000} = 600\\) farm people per sq km of cultivable land.",
        ],
        answer: "800, 1,600 and 600 persons per sq km",
      },
      pyqExampleId: "7cbac94b-157d-4648-8b1e-e99848349199",
      selfCheckExample: {
        prompt: "A hill state has 9 lakh people on 1,800 sq km, but only 300 sq km of it is cultivated. Find its arithmetic and physiological densities.",
        steps: [
          "Arithmetic density \\(= \\dfrac{9{,}00{,}000}{1{,}800} = 500\\).",
          "Physiological density \\(= \\dfrac{9{,}00{,}000}{300} = 3{,}000\\), six times higher, because so little of the land is farmed.",
        ],
        answer: "500 and 3,000 persons per sq km",
      },
      practiceSet: [
        { prompt: "Which density measure counts only the people who depend on farming?", answer: "Agricultural density" },
        { prompt: "A state has 50 lakh people on 25,000 sq km. What is its arithmetic density?", answer: "200 persons per sq km" },
        { prompt: "Which state had the highest population density in Census 2011?", answer: "Bihar" },
        { prompt: "Which Union Territory had the lowest population density in Census 2011?", answer: "Andaman and Nicobar Islands" },
        { prompt: "What was India's population density in Census 2011?", answer: "382 persons per sq km" },
      ],
      traps: [
        {
          title: "Physiological uses all people; agricultural uses farm people",
          body: "**Physiological** density = **total** population over **net cultivated** area. **Agricultural** density = **agricultural** population over **net cultivable** area. Swapping the two is the usual slip.",
        },
        {
          title: "Lakshadweep is crowded, not empty",
          body: "Lakshadweep is tiny, so its few people give a **high** density (about 2,149). The thinly peopled Union Territory is **Andaman and Nicobar Islands** (46).",
        },
        {
          title: "Bihar tops the density list, not West Bengal or Uttar Pradesh",
          body: "In Census 2011 **Bihar** (1,106) was the most densely peopled state, ahead of West Bengal (1,028). Uttar Pradesh has the most people, not the most per sq km.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiepe-history",
      name: "Census history and language families",
      intuition:
        "The Census began in 1872 and has run about every ten years since, so counting along the decades tells you a census's number. India's languages fall into four families, and a tribal language in central India is often the odd one out in a list.",
      definition:
        "**The Census over time:**\n" +
        "- **1872**: the first census, not taken everywhere at once. **1881**: the first **synchronous** census, all of India on the same dates.\n" +
        "- **1921**: the **year of the great divide**; after it the population never fell again.\n" +
        "- **1951**: the first census after Independence. **1961**: under Registrar General **Asok Mitra**, it studied rural crafts, fairs and festivals, making the Census a **cultural repository**, and brought in **punched-card machines** (key punches, sorters, tabulators).\n" +
        "- **2011**: the **15th** census counted from 1872 and the **7th** after Independence.\n" +
        "**The four language families:**\n" +
        "- **Indo-Aryan** (Indo-European): Hindi, Bengali, Urdu, Marathi, Gujarati, Punjabi; spoken by about three in four Indians.\n" +
        "- **Dravidian**: Tamil, Telugu, Kannada, Malayalam, and tribal **Kurukh** (of the Oraon) and Gondi in central India.\n" +
        "- **Austroasiatic (Austric)**: the **Munda** languages (Santali, Mundari, Ho) of Jharkhand, Odisha and West Bengal, and Khasi of Meghalaya.\n" +
        "- **Sino-Tibetan**: Bodo, Manipuri and the Naga languages of the Himalaya and the North-East.",
      table: {
        columns: ["Language", "Family", "Where spoken"],
        rows: [
          { cells: ["Hindi, Bengali, Urdu", "Indo-Aryan", "North, east and west India"] },
          { cells: ["Tamil, Telugu, Kannada, Malayalam", "Dravidian", "South India"] },
          { cells: ["Kurukh, Gondi", "Dravidian", "Tribal central India"], pyqExampleId: "9d516404-310f-4713-8330-af33826f90e6" },
          { cells: ["Santali, Mundari, Ho (Munda)", "Austroasiatic", "Jharkhand, Odisha, West Bengal"], pyqExampleId: "16a5188a-cdf4-456f-9be5-fb8f05daf570" },
          { cells: ["Khasi", "Austroasiatic", "Meghalaya"] },
          { cells: ["Bodo, Manipuri", "Sino-Tibetan", "North-East"] },
        ],
      },
      pyqExampleId: "070a3455-2ae1-4869-a597-fd61a7a8d5f7",
      selfCheckExample: {
        prompt: "Counting from the census of 1872, which number in the series was the Census of 1951?",
        steps: [
          "List them: 1872 (1st), 1881 (2nd), 1891 (3rd), 1901 (4th), 1911 (5th), 1921 (6th), 1931 (7th), 1941 (8th).",
          "1951 comes next.",
        ],
        answer: "The 9th census, and the first after Independence",
      },
      practiceSet: [
        { prompt: "In which year was India's first synchronous census held?", answer: "1881" },
        { prompt: "To which language family does Santali belong?", answer: "Austroasiatic (Munda branch)" },
        { prompt: "Which census year is called the year of the great divide?", answer: "1921" },
        { prompt: "To which language family does Kurukh belong?", answer: "Dravidian" },
        { prompt: "To which language family does Bodo belong?", answer: "Sino-Tibetan" },
      ],
      traps: [
        {
          title: "1872 came first, but 1881 was the first synchronous census",
          body: "The **1872** count was the first, done at different times in different places. The first census taken **everywhere at once** was **1881**.",
        },
        {
          title: "Kurukh is Dravidian, though spoken in the north",
          body: "**Kurukh** is spoken in Jharkhand and Chhattisgarh, far from the south, yet it is a **Dravidian** language. It is not Indo-Aryan.",
        },
        {
          title: "Munda is Austroasiatic, not Sino-Tibetan",
          body: "The **Munda** languages of the Chotanagpur tribes belong to the **Austroasiatic** family. Sino-Tibetan is the family of the Himalaya and the North-East.",
        },
      ],
    },
  ],
};
