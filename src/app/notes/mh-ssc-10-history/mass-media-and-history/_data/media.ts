import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_MM_MEDIA_NOTE: SubtopicNote = {
  subtopicName: "Newspapers, Radio and Television",
  title: "Newspapers, Radio and Television: Founders, Dates and What Each Medium Does",
  oneLineDefinition:
    "The early newspapers of India and Maharashtra with their founders, magazines and digital journalism, Akashvani and its programmes, and the growth of television from 1959.",
  whyItMatters:
    "This page has 24 questions, fourteen of them from board papers, the most of any page in the chapter. The board set the wrong pair of newspapers and editors in 2020, 2022, 2025 and 2026, the role of newspapers in the freedom struggle twice in 2024, the history of Akashvani in 2022 and 2026, the 'Bharat Ek Khoj' concept map in 2025, and the television time line and its history in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshmm-newspapers",
      name: "Early newspapers and their founders",
      intuition:
        "The wrong pair question is the easiest mark in this chapter if you know one line per newspaper: who started it and what it is remembered for. Learn the table as pairs.",
      definition:
        "A **newspaper** is a publication which mainly prints **news, editorials, people's opinions**, entertaining or other supplementary content. It is printed and distributed **regularly at a definite time** and gives local, national and international news. Newspapers are **historical documents** which record current events.\n\n" +
        "- **'Darpan'** was started in **1832 in Mumbai**; **Balshastri Jambhekar** was its editor. As the editor of the **first Marathi newspaper** he is called the **'First Editor'**, and his birth date, **6th January**, is observed in Maharashtra as **'Patrakar Din'** (Journalists' Day). Its news titles, such as the remarriage of Hindu widows and a committee for cleanliness of the city, throw light on the events of those days.\n" +
        "- **'Prabhakar'** was started by **Bhau Mahajan**. It published the history of the **French revolution** and **'Shatpatre'**, the letters by **Lokhitvadi (Gopal Hari Deshmukh)**.\n" +
        "- **'Dnyanoday'** printed the **map of Asia in 1842** and the **map of Europe in 1851**, the first illustration in an Indian newspaper. It carried the news of the **telegraph**, of the **railways** under the title **'Chakya Mhasoba'** ('Mhasoba with wheels'), and of the **war of Independence of 1857**.\n" +
        "- **'Induprakash'** supported **widow remarriage** in a big way.\n" +
        "- **'Deenbandhu'**, the paper of the masses (Bahujansamaj), was started by **Krishnarao Bhalekar**, a close associate of **Mahatma Jyotirao Phule**.\n" +
        "- **'Kesari'** and **'Maratha'** were started in **1881** by **Gopal Ganesh Agarkar** and **Bal Gangadhar Tilak**.\n\n" +
        "**Magazines and journals** are periodical publications (weekly to annual). Balshastri Jambhekar started **'Digdarshan'**, the **first monthly magazine in Marathi**. **'Pragati'** (1929) was started and edited by **Tryambak Shankar Shejwalkar**. Today **'Bharatiya Itihas ani Samskruti'** and **'Marathwada Itihas Parishad Patrika'** are Marathi history journals. **Electronic or digital journalism** (web news portals, social media, web channels, YouTube) and **e-newspapers** also carry history.\n\n" +
        "In the 21st century the newspaper is acknowledged as the **fourth column of democracy**.",
      table: {
        columns: ["Newspaper", "Started or edited by", "Remember it for"],
        rows: [
          { cells: ["Bengal Gazette (1780)", "James Augustus Hickey", "The first English newspaper of India"], pyqExampleId: "4730ae39-5337-47dd-b5d8-07b20f6c2699", noteAmber: "Board 2022 asked who started it." },
          { cells: ["Darpan (1832, Mumbai)", "Balshastri Jambhekar", "The first Marathi newspaper"] },
          { cells: ["Prabhakar", "Bhau Mahajan", "Lokhitvadi's 'Shatpatre' and the French revolution"], pyqExampleId: "17f1e9d6-edaa-4243-9b99-6651dd1172c7", noteAmber: "Board 2025 and 2026 paired it wrongly with Acharya P.K. Atre." },
          { cells: ["Dnyanoday", "Not linked to a person in the book", "First illustration; railways as 'Chakya Mhasoba'; news of 1857"], pyqExampleId: "03481476-016b-40dc-9287-ef619469c5b7", noteAmber: "Board 2022 paired it wrongly with Bhau Mahajan." },
          { cells: ["Induprakash", "Not linked to a person in the book", "Supported widow remarriage"] },
          { cells: ["Deenbandhu", "Krishnarao Bhalekar", "The paper of the masses (Bahujansamaj)"] },
          { cells: ["Kesari and Maratha (1881)", "Gopal Ganesh Agarkar and Bal Gangadhar Tilak", "Social and political issues; politics in England"] },
          { cells: ["Digdarshan (magazine)", "Balshastri Jambhekar", "The first monthly magazine in Marathi"] },
          { cells: ["Pragati (1929, journal)", "Tryambak Shankar Shejwalkar", "A historiographical journal"] },
        ],
      },
      pyqExampleId: "2a5e181a-097c-4050-9f64-2bc9152ddae4",
      selfCheckExample: {
        prompt: "A newspaper printed the map of Asia and later the map of Europe, and reported the starting of railways under the title 'Mhasoba with wheels'. Name the newspaper and one more piece of news it printed.",
        steps: [
          "Printing the maps, the first illustration in an Indian newspaper, is Dnyanoday's honour.",
          "Dnyanoday called the railways 'Chakya Mhasoba', meaning Mhasoba with wheels.",
          "It also printed the news of the telegraph and of the Indian war of Independence of 1857.",
        ],
        answer: "'Dnyanoday'; it also printed the news of the telegraph and of the war of Independence of 1857.",
      },
      practiceSet: [
        { prompt: "Whose birth date is observed in Maharashtra as 'Patrakar Din'?", answer: "Balshastri Jambhekar's, 6th January" },
        { prompt: "Which newspaper supported widow remarriage in a big way?", answer: "'Induprakash'" },
        { prompt: "Name the first monthly magazine in Marathi.", answer: "'Digdarshan', started by Balshastri Jambhekar" },
        { prompt: "Who wrote the letters called 'Shatpatre'?", answer: "Lokhitvadi, Gopal Hari Deshmukh" },
        { prompt: "What is the newspaper acknowledged as in the 21st century?", answer: "The fourth column of democracy" },
      ],
      traps: [
        {
          title: "Prabhakar is Bhau Mahajan's paper",
          body: "**'Prabhakar'** was started by **Bhau Mahajan**; Lokhitvadi's 'Shatpatre' appeared in it. The board paired it wrongly with **Acharya P.K. Atre** in 2025 and 2026, as the book's exercise does. 'Dnyanoday' is not Bhau Mahajan's paper.",
        },
        {
          title: "Two founders for Kesari and Maratha",
          body: "**'Kesari'** and **'Maratha'** were started together in **1881** by **Gopal Ganesh Agarkar and Bal Gangadhar Tilak**. When a question asks who started them, name both.",
        },
        {
          title: "Darpan is a newspaper, Digdarshan a magazine",
          body: "Balshastri Jambhekar edited **'Darpan'**, the first Marathi **newspaper**, and started **'Digdarshan'**, the first Marathi **monthly magazine**. Do not swap the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshmm-freedom-press",
      name: "The role of newspapers in the struggle for independence",
      intuition:
        "Before independence a newspaper was more than news. It told people about their society, pushed for reform and spoke about politics. Each paper you learnt above is one point of this short note.",
      definition:
        "**How to build the short note:**\n" +
        "- **Start:** printing and newspapers came with the British, and newspapers became the **first mass medium** of information and knowledge.\n" +
        "- **Main point:** in those times newspapers were a **very important medium of creating social awareness**.\n" +
        "- **Examples, one line each:** 'Darpan' reported political, economic, social and cultural events; 'Prabhakar' published the French revolution and 'Shatpatre'; 'Dnyanoday' printed the news of the **war of Independence of 1857**; 'Induprakash' backed **widow remarriage**; 'Deenbandhu' spoke for the **masses**.\n" +
        "- **Kesari and Maratha (1881):** an important stage in the history of Indian newspapers before independence. They spoke about the **social and political issues** of the period, and 'Kesari' published articles on **nationwide situations, books in native languages and the politics in England**.\n" +
        "- **End:** newspapers are historical documents of their own times, so we read them today to know that period.",
      table: {
        columns: ["Point of the note", "Newspaper example from the book"],
        rows: [
          { cells: ["Reporting the events of the times", "Darpan"] },
          { cells: ["Social awareness through writing", "Prabhakar ('Shatpatre')"], pyqExampleId: "572c5e5f-3e39-4b1b-95ac-cfe076864176" },
          { cells: ["News of 1857", "Dnyanoday"] },
          { cells: ["Social reform", "Induprakash (widow remarriage)"] },
          { cells: ["The voice of the masses", "Deenbandhu"] },
          { cells: ["Social and political issues, politics in England", "Kesari and Maratha"], noteAmber: "Board 2024 set this short note in two papers." },
        ],
      },
      pyqExampleId: "e3fe8828-e45e-47ee-abd7-aebe86ddf74d",
      selfCheckExample: {
        prompt: "A student's short note on newspapers before independence names only 'Kesari'. Which two other newspapers can she add to show social awareness and social reform, and what did each do?",
        steps: [
          "Social awareness: 'Prabhakar' published Lokhitvadi's 'Shatpatre'.",
          "Social reform: 'Induprakash' supported widow remarriage in a big way.",
        ],
        answer: "'Prabhakar', which published the 'Shatpatre', and 'Induprakash', which supported widow remarriage.",
      },
      practiceSet: [
        { prompt: "Name the newspaper that represented the masses of Indian society.", answer: "'Deenbandhu'" },
        { prompt: "Which newspaper printed the news of the Indian war of Independence of 1857?", answer: "'Dnyanoday'" },
        { prompt: "In the times before independence, newspapers were a very important medium of creating what?", answer: "Social awareness" },
      ],
      traps: [
        {
          title: "Name the papers, do not just praise them",
          body: "A short note that says only 'newspapers spread nationalism' is thin. Each point needs a **named newspaper** and what it did, as the book gives them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshmm-radio",
      name: "Akashvani: its ministry and its programmes",
      intuition:
        "The board often prints the book's radio paragraph as an extract and asks four small questions. Each answer is one fact from that paragraph, so learn the paragraph fact by fact.",
      definition:
        "**The radio extract, fact by fact:**\n" +
        "- The **IBC**, a private radio company, was the first to broadcast daily programmes. The British Government took it over as the **ISBS**, and on **8th June 1936** it became **All India Radio (AIR)**.\n" +
        "- After Independence AIR became an integral part of the **Ministry of Information and Broadcasting (India)**. Initially it broadcast **governmental programmes and schemes**.\n" +
        "- It was named **'Akashvani'** on the suggestion of the famous poet **Pandit Narendra Sharma**.\n" +
        "- Akashvani broadcasts **entertainment, awareness creating and literary programmes**, and **special programmes for farmers, workers, the youth and women**.\n" +
        "- **'Vividh Bharati'** programmes are broadcast in **24 regional languages** and **146 dialects** of Indian languages.\n" +
        "- Lately new channels like **'Radio Mirchi'** provide radio services.",
      table: {
        columns: ["Question the extract asks", "Answer from the book"],
        rows: [
          { cells: ["Ministry AIR belongs to", "Ministry of Information and Broadcasting (India)"] },
          { cells: ["New name of the IBC", "Indian State Broadcasting Service (ISBS), then All India Radio (AIR)"], pyqExampleId: "4a8d13ba-4099-4ce6-8549-00d3c5728c92" },
          { cells: ["Vividh Bharati's reach", "24 regional languages and 146 dialects"], pyqExampleId: "7f67643b-49cb-4bed-9ffc-4d11cf154311" },
          { cells: ["How AIR got the name Akashvani", "On the suggestion of the poet Pandit Narendra Sharma"], pyqExampleId: "0d52345a-1b89-4155-9dc2-a2b6138af804" },
          { cells: ["Groups with special programmes", "Farmers, workers, the youth and women"] },
        ],
      },
      pyqExampleId: "80fb2b52-9433-4d14-af8e-eaf91bdaf5c5",
      selfCheckExample: {
        prompt: "A farmer and a college student both listen to Akashvani. Which kinds of programmes does Akashvani broadcast for everyone, and for which four groups does it make special programmes?",
        steps: [
          "For everyone it broadcasts entertainment, awareness creating and literary programmes.",
          "Its special programmes are for farmers, workers, the youth and women.",
        ],
        answer: "Entertainment, awareness creating and literary programmes; special programmes for farmers, workers, the youth and women.",
      },
      practiceSet: [
        { prompt: "What did AIR broadcast at first after Independence?", answer: "Governmental programmes and schemes" },
        { prompt: "On what date was the ISBS renamed All India Radio?", answer: "8th June 1936" },
        { prompt: "Name the Akashvani service broadcast in many regional languages and dialects.", answer: "'Vividh Bharati'" },
      ],
      traps: [
        {
          title: "24 languages, 146 dialects: keep the two numbers apart",
          body: "**'Vividh Bharati'** runs in **24 regional languages** and **146 dialects**. Swapping the two numbers, or giving one number for both, loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshmm-television",
      name: "Television: four dates and why it is the most popular medium",
      intuition:
        "A newspaper tells you about an event and the radio lets you hear it, but television lets you see it as it happened. That is why it became the most popular medium, and why its history serials reach so many people.",
      definition:
        "**Television is an audio-visual medium.** It could cross the inherent limitations of newspapers and the radio and show the **actual visuals of an event**. So far there is **no other alternative** to television for watching an event as it actually happened.\n\n" +
        "**The four dates:**\n" +
        "- **15th September 1959:** the **'Delhi Doordarshan Centre'** was inaugurated by **Dr. Rajendra Prasad**, the first Indian President.\n" +
        "- **1st May 1972:** Doordarshan's **Mumbai centre** began to telecast its programmes.\n" +
        "- **15th August 1982:** **colour television** was introduced.\n" +
        "- **1991:** the government permitted **private national and international channels** to telecast in India, so Indians could watch international events on television.\n\n" +
        "**History on television:** serials like **'Ramayana', 'Mahabharata', 'Bharat ek Khoj' and 'Raja Shivchhatrapati'** drew very large audiences. **'Bharat Ek Khoj'** was based on **'Discovery of India'** by **Pandit Jawaharlal Nehru** and directed by **Shyam Benegal**; **Roshan Seth** played Nehru and was also the narrator. It portrayed the **Harappan Civilisation, Vedic history, the Ramayana and Mahabharata, the Mauryan period, Turk-Afghan and Mughal invasions, the Mughal period, the Bhakti Movement, the role of Chhatrapati Shivaji Maharaj, social reform movements and the struggle for independence**. Channels like **'Discovery', 'National Geographic' and 'History'** opened a rich treasure of global history.\n\n" +
        "**The concept chart** (Newspapers, Radio, Television against beginning, nature of programmes and functions) is filled from these three concepts: one beginning, one kind of content and one function for each medium.",
      table: {
        columns: ["Date", "Event in television history"],
        rows: [
          { cells: ["15th September 1959", "Delhi Doordarshan Centre inaugurated by Dr. Rajendra Prasad"], pyqExampleId: "2cfabc36-61df-4d6f-8060-664aca421cb1", noteAmber: "Board 2026 set this time line with four blanks." },
          { cells: ["1st May 1972", "Doordarshan's Mumbai centre began to telecast"] },
          { cells: ["15th August 1982", "Colour television introduced"] },
          { cells: ["1991", "Private national and international channels allowed"] },
        ],
      },
      pyqExampleId: "f1d90d9e-0d88-4540-a778-0a00ef09bc3d",
      selfCheckExample: {
        prompt: "A cricket match is reported in a newspaper, described on the radio and shown on television. Using the book's reason, explain why television is called the most popular medium.",
        steps: [
          "Television is an audio-visual medium: it gives both sound and pictures.",
          "So it crosses the inherent limitations of newspapers and the radio and shows the actual visuals of an event.",
          "So far there is no other alternative to television for watching an event as it actually happened.",
        ],
        answer: "Being audio-visual, television shows the event as it actually happened, which newspapers and radio cannot; there is no other alternative for this.",
      },
      practiceSet: [
        { prompt: "Who inaugurated the Delhi Doordarshan Centre?", answer: "Dr. Rajendra Prasad, the first Indian President" },
        { prompt: "Who directed the serial 'Bharat Ek Khoj'?", answer: "Shyam Benegal" },
        { prompt: "On which book was 'Bharat Ek Khoj' based?", answer: "'Discovery of India' by Pandit Jawaharlal Nehru" },
        { prompt: "Name two television channels that brought global history to people's homes.", answer: "Any two: 'Discovery', 'National Geographic', 'History'" },
      ],
      traps: [
        {
          title: "1972 is Mumbai, 1982 is colour",
          body: "In the time line, **1st May 1972** is the start of the **Mumbai centre** and **15th August 1982** is **colour television**. The Delhi centre opened first, in **1959**.",
        },
        {
          title: "Fill the concept map with the book's aspects",
          body: "For the 'Bharat Ek Khoj' concept map, write aspects the book lists, such as **Harappan Civilisation, Vedic history, the Mauryan period, the Bhakti Movement, the role of Chhatrapati Shivaji Maharaj** and the **struggle for independence**. Fill all four circles.",
        },
        {
          title: "'Audio-visual', not 'visual'",
          body: "The book calls television an **audio-visual** medium. 'Visual' alone is a wrong option in the board's MCQ: it misses the sound.",
        },
      ],
    },
  ],
};
