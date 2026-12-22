import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_GIE_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population and Census 2011",
  title: "Population and Census 2011",
  oneLineDefinition:
    "The Census 2011 figures for India and its States, who counts as literate, the four phases of population growth since 1901, and the push and pull of migration.",
  whyItMatters:
    "Fifteen questions in the bank, eleven from the 2024 shifts and four from the 2025 shifts. Six ask a Census figure or the State at the top or bottom of a list, three ask about literacy, four about how growth rose and fell over the decades, and two about migration. Learn each figure with the number SSC puts beside it as a decoy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslgiepo-census",
      name: "Census 2011: India and the States at the ends",
      intuition:
        "SSC asks a Census figure and then offers the figure from the census before it as a decoy. Learn each 2011 number together with its older neighbour, and the State at each end of each list.",
      definition:
        "- **Population**: about **121 crore** (1,210.9 million) in 2011, up from about 102.9 crore in 2001.\n" +
        "- **Decadal growth**: **17.64%** for 2001 to 2011, down from **21.54%** for 1991 to 2001. A decadal rate covers ten years, so the yearly rate is far smaller.\n" +
        "- **Sex ratio** (females per 1000 males): **943** in 2011, **933** in 2001, **927** in 1991. **Kerala** had the highest among States (**1084**) and **Haryana** the lowest (**879**).\n" +
        "- **Density**: **382** persons per sq km. **Bihar** was the most crowded State (1,106) and **Arunachal Pradesh** the least (17).\n" +
        "- **Most people**: **Uttar Pradesh** (about 20 crore), then **Maharashtra**. **Fewest**: **Sikkim** (about 6.1 lakh), then Mizoram and Arunachal Pradesh.\n" +
        "- **Growth by State**: **Nagaland** was the only State whose population **fell** (about **-0.6%**). **Meghalaya** grew fastest among States (about 27.9%).\n" +
        "- **Biggest cities** (urban agglomerations): **Greater Mumbai** (about 18.4 million), **Delhi** (16.3 million), **Kolkata** (14.1 million), then Chennai.",
      table: {
        columns: ["Measure", "Census 2011", "The decoy beside it"],
        rows: [
          { cells: ["Decadal growth of India", "17.64%", "21.54% was 1991 to 2001"], pyqExampleId: "03382061-0e94-4d22-bd86-5fcf8b53e8b7" },
          { cells: ["Sex ratio of India", "943", "933 was 2001, 927 was 1991"], pyqExampleId: "597f3776-0f60-4c6e-ba2f-d1baa01a3cc2" },
          { cells: ["Least populous State", "Sikkim", "Goa and Mizoram are small but larger"], pyqExampleId: "1e2c3ada-0a23-4437-b9bd-5d06269aebe1" },
          { cells: ["Lowest growth among States", "Nagaland, a fall", "Kerala grew slowly but did grow"], pyqExampleId: "b5aeadeb-ea3c-4c89-b92e-2dfa4f6acd9c" },
          { cells: ["Second biggest city", "Delhi", "Kolkata is third"], pyqExampleId: "4250cd5a-7733-401d-b99f-94279030f1b2" },
          { cells: ["Population density", "382 per sq km", "Bihar highest, Arunachal Pradesh lowest"] },
        ],
      },
      pyqExampleId: "f40a5b9b-c0c1-48fb-8d65-c27fcaea4c04",
      selfCheckExample: {
        prompt: "According to Census 2011, which State had the most people and which State had the fewest?",
        steps: [
          "Uttar Pradesh tops the list with about 20 crore people.",
          "Sikkim is at the bottom with about 6.1 lakh people.",
        ],
        answer: "Most: Uttar Pradesh. Fewest: Sikkim.",
      },
      practiceSet: [
        { prompt: "What was India's population density in Census 2011?", answer: "382 persons per sq km" },
        { prompt: "Which State's population fell between Census 2001 and Census 2011?", answer: "Nagaland" },
        { prompt: "Which urban agglomeration had the most people in Census 2011?", answer: "Greater Mumbai" },
        { prompt: "Which State had the highest sex ratio in Census 2011?", answer: "Kerala (1084 females per 1000 males)" },
        { prompt: "What was India's decadal population growth rate for 2001 to 2011?", answer: "17.64%" },
      ],
      traps: [
        {
          title: "Sikkim, not Goa, has the fewest people",
          body: "Goa is the smallest State by area, but Census 2011 counted about 14.6 lakh people there. The State with the fewest people is **Sikkim**, about 6.1 lakh.",
        },
        {
          title: "The lowest growth was a fall",
          body: "When SSC asks for the State with the lowest growth rate, look for the one whose population went down: **Nagaland**, about -0.6%. A slow-growing State such as Kerala still grew.",
        },
        {
          title: "17.64% is for ten years",
          body: "The growth rate the Census reports is decadal. India's population grew 17.64% over 2001 to 2011, which is under 2% a year.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgiepo-literacy",
      name: "Literacy: who counts and which States trail",
      intuition:
        "The Census has its own test of literacy: an age floor and a skill. Once you know the test, learn the States at the bottom of the list and the State where men and women differ most.",
      definition:
        "- **Who is literate**: a person aged **seven or above** who can both **read and write with understanding** in any language. A child of six or under is counted as not literate, whatever the child can do.\n" +
        "- **India, 2011**: about **74%** literate; men about **82%**, women about **65%**.\n" +
        "- **Top**: **Kerala**, about **94%**.\n" +
        "- **Bottom**: **Bihar** (about **61.8%**, the lowest State), then **Arunachal Pradesh** (about 65.4%), then Rajasthan (about 66.1%) and Jharkhand (about 66.4%).\n" +
        "- **Widest gap between men and women**: **Rajasthan**, about 79% for men against about 52% for women, a gap of about **27 points**.",
      table: {
        columns: ["Question", "Census 2011 answer", "Figure"],
        rows: [
          { cells: ["Age from which a person is counted", "Seven years and above", "Read and write with understanding"], pyqExampleId: "179ddbae-ea46-4233-bf2b-d5417b80949c" },
          { cells: ["Highest literacy among States", "Kerala", "About 94%"] },
          { cells: ["Lowest literacy among States", "Bihar", "About 61.8%"] },
          { cells: ["Second lowest", "Arunachal Pradesh", "About 65.4%"] },
          { cells: ["Widest male and female gap", "Rajasthan", "About 27 points"], pyqExampleId: "2a24fffd-4a78-4595-81f5-86e628e5f937" },
        ],
      },
      pyqExampleId: "007a94c5-0f27-4c64-b540-77ee97740111",
      selfCheckExample: {
        prompt: "Which State had the highest literacy rate in Census 2011, and about what was it?",
        steps: [
          "Kerala has led the literacy list for decades.",
          "In 2011 its rate was about 94%, twenty points above India's 74%.",
        ],
        answer: "Kerala, about 94%",
      },
      practiceSet: [
        { prompt: "From what age does the Census of India count a person as literate?", answer: "Seven years and above" },
        { prompt: "What was India's overall literacy rate in Census 2011?", answer: "About 74%" },
        { prompt: "Which State had the widest gap between male and female literacy in Census 2011?", answer: "Rajasthan" },
        { prompt: "About what share of women in India were literate in Census 2011?", answer: "About 65%" },
      ],
      traps: [
        {
          title: "Seven, not five or six",
          body: "The Census age floor for literacy is **seven years**. Being able to read alone is not enough either: the person must read and write with understanding.",
        },
        {
          title: "Lowest rate and widest gap are different States",
          body: "**Bihar** has the lowest literacy rate. The widest gap between men and women is in **Rajasthan**. Do not answer one question with the other's State.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgiepo-growth",
      name: "Four phases of growth since 1901",
      intuition:
        "India's population story since 1901 falls into four phases: flat, steady, fast and slowing. Death rates fell first and birth rates fell much later, and that gap explains each phase.",
      definition:
        "- **1901 to 1921, stagnant**: births and deaths were both high. In **1911 to 1921** the population actually **fell** (about -0.3%) after famines, the First World War and the influenza of 1918, so **1921** is called the **Year of the Great Divide**.\n" +
        "- **1921 to 1951, steady growth**: better health care and sanitation cut the death rate, so numbers rose steadily.\n" +
        "- **1951 to 1981, rapid growth** (the **population explosion**): deaths fell fast while births stayed high. The peak decadal rate was about **24.8%** in **1961 to 1971**.\n" +
        "- **After 1981, high but slowing growth**: the rate has fallen in every decade since, to 23.9%, 21.5% and then 17.6%.\n" +
        "- **Ageing**: the Technical Group on Population Projections (July 2020) puts India's **elderly** (aged **60 and above**) at about **138 million** in 2021 and about **193.4 million** by **2031**.",
      table: {
        columns: ["Decades", "Phase", "Why"],
        rows: [
          { cells: ["1901 to 1921", "Stagnant, with a fall in 1911 to 1921", "Famine, war and the 1918 influenza"], pyqExampleId: "0e8f069f-58cd-4e7b-96c6-087e1254c98a" },
          { cells: ["1921 to 1951", "Steady growth", "Death rate falling"], pyqExampleId: "69416c9f-abd4-4ba9-8db3-07af4d2bd7b6" },
          { cells: ["1951 to 1981", "Rapid growth, the explosion", "Deaths low, births still high"] },
          { cells: ["1981 onwards", "High but slowing growth", "Birth rate falling too"], pyqExampleId: "5601e554-06cd-42e2-a836-01c2138c469a" },
        ],
      },
      pyqExampleId: "0e8f069f-58cd-4e7b-96c6-087e1254c98a",
      selfCheckExample: {
        prompt: "In which decade did India's decadal population growth rate reach its peak, and about how high was it?",
        steps: [
          "The peak falls inside the explosion phase of 1951 to 1981.",
          "The highest single decade was 1961 to 1971, at about 24.8%.",
        ],
        answer: "1961 to 1971, about 24.8%",
      },
      practiceSet: [
        { prompt: "Which decades are called the period of population explosion in India?", answer: "1951 to 1981" },
        { prompt: "Since which year has India's population growth rate fallen in every decade?", answer: "1981" },
        { prompt: "Which decades are called the period of steady population growth in India?", answer: "1921 to 1951" },
        { prompt: "What population did the Technical Group (July 2020) project for India's elderly by 2031?", answer: "About 193.4 million" },
      ],
      traps: [
        {
          title: "Steady first, explosion second",
          body: "Steady growth is **1921 to 1951**. The explosion is **1951 to 1981**. The order is stagnant, steady, rapid, slowing.",
        },
        {
          title: "The fall in growth began after 1981",
          body: "The rate peaked in 1961 to 1971 and stayed close to that in 1971 to 1981. It has fallen steadily only from **1981**, so 1971 is the wrong answer to \"declining since\".",
        },
        {
          title: "Elderly means 60 and above",
          body: "India's projections count people aged **60 and above** as elderly, not 65 and above as some other countries do.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslgiepo-migration",
      name: "Migration: push, pull and the big streams",
      intuition:
        "Every move has two ends. Something at home pushes a person out, and something at the new place pulls them in. Ask which end a factor belongs to and the question settles itself.",
      definition:
        "- **Push factors** drive people **out** of a place: no work, poverty, too little land, natural disasters, war, unrest.\n" +
        "- **Pull factors** draw people **in**: demand for labour and better wages, a higher standard of living, safety and protection of rights, schools, hospitals and city amenities.\n" +
        "- **Census 2011 streams**: **Uttar Pradesh** and **Bihar** sent the most people to other States. **Maharashtra** and **Delhi** received the most.\n" +
        "- Most women who migrate give **marriage** as the reason; most men give **work**.",
      table: {
        columns: ["Factor", "Push or pull", "Why"],
        rows: [
          { cells: ["Unemployment at home", "Push", "Drives people out"] },
          { cells: ["Drought or flood", "Push", "Makes home unsafe"] },
          { cells: ["Demand for labour", "Pull", "Jobs draw people in"], pyqExampleId: "ea58715d-5789-49b4-a041-27ba83a7b99b" },
          { cells: ["Protection of rights", "Pull", "Safety draws people in"] },
          { cells: ["Most out-migrants, 2011", "Uttar Pradesh and Bihar", "Large, poorer States"], pyqExampleId: "0906d19c-278a-4af3-88c9-e5b58d34bce8" },
          { cells: ["Most in-migrants, 2011", "Maharashtra and Delhi", "Big job markets"] },
        ],
      },
      pyqExampleId: "ea58715d-5789-49b4-a041-27ba83a7b99b",
      selfCheckExample: {
        prompt: "Is a shortage of farm land in a village a push factor or a pull factor for migration?",
        steps: [
          "The shortage is at the place the person leaves.",
          "A problem at home drives people out, so it pushes.",
        ],
        answer: "A push factor",
      },
      practiceSet: [
        { prompt: "Which two States sent the most migrants to other States in Census 2011?", answer: "Uttar Pradesh and Bihar" },
        { prompt: "Which State received the most migrants from other States in Census 2011?", answer: "Maharashtra" },
        { prompt: "What reason do most women in India give for migrating?", answer: "Marriage" },
        { prompt: "Is war in a person's home region a push factor or a pull factor?", answer: "A push factor" },
      ],
      traps: [
        {
          title: "A disaster pushes, it never pulls",
          body: "Floods, droughts and earthquakes make people leave a place, so they are **push** factors. Pull factors are always reasons to go towards a place.",
        },
        {
          title: "Maharashtra receives, it does not send",
          body: "Maharashtra and Delhi top the list of States that **receive** migrants. The States that **send** the most are **Uttar Pradesh** and **Bihar**.",
        },
      ],
    },
  ],
};
