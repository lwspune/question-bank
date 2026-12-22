import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_LL_COMMUNICATION_NOTE: SubtopicNote = {
  subtopicName: "Communication",
  title: "Communication: Post, Telecom and Mass Media",
  oneLineDefinition:
    "Communication lets messages travel without people travelling: personal communication by post, telephone and the internet, and mass communication by radio, television, the press and films.",
  whyItMatters:
    "3 questions. The 2024 paper asked for the mediums of mass communication; the 2025 paper asked in an MCQ for the most modern medium of telecommunication and, in a written answer, for four benefits of information and communication technology.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxll-mass-media",
      name: "Mass communication: radio, television, press and films",
      intuition:
        "A letter or a phone call reaches one person. A radio broadcast or a newspaper reaches millions at once. Communication that speaks to the whole public is mass communication.",
      definition:
        "- The two kinds of communication are **personal communication** and **mass communication**.\n" +
        "- **Mass communication** gives **entertainment** and creates **awareness about national programmes and policies**. It includes **radio, television, newspapers, magazines, books and films**.\n" +
        "- **All India Radio (Akashwani)** broadcasts programmes in national, regional and local languages.\n" +
        "- **Doordarshan**, the national television channel, is one of the largest terrestrial networks in the world.\n" +
        "- Newspapers are published in about **100 languages and dialects**; the largest number are in **Hindi**, followed by English and Urdu.\n" +
        "- India is the **largest producer of feature films** in the world. The **Central Board of Film Certification** certifies both Indian and foreign films.",
      table: {
        columns: ["Medium", "Book fact"],
        rows: [
          {
            cells: ["Radio", "All India Radio (Akashwani) broadcasts in national, regional and local languages"],
            noteAmber: "Board 2024 asked for the mediums of mass communication. List them, then add what they do: entertain and spread awareness.",
            pyqExampleId: "cf46f36e-b5a7-4c19-ae1a-2fef0ce05eb9",
          },
          { cells: ["Television", "Doordarshan, one of the largest terrestrial networks in the world"] },
          { cells: ["Newspapers and periodicals", "Published in about 100 languages and dialects, most in Hindi"] },
          { cells: ["Films", "India is the largest producer of feature films; the Central Board of Film Certification certifies them"] },
        ],
        caption: "Magazines and books are also mass media.",
      },
      selfCheckExample: {
        prompt: "In which language is the largest number of newspapers published in India, and which two languages come next?",
        steps: [
          "The book says the largest number of newspapers are in Hindi.",
          "English comes next, followed by Urdu.",
        ],
        answer: "Hindi, followed by English and then Urdu",
      },
      practiceSet: [
        { prompt: "Name the national television channel of India.", answer: "Doordarshan" },
        { prompt: "Which authority certifies Indian and foreign films?", answer: "The Central Board of Film Certification" },
        { prompt: "Give two purposes that mass communication serves.", answer: "It gives entertainment and creates awareness about national programmes and policies" },
        { prompt: "What is the other name of All India Radio?", answer: "Akashwani" },
      ],
      pyqExampleId: "cf46f36e-b5a7-4c19-ae1a-2fef0ce05eb9",
      traps: [
        {
          title: "Listing a telephone as mass communication",
          body: "A telephone call or a letter is personal communication, from one person to another. Mass communication reaches many at once: radio, television, the press, books and films.",
        },
        {
          title: "Naming the media but not their use",
          body: "A full answer also says what mass media do: they entertain and make people aware of national programmes and policies.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxll-telecom",
      name: "The postal network, telecom and digital communication",
      intuition:
        "Messages once took days by post. A telephone made them instant, and e-mail and the internet now carry words, pictures and money across the world in seconds.",
      definition:
        "- The **Indian postal network** is the **largest in the world**. Cards and envelopes are **first-class mail**, airlifted; book packets, registered newspapers and periodicals are **second-class mail**, carried by surface.\n" +
        "- **Six mail channels** speed up delivery in big towns: **Rajdhani, Metro, Green, Business, Bulk Mail and Periodical** channels.\n" +
        "- India has **one of the largest telecom networks in Asia**. More than two-thirds of villages have **STD** (Subscriber Trunk Dialling), at a **uniform rate** all over India, made possible by joining space technology with communication technology.\n" +
        "- Of the telegraph, telephone, fax and **e-mail**, e-mail, sent over the internet, is the newest.\n" +
        "- **Digital India** is an umbrella programme to prepare India for a knowledge-based change: IT (Indian Talent) + IT (Information Technology) = IT (India Tomorrow).",
      table: {
        columns: ["Means", "Key fact"],
        rows: [
          { cells: ["Post", "The largest postal network in the world, with six mail channels"] },
          { cells: ["Telephone", "STD in more than two-thirds of villages, at one rate across India"] },
          {
            cells: ["E-mail", "The most modern of the older telecom means, carried over the internet"],
            noteAmber: "Board 2025 asked the most modern medium among telegraph, e-mail, telephone and fax.",
            pyqExampleId: "79246582-645c-410a-971c-af4e35a9ad55",
          },
          {
            cells: ["Information technology", "Fast, cheap contact, online learning, banking and services from a distance"],
            noteAmber: "Board 2025 also asked for four benefits of information and communication technology.",
            pyqExampleId: "f757749c-2a23-41a7-896b-783f1f89d73d",
          },
        ],
        caption: "For a four-benefit answer, give four different uses: talking, learning, paying and working.",
      },
      selfCheckExample: {
        prompt: "What is the difference between first-class and second-class mail in India?",
        steps: [
          "First-class mail is cards and envelopes, airlifted between stations.",
          "Second-class mail is book packets, registered newspapers and periodicals, carried by surface mail over land and water.",
        ],
        answer: "First-class mail (cards, envelopes) is airlifted; second-class mail (book packets, newspapers, periodicals) goes by surface",
      },
      practiceSet: [
        { prompt: "What is special about India's postal network?", answer: "It is the largest in the world" },
        { prompt: "What does STD stand for?", answer: "Subscriber Trunk Dialling" },
        { prompt: "Name any two of the six mail channels.", answer: "Any two of Rajdhani, Metro, Green, Business, Bulk Mail and Periodical channels" },
        { prompt: "What does IT stand for in Digital India's \"IT + IT = IT\"?", answer: "Indian Talent + Information Technology = India Tomorrow" },
      ],
      pyqExampleId: "79246582-645c-410a-971c-af4e35a9ad55",
      traps: [
        {
          title: "Picking the telegraph as modern",
          body: "The telegraph is the oldest of these. E-mail, which runs on the internet, is the newest.",
        },
        {
          title: "Repeating one benefit four times",
          body: "\"Fast messages\", \"quick calls\" and \"instant contact\" are one point. Four benefits must be four different uses, such as communication, education, banking and jobs.",
        },
        {
          title: "Calling India's telecom network the largest in the world",
          body: "The book says the postal network is the largest in the world, and the telecom network is one of the largest in Asia.",
        },
      ],
    },
  ],
};
