import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HAN_SANGAM_NOTE: SubtopicNote = {
  subtopicName: "Post-Mauryan Kingdoms and the Sangam Age",
  title: "Post-Mauryan Kingdoms and the Sangam Age",
  oneLineDefinition:
    "The kingdoms that rose after the Mauryas, from the Indo-Greeks and Shakas in the north-west to the Satavahanas, Ikshvakus, Kalinga and the Kadambas, and the words and sites of the Tamil Sangam age.",
  whyItMatters:
    "Seven questions in the bank, six of them MODERATE: the hardest page of the chapter for its size. Most of them give four kings or dynasties from different centuries, so the quickest way through is to place each option in its dynasty before choosing.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhansa-kingdoms",
      name: "Kingdoms after the Mauryas",
      intuition:
        "After about 185 BCE no single empire held India. Foreign rulers came in from the north-west, and Indian dynasties ruled the Deccan and Kalinga. Learn each dynasty with its one famous king.",
      definition:
        "- **Shungas:** founded by **Pushyamitra Shunga**, who killed the last Mauryan king.\n" +
        "- **Indo-Greeks:** the most famous is **Menander** (Milinda), capital **Sakala** (Sialkot). His questions to the monk **Nagasena** form the **Milindapanho**.\n" +
        "- **Shakas** (Western Kshatrapas): **Rudradaman I** issued the **Junagadh** (Girnar) rock inscription of about 150 CE, the first long inscription in pure **Sanskrit**. It records the repair of the **Sudarshana lake**.\n" +
        "- **Kushanas:** **Kanishka**, the great patron of Buddhism.\n" +
        "- **Satavahanas** (Deccan): **Gautamiputra Satakarni**, known from the Nasik inscription of his mother.\n" +
        "- **Ikshvakus:** feudatories of the Satavahanas who rose in the **Krishna-Guntur** region (capital Vijayapuri, near Nagarjunakonda) as **Satavahana** power declined, in the 3rd century CE.\n" +
        "- **Chedi (Mahameghavahana) dynasty of Kalinga:** its greatest king, **Kharavela**, is known from the **Hathigumpha** inscription at Udayagiri near Bhubaneswar.\n" +
        "- **Kadambas** (Banavasi, Karnataka): founded in the 4th century CE by **Mayurasharman**, a Brahmin who fought the **Pallavas** of Kanchi from the forests, in guerrilla style, until they accepted his rule.\n\n" +
        "**Speed move:** most wrong options are real kings from the wrong dynasty. Say each option's dynasty in your head and the odd ones drop out.",
      table: {
        columns: ["Dynasty", "Famous ruler", "Known for"],
        rows: [
          { cells: ["Indo-Greek", "Menander (Milinda)", "Capital Sakala; the Milindapanho"] },
          { cells: ["Shaka (Western Kshatrapa)", "Rudradaman I", "Junagadh inscription in Sanskrit"], pyqExampleId: "fd0cfe5f-05ea-4c8e-a0c7-26baef28a138" },
          { cells: ["Satavahana", "Gautamiputra Satakarni", "Ruled the Deccan; followed by the Ikshvakus"], pyqExampleId: "17d0d8d1-62bc-4dca-8bdc-8a314077b861" },
          { cells: ["Chedi (Kalinga)", "Kharavela", "Hathigumpha inscription, Udayagiri"], pyqExampleId: "b64ad7b5-d3a1-4388-b32e-2a9ade0562be" },
          { cells: ["Kadamba", "Mayurasharman (founder)", "Banavasi; guerrilla war on the Pallavas"], pyqExampleId: "5ecdc823-1475-4f96-b346-053d95ecd68c" },
        ],
      },
      pyqExampleId: "ec7a73f6-9e2c-4a74-95b2-005facd40435",
      selfCheckExample: {
        prompt: "Which Kushana king is remembered as a great patron of Buddhism, and which Shaka ruler had a long Sanskrit inscription cut at Junagadh?",
        steps: [
          "The great Kushana patron of Buddhism is Kanishka.",
          "The Junagadh inscription in Sanskrit is Rudradaman I's.",
        ],
        answer: "Kanishka; Rudradaman I.",
      },
      practiceSet: [
        { prompt: "What was the capital of the Indo-Greek king Menander?", answer: "Sakala (Sialkot)" },
        { prompt: "Which inscription tells us about Kharavela of Kalinga?", answer: "The Hathigumpha inscription" },
        { prompt: "Who founded the Kadamba dynasty?", answer: "Mayurasharman" },
        { prompt: "After the decline of which dynasty did the Ikshvakus rise in the eastern Deccan?", answer: "The Satavahanas" },
        { prompt: "Which lake's repair is recorded in Rudradaman's Junagadh inscription?", answer: "The Sudarshana lake" },
      ],
      traps: [
        {
          title: "Alexander was not an Indo-Greek ruler",
          body: "Alexander was a Macedonian invader who left in 325 BCE. The famous Indo-Greek ruler is Menander.",
        },
        {
          title: "Nahapana and Kanishka did not issue the Junagadh inscription",
          body: "Nahapana was an earlier Shaka ruler and Kanishka a Kushana. The Junagadh inscription is Rudradaman I's.",
        },
        {
          title: "Kharavela is not a Shunga or a Satavahana",
          body: "Kharavela ruled Kalinga as the greatest king of the Chedi dynasty. Pushyamitra was a Shunga and Gautamiputra Satakarni a Satavahana.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhansa-sangam",
      name: "The Sangam age",
      intuition:
        "The Sangam poems describe the three Tamil kingdoms and the people in them, and modern digs in Tamil Nadu keep finding things the poems describe.",
      definition:
        "- The **Sangam age** is the early historic age of the Tamil country, named after the assemblies (sangams) of poets at **Madurai** under the Pandyas.\n" +
        "- Three kingdoms: the **Cheras**, the **Cholas** and the **Pandyas**.\n" +
        "- Words for people: **uzhavar** were the ploughmen, **vellalar** the large landowners and **adimai** the slaves.\n" +
        "- Works: the **Tolkappiyam** (grammar), the **Tirukkural** of Tiruvalluvar, and the epics **Silappadikaram** (by Ilango Adigal) and **Manimekalai** (by Sattanar).\n" +
        "- Sites whose finds match the poems: **Keeladi** (near Madurai), **Adichanallur** (urn burials), **Korkai** (the Pandya port) and **Alangulam**. **Arikamedu** near Puducherry shows trade with Rome.",
      table: {
        columns: ["Sangam word or site", "Meaning or finding"],
        rows: [
          { cells: ["Uzhavar", "Ploughmen"] },
          { cells: ["Vellalar", "Large landowners"] },
          { cells: ["Adimai", "Slaves"] },
          { cells: ["Keeladi, Adichanallur, Korkai, Alangulam", "Finds that confirm the Sangam texts"], pyqExampleId: "a667736a-37bc-4b16-8b17-264c8d786c4e" },
          { cells: ["Arikamedu", "Trade with Rome"] },
        ],
      },
      pyqExampleId: "527b7993-d562-4e6f-8c2b-e7b3d8dc529b",
      selfCheckExample: {
        prompt: "In Sangam texts, what were the large landowners called, and what were the slaves called?",
        steps: ["Large landowners were the vellalar.", "Slaves were the adimai."],
        answer: "Vellalar; adimai.",
      },
      practiceSet: [
        { prompt: "Which three kingdoms do the Sangam poems describe?", answer: "The Cheras, the Cholas and the Pandyas" },
        { prompt: "Who wrote the Silappadikaram?", answer: "Ilango Adigal" },
        { prompt: "Which Sangam-age port belonged to the Pandyas?", answer: "Korkai" },
        { prompt: "Which site near Puducherry shows trade with Rome?", answer: "Arikamedu" },
        { prompt: "In which city were the Sangam assemblies of poets held?", answer: "Madurai" },
      ],
      traps: [
        {
          title: "Uzhavar is the ploughman",
          body: "The three words are easy to swap. Uzhavar ploughed the land, vellalar owned large estates, adimai were slaves.",
        },
        {
          title: "Harappan sites are not Sangam sites",
          body: "Lothal, Dholavira, Kalibangan and Mohenjo-daro are Harappan. The Sangam sites are in Tamil Nadu: Keeladi, Adichanallur, Korkai, Alangulam.",
        },
      ],
    },
  ],
};
