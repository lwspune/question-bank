import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SFD_DAYS_NOTE: SubtopicNote = {
  subtopicName: "National and International Days",
  title: "National and International Days",
  oneLineDefinition:
    "The days of the Republic and what each marks, the birthdays and causes India keeps as national days, and the world days with their dates.",
  whyItMatters:
    "Seven questions in the bank, all EASY, each from a different shift. Two are on the Republic's own days (a date, and where the flag goes up), two ask whose birthday a national day honours and three ask a world day's date or the campaign it opens. Every one is a date paired with a person or a cause.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrusfdda-republic",
      name: "The Republic's own days",
      intuition:
        "A handful of days mark the making of the Republic itself: freedom, the Constitution, the Election Commission, the loss of Gandhi. Learn each as a date, a year and the event, and keep apart the two days that both carry the number 26.",
      definition:
        "The facts:\n" +
        "- **Independence Day**, **15 August** (1947): the **Prime Minister** hoists the national flag at the **Red Fort**, Delhi, and speaks to the nation from its ramparts.\n" +
        "- **Republic Day**, **26 January** (1950): the day the Constitution **came into force**. The **President** unfurls the flag at **Kartavya Path** (once called Rajpath), New Delhi, and the parade follows.\n" +
        "- **Constitution Day** (Samvidhan Divas), **26 November**: the day in **1949** the Constituent Assembly **adopted** the Constitution. It has been kept under this name since **2015**; before that it was known as National Law Day.\n" +
        "- **National Voters' Day**, **25 January**: the **Election Commission** was set up on this day in 1950. It has been kept since 2011.\n" +
        "- **Martyrs' Day** (Shaheed Diwas), **30 January**: the day Gandhi was killed in 1948, kept with two minutes' silence at 11 am.",
      table: {
        columns: ["Day", "Date", "What it marks", "Note"],
        rows: [
          { cells: ["National Voters' Day", "25 January", "Election Commission set up, 1950", "Kept since 2011"] },
          { cells: ["Republic Day", "26 January", "Constitution came into force, 1950", "President unfurls the flag at Kartavya Path"] },
          { cells: ["Martyrs' Day", "30 January", "Gandhi killed, 1948", "Two minutes' silence at 11 am"] },
          { cells: ["Independence Day", "15 August", "Freedom, 1947", "Prime Minister hoists the flag at the Red Fort"] },
          { cells: ["Constitution Day", "26 November", "Constitution adopted, 1949", "Kept since 2015"] },
        ],
      },
      pyqExampleId: "901ef0ab-bdef-405e-b241-baafc39605b5",
      selfCheckExample: {
        prompt: "On which date did the Constituent Assembly adopt the Constitution of India?",
        steps: [
          "The Constitution was adopted first and came into force two months later.",
          "It was adopted on 26 November 1949, the day now kept as Constitution Day.",
        ],
        answer: "26 November 1949",
      },
      practiceSet: [
        { prompt: "Which body was set up on 25 January 1950, the date now kept as National Voters' Day?", answer: "The Election Commission" },
        { prompt: "On which road in New Delhi does the President unfurl the flag on Republic Day?", answer: "Kartavya Path" },
        { prompt: "On which date is Martyrs' Day kept, for the day Gandhi was killed?", answer: "30 January" },
        { prompt: "Since which year has 26 November been kept as Constitution Day?", answer: "2015" },
      ],
      traps: [
        {
          title: "Hoisted on 15 August, unfurled on 26 January",
          body: "On **Independence Day** the **Prime Minister** hoists the flag at the **Red Fort**. On **Republic Day** the **President** unfurls it at **Kartavya Path**. Swap the person and you swap the place.",
        },
        {
          title: "Adopted in November, in force in January",
          body: "**26 November 1949** is when the Constitution was **adopted** (Constitution Day). **26 January 1950** is when it **came into force** (Republic Day).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusfdda-birthdays",
      name: "Birthdays and causes kept as national days",
      intuition:
        "Most other national days are a great Indian's birthday, and the name of the day hints at the person: youth for Vivekananda, unity for Patel, children for Nehru. The rest stand for a cause, such as girls or consumers.",
      definition:
        "The facts:\n" +
        "- **Birthdays:** **National Youth Day**, **12 January**, is Swami **Vivekananda's** (born 1863), kept since **1985**. **Parakram Diwas**, **23 January**, is Subhas Chandra **Bose's**. **National Sports Day**, **29 August**, is hockey player **Dhyan Chand's**. **Teachers' Day**, **5 September**, is **Sarvepalli Radhakrishnan's**. **Rashtriya Ekta Diwas** (National Unity Day), **31 October**, is Sardar Vallabhbhai **Patel's** (born 1875). **Children's Day**, **14 November**, is **Jawaharlal Nehru's**. **Good Governance Day**, **25 December**, is **Atal Bihari Vajpayee's**.\n" +
        "- **2 October** is the birthday of both **Mahatma Gandhi** (1869) and **Lal Bahadur Shastri** (1904).\n" +
        "- **Causes:** **National Girl Child Day**, **24 January**, kept since 2008. **National Consumer Day**, **24 December**, the day the Consumer Protection Act of 1986 became law.",
      table: {
        columns: ["Day", "Date", "Honours or marks"],
        rows: [
          { cells: ["National Youth Day", "12 January", "Swami Vivekananda's birthday"] },
          { cells: ["Parakram Diwas", "23 January", "Subhas Chandra Bose's birthday"] },
          { cells: ["National Girl Child Day", "24 January", "The rights of the girl child"] },
          { cells: ["National Sports Day", "29 August", "Dhyan Chand's birthday"] },
          { cells: ["Teachers' Day", "5 September", "Sarvepalli Radhakrishnan's birthday"] },
          { cells: ["Gandhi Jayanti", "2 October", "Gandhi's birthday (Shastri's too)"] },
          { cells: ["Rashtriya Ekta Diwas", "31 October", "Vallabhbhai Patel's birthday"] },
          { cells: ["Children's Day", "14 November", "Jawaharlal Nehru's birthday"] },
          { cells: ["National Consumer Day", "24 December", "Consumer Protection Act, 1986"] },
          { cells: ["Good Governance Day", "25 December", "Atal Bihari Vajpayee's birthday"] },
        ],
      },
      pyqExampleId: "b2fa764a-a4a3-41c7-9a06-b18d1540bbe3",
      selfCheckExample: {
        prompt: "Whose birthday, 23 January, is kept as Parakram Diwas?",
        steps: ["Parakram means valour, a fit word for the leader of the Azad Hind Fauj.", "The day is Subhas Chandra Bose's birthday."],
        answer: "Subhas Chandra Bose",
      },
      practiceSet: [
        { prompt: "Children's Day, 14 November, honours whose birthday?", answer: "Jawaharlal Nehru's" },
        { prompt: "Since which year has India kept National Youth Day?", answer: "1985" },
        { prompt: "National Sports Day, 29 August, honours which hockey player?", answer: "Dhyan Chand" },
        { prompt: "Which Prime Minister was born on the same date as Mahatma Gandhi?", answer: "Lal Bahadur Shastri" },
        { prompt: "On which date is National Girl Child Day kept?", answer: "24 January" },
      ],
      traps: [
        {
          title: "2 October has two birthdays",
          body: "**2 October** is **Gandhi's** birthday and also **Lal Bahadur Shastri's**. **Nehru's** is **14 November**, and **Patel's** is **31 October**.",
        },
        {
          title: "Girl Child Day and Consumer Day are both on the 24th",
          body: "**National Girl Child Day** is **24 January**; **National Consumer Day** is **24 December**. Neither is a birthday.",
        },
        {
          title: "Unity is Patel, not Nehru or Gandhi",
          body: "**Rashtriya Ekta Diwas** (National Unity Day), **31 October**, honours **Sardar Vallabhbhai Patel**, who joined the princely states to India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusfdda-world",
      name: "World and UN days",
      intuition:
        "World days carry no Indian person, so they are dates alone. Group them by month: April and May hold health days, June the environment and yoga, and late November to early December a run of rights and health days.",
      definition:
        "The facts:\n" +
        "- **World Health Day**, **7 April**, is the day the World Health Organization was founded (1948). **World Malaria Day** is **25 April** and **World Hypertension Day** **17 May**.\n" +
        "- **World Environment Day** is **5 June** and the **International Day of Yoga** **21 June**.\n" +
        "- **World Diabetes Day**, **14 November**, is the birthday of **Frederick Banting**, who helped discover insulin. **World Toilet Day**, **19 November**, draws attention to sanitation; it became an official UN day in 2013.\n" +
        "- The **International Day for the Elimination of Violence against Women**, **25 November**, opens the **16 Days of Activism against Gender-Based Violence**, which close on **Human Rights Day**, **10 December** (the Universal Declaration of Human Rights, 1948). **World AIDS Day**, **1 December**, falls inside those 16 days.",
      table: {
        columns: ["Day", "Date", "Cause or link"],
        rows: [
          { cells: ["World Health Day", "7 April", "Founding of the WHO, 1948"] },
          { cells: ["World Malaria Day", "25 April", "Fight against malaria"] },
          { cells: ["World Hypertension Day", "17 May", "High blood pressure"] },
          { cells: ["World Environment Day", "5 June", "The environment"] },
          { cells: ["International Day of Yoga", "21 June", "Yoga; first held in 2015"] },
          { cells: ["World Diabetes Day", "14 November", "Frederick Banting's birthday (insulin)"] },
          { cells: ["World Toilet Day", "19 November", "Sanitation; a UN day since 2013"] },
          { cells: ["International Day for the Elimination of Violence against Women", "25 November", "Opens the 16 Days of Activism"] },
          { cells: ["World AIDS Day", "1 December", "HIV and AIDS"] },
          { cells: ["Human Rights Day", "10 December", "Universal Declaration, 1948; closes the 16 Days"] },
        ],
      },
      pyqExampleId: "74eacbd1-c241-489b-bd09-c14a962f25c6",
      selfCheckExample: {
        prompt: "On which date is Human Rights Day observed?",
        steps: ["It marks the Universal Declaration of Human Rights of 1948.", "That was adopted on 10 December."],
        answer: "10 December",
      },
      practiceSet: [
        { prompt: "On which date is World Environment Day observed?", answer: "5 June" },
        { prompt: "Which world day falls on 7 April, the founding day of the WHO?", answer: "World Health Day" },
        { prompt: "On which date is World AIDS Day observed?", answer: "1 December" },
        { prompt: "On which date is World Malaria Day observed?", answer: "25 April" },
        { prompt: "On which date is World Hypertension Day observed?", answer: "17 May" },
      ],
      traps: [
        {
          title: "19 November, not 19 October",
          body: "**World Toilet Day** is **19 November**. Options often move the same number to the month before, so check the month as well as the day.",
        },
        {
          title: "The 16 Days run 25 November to 10 December",
          body: "The **16 Days of Activism against Gender-Based Violence** start on **25 November** and end on **Human Rights Day**, **10 December**. They are not 7, 10 or 30 days.",
        },
        {
          title: "14 November is two days at once",
          body: "**14 November** is **Children's Day** in India (Nehru's birthday) and **World Diabetes Day** worldwide (Banting's birthday). Read whether the stem asks a national or a world day.",
        },
      ],
    },
  ],
};
