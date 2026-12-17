import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_TO_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Tourism",
  title: "Types of Tourism: From Local Trips to Agro-tourism",
  oneLineDefinition:
    "The book's types of tourism (local and interstate, international, historical, religious, geographic, health, agro, sports and special events) with their examples.",
  whyItMatters:
    "Twelve questions, eight of them from the board papers of 2020, 2024, 2025 and 2026. The concept map of types of tourism came four times; the board also asked a concept map of hill stations, a wrong pair of places, three types of tourism in detail and a short note on agro-tourism.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshto-types",
      name: "The types of tourism",
      intuition:
        "Ask why a person is travelling and you know the type of tourism: to see a fort, to worship, to get treated, to see a farm, to watch a match. Each purpose has a name.",
      definition:
        "Tourism has become an independent field of **local, interstate, national and international business**. The book types it as: **local, interstate, international, religious, historical, health, science, agro, sports** and **tourism based on special events**; it also describes **geographic tourism**.\n" +
        "- **Local and interstate tourism:** within one's own country, so no difficulty of language, currency or documents, and it can be planned at a suitable time.\n" +
        "- **Historical tourism:** tours to historical places to satisfy people's **interest in history**. **Gopal Neelkanth Dandekar**, a Marathi writer, arranged hiking tours to the **forts of Maharashtra** linked with Chhatrapati Shivaji Maharaj. Tours also go to the forts in Rajasthan, the ashrams of Mahatma Gandhi and Acharya Vinoba Bhave, and places of the war of 1857.\n" +
        "- **Religious tourism:** people of a religious community spread over the world feel united by their traditions and wish to visit the places linked with them. **Ahilyabai Holkar** built amenities from her personal funds on the pilgrim routes of the Chardham Yatras and Bara Jyotirlingas.\n" +
        "- **Geographic tourism:** visiting places to observe **special geographic features**: sanctuaries, the **valley of flowers** (Uttarakhand), beaches, the **crater lake at Lonar** and the **ranjankhalage** (naturally carved cavities in rocks) at **Nighoj**.\n" +
        "- **Sports tourism:** developed in the **20th century**: travelling to attend the Olympics, Wimbledon, the World Chess Championship, international cricket tournaments, the **Himalayan Car Rally** (national) or the **Maharashtra Kesari** wrestling competitions (state).\n" +
        "- **Tourism based on special events:** film festivals, seminars, conferences, international book exhibitions, and the **Akhil Bhartiya Marathi Sahitya Sammelan**.\n" +
        "- **Cultural tourism:** visiting reputed educational institutes, seeing local culture, history and traditions, and joining local festivals of dance and music.",
      table: {
        columns: ["Type", "Book example"],
        rows: [
          { cells: ["Historical tourism", "G. N. Dandekar's hiking tours to forts; forts in Rajasthan; Gandhi's ashrams"] },
          { cells: ["Religious tourism", "Ahilyabai Holkar's amenities on the Chardham and Bara Jyotirlinga routes"] },
          { cells: ["Geographic tourism", "Valley of flowers, Lonar crater lake, ranjankhalage at Nighoj"] },
          { cells: ["Agro-tourism", "Urban people see farms; farmers visit agricultural universities"] },
          { cells: ["Sports tourism", "Olympics, Wimbledon, Himalayan Car Rally, Maharashtra Kesari"] },
          { cells: ["Special events", "Film festivals, book exhibitions, Marathi Sahitya Sammelan"] },
        ],
      },
      pyqExampleId: "ce397ecc-124c-4d78-93d7-571aadb5f6ea",
      selfCheckExample: {
        prompt: "A family drives from Pune to Nighoj to see the ranjankhalage. Which type of tourism is this, and why?",
        steps: [
          "The ranjankhalage are naturally carved cavities in rocks, a special geographic feature.",
          "Visiting places to observe special geographic features is geographic tourism.",
        ],
        answer: "Geographic tourism, because they travel to observe a special geographic feature of the region.",
      },
      practiceSet: [
        { prompt: "Who arranged hiking tours to the forts of Maharashtra?", answer: "Gopal Neelkanth Dandekar, a renowned Marathi writer" },
        { prompt: "In which century did sports tourism develop?", answer: "The 20th century" },
        { prompt: "Where is the crater lake mentioned in the book?", answer: "At Lonar, in Maharashtra" },
        { prompt: "Why is local and interstate tourism not very overwhelming?", answer: "It is within one's own country, so there is no difficulty of language, currency or documents, and it can be planned at a suitable time" },
      ],
      traps: [
        {
          title: "Use the book's names in a concept map",
          body: "Fill a \"types of tourism\" map with the book's names: **historical, religious, health, agro, sports, geographic, international, special events**. A name the book does not use, such as eco-tourism, may not be accepted.",
        },
        {
          title: "Three types means three explained",
          body: "In \"explain any three types\", give each type its **meaning** and a **book example** (Dandekar's fort tours, the Lonar crater lake, the Maharashtra Kesari). A bare list of names earns one mark at most.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshto-agro-health",
      name: "International, health and agro-tourism",
      intuition:
        "Travel now runs both ways. Foreigners come to India for cheaper good treatment, sunshine and yoga, while Indian farmers go abroad to learn new farming methods.",
      definition:
        "**International tourism:** travel has become easier with many options of **railway, marine and air transport**. Marine transport links coastal regions, there is a **trans-European railway** route, and aviation has brought the whole world closer. Because of the **economic liberalisation policy** of the Indian government, the number of people travelling back and forth from India has **increased considerably**: for studies, relaxation, sightseeing, professional assignments (meetings, agreements) and the shooting of films. Official documents are needed to travel abroad.\n\n" +
        "**Health tourism:** people from western countries find health services in India **comparatively cheaper and yet of good standard**, so many come for medical treatment. India is a **tropical country** with ample sunlight all year, which attracts tourists from cold countries, and **Yoga training** and **Ayurveda** therapies are one more reason.\n\n" +
        "**Agro-tourism** (also called **agri-tourism**) is rapidly developing, especially for the **urban population**, which has very little exposure to rural life and agriculture. Indian **farmers** also visit agricultural research centres, agricultural universities and countries like **Israel**, where advanced agricultural technology is tried out.",
      table: {
        columns: ["Type", "Who travels", "Why"],
        rows: [
          { cells: ["International", "Indians abroad and foreigners to India", "Easy transport and the liberalisation policy; studies, work, sightseeing, films"] },
          { cells: ["Health", "People from western and cold countries", "Cheaper good treatment, sunlight, Yoga and Ayurveda"] },
          { cells: ["Agro", "Urban people; Indian farmers", "To see rural life and farming; to learn advanced agricultural technology"], pyqExampleId: "150cde35-bbe0-4d76-965d-484168fe2aa1" },
        ],
      },
      pyqExampleId: "46c6b006-6066-4323-ab51-93f73edefa6a",
      selfCheckExample: {
        prompt: "Give two reasons why tourists from cold countries come to India for their health.",
        steps: [
          "India is a tropical country with ample sunlight throughout the year.",
          "Facilities for Yoga training and Ayurveda based therapies are available.",
        ],
        answer: "Ample sunlight all year in tropical India, and the availability of Yoga training and Ayurveda therapies.",
      },
      practiceSet: [
        { prompt: "By what other name is agro-tourism known?", answer: "Agri-tourism" },
        { prompt: "Which policy of the Indian government increased travel to and from India?", answer: "The economic liberalisation policy" },
        { prompt: "Name one country Indian farmers visit to learn advanced agricultural technology.", answer: "Israel" },
      ],
      traps: [
        {
          title: "Travel to and from India: the reason is liberalisation",
          body: "For \"the number of people travelling back and forth from India has increased\", the book's reason is the **economic liberalisation policy** and the easy **rail, sea and air transport**. Then add the purposes: studies, relaxation, sightseeing, professional assignments and film shooting.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshto-places",
      name: "Tourist places of Maharashtra by type",
      intuition:
        "Wrong pair and concept map items name a real place and ask what kind of place it is. Learn Maharashtra's tourist places in the book's groups and each item takes seconds.",
      definition:
        "The book's list of **important tourist centres in Maharashtra**:\n" +
        "- **Rock-cut caves**, paintings and sculptures: **Ajanta, Verul and Gharapuri (Elephanta)**.\n" +
        "- **Pilgrim centres:** Dehu, Alandi, Jejuri, Pandharpur, Shirdi, Shegaon, Tulajapur, **Kolhapur**, Nashik, Tryambakeshwar, Paithan, Haji Malang, the Gurudvara at Nanded, Mount Mary Church in Mumbai.\n" +
        "- **Hill stations:** **Mahabaleshwar, Panchgani, Khandala, Lonavala, Matheran, Chikhaldara**.\n" +
        "- **Dams:** Koyananagar, Jayakwadi, Bhatghar, Chandoli.\n" +
        "- **Sanctuaries:** **Dajipur, Sagareshwar, Tadoba**.\n" +
        "- **World Heritage:** the Ajanta, Verul and Gharapuri caves, the Chhatrapati Shivaji Maharaj Railway Terminus, and the Kas Plateau of the Western Ghats (natural heritage).",
      table: {
        columns: ["Group", "Places in the book"],
        rows: [
          { cells: ["Rock-cut caves", "Ajanta, Verul, Gharapuri (Elephanta)"] },
          { cells: ["Hill stations", "Mahabaleshwar, Panchgani, Khandala, Lonavala, Matheran, Chikhaldara"] },
          { cells: ["Pilgrim centres", "Pandharpur, Shirdi, Kolhapur, Nashik, Dehu, Alandi and others"] },
          { cells: ["Sanctuaries", "Dajipur, Sagareshwar, Tadoba"] },
          { cells: ["Dams", "Koyananagar, Jayakwadi, Bhatghar, Chandoli"] },
        ],
      },
      pyqExampleId: "949c2bf2-33e7-442b-b03c-c6c9b43a8463",
      selfCheckExample: {
        prompt: "Find the odd one out: Mahabaleshwar, Chikhaldara, Jayakwadi, Panchgani.",
        steps: [
          "Mahabaleshwar, Chikhaldara and Panchgani are hill stations in the book's list.",
          "Jayakwadi is a dam.",
        ],
        answer: "Jayakwadi.",
      },
      practiceSet: [
        { prompt: "Name the three places of rock-cut caves in Maharashtra given in the book.", answer: "Ajanta, Verul and Gharapuri (Elephanta)" },
        { prompt: "Name two sanctuaries of Maharashtra.", answer: "Any two: Dajipur, Sagareshwar, Tadoba" },
        { prompt: "Name two dams that are tourist centres in Maharashtra.", answer: "Any two: Koyananagar, Jayakwadi, Bhatghar, Chandoli" },
      ],
      traps: [
        {
          title: "Matheran and Chikhaldara are hill stations",
          body: "Matheran and Chikhaldara are **hill stations**, not rock-cut caves. The caves are at **Ajanta, Verul and Gharapuri**.",
        },
      ],
    },
  ],
};
