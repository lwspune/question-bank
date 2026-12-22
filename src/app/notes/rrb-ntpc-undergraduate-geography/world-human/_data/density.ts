import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GWH_DENSITY_NOTE: SubtopicNote = {
  subtopicName: "Population Density, Migration and Settlements",
  title: "Population Density, Migration and Settlements",
  oneLineDefinition:
    "How crowded a place is (population density), what draws people to a place or keeps them away, why people migrate, and the language families of the subcontinent.",
  whyItMatters:
    "Eight questions in the bank: six from the June shifts and two from the May shifts, seven EASY and one MODERATE. Two ask what population density means or which country is crowded, four ask which factors raise or lower it, one asks for a push or pull factor and one for a language family. Most can be settled by asking one thing: would people want to live there?",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrugwhde-density",
      name: "Population density",
      intuition:
        "Density is not how many people a country has but how tightly they are packed. A huge country with a large population can still be thinly peopled, and a small one can be crowded.",
      definition:
        "- **Population density** (arithmetic density) is the number of people per **unit of land area**, usually per square kilometre.\n" +
        "- **Physiological density** divides the population by the **arable (farmed) land** only, so it shows the pressure on the land that grows food.\n" +
        "- Census 2011 put **India** at **382 persons per km²**, one of the highest of any large country. **Bihar** was the densest state (1,106 per km²) and **Arunachal Pradesh** the least dense (17).\n" +
        "- **Australia, Canada and Russia** are vast and thinly peopled, with fewer than 10 persons per km². **Bangladesh** has over 1,000.\n\n" +
        "**Fast route:** when the population is in lakhs and the area in thousands of km², cancel the zeros first. 9 lakh over 2,500 km² is 900 thousand over 2.5 thousand, which is 360.",
      formula: {
        label: "Arithmetic and physiological density",
        latex:
          "\\text{Density} = \\frac{\\text{Population}}{\\text{Land area}} \\qquad \\text{Physiological density} = \\frac{\\text{Population}}{\\text{Arable land}}",
        symbols: [
          { symbol: "Population", meaning: "the number of people living in the area" },
          { symbol: "Land area", meaning: "the whole area, in square kilometres" },
          { symbol: "Arable land", meaning: "only the farmed or farmable part of that area" },
        ],
      },
      authoredExample: {
        prompt:
          "A district has 9,00,000 people on 2,500 km² of land, of which 1,500 km² is farmed. Find its population density and its physiological density.",
        steps: [
          "Density = 9,00,000 ÷ 2,500 = 360 persons per km².",
          "Physiological density = 9,00,000 ÷ 1,500 = 600 persons per km² of farmland.",
          "The second figure is higher because the same people are divided over less land.",
        ],
        answer: "360 persons per km²; physiological density 600 per km² of farmland.",
      },
      pyqExampleId: "6c4d1d0e-a23c-4bbc-8ebd-ecd8dfdee58b",
      selfCheckExample: {
        prompt: "A country has 1,20,00,000 people living on 50,000 km² of land. What is its population density?",
        steps: [
          "Density = 1,20,00,000 ÷ 50,000.",
          "Cancel four zeros: 1,200 ÷ 5 = 240.",
        ],
        answer: "240 persons per km².",
      },
      practiceSet: [
        { prompt: "A town of 12 km² has 30,000 people. What is its population density?", answer: "2,500 persons per km²" },
        { prompt: "Which measure divides the population by the arable land only?", answer: "Physiological density" },
        { prompt: "What was India's population density in Census 2011?", answer: "382 persons per km²" },
        { prompt: "Which of these is the most densely peopled: India, Canada, Australia or Russia?", answer: "India" },
        { prompt: "Which state of India was the most densely populated in Census 2011?", answer: "Bihar (1,106 persons per km²)" },
      ],
      traps: [
        {
          title: "Density uses land area, not farmland",
          body: "Plain **population density** divides by the **whole land area**. Dividing by **arable land** gives a different measure, the **physiological density**.",
        },
        {
          title: "A big country is not a crowded one",
          body: "**Russia** is the largest country by area and **Canada** and **Australia** are huge too, but all three have fewer than 10 persons per km². Density depends on people **and** area together.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugwhde-factors",
      name: "What draws people and what keeps them away",
      intuition:
        "People settle where life is easy: fresh water, flat fertile land, a mild climate and work nearby. Take those away and a place stays empty, whatever its size.",
      definition:
        "Factors that shape where people live:\n" +
        "- **Geographical**: **fresh water** above all (early towns grew beside rivers, lakes and springs), flat land, fertile soil and a mild climate. Steep mountains, frozen or very dry land and poor soil keep people away.\n" +
        "- **Economic**: **industry**, mining and trade create jobs and draw people. A lack of jobs or a high cost of living pushes them away.\n" +
        "- **Social**: roads, railways, schools and hospitals attract people; their absence repels them.\n\n" +
        "**Megaregions** are chains of big cities joined into one crowded belt by shared **economic corridors**, transport and jobs: **BosWash** (Boston to Washington, USA), **Tokyo to Osaka** (Japan) and the **Pearl River Delta** (southern China). They grow from connectivity and migration, not from a high birth rate.\n\n" +
        "**Speed move:** for an option set, ask of each item \"would people want to live next to this?\" The set where every answer is yes gives high density; the set where every answer is no gives low density.",
      table: {
        columns: ["Factor", "Draws people", "Keeps people away"],
        rows: [
          { cells: ["Water", "Rivers, lakes, springs", "Dry land with no fresh water"], pyqExampleId: "b0d84277-9015-40d2-9dd1-7a1b66cb08b7" },
          { cells: ["Land and soil", "Flat plains, fertile soil", "Steep slopes, poor soil"], pyqExampleId: "d923fbf6-374d-4360-b31f-5963be2c5529" },
          { cells: ["Climate", "Mild and moderate", "Very hot, very cold or very dry"] },
          { cells: ["Economy", "Industry, jobs, trade", "No jobs, high cost of living"], pyqExampleId: "756964d3-e331-4a7a-b542-fadb12edad1f" },
          { cells: ["Connections", "Roads, railways, economic corridors", "Few roads, poor services"], pyqExampleId: "e37431ce-4274-460a-82dc-81943a262bee" },
        ],
      },
      pyqExampleId: "b0d84277-9015-40d2-9dd1-7a1b66cb08b7",
      selfCheckExample: {
        prompt: "Which area is likely to have the higher population density: a frozen, roadless highland, or a fertile river plain with factories and a railway line?",
        steps: [
          "The highland is cold, has no roads and cannot be farmed: everything there keeps people away.",
          "The plain has water, fertile soil, jobs and transport: everything there draws people.",
        ],
        answer: "The fertile river plain with factories and a railway.",
      },
      practiceSet: [
        { prompt: "Name one economic factor that draws people to an area.", answer: "Industrial development (jobs, mining or trade)" },
        { prompt: "Does a high cost of living draw people to an area or keep them away?", answer: "It keeps them away" },
        { prompt: "Between which two cities does the BosWash megaregion stretch?", answer: "Boston and Washington" },
        { prompt: "In which country is the Pearl River Delta megaregion?", answer: "China" },
      ],
      traps: [
        {
          title: "Megaregions grow by links, not by births",
          body: "BosWash, Tokyo to Osaka and the Pearl River Delta mostly have **low** birth rates. They are crowded because **economic corridors and transport** draw people in, not because of high natural growth or forced resettlement.",
        },
        {
          title: "Distance from the Equator works only through climate",
          body: "Latitude matters only because it changes the climate. The **direct** pull on a settlement is **fresh water**, fertile land and work.",
        },
        {
          title: "One good factor in a bad set is still a bad set",
          body: "An option that mixes an attraction with obstacles is not the low-density answer and not the high-density one. Pick the set whose items **all** point the same way.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugwhde-migration",
      name: "Push and pull factors of migration",
      intuition:
        "Every move has two ends. Something at home pushes the person out, and something at the new place pulls them in.",
      definition:
        "- **Push factors** act at the **place of origin** and drive people out: unemployment, poverty, **socio-economic backwardness**, poor living conditions, natural disasters, epidemics, war and political unrest.\n" +
        "- **Pull factors** act at the **destination** and draw people in: **better jobs** and wages, **peace and stability**, **security of life and property**, better schools and hospitals, a pleasant climate.\n" +
        "- **Immigration** is moving **into** a country to live; **emigration** is moving **out** of one.",
      table: {
        columns: ["Push factor (at the place of origin)", "Pull factor (at the destination)"],
        rows: [
          { cells: ["Unemployment, poverty, socio-economic backwardness", "Better job opportunities and wages"], pyqExampleId: "9111002d-3733-4196-814a-e8f62cca15e5" },
          { cells: ["War, riots, political unrest", "Peace and stability"] },
          { cells: ["Fear for life and property", "Security of life and property"] },
          { cells: ["Floods, droughts, epidemics", "Pleasant climate, good health care"] },
          { cells: ["Poor schools and services", "Better education and amenities"] },
        ],
      },
      pyqExampleId: "9111002d-3733-4196-814a-e8f62cca15e5",
      selfCheckExample: {
        prompt: "A farmer leaves his village after three years of drought ruin his crops. Is the drought a push factor or a pull factor?",
        steps: [
          "The drought is at the village, the place he leaves.",
          "A cause at the place of origin that drives people out is a push factor.",
        ],
        answer: "A push factor.",
      },
      practiceSet: [
        { prompt: "Is security of life and property a push factor or a pull factor?", answer: "A pull factor" },
        { prompt: "Is an epidemic in a person's home town a push factor or a pull factor?", answer: "A push factor" },
        { prompt: "What is moving into a country to live there called?", answer: "Immigration" },
        { prompt: "At which end of a move do pull factors act?", answer: "At the destination" },
      ],
      traps: [
        {
          title: "Backwardness pushes, it does not pull",
          body: "**Socio-economic backwardness** belongs to the place a person **leaves**, so it is a **push** factor. Jobs, peace and security are the pulls.",
        },
        {
          title: "Immigration in, emigration out",
          body: "A person who leaves India to live abroad **emigrates** from India and **immigrates** into the new country. The same move has both names, seen from the two ends.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugwhde-languages",
      name: "Language families of the subcontinent",
      intuition:
        "Languages come in families, like people. Most families of the subcontinent sit in one region, so the region usually names the family; a few languages live far from their relatives.",
      definition:
        "The four main families:\n" +
        "- **Indo-Aryan** (part of Indo-European): Hindi, Bengali, Marathi, Gujarati, Punjabi. Spoken across the north, west and east; the largest family by speakers in India.\n" +
        "- **Dravidian**: **Tamil, Telugu, Kannada, Malayalam** in the south, Gondi in central India, and **Brahui** in **Baluchistan, Pakistan**, far from the rest of the family.\n" +
        "- **Austro-Asiatic** (Austric): **Santhali**, Mundari and Ho in Jharkhand, Odisha and West Bengal, and **Khasi** in Meghalaya.\n" +
        "- **Sino-Tibetan** (Tibeto-Burman): Bodo, Manipuri (Meitei), Garo and the Naga languages of the north-east and the Himalaya.",
      table: {
        columns: ["Family", "Main languages", "Where"],
        rows: [
          { cells: ["Indo-Aryan", "Hindi, Bengali, Marathi, Gujarati", "North, west and east India"] },
          { cells: ["Dravidian", "Tamil, Telugu, Kannada, Malayalam, Brahui", "South India; Brahui in Baluchistan"], pyqExampleId: "91a54846-1d98-4784-841f-028f67b93eeb" },
          { cells: ["Austro-Asiatic", "Santhali, Mundari, Ho, Khasi", "Jharkhand, Odisha, Meghalaya"] },
          { cells: ["Sino-Tibetan", "Bodo, Manipuri, Garo, Naga languages", "North-east and the Himalaya"] },
        ],
      },
      pyqExampleId: "91a54846-1d98-4784-841f-028f67b93eeb",
      selfCheckExample: {
        prompt: "To which language family does Santhali, spoken in Jharkhand, belong?",
        steps: [
          "Santhali is a tribal language of the Chota Nagpur region, with Mundari and Ho.",
          "That group is the Austro-Asiatic (Austric) family.",
        ],
        answer: "Austro-Asiatic.",
      },
      practiceSet: [
        { prompt: "To which language family does Telugu belong?", answer: "Dravidian" },
        { prompt: "To which language family does Khasi of Meghalaya belong?", answer: "Austro-Asiatic" },
        { prompt: "Which language family has the most speakers in India?", answer: "Indo-Aryan" },
        { prompt: "To which language family does Bodo belong?", answer: "Sino-Tibetan (Tibeto-Burman)" },
      ],
      traps: [
        {
          title: "Brahui is Dravidian, though it is spoken in Pakistan",
          body: "**Brahui** is spoken in **Baluchistan**, far from South India, yet it belongs to the **Dravidian** family with Tamil and Telugu.",
        },
        {
          title: "Khasi is Austro-Asiatic, not Tibeto-Burman",
          body: "Most north-eastern languages are Tibeto-Burman, but **Khasi** of Meghalaya is **Austro-Asiatic**, a relative of Santhali and Mundari.",
        },
      ],
    },
  ],
};
