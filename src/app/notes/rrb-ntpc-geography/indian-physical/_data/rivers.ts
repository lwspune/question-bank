import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GIP_RIVERS_NOTE: SubtopicNote = {
  subtopicName: "Indian Rivers, Lakes and Water Bodies",
  title: "Rivers, Deltas and Lakes",
  oneLineDefinition:
    "How the Himalayan and peninsular rivers differ, where the big rivers rise and end, why some build deltas and others estuaries, and the lakes and lagoons that are asked by State.",
  whyItMatters:
    "Eight questions in the bank: three on which river belongs to which system, four on deltas, estuaries and river words, and one on the districts of Chilika Lake.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgiprv-systems",
      name: "Himalayan and peninsular rivers",
      intuition:
        "Indian rivers fall into two families. Himalayan rivers are fed by snow as well as rain, so they flow all year. Peninsular rivers rise on the old plateau and are fed by rain alone, so many shrink in the dry months. Sort a river into its family first and half the options fall away.",
      definition:
        "- **Himalayan rivers** (Indus, Ganga, Brahmaputra and their tributaries): **perennial**, fed by snow and rain, long courses with deep gorges.\n" +
        "- **Peninsular rivers** (Mahanadi, Godavari, Krishna, Kaveri, Narmada, Tapi): mostly **seasonal**, fed by rain, shorter and shallower. The **Western Ghats** are the main water divide, so most of them flow **east**.\n" +
        "- **Indus**: rises in Tibet near Lake Mansarovar and enters India in Ladakh. The five rivers of Punjab (**Satluj, Beas, Ravi, Chenab, Jhelum**) unite as the **Panjnad** and join the Indus a little above **Mithankot** in Pakistan. It ends in the Arabian Sea.\n" +
        "- **Ganga**: the **Bhagirathi** rises at the **Gangotri** glacier and meets the **Alaknanda** at **Devprayag**; the **Yamuna** joins it at **Prayagraj**. With the Brahmaputra it builds the **Sundarban** delta.\n" +
        "- **Brahmaputra**: rises in Tibet east of Mansarovar, where it is called the **Tsangpo**, and enters India in Arunachal Pradesh as the **Dihang (Siang)**.\n" +
        "- **How the three systems began**: geologists hold that one great river, the **Indo-Brahma** (or Shiwalik) river, was split into the Indus, Ganga and Brahmaputra systems by the **Pleistocene upheaval** in the western Himalaya, when the uplift of the **Potwar Plateau (Delhi Ridge)** became the divide between the Indus and the Ganga.",
      table: {
        columns: ["River", "Family", "Rises at", "Ends in"],
        rows: [
          { cells: ["Indus", "Himalayan", "Tibet, near Lake Mansarovar", "Arabian Sea"] },
          { cells: ["Ganga", "Himalayan", "Gangotri glacier (as the Bhagirathi)", "Bay of Bengal"], pyqExampleId: "168c4de3-abef-47ec-8932-972dbcf4ddb8" },
          { cells: ["Brahmaputra", "Himalayan", "Tibet, east of Mansarovar (as the Tsangpo)", "Bay of Bengal"] },
          { cells: ["Godavari", "Peninsular", "Near Nashik, Maharashtra", "Bay of Bengal"] },
          { cells: ["Krishna", "Peninsular", "Near Mahabaleshwar, Maharashtra", "Bay of Bengal"] },
          { cells: ["Kaveri", "Peninsular", "Brahmagiri hills, Karnataka", "Bay of Bengal"] },
          { cells: ["Narmada", "Peninsular", "Amarkantak, Madhya Pradesh", "Arabian Sea"] },
          { cells: ["Tapi", "Peninsular", "Betul district, Madhya Pradesh", "Arabian Sea"] },
        ],
      },
      pyqExampleId: "aea52e90-37f1-42d3-8543-39195da42417",
      selfCheckExample: {
        prompt: "Of the Yamuna, the Kaveri and the Chenab, which one is a peninsular river, and which river system does the Chenab belong to?",
        steps: [
          "The Yamuna joins the Ganga and the Chenab is one of the five rivers of Punjab, so both are Himalayan.",
          "The Kaveri rises in the Brahmagiri hills of Karnataka, on the plateau, so it is peninsular.",
          "The Chenab joins the Panjnad, which flows into the Indus.",
        ],
        answer: "The Kaveri is peninsular; the Chenab belongs to the Indus system.",
      },
      practiceSet: [
        { prompt: "Name the five rivers of Punjab that unite as the Panjnad.", answer: "Satluj, Beas, Ravi, Chenab and Jhelum" },
        { prompt: "At which place do the Bhagirathi and the Alaknanda meet to form the Ganga?", answer: "Devprayag" },
        { prompt: "What is the Brahmaputra called in Tibet?", answer: "The Tsangpo" },
        { prompt: "Where does the Narmada rise?", answer: "Amarkantak, in Madhya Pradesh" },
        { prompt: "Why do Himalayan rivers flow all year while many peninsular rivers shrink in summer?", answer: "Himalayan rivers are fed by melting snow as well as rain; peninsular rivers depend on rain alone" },
        { prompt: "Which geological event is believed to have split the Indo-Brahma river into three systems?", answer: "The Pleistocene upheaval in the western Himalaya" },
      ],
      traps: [
        {
          title: "The Ganga is not a peninsular river",
          body: "An option list of Narmada, Krishna, Godavari and Ganga hides one Himalayan river. The **Ganga** rises at the Gangotri glacier; the other three rise on the plateau.",
        },
        {
          title: "The Punjab rivers join the Indus, not the Ganga",
          body: "The Satluj, Beas, Ravi, Chenab and Jhelum all belong to the **Indus** system and meet it near Mithankot in Pakistan. Only the Yamuna and rivers east of it go to the Ganga.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiprv-mouths",
      name: "Deltas, estuaries and river words",
      intuition:
        "Where a slow river carrying a lot of silt meets a calm sea, the silt piles up into a delta. Where a river runs fast through a narrow rocky valley, it carries little silt and simply widens into the sea as an estuary. In India the direction of flow tells you which one you get.",
      definition:
        "- **Tributary**: a river that flows **into** a larger river.\n" +
        "- **Distributary**: a channel that **branches away** from the main river, usually near its mouth.\n" +
        "- **Confluence**: the place where two rivers meet.\n" +
        "- **Delta**: a fan of silt deposited at the river's mouth, split by distributaries.\n" +
        "- **Estuary**: a single wide mouth where river water mixes with sea water and little silt is laid down.\n" +
        "- The **Mahanadi, Godavari, Krishna and Kaveri** flow **east** into the Bay of Bengal and build **deltas** on the eastern coastal plain.\n" +
        "- The **Narmada and Tapi** are the exceptions: they flow **west** through **rift valleys** into the Arabian Sea and form **estuaries**. The smaller **Mahi** and **Sabarmati** also flow west into the Arabian Sea.",
      table: {
        columns: ["River", "Direction", "Sea", "Mouth"],
        rows: [
          { cells: ["Mahanadi", "East", "Bay of Bengal", "Delta"] },
          { cells: ["Godavari", "East", "Bay of Bengal", "Delta"], pyqExampleId: "6f592e8b-0eb6-405a-9629-680b8887d615" },
          { cells: ["Krishna", "East", "Bay of Bengal", "Delta"] },
          { cells: ["Kaveri", "East", "Bay of Bengal", "Delta"] },
          { cells: ["Narmada", "West, through a rift valley", "Arabian Sea", "Estuary"] },
          { cells: ["Tapi", "West, through a rift valley", "Arabian Sea", "Estuary"], pyqExampleId: "fdb27a94-4027-4cbd-b72d-3f33d90437e3" },
        ],
      },
      pyqExampleId: "a21e4abf-274e-47c7-884f-ad184bd77c43",
      selfCheckExample: {
        prompt: "Near its mouth a river splits into many channels that fan out across a silt plain. What are these channels called, and does this happen on the Narmada or the Krishna?",
        steps: [
          "Channels that branch away from the main river are distributaries; the silt fan they cross is a delta.",
          "The Krishna flows east into the Bay of Bengal and builds a delta. The Narmada flows west through a rift valley and ends in an estuary.",
        ],
        answer: "Distributaries, on the Krishna.",
      },
      practiceSet: [
        { prompt: "What is a river that flows into a larger river called?", answer: "A tributary" },
        { prompt: "What is the place where two rivers meet called?", answer: "A confluence" },
        { prompt: "Through what kind of valley do the Narmada and the Tapi flow to the sea?", answer: "Rift valleys" },
        { prompt: "What kind of mouth do the Narmada and the Tapi form?", answer: "Estuaries" },
        { prompt: "Into which sea do the Mahanadi and the Kaveri flow?", answer: "The Bay of Bengal" },
      ],
      traps: [
        {
          title: "Tributary in, distributary out",
          body: "A **tributary** joins the main river; a **distributary** leaves it. An option saying \"a river branching away from another\" describes a distributary, not a tributary.",
        },
        {
          title: "Not every peninsular river builds a delta",
          body: "The **Narmada and Tapi** run west through rift valleys and end in **estuaries**. Only the east-flowing rivers build deltas on the eastern coastal plain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiprv-lakes",
      name: "Lakes and lagoons by State",
      intuition:
        "Lake questions are pairings: a lake with its State, its type, or the districts around it. Learn each lake with one fact that sets it apart, such as salt or fresh water, or a lagoon by the sea.",
      definition:
        "- A **lagoon** is a shallow stretch of salt or brackish water cut off from the sea by a strip of sand. India's big lagoons lie on the coasts.\n" +
        "- **Chilika** (Odisha) is the largest **brackish-water lagoon** in Asia. It spreads over the **Puri, Khurda and Ganjam** districts.\n" +
        "- **Pulicat** lies on the border of Andhra Pradesh and Tamil Nadu, and **Kolleru** (fresh water) lies between the Godavari and Krishna deltas.\n" +
        "- **Wular** (Jammu and Kashmir) is the largest freshwater lake in India, and **Sambhar** (Rajasthan) the largest inland salt lake.\n" +
        "- **Loktak** (Manipur) has floating mats of vegetation called **phumdis**.",
      table: {
        columns: ["Lake", "State", "Type"],
        rows: [
          { cells: ["Chilika", "Odisha (Puri, Khurda, Ganjam)", "Brackish lagoon"], pyqExampleId: "0dcf5a22-eefb-481c-a822-a44cff712797" },
          { cells: ["Pulicat", "Andhra Pradesh and Tamil Nadu", "Brackish lagoon"] },
          { cells: ["Kolleru", "Andhra Pradesh", "Freshwater, between two deltas"] },
          { cells: ["Vembanad", "Kerala", "Backwater lagoon"] },
          { cells: ["Wular", "Jammu and Kashmir", "Largest freshwater lake"] },
          { cells: ["Sambhar", "Rajasthan", "Largest inland salt lake"] },
          { cells: ["Loktak", "Manipur", "Freshwater, with phumdis"] },
        ],
      },
      pyqExampleId: "0dcf5a22-eefb-481c-a822-a44cff712797",
      selfCheckExample: {
        prompt: "One lake is a brackish lagoon on the border of two southern States; another is a salt lake far from the sea in Rajasthan. Name both.",
        steps: [
          "The brackish lagoon shared by Andhra Pradesh and Tamil Nadu is Pulicat.",
          "The large inland salt lake of Rajasthan is Sambhar.",
        ],
        answer: "Pulicat and Sambhar.",
      },
      practiceSet: [
        { prompt: "In which State is Chilika Lake?", answer: "Odisha" },
        { prompt: "Which is the largest freshwater lake in India?", answer: "Wular, in Jammu and Kashmir" },
        { prompt: "What are the floating mats of vegetation on Loktak Lake called?", answer: "Phumdis" },
        { prompt: "Which lake lies between the Godavari and Krishna deltas?", answer: "Kolleru" },
        { prompt: "Which lake is the largest inland salt lake in India?", answer: "Sambhar, in Rajasthan" },
      ],
      traps: [
        {
          title: "Chilika's districts do not include Cuttack",
          body: "Cuttack, Kendrapara and Balasore are Odisha districts, but Chilika spreads over **Puri, Khurda and Ganjam** only. Ganjam is the southern one, towards Andhra Pradesh.",
        },
      ],
    },
  ],
};
