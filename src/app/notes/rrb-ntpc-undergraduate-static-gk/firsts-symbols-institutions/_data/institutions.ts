import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SFI_INSTITUTIONS_NOTE: SubtopicNote = {
  subtopicName: "Institutions, Headquarters and Firsts",
  title: "Institutions, Headquarters and Firsts",
  oneLineDefinition:
    "The academies and language bodies of India, the institutes, companies and railway zones with their headquarters, the global organisations and the reports they publish, and the tunnels, bridges and trains that set a record.",
  whyItMatters:
    "Twelve questions in the bank, each from a different shift, four EASY and eight MODERATE. Five ask about an Indian institute, company or railway zone, three about an academy or language body, three about a global organisation and one about a tunnel record. Every one is a single pairing: a body to its city, its year, its founder or its work.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrusfiin-academies",
      name: "Academies and language bodies",
      intuition:
        "Each body has one job, and its name usually tells you the job. Learn the job, the year and the ministry together, because the options mix bodies that sound alike.",
      definition:
        "**Under the Ministry of Culture:**\n" +
        "- **Sahitya Akademi** (1954, New Delhi) is the National Academy of Letters. Its main work is to **promote literature in Indian languages**; translation prizes are only one part of that work.\n" +
        "- **Sangeet Natak Akademi** (1952) looks after music, dance and drama. **Lalit Kala Akademi** (1954) looks after painting, sculpture and the other visual arts.\n" +
        "- **National School of Drama** (1959, New Delhi) trains actors and directors.\n" +
        "- **Archaeological Survey of India** (1861) protects monuments and runs excavations. The **Indira Gandhi National Centre for the Arts** (New Delhi) is a research centre for the arts.\n\n" +
        "**Under the Ministry of Education:**\n" +
        "- **Central Institute of Indian Languages** (CIIL, 1969, **Mysuru**) works for all Indian languages and runs the centres of excellence for **classical Kannada, Telugu, Malayalam and Odia**. Classical Tamil has its own Central Institute of Classical Tamil in Chennai.\n" +
        "- **Rashtriya Sanskrit Sansthan** was set up in **1970** to develop and promote Sanskrit. In **2020** it became the **Central Sanskrit University**.\n\n" +
        "**Speed move:** if the stem names the Ministry of Education, strike the three akademis, ASI and IGNCA at once; they belong to the Ministry of Culture.",
      table: {
        columns: ["Body", "Set up", "Seat", "Main work"],
        rows: [
          { cells: ["Sahitya Akademi", "1954", "New Delhi", "Literature in Indian languages"], pyqExampleId: "0212a453-b2ee-4e28-b55a-da6b1e2b2701" },
          { cells: ["Sangeet Natak Akademi", "1952", "New Delhi", "Music, dance and drama"] },
          { cells: ["Lalit Kala Akademi", "1954", "New Delhi", "Visual arts"] },
          { cells: ["National School of Drama", "1959", "New Delhi", "Theatre training"] },
          { cells: ["Archaeological Survey of India", "1861", "New Delhi", "Monuments and excavation"] },
          { cells: ["Central Institute of Indian Languages", "1969", "Mysuru", "Indian languages, classical language centres"], pyqExampleId: "4a526be5-2ed5-4805-8164-4b91a20bd426" },
          { cells: ["Rashtriya Sanskrit Sansthan", "1970", "New Delhi", "Sanskrit (Central Sanskrit University since 2020)"], pyqExampleId: "a0ebc5cd-8d81-4d51-be2f-f736b5ea2a07" },
        ],
      },
      pyqExampleId: "4a526be5-2ed5-4805-8164-4b91a20bd426",
      selfCheckExample: {
        prompt: "Which akademi of the Ministry of Culture looks after painting, sculpture and the visual arts?",
        steps: [
          "Sahitya is letters and Sangeet Natak is music, dance and drama, so neither fits.",
          "Lalit Kala means the fine arts, the akademi for painting and sculpture.",
        ],
        answer: "Lalit Kala Akademi",
      },
      practiceSet: [
        { prompt: "In which city is the Central Institute of Indian Languages?", answer: "Mysuru" },
        { prompt: "Which body is known as India's National Academy of Letters?", answer: "Sahitya Akademi" },
        { prompt: "In which year was the Rashtriya Sanskrit Sansthan set up?", answer: "1970" },
        { prompt: "What did the Rashtriya Sanskrit Sansthan become in 2020?", answer: "The Central Sanskrit University" },
        { prompt: "Which akademi looks after music, dance and drama?", answer: "Sangeet Natak Akademi" },
        { prompt: "In which year was the Archaeological Survey of India founded?", answer: "1861" },
        { prompt: "Under which ministry does the Central Institute of Indian Languages work?", answer: "The Ministry of Education" },
      ],
      traps: [
        {
          title: "Sahitya Akademi is literature, not translation",
          body: "The Sahitya Akademi gives translation prizes, so an option says \"translation services\". Its **primary** work is to **promote literature in Indian languages**.",
        },
        {
          title: "Classical language centres sit with CIIL",
          body: "The centres for classical Kannada, Telugu, Malayalam and Odia are run by the **Central Institute of Indian Languages, Mysuru**, under the **Ministry of Education**. The Sahitya Akademi is a literature body of the Ministry of Culture.",
        },
        {
          title: "Sansthan in 1970, University in 2020",
          body: "The **Rashtriya Sanskrit Sansthan** dates from **1970**. The year **2020** is when it was renamed the **Central Sanskrit University**, so do not pick 2020 for its founding.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusfiin-headquarters",
      name: "Institutes, companies and railway zones",
      intuition:
        "A headquarters question gives a body and four cities, and in a railway exam the body is often a railway zone. Learn each body and each zone with its city, plus the one fact (founder, year, work) the stem may ask instead.",
      definition:
        "- **Indian Statistical Institute** (Kolkata) was founded by **P. C. Mahalanobis** in **1931**. He later sat on the Planning Commission, which the government set up in 1950, but he did not found it.\n" +
        "- **National Institute of Rural Development and Panchayati Raj** (NIRDPR) has its head office at **Rajendranagar, Hyderabad**, under the Ministry of Rural Development, with a regional centre at **Guwahati**.\n" +
        "- **Oil India Limited** was incorporated in **1959** to work the Naharkatiya and Moran oilfields of Assam. It became fully government owned in **1981** and has its headquarters at **Duliajan, Assam**.\n" +
        "- **Pragati Maidan**, New Delhi, is run by the **India Trade Promotion Organisation**. It is the country's main ground for **trade fairs and exhibitions**, such as the India International Trade Fair, held in its **Bharat Mandapam** complex.\n\n" +
        "**Railway zones:** the zone's name points to a region, and the headquarters is a big junction in that region. **Mumbai** holds two zones (Central at CSMT, Western at Churchgate) and **Kolkata** holds Eastern and South Eastern, so these cities are often the wrong option for a third zone.",
      table: {
        columns: ["Body", "Headquarters", "Fact to remember"],
        rows: [
          { cells: ["Indian Statistical Institute", "Kolkata", "Founded by P. C. Mahalanobis, 1931"], pyqExampleId: "9540af7d-5163-4c5a-a0cd-9e6ceefa3e52" },
          { cells: ["NIRDPR", "Rajendranagar, Hyderabad", "Ministry of Rural Development"], pyqExampleId: "a17c90f7-472b-4f47-b926-fb5cc5c3dd78" },
          { cells: ["Oil India Limited", "Duliajan, Assam", "Incorporated 1959"], pyqExampleId: "53c4bae5-591b-416d-89eb-e0fb2cc61213" },
          { cells: ["India Trade Promotion Organisation", "Pragati Maidan, New Delhi", "Trade fairs and exhibitions"] },
          { cells: ["South Western Railway", "Hubballi, Karnataka", "Railway zone"], pyqExampleId: "57e28a91-6d7b-4613-a15f-3fbe36d0339f" },
          { cells: ["Central Railway", "Mumbai (CSMT)", "Railway zone"] },
          { cells: ["Western Railway", "Mumbai (Churchgate)", "Railway zone"] },
          { cells: ["West Central Railway", "Jabalpur", "Railway zone"] },
          { cells: ["North Western Railway", "Jaipur", "Railway zone"] },
          { cells: ["South Central Railway", "Secunderabad", "Railway zone"] },
          { cells: ["East Coast Railway", "Bhubaneswar", "Railway zone"] },
          { cells: ["Northeast Frontier Railway", "Maligaon, Guwahati", "Railway zone"] },
          { cells: ["North Eastern Railway", "Gorakhpur", "Railway zone"] },
          { cells: ["East Central Railway", "Hajipur", "Railway zone"] },
        ],
      },
      pyqExampleId: "57e28a91-6d7b-4613-a15f-3fbe36d0339f",
      selfCheckExample: {
        prompt: "Where is the headquarters of the East Coast Railway zone?",
        steps: [
          "The East Coast zone runs along the Odisha coast.",
          "Its headquarters is the Odisha capital, Bhubaneswar.",
        ],
        answer: "Bhubaneswar",
      },
      practiceSet: [
        { prompt: "Who founded the Indian Statistical Institute?", answer: "P. C. Mahalanobis" },
        { prompt: "In which city is the head office of NIRDPR?", answer: "Hyderabad (Rajendranagar)" },
        { prompt: "Where is the headquarters of Oil India Limited?", answer: "Duliajan, Assam" },
        { prompt: "Which organisation runs Pragati Maidan in New Delhi?", answer: "The India Trade Promotion Organisation" },
        { prompt: "Where is the headquarters of the North Eastern Railway zone?", answer: "Gorakhpur" },
        { prompt: "Where is the headquarters of the West Central Railway zone?", answer: "Jabalpur" },
        { prompt: "Where is the headquarters of the South Central Railway zone?", answer: "Secunderabad" },
        { prompt: "Where is the headquarters of the East Central Railway zone?", answer: "Hajipur" },
      ],
      traps: [
        {
          title: "Mahalanobis founded ISI, not the Planning Commission",
          body: "P. C. Mahalanobis founded the **Indian Statistical Institute** in **1931**. He was a **member** of the Planning Commission, which the government set up in 1950.",
        },
        {
          title: "North Eastern is Gorakhpur; Northeast Frontier is Guwahati",
          body: "The two names sound alike. **North Eastern Railway** is headquartered at **Gorakhpur**, Uttar Pradesh. **Northeast Frontier Railway** is at **Maligaon, Guwahati**.",
        },
        {
          title: "East Coast is Bhubaneswar; East Central is Hajipur",
          body: "**East Coast Railway** sits at **Bhubaneswar** and **East Central Railway** at **Hajipur**, Bihar. Do not let the shared word East merge them.",
        },
        {
          title: "Oil India is 1959, not 1981",
          body: "**Oil India Limited** was incorporated in **1959**. In **1981** it became fully government owned; that is a later change, not its founding year.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusfiin-global",
      name: "Global organisations and their reports",
      intuition:
        "A global body is asked in three ways: its full form, the report it publishes, or the year India joined it. Keep the three facts together for each body.",
      definition:
        "- **UNDP** is the **United Nations Development Programme**, set up in **1965**, headquartered in **New York**. It publishes the **Human Development Report** with the Human Development Index.\n" +
        "- **Human Rights Watch** (New York) publishes the annual **World Report** on human rights in about 100 countries. **Amnesty International** (London) publishes **The State of the World's Human Rights**.\n" +
        "- The **UN Human Rights Council** (Geneva) is a UN body of member states, and the **International Criminal Court** (The Hague) tries people for genocide and war crimes; neither publishes the World Report.\n" +
        "- The **Shanghai Cooperation Organisation** (SCO) was founded in **2001**, with its secretariat in **Beijing**. India became an **observer in 2005** and a **full member in June 2017**, at the Astana summit, together with Pakistan.\n\n" +
        "**Speed move:** in a full-form question every UN body begins with **United Nations**, so strike any option that says \"Union of Nations\" first.",
      table: {
        columns: ["Body", "Founded", "Headquarters", "Fact to remember"],
        rows: [
          { cells: ["UNDP", "1965", "New York", "Human Development Report"], pyqExampleId: "50c57291-65eb-4098-8635-5c9bf1083ce4" },
          { cells: ["Human Rights Watch", "1978", "New York", "Annual World Report"], pyqExampleId: "8aaad565-7890-4ae3-8706-77b60d6cc05c" },
          { cells: ["Amnesty International", "1961", "London", "The State of the World's Human Rights"] },
          { cells: ["UN Human Rights Council", "2006", "Geneva", "UN body of member states"] },
          { cells: ["International Criminal Court", "2002", "The Hague", "Tries genocide and war crimes"] },
          { cells: ["Shanghai Cooperation Organisation", "2001", "Beijing", "India a full member from 2017"], pyqExampleId: "90936ff8-efa6-45cf-b8de-a97d8501097e" },
        ],
      },
      pyqExampleId: "90936ff8-efa6-45cf-b8de-a97d8501097e",
      selfCheckExample: {
        prompt: "Which organisation publishes the report titled The State of the World's Human Rights?",
        steps: [
          "Human Rights Watch publishes the World Report, so it is not this one.",
          "The State of the World's Human Rights comes from the London body, Amnesty International.",
        ],
        answer: "Amnesty International",
      },
      practiceSet: [
        { prompt: "What is the full form of UNDP?", answer: "United Nations Development Programme" },
        { prompt: "Which organisation publishes the annual World Report on human rights?", answer: "Human Rights Watch" },
        { prompt: "In which year did India become an observer of the SCO?", answer: "2005" },
        { prompt: "In which city is the International Criminal Court?", answer: "The Hague" },
        { prompt: "Which report does UNDP publish?", answer: "The Human Development Report" },
        { prompt: "In which city is the secretariat of the Shanghai Cooperation Organisation?", answer: "Beijing" },
      ],
      traps: [
        {
          title: "SCO: founded 2001, observer 2005, member 2017",
          body: "Three SCO years sit in the options. The SCO began in **2001**, India was an **observer from 2005**, and India became a **full member in 2017**.",
        },
        {
          title: "World Report is Human Rights Watch",
          body: "**Human Rights Watch** publishes the **World Report**. **Amnesty International** publishes a different report, The State of the World's Human Rights.",
        },
        {
          title: "Development, not Deployment",
          body: "UNDP stands for United Nations **Development** Programme. Options swap in Deployment, or Union of Nations, to look close.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusfiin-records",
      name: "Firsts and records in India",
      intuition:
        "A record question names the record exactly: longest, highest, first, road or rail, above some height. Read that qualifier first, because the wrong options are real tunnels and bridges that hold a different record.",
      definition:
        "- **Atal Tunnel** (about 9.02 km) runs under the **Rohtang Pass**, Manali to Lahaul-Spiti in Himachal Pradesh. It opened in **2020**, and in **February 2022** the World Book of Records certified it as the **world's longest highway tunnel above 10,000 feet**.\n" +
        "- **Chenani-Nashri Tunnel** (about 9.28 km, Jammu and Kashmir, 2017) is a little longer than the Atal Tunnel but much lower, so it does not hold the altitude record.\n" +
        "- **Pir Panjal Tunnel** (about 11.2 km, 2013) is a **railway** tunnel on the Banihal-Qazigund line, not a road tunnel. The **Zojila Tunnel** is still being built.\n" +
        "- **Chenab Bridge** (Reasi, Jammu and Kashmir, opened 2025) is the world's highest railway arch bridge, about 359 m above the river. The new **Pamban Bridge** (Tamil Nadu, 2025) is India's first vertical-lift sea bridge.\n" +
        "- **Atal Setu**, the Mumbai Trans Harbour Link (about 21.8 km), was India's longest sea bridge when it opened in **2024**.\n" +
        "- Railway firsts: India's first passenger train ran 34 km from **Bori Bunder (Bombay) to Thane** on **16 April 1853**; the first metro ran in **Kolkata** in **1984**; the first **Vande Bharat Express** ran from **New Delhi to Varanasi** in **2019**.",
      table: {
        columns: ["Name", "Place", "Year", "Record or first"],
        rows: [
          { cells: ["Atal Tunnel", "Rohtang Pass, Himachal Pradesh", "2020", "Longest highway tunnel above 10,000 feet"], pyqExampleId: "69519d85-6db2-4f9d-a82c-d75b24caaff5" },
          { cells: ["Chenani-Nashri Tunnel", "Jammu and Kashmir", "2017", "Road tunnel of about 9.28 km"] },
          { cells: ["Pir Panjal Tunnel", "Banihal to Qazigund, Jammu and Kashmir", "2013", "Railway tunnel of about 11.2 km"] },
          { cells: ["Chenab Bridge", "Reasi, Jammu and Kashmir", "2025", "World's highest railway arch bridge"] },
          { cells: ["New Pamban Bridge", "Rameswaram, Tamil Nadu", "2025", "India's first vertical-lift sea bridge"] },
          { cells: ["Atal Setu", "Mumbai", "2024", "India's longest sea bridge when opened"] },
          { cells: ["First passenger train", "Bori Bunder (Bombay) to Thane", "1853", "India's first passenger train"] },
          { cells: ["First metro", "Kolkata", "1984", "India's first metro railway"] },
          { cells: ["First Vande Bharat Express", "New Delhi to Varanasi", "2019", "India's first Vande Bharat train"] },
        ],
      },
      pyqExampleId: "69519d85-6db2-4f9d-a82c-d75b24caaff5",
      selfCheckExample: {
        prompt: "Between which two stations did India's first passenger train run in 1853?",
        steps: [
          "The first train ran in Bombay on 16 April 1853.",
          "It ran 34 km from Bori Bunder to Thane.",
        ],
        answer: "Bori Bunder and Thane",
      },
      practiceSet: [
        { prompt: "Under which pass does the Atal Tunnel run?", answer: "The Rohtang Pass" },
        { prompt: "In which city did India's first metro railway run?", answer: "Kolkata" },
        { prompt: "Which bridge in Jammu and Kashmir is the world's highest railway arch bridge?", answer: "The Chenab Bridge" },
        { prompt: "Which bridge in Tamil Nadu is India's first vertical-lift sea bridge?", answer: "The new Pamban Bridge" },
        { prompt: "Between which two cities did the first Vande Bharat Express run?", answer: "New Delhi and Varanasi" },
        { prompt: "Is the Pir Panjal Tunnel a road tunnel or a railway tunnel?", answer: "A railway tunnel" },
      ],
      traps: [
        {
          title: "Atal holds the height record, not the length record",
          body: "The **Atal Tunnel** (about 9.02 km) is the longest highway tunnel **above 10,000 feet**. The **Chenani-Nashri Tunnel** is slightly longer (about 9.28 km) but sits far lower.",
        },
        {
          title: "Pir Panjal is a railway tunnel",
          body: "The **Pir Panjal Tunnel** carries the Banihal-Qazigund **railway**, so it never answers a **highway** tunnel question.",
        },
        {
          title: "Atal Tunnel and Atal Setu are different things",
          body: "The **Atal Tunnel** is a mountain road tunnel in **Himachal Pradesh**. **Atal Setu** is the sea bridge across Mumbai harbour, opened in **2024**.",
        },
      ],
    },
  ],
};
