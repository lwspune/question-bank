import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HAN_ART_NOTE: SubtopicNote = {
  subtopicName: "Stupas, Temples and Sculpture",
  title: "Stupas, Temples and Sculpture",
  oneLineDefinition:
    "Buddhist stupas, halls and monasteries with the three schools of sculpture, the parts of a Hindu temple and its styles, and the famous early temples with the dynasties that built them.",
  whyItMatters:
    "Nine questions in the bank, all from the 2025 shifts. Three ask about Buddhist buildings or Gandhara art, two name a part of a temple and four ask where a temple stands or who built it. The words are few and each has one meaning, so a short glossary and one table of monuments cover the page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslhanar-buddhist",
      name: "Stupas, chaityas, viharas and the sculpture schools",
      intuition:
        "A Buddhist site has three kinds of building: a mound for relics, a hall for prayer and rooms for monks. Name each by its use, and add the three styles in which the Buddha was carved.",
      definition:
        "- A **stupa** is a solid dome-shaped mound built over relics of the Buddha. The **Great Stupa at Sanchi** (Madhya Pradesh) was first built by **Ashoka**; its four carved gateways, the **toranas**, were added about two centuries later and show scenes from the Buddha's life and the Jataka stories.\n" +
        "- A **chaitya** is a prayer hall, usually with a small stupa at its far end. **Karle** in Maharashtra has a famous one.\n" +
        "- A **vihara** is a monastery where monks lived. **Ajanta** (Maharashtra) has both chaityas and viharas and is famous for its **paintings**.\n" +
        "- The **Barabar caves** in Bihar, cut in Ashoka's time for the Ajivika monks, are the oldest rock-cut caves in India.\n\n" +
        "Three schools of sculpture grew in the centuries after the Mauryas:\n" +
        "- **Gandhara**, in the north-west under the **Kushanas**: Greek and Indian styles mixed, with wavy hair and folded robes on the Buddha.\n" +
        "- **Mathura**, also under the Kushanas: a purely Indian style in **red sandstone**.\n" +
        "- **Amaravati**, in the Krishna valley under the **Satavahanas**: carved panels in **white marble**.",
      table: {
        columns: ["Term", "What it is", "Example"],
        rows: [
          { cells: ["Stupa", "Dome-shaped mound over the Buddha's relics", "Sanchi, Madhya Pradesh"] },
          { cells: ["Torana", "Carved gateway around a stupa", "The four gateways at Sanchi"], pyqExampleId: "ad6b695e-8abd-446a-9945-3f976080a604" },
          { cells: ["Chaitya", "Prayer hall with a stupa at the end", "Karle, Maharashtra"] },
          { cells: ["Vihara", "Monastery where monks lived", "Ajanta, Maharashtra"] },
          { cells: ["Gandhara art", "Greek and Indian styles mixed", "Kushana north-west"], pyqExampleId: "2edb57e6-cdc7-4cc8-b546-aa576aa38fdf" },
          { cells: ["Mathura art", "Indian style in red sandstone", "Kushana Mathura"] },
          { cells: ["Amaravati art", "Panels in white marble", "Satavahana Krishna valley"] },
        ],
      },
      pyqExampleId: "2a0f278e-d329-4eb8-b218-03e014ae1acb",
      selfCheckExample: {
        prompt: "A monk prays in one building and sleeps in another at a Buddhist site. Name the two buildings.",
        steps: [
          "The prayer hall with a stupa at its end is the chaitya.",
          "The monastery with the monks' rooms is the vihara.",
        ],
        answer: "He prays in the chaitya and sleeps in the vihara",
      },
      practiceSet: [
        { prompt: "What is a torana in Buddhist architecture?", answer: "A carved gateway around a stupa" },
        { prompt: "In which stone did the Mathura school carve its figures?", answer: "Red sandstone" },
        { prompt: "Under which dynasty did the Amaravati school grow?", answer: "The Satavahanas" },
        { prompt: "Which ruler first built the Great Stupa at Sanchi?", answer: "Ashoka" },
        { prompt: "Which caves in Bihar were cut in Ashoka's time for the Ajivikas?", answer: "The Barabar caves" },
      ],
      traps: [
        {
          title: "A stupa is not a hall",
          body: "A **stupa** is solid: nobody goes inside it. The hall people gather in is the **chaitya**, and the rooms monks live in form the **vihara**.",
        },
        {
          title: "Gandhara is the Greek mix, Mathura is not",
          body: "Both schools flourished under the Kushanas. Only **Gandhara** blends Greek styles; **Mathura** is wholly Indian and uses red sandstone.",
        },
        {
          title: "Ajanta is for paintings, Sanchi for gateways",
          body: "When a stem asks for carved gateways, the answer is **Sanchi**. **Ajanta** is known above all for the paintings on its cave walls.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhanar-parts",
      name: "Parts of a Hindu temple and its three styles",
      intuition:
        "Walk into a temple from the gate to the idol and you pass its parts in order: gateway, hall, sanctum, with the tower above. Learn the walk once and the names stay with you.",
      definition:
        "Going in, a worshipper passes:\n" +
        "- the **gopuram**, the gateway in the front wall (in the south);\n" +
        "- the **mandapa**, the pillared hall where people gather;\n" +
        "- the **garbhagriha** (\"womb house\"), the small dark sanctum that holds the main idol.\n\n" +
        "Above the sanctum rises the tower: the **shikhara** in the north, the **vimana** in the south. A ribbed stone disc called the **amalaka** caps a northern shikhara. The deity's mount, the **vahana**, often faces the sanctum.\n\n" +
        "The three styles:\n" +
        "- **Nagara** (north): a curved shikhara, no compound wall as a rule.\n" +
        "- **Dravida** (south): a stepped, pyramid-like vimana, a **compound wall** with a **gopuram** at its centre, and often a water tank.\n" +
        "- **Vesara** (the Deccan): a mix of the two, built by the later Chalukyas and the Hoysalas.",
      table: {
        columns: ["Part", "What it is", "Style"],
        rows: [
          { cells: ["Garbhagriha", "Sanctum holding the main idol", "Every style"] },
          { cells: ["Mandapa", "Pillared hall for worshippers", "Every style"] },
          { cells: ["Shikhara", "Curved tower over the sanctum", "Nagara"] },
          { cells: ["Amalaka", "Ribbed stone disc on top of the shikhara", "Nagara"] },
          { cells: ["Vimana", "Stepped tower over the sanctum", "Dravida"] },
          { cells: ["Gopuram", "Gateway in the compound wall", "Dravida"], pyqExampleId: "23bd5150-b714-44aa-ac68-cd6cbc0f9a54" },
        ],
      },
      pyqExampleId: "70230ccd-1f73-45f0-9e31-9a023e857c80",
      selfCheckExample: {
        prompt: "A south Indian temple has a tall gateway and a stepped tower over its sanctum. Name both, and the style.",
        steps: [
          "The gateway in the compound wall is the gopuram.",
          "The stepped tower over the sanctum is the vimana.",
          "Both belong to the Dravida style.",
        ],
        answer: "Gopuram and vimana, in the Dravida style",
      },
      practiceSet: [
        { prompt: "What is the mandapa of a Hindu temple?", answer: "The pillared hall for worshippers" },
        { prompt: "In which temple style is the tower a curved shikhara?", answer: "Nagara" },
        { prompt: "What is the amalaka of a Nagara temple?", answer: "The ribbed stone disc on top of the shikhara" },
        { prompt: "Which temple style mixes the Nagara and Dravida styles?", answer: "Vesara" },
        { prompt: "What is the tower over the sanctum called in a Dravida temple?", answer: "The vimana" },
      ],
      traps: [
        {
          title: "Shikhara in the north, vimana in the south",
          body: "Both words name the tower over the sanctum. A **Nagara** temple has a **shikhara**; a **Dravida** temple has a **vimana**.",
        },
        {
          title: "The gopuram is a gate, not a tower over the idol",
          body: "In big southern temples the **gopuram** can be taller than the vimana, but it stands in the **compound wall** as the entrance. The idol sits under the vimana.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhanar-temples",
      name: "Famous early temples and their builders",
      intuition:
        "Each famous monument answers three questions: where it stands, which dynasty built it and in which century. Learn the three together, because SSC asks any one of them.",
      definition:
        "- The first temples were caves cut into rock. Temples built **as free-standing structures** began under the **Guptas**: small flat-roofed shrines first (Temple 17 at Sanchi, Tigawa), then towered ones at **Deogarh** and **Bhitargaon**. Bhitargaon is built of **brick**.\n" +
        "- **Mahabalipuram** (Mamallapuram) in Tamil Nadu is named after **Mamalla**, a title of the Pallava king **Narasimhavarman I**. Its rathas, each cut from one rock, are from his reign; the five best known are the **Pancha Rathas**, named after the Pandavas and Draupadi. Sailors called the site the **Seven Pagodas**.\n" +
        "- The **Shore Temple** at Mahabalipuram and the **Kailasanatha temple** at Kanchipuram are the work of the later Pallava **Narasimhavarman II** (Rajasimha).\n" +
        "- The **Kailasa temple**, Cave 16 at **Ellora** in Maharashtra, was carved down from a single hill of rock under the **Rashtrakuta** king **Krishna I**. Ellora also has Buddhist and Jain caves.",
      table: {
        columns: ["Monument", "Place", "Built under", "Century"],
        rows: [
          { cells: ["Dashavatara temple", "Deogarh, Lalitpur district, Uttar Pradesh", "The Guptas", "6th CE"] },
          { cells: ["Bhitargaon brick temple", "Kanpur district, Uttar Pradesh", "The Guptas", "5th CE"], pyqExampleId: "8f5b2b16-5816-4257-8bef-bd86e13e116d" },
          { cells: ["Rathas", "Mahabalipuram, Tamil Nadu", "Pallava Narasimhavarman I", "7th CE"], pyqExampleId: "0420a1c0-2f1e-40b0-a844-8818f869d563" },
          { cells: ["Shore Temple", "Mahabalipuram, Tamil Nadu", "Pallava Narasimhavarman II", "8th CE"] },
          { cells: ["Virupaksha temple", "Pattadakal, Karnataka", "Chalukyas of Badami", "8th CE"] },
          { cells: ["Kailasa temple (Cave 16)", "Ellora, Maharashtra", "Rashtrakuta Krishna I", "8th CE"] },
        ],
      },
      pyqExampleId: "705920c2-1b28-4343-abaa-1208329cbaf7",
      selfCheckExample: {
        prompt: "Two Gupta temples stand in Uttar Pradesh. Name them with their districts.",
        steps: [
          "The Dashavatara temple is at Deogarh in Lalitpur district.",
          "The brick temple of Bhitargaon is in Kanpur district.",
        ],
        answer: "Dashavatara temple (Lalitpur) and Bhitargaon temple (Kanpur)",
      },
      practiceSet: [
        { prompt: "Which Rashtrakuta king had the Kailasa temple at Ellora carved?", answer: "Krishna I" },
        { prompt: "Under which dynasty did free-standing temple building begin in India?", answer: "The Guptas" },
        { prompt: "Which Pallava king built the Shore Temple at Mahabalipuram?", answer: "Narasimhavarman II (Rajasimha)" },
        { prompt: "In which state is Pattadakal, home of the Virupaksha temple?", answer: "Karnataka" },
        { prompt: "After whose title is Mamallapuram named?", answer: "Narasimhavarman I, called Mamalla" },
      ],
      traps: [
        {
          title: "Kailasa at Ellora, Kailasanatha at Kanchi",
          body: "The names are close. The rock-cut **Kailasa** temple is at **Ellora** in Maharashtra (Rashtrakutas); the built **Kailasanatha** temple is at **Kanchipuram** in Tamil Nadu (Pallavas).",
        },
        {
          title: "Two Narasimhavarmans at Mahabalipuram",
          body: "The rathas are from **Narasimhavarman I** (Mamalla) in the seventh century. The **Shore Temple** came later, under **Narasimhavarman II**.",
        },
        {
          title: "Deogarh is in Lalitpur, not Jhansi",
          body: "The Dashavatara temple lies in **Lalitpur** district, close to Jhansi. Bhitargaon is in **Kanpur** district. Neither is in Jhansi or Gwalior district.",
        },
      ],
    },
  ],
};
