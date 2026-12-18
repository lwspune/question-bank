import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_HM_ENCYCLOPAEDIAS_NOTE: SubtopicNote = {
  subtopicName: "Encyclopaedias",
  title: "Encyclopaedias: Their Types and the Encyclopaedias of Indian History",
  oneLineDefinition:
    "What an encyclopaedia is and why it matters, its four types, the encyclopaedias on Indian history in order of their years, and the Sthalakosh of historical places.",
  whyItMatters:
    "Nine questions, five of them from board papers: the timeline of history encyclopaedias in 2022 and 2026, a short note on the Sthalakosh in 2024 and 2025, and the first Chief Minister of Maharashtra, who began the Marathi Vishwakosh, in 2025.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshhm-encyclopaedia-types",
      name: "Encyclopaedias and their four types",
      intuition:
        "An encyclopaedia puts a whole library's worth of facts in order, so a reader can find one fact quickly and then read further. How a society builds its encyclopaedias shows how far its learning has grown.",
      definition:
        "An **encyclopaedia** is a **systematic compilation of information or knowledge** of various topics, arranged by a **specified method**. Its main objective is **organising available knowledge and making it accessible**.\n\n" +
        "**Benefits:** it makes a vast volume of knowledge accessible and satisfies curiosity; gives fundamental information on any topic and motivates wide reading; helps scholars and researchers and highlights areas that need research; and is an **indicator of the cultural ripeness of a society**.\n\n" +
        "**Criteria:** accuracy, meticulousness, objectivity, a standardised format and updated information. Revised editions or supplements keep it up to date. It is arranged in **alphabetical order** or by **topics**, with an **index** at the end, by a single editor or an editorial committee, with articles by **subject experts**.\n\n" +
        "**Four types:**\n" +
        "- **Dictionaries**: words with meanings, synonyms and etymology.\n" +
        "- **Comprehensive Encyclopaedia (Vishwakosh)**: of all subjects, or of one chosen subject.\n" +
        "- **Encyclopaedic (Koshsadrush) literature**: scholarly articles on one or more set subjects, such as 'Maharashtra Jeevan', 'Shahar Pune' and the Yearbook (Manorama, Times of India).\n" +
        "- **Indexes**: alphabetical lists of persons, subjects, places and key words, such as the **index of Marathi periodicals by S. G. Date**.\n\n" +
        "**Samdnya Kosh:** encyclopaedic texts that explain the **terminology** of history (for instance, colonialism and globalisation); very useful for **teachers of history**.\n\n" +
        "**Marathi Vishwakosh:** begun by the **first Chief Minister of Maharashtra, Yashwantrao Chavhan**, through the Maharashtra Rajya Sahitya Samskruti Mandal, to enhance Marathi language and literature, under the guidance of **Tarkteerth Lakshmanshastri Joshi**.",
      table: {
        columns: ["Type", "Example in the book"],
        rows: [
          { cells: ["Dictionary", "Nighantu, Shabdakosh"] },
          { cells: ["Vishwakosh", "Encyclopaedia Britannica, Marathi Vishvakosh, Bharatiya Samskruti Kosh"], pyqExampleId: "ceb268be-685e-4710-a5dc-b6b27a3685a9" },
          { cells: ["Koshsadrush literature", "Maharashtra Jeevan, Shahar Pune, Yearbook"] },
          { cells: ["Index", "Index of Marathi periodicals by S. G. Date"] },
          { cells: ["Samdnya Kosh", "Texts on terms like colonialism and globalisation"], pyqExampleId: "6f88c993-1ef0-4c7f-bf61-cce721792369" },
        ],
      },
      pyqExampleId: "b38c0b88-0b13-44cb-a935-4125daa8b014",
      selfCheckExample: {
        prompt: "Fill a concept map of the four types of encyclopaedia.",
        steps: [
          "The book divides encyclopaedias approximately into four types.",
          "They are dictionaries, the comprehensive encyclopaedia (Vishwakosh), encyclopaedic (Koshsadrush) literature and indexes.",
        ],
        answer: "Dictionaries; Vishwakosh; Koshsadrush literature; Indexes.",
      },
      practiceSet: [
        { prompt: "What is the main objective of encyclopaedias?", answer: "Organising available knowledge and making it accessible" },
        { prompt: "Under whose guidance was the work on the Marathi Vishwakosh started?", answer: "Tarkteerth Lakshmanshastri Joshi" },
        { prompt: "Who prepared an index of Marathi periodicals?", answer: "S. G. Date" },
        { prompt: "Give two examples of Koshsadrush literature.", answer: "Any two: Maharashtra Jeevan, Shahar Pune, the Yearbook (Manorama, Times of India)" },
      ],
      traps: [
        {
          title: "Samdnya Kosh explains terms",
          body: "A **Samdnya Kosh** explains the **terminology** of history, such as colonialism and globalisation, and is useful to **teachers of history**. It is not a dictionary of words in general.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhm-history-encyclopaedias",
      name: "Encyclopaedias of Indian history: the timeline",
      intuition:
        "The board turns these books into a timeline, so learn them as dates in order: Godbole first, then Chitrav's three Charitrakosh volumes, then his Sthalakosh.",
      definition:
        "There is a rich tradition of encyclopaedias on history-related subjects.\n" +
        "- **'Bharatvarshiya Prachin Aitihasik Kosh'** by **Raghunath Bhaskar Godbole (1876)** is the **earliest** of this kind, with information on persons and places of ancient India.\n" +
        "- **Twenty three volumes** of **'Maharashtriya Dnyankosh'**, edited by **Shridhar Vyankatesh Ketkar**, aimed to widen access to knowledge for Marathi speaking people.\n" +
        "- **'Bharatvarshiya Charitrakosh':** **Siddheshwarshastri Chitrav** set up the **'Bharatiya Charitrakosh Mandal'**, which published three volumes: **Prachin Charitrakosh (1932)**, **Madhyayugin Charitrakosh (1937)** and **Arvachin Charitrakosh (1946)**.\n" +
        "- **'Prachin Bharatiya Sthalakosh' (1969)**, compiled by Siddheshwarshastri Chitrav.\n" +
        "- **'Bharatiya Samskruti Kosh':** **ten volumes** edited by **Mahadevshastri Joshi**, on Indian history, geography, ethnic and language groups and their festivals.\n\n" +
        "**Early encyclopaedias of the world:** 'Natural History' by **Pliny the elder** (1st century A.D.); 'Encyclopaedia' by **Diderot** (18th century); **Encyclopaedia Britannica** (first published 1767).\n\n" +
        "**Special encyclopaedias:** 'Krantikarakancha Charitrakosh' (S. R. Date), with about 250 Indian revolutionaries; 'Svatantryasainik Charitrakosh' (N. R. Phatak).",
      table: {
        columns: ["Year (A.D.)", "Encyclopaedia", "Compiled by"],
        rows: [
          { cells: ["1876", "Bharatvarshiya Prachin Aitihasik Kosh", "Raghunath Bhaskar Godbole"] },
          { cells: ["1932", "Bharatvarshiya Prachin Charitrakosh", "Bharatiya Charitrakosh Mandal (Chitrav)"] },
          { cells: ["1937", "Bharatvarshiya Madhyayugin Charitrakosh", "Bharatiya Charitrakosh Mandal (Chitrav)"] },
          { cells: ["1946", "Bharatvarshiya Arvachin Charitrakosh", "Bharatiya Charitrakosh Mandal (Chitrav)"] },
          { cells: ["1969", "Prachin Bharatiya Sthalakosh", "Siddheshwarshastri Chitrav"] },
        ],
      },
      pyqExampleId: "d02dd024-f0f6-4814-8b95-ec531c4b8001",
      selfCheckExample: {
        prompt: "Who edited the Maharashtriya Dnyankosh, and how many volumes of it are available?",
        steps: [
          "The Maharashtriya Dnyankosh was edited by Shridhar Vyankatesh Ketkar.",
          "The book says twenty three volumes are available.",
        ],
        answer: "Shridhar Vyankatesh Ketkar; twenty three volumes.",
      },
      practiceSet: [
        { prompt: "Which is the earliest encyclopaedia on history-related subjects named in the book?", answer: "Bharatvarshiya Prachin Aitihasik Kosh by Raghunath Bhaskar Godbole" },
        { prompt: "Which committee published the Bharatvarshiya Charitrakosh?", answer: "The Bharatiya Charitrakosh Mandal, set up by Siddheshwarshastri Chitrav" },
        { prompt: "Who edited the Bharatiya Samskruti Kosh?", answer: "Mahadevshastri Joshi" },
        { prompt: "Who wrote 'Natural History', the first encyclopaedia?", answer: "Pliny the elder" },
      ],
      traps: [
        {
          title: "Godbole's Kosh is the earliest, not Chitrav's",
          body: "The **Prachin Aitihasik Kosh** is by **Godbole** and is the earliest. Chitrav's work is the **Charitrakosh** volumes and the **Sthalakosh**. A timeline that gives all of them to Chitrav loses marks.",
        },
        {
          title: "Prachin, Madhyayugin, Arvachin: the order of the volumes",
          body: "The three Charitrakosh volumes cover the respective periods in order: **Prachin** first (1932), **Madhyayugin** next (1937), **Arvachin** last (1946). Their years rise in the same order.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhm-sthalakosh",
      name: "Sthalakosh: encyclopaedias of historical places",
      intuition:
        "History happens somewhere. A Sthalakosh is an encyclopaedia of places, so a historian can find out where an old book's events took place.",
      definition:
        "**Geographic information is essential for historical studies.** Encyclopaedias giving information about **historical places** are called **Sthalakosh**.\n" +
        "- **'Sthanapothi' (14th century C.E.)** is an encyclopaedic text composed by **Muni Vyas** of the **Mahanubhav sect**. It describes all the places visited by **Chakradhar Swami**, the founder of the Mahanubhav sect, and gives an idea of Maharashtra in those days. It gives the time, place and background of the events in **'Leelacharitra'**, so it is a very good source for the **life of Chakradhar Swami**.\n" +
        "- **'Prachin Bharatiya Sthalakosh' (1969)**, compiled by **Siddheshwarshastri Chitrav**, gives information about places mentioned in **Vedic literature, the Kautiliya Arthashastra, Panini's Grammar, the Valmiki Ramayana, the Mahabharata, the Puranas**, medieval Sanskrit literature, Jain and Buddhist literature, and Greek, Chinese and Persian literature.",
      table: {
        columns: ["Sthalakosh", "Period", "What it covers"],
        rows: [
          { cells: ["Sthanapothi (Muni Vyas)", "14th century C.E.", "Places visited by Chakradhar Swami; background of Leelacharitra"] },
          { cells: ["Prachin Bharatiya Sthalakosh (Siddheshwarshastri Chitrav)", "1969", "Places named in Vedic, epic, Jain, Buddhist, Greek, Chinese and Persian literature"] },
        ],
      },
      pyqExampleId: "4d8dde4e-d07f-49b8-a619-cd13dde0bb31",
      selfCheckExample: {
        prompt: "Why is the Sthanapothi a very good source for the life of Chakradhar Swami?",
        steps: [
          "It describes all the places Chakradhar Swami visited.",
          "It gives the time, place and background of the events described in Leelacharitra.",
        ],
        answer: "Because it describes the places he visited and gives the time, place and background of the events in Leelacharitra.",
      },
      practiceSet: [
        { prompt: "Who composed the Sthanapothi?", answer: "Muni Vyas of the Mahanubhav sect" },
        { prompt: "Who founded the Mahanubhav sect?", answer: "Chakradhar Swami" },
        { prompt: "Name four works whose places are covered in the Prachin Bharatiya Sthalakosh.", answer: "Any four: Vedic literature, Kautiliya Arthashastra, Panini's Grammar, Valmiki Ramayana, Mahabharata, Puranas" },
      ],
      traps: [
        {
          title: "Name both Sthalakosh works",
          body: "A short note on the Sthalakosh should open with why it is needed (**geographic information is essential for historical studies**) and then describe **both** books: the **Sthanapothi** and Chitrav's **Prachin Bharatiya Sthalakosh**.",
        },
      ],
    },
  ],
};
