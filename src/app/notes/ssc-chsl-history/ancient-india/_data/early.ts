import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HAN_EARLY_NOTE: SubtopicNote = {
  subtopicName: "Harappa, the Vedas and the New Faiths",
  title: "Harappa, the Vedas and the New Faiths",
  oneLineDefinition:
    "The Harappan sites and their rivers, the four Vedas and the languages around them, and the lives of the Buddha and Mahavira set side by side.",
  whyItMatters:
    "Ten questions in the bank, nine of them from the 2025 shifts. Three ask about a Harappan site or crop, three about the Vedic age and four about the Buddha or Mahavira. Each one is a single fact, so a clean table of sites, Vedas and life events covers the whole page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslhanea-harappa",
      name: "Harappan sites, rivers and crops",
      intuition:
        "The Harappan cities sat on rivers, so the cleanest way to hold them is site, river and state together. When you know the river, the state usually follows.",
      definition:
        "- The civilisation flourished from about **2600 to 1900 BCE** across the north-west of the subcontinent.\n" +
        "- **Harappa**, on the **Ravi**, was the first site dug, by **Daya Ram Sahni** in **1921**. **Mohenjo-daro**, on the **Indus**, followed in **1922** under **R. D. Banerji**. Both are in Pakistan today.\n" +
        "- Inside India the big sites are in **Gujarat** (Lothal, Dholavira), **Rajasthan** (Kalibangan) and **Haryana** (Rakhigarhi, Banawali).\n" +
        "- **Daimabad** in **Maharashtra** is the **southernmost** Harappan site.\n" +
        "- The Harappans were among the first people anywhere to grow **cotton**. They also grew **wheat** and **barley**.\n" +
        "- **Tobacco, chilli and potato** came from the Americas and reached India only after 1500 CE, so they can never be a Harappan crop.",
      table: {
        columns: ["Site", "River or setting", "Where today", "Known for"],
        rows: [
          { cells: ["Harappa", "Ravi", "Punjab, Pakistan", "First site dug, 1921"], pyqExampleId: "aa43eb51-b260-43cc-8f80-26971fce159a" },
          { cells: ["Mohenjo-daro", "Indus", "Sindh, Pakistan", "The Great Bath"] },
          { cells: ["Lothal", "Near the Gulf of Khambhat", "Gujarat", "A dockyard"] },
          { cells: ["Dholavira", "Rann of Kutch", "Gujarat", "Water reservoirs"] },
          { cells: ["Kalibangan", "Ghaggar", "Rajasthan", "A ploughed field and fire altars"] },
          { cells: ["Rakhigarhi", "Ghaggar plain", "Haryana", "One of the largest Harappan sites"] },
          { cells: ["Daimabad", "Pravara", "Maharashtra", "Southernmost site; bronze chariot"] },
        ],
      },
      pyqExampleId: "7c7db5c8-c987-4f6a-be95-cf44064279c3",
      selfCheckExample: {
        prompt: "Two Harappan sites lie in Gujarat. Name them, with one thing each is known for.",
        steps: [
          "Lothal, near the Gulf of Khambhat, had a dockyard.",
          "Dholavira, in the Rann of Kutch, is known for its water reservoirs.",
        ],
        answer: "Lothal (dockyard) and Dholavira (water reservoirs)",
      },
      practiceSet: [
        { prompt: "On which river does Mohenjo-daro stand?", answer: "The Indus" },
        { prompt: "Which Harappan site in Rajasthan shows a ploughed field?", answer: "Kalibangan" },
        { prompt: "Who first dug the site of Harappa, in 1921?", answer: "Daya Ram Sahni" },
        { prompt: "Which fibre crop did the Harappans grow before almost anyone else?", answer: "Cotton" },
        { prompt: "Which Harappan site had a dockyard?", answer: "Lothal" },
      ],
      traps: [
        {
          title: "Harappa is on the Ravi, not the Indus",
          body: "The Indus gives the civilisation its other name, but the town of **Harappa** stands on the **Ravi**. It is **Mohenjo-daro** that sits on the Indus.",
        },
        {
          title: "Crops from the Americas are always wrong",
          body: "Tobacco, chilli and potato reached India after 1500 CE. When a Harappan crop question offers them, strike them out and look for **cotton**, wheat or barley.",
        },
        {
          title: "Not every Harappan site is in the north-west",
          body: "**Daimabad** is in **Maharashtra**, far to the south. Do not rule out Maharashtra just because the famous sites are in Punjab, Sindh and Gujarat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhanea-vedas",
      name: "The four Vedas and the Vedic languages",
      intuition:
        "There are four Vedas, and each has one job: praise, song, ritual or charms. Learn the job and you can answer almost any question about which Veda holds what.",
      definition:
        "- The **Rig Veda** is the oldest. Its hymns were composed in the early Vedic age (about **1500 to 1000 BCE**) and are arranged in **ten books** called **mandalas**.\n" +
        "- The name **Bharata** first appears in the Rig Veda, as a **tribe**. King **Sudas** of the Bharatas won the **Battle of Ten Kings** on the river Parushni (the Ravi). The country's name Bharat comes from this tribe.\n" +
        "- The **Gayatri Mantra** is in the third mandala and is addressed to **Savitri**, the sun god. The **Purusha Sukta**, which names the four varnas, is in the tenth.\n" +
        "- The Vedas are in **Vedic Sanskrit**. Beside it, ordinary people spoke the **Prakrits**, and **Pali** was one of these. The Buddhist scriptures are in **Pali** and the Jain scriptures in **Prakrit**.\n" +
        "- Hindi, Urdu and Bengali grew more than a thousand years later, so they are never the answer for the Vedic age.",
      table: {
        columns: ["Veda", "What it holds", "Remember"],
        rows: [
          { cells: ["Rig Veda", "Hymns of praise to gods such as Agni and Indra", "The oldest; ten mandalas"], pyqExampleId: "02e0ad6a-78cf-4cfb-a8ae-2f056031c827" },
          { cells: ["Sama Veda", "Rig Vedic verses set to tunes for singing", "The root of Indian music"] },
          { cells: ["Yajur Veda", "Formulas recited at sacrifices", "Written in both prose and verse"] },
          { cells: ["Atharva Veda", "Charms, spells and cures for daily life", "Speaks of disease and medicine"] },
        ],
      },
      pyqExampleId: "9a9a22fe-ab1d-4df6-aad3-197eb305f29e",
      selfCheckExample: {
        prompt: "A priest needs the words to say during a fire sacrifice, and a singer needs the tunes. Which Veda does each one open?",
        steps: [
          "The formulas for sacrifices are in the Yajur Veda.",
          "The verses set to tunes are in the Sama Veda.",
        ],
        answer: "The priest opens the Yajur Veda and the singer the Sama Veda",
      },
      practiceSet: [
        { prompt: "Which Veda is a collection of charms and spells?", answer: "The Atharva Veda" },
        { prompt: "What is each of the ten books of the Rig Veda called?", answer: "A mandala" },
        { prompt: "Which king of the Bharatas won the Battle of Ten Kings?", answer: "Sudas" },
        { prompt: "In which language are the Buddhist scriptures written?", answer: "Pali" },
        { prompt: "To which god is the Gayatri Mantra addressed?", answer: "Savitri, the sun god" },
      ],
      traps: [
        {
          title: "Bharata was a tribe before it was a country",
          body: "The word first appears in the **Rig Veda**, as the name of a tribe. The Mahabharata and Ramayana are far later, so they cannot be where the name first appears.",
        },
        {
          title: "Sama Veda is for singing, Yajur Veda for ritual",
          body: "Both are used at sacrifices, which makes them easy to swap. The **Sama Veda** holds the tunes; the **Yajur Veda** holds the formulas the priest says.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhanea-faiths",
      name: "The Buddha and Mahavira side by side",
      intuition:
        "Both teachers were princes of the sixth century BCE who left home, found the truth after years of searching and taught in the Ganga plain. Learn their lives as one table so each fact sits next to its twin.",
      definition:
        "- **Gautama Buddha** (Siddhartha) was born at **Lumbini** in a Shakya family. He left home at **29**, found enlightenment at **35** under the Bodhi tree at **Bodh Gaya**, gave his **first sermon at Sarnath** near Varanasi and died at **Kushinagar**.\n" +
        "- **Vardhamana Mahavira** was born at **Kundagrama** near Vaishali. He left home at **30** and reached **kaivalya** (perfect knowledge) at **42**, after twelve years of hardship. He died at **Pavapuri**.\n" +
        "- Jains count **24 Tirthankaras**. **Rishabhanatha** was the first, **Parshvanatha** the 23rd and **Mahavira** the **24th** and last.\n" +
        "- **Mahavir Jayanti** marks Mahavira's birth; **Buddha Purnima** marks the Buddha's birth, enlightenment and death together.",
      table: {
        columns: ["Fact", "Gautama Buddha", "Vardhamana Mahavira"],
        rows: [
          { cells: ["Father", "Suddhodana, a Shakya chief", "Siddhartha, a Jnatrika chief"] },
          { cells: ["Born at", "Lumbini, in Nepal today", "Kundagrama, near Vaishali in Bihar"] },
          { cells: ["Born about", "563 BCE", "540 BCE"], pyqExampleId: "5f317dbb-45ef-4d9e-b846-c0f18e459913" },
          { cells: ["Left home at", "29", "30"], pyqExampleId: "8cb535e0-4079-4859-a878-eb07f7615dc8" },
          { cells: ["Found the truth at", "35", "42"] },
          { cells: ["Died at", "Kushinagar, aged 80", "Pavapuri, aged 72"] },
          { cells: ["Scriptures in", "Pali", "Prakrit"] },
        ],
      },
      pyqExampleId: "04448ea2-1aff-4a70-bdae-85436dad28ba",
      selfCheckExample: {
        prompt: "Name the four places tied to the Buddha's birth, first sermon, enlightenment and death, in the order they happened.",
        steps: [
          "He was born at Lumbini.",
          "He found enlightenment at Bodh Gaya and then gave his first sermon at Sarnath.",
          "He died at Kushinagar.",
        ],
        answer: "Lumbini, Bodh Gaya, Sarnath, Kushinagar",
      },
      practiceSet: [
        { prompt: "Where did the Buddha give his first sermon?", answer: "Sarnath, near Varanasi" },
        { prompt: "Who was the 23rd Tirthankara of the Jains?", answer: "Parshvanatha" },
        { prompt: "At what age did Mahavira reach kaivalya?", answer: "42" },
        { prompt: "Where did Mahavira die?", answer: "Pavapuri" },
        { prompt: "Who was the first Tirthankara of the Jains?", answer: "Rishabhanatha" },
      ],
      traps: [
        {
          title: "Mahavira was the last Tirthankara, not the founder",
          body: "Jains count 24 Tirthankaras and **Mahavira** is the **24th**. Parshvanatha was the 23rd and Rishabhanatha the first.",
        },
        {
          title: "Siddhartha is two people",
          body: "**Siddhartha** was the Buddha's own name before enlightenment, but it was also the name of **Mahavira's father**. The Buddha's father was **Suddhodana**.",
        },
        {
          title: "29 is the Buddha, 30 is Mahavira",
          body: "The two ages for leaving home are one year apart. The **Buddha** left at **29** and **Mahavira** at **30**.",
        },
      ],
    },
  ],
};
