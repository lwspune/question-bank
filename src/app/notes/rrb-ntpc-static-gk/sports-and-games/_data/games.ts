import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_SSP_GAMES_NOTE: SubtopicNote = {
  subtopicName: "Sports Firsts, Trophies and Rules",
  title: "Sports Firsts, Trophies and Rules",
  oneLineDefinition:
    "India's Olympic firsts, the nicknames of famous players, the years and cities of the National Games and the domestic cricket trophies, and the ways a basketball team defends.",
  whyItMatters:
    "This page holds 6 questions: five EASY and one HARD. Three are about players (two Olympic firsts and one nickname), two ask when or where an event was first held, and one asks for a basketball defence. The HARD one is the city of the first National Games after independence, where Delhi is the tempting wrong option.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbsspga-olympic",
      name: "India's Olympic firsts",
      intuition:
        "Olympic first questions turn on one exact claim: the first medal in a sport, the first by a woman, the first silver or the first gold. Fix the sport and the Games for each name, and the near-miss options fall away.",
      definition:
        "What to know:\n" +
        "- **K. D. Jadhav** (wrestling, bronze, Helsinki 1952) won independent India's first individual Olympic medal.\n" +
        "- **Karnam Malleswari** (weightlifting, bronze, Sydney 2000) was the first Indian woman to win an Olympic medal.\n" +
        "- **Rajyavardhan Singh Rathore** (shooting, double trap, Athens 2004) won India's first individual Olympic **silver**; **Abhinav Bindra** (10 m air rifle, Beijing 2008) won the first individual **gold**.\n" +
        "- **Saina Nehwal** (women's singles, bronze, London 2012) won India's first Olympic medal in **badminton**. **P. V. Sindhu** came next, with silver at Rio 2016.\n" +
        "- **Neeraj Chopra** (javelin, gold, Tokyo 2020) won India's first Olympic gold in athletics.\n\n" +
        "**Speed move:** match the sport first. A tennis player or a sprinter cannot be the answer to a badminton or shooting question, so two options usually go before you need the year.",
      table: {
        columns: ["Athlete", "Sport", "Medal and Games", "The first"],
        rows: [
          { cells: ["K. D. Jadhav", "Wrestling", "Bronze, Helsinki 1952", "Independent India's first individual medal"] },
          { cells: ["Leander Paes", "Tennis", "Bronze, Atlanta 1996", "India's first Olympic tennis medal"] },
          { cells: ["Karnam Malleswari", "Weightlifting", "Bronze, Sydney 2000", "First Indian woman with an Olympic medal"] },
          { cells: ["Rajyavardhan Singh Rathore", "Shooting (double trap)", "Silver, Athens 2004", "First individual Olympic silver"], pyqExampleId: "2d02603f-0a32-475b-a37d-805f008587af" },
          { cells: ["Abhinav Bindra", "Shooting (10 m air rifle)", "Gold, Beijing 2008", "First individual Olympic gold"] },
          { cells: ["Saina Nehwal", "Badminton", "Bronze, London 2012", "India's first Olympic badminton medal"], pyqExampleId: "0b867abe-4acf-4af0-a46d-68002adf7a38" },
          { cells: ["P. V. Sindhu", "Badminton", "Silver, Rio 2016", "First Indian woman with an Olympic silver"] },
          { cells: ["Neeraj Chopra", "Athletics (javelin)", "Gold, Tokyo 2020", "India's first Olympic gold in athletics"] },
        ],
      },
      pyqExampleId: "0b867abe-4acf-4af0-a46d-68002adf7a38",
      selfCheckExample: {
        prompt: "Who was the first Indian woman to win an Olympic medal, and in which sport?",
        steps: [
          "The first medal by an Indian woman came at the Sydney Games of 2000.",
          "It was a bronze in weightlifting, won by Karnam Malleswari.",
        ],
        answer: "Karnam Malleswari, in weightlifting.",
      },
      practiceSet: [
        { prompt: "Which Indian won the first individual Olympic gold medal for India?", answer: "Abhinav Bindra (10 m air rifle, Beijing 2008)" },
        { prompt: "In which sport did K. D. Jadhav win a bronze medal at the 1952 Helsinki Olympics?", answer: "Wrestling" },
        { prompt: "At which Olympics did Leander Paes win his bronze medal in tennis?", answer: "Atlanta 1996" },
        { prompt: "Neeraj Chopra won India's first Olympic gold in athletics in which event?", answer: "Javelin throw" },
      ],
      traps: [
        {
          title: "Rathore's silver came before Bindra's gold",
          body: "Rajyavardhan Singh Rathore won **silver** at **Athens 2004**; Abhinav Bindra won **gold** at **Beijing 2008**. Both are shooters, so do not swap the medal or the Games.",
        },
        {
          title: "Saina was first, Sindhu went higher",
          body: "P. V. Sindhu's silver at Rio 2016 is a better medal, but it came four years later. The **first** Indian Olympic medal in badminton is **Saina Nehwal's** bronze at London 2012.",
        },
        {
          title: "P. T. Usha did not win an Olympic medal",
          body: "P. T. Usha finished **fourth** in the 400 m hurdles at Los Angeles 1984. The first Olympic medal by an Indian woman is **Karnam Malleswari's** bronze in weightlifting at Sydney 2000.",
        },
        {
          title: "The Olympic tennis medal is Leander Paes's",
          body: "Sania Mirza is India's best-known woman tennis player, but she has no Olympic medal. India's Olympic tennis medal is **Leander Paes's** bronze in men's singles at Atlanta 1996.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbsspga-nicknames",
      name: "Nicknames of famous players",
      intuition:
        "Many sports nicknames carry a place: the player's home town or state. Read the place in the nickname and the player usually follows.",
      definition:
        "What to know:\n" +
        "- **Payyoli Express** and **Golden Girl**: the sprinter **P. T. Usha**, from Payyoli in Kerala.\n" +
        "- **Dhing Express**: the sprinter **Hima Das**, from Dhing in Assam.\n" +
        "- **Rawalpindi Express**: the Pakistani fast bowler **Shoaib Akhtar**.\n" +
        "- **Haryana Hurricane**: the cricketer **Kapil Dev**.\n" +
        "- **Flying Sikh**: the 400 m runner **Milkha Singh**.\n" +
        "- **The Wizard** (of hockey): **Dhyan Chand**.\n\n" +
        "**Speed move:** the word Express alone does not settle the answer. The town before it does: Payyoli is in Kerala, Dhing in Assam, Rawalpindi in Pakistan.",
      table: {
        columns: ["Nickname", "Player", "Sport"],
        rows: [
          { cells: ["Payyoli Express, Golden Girl", "P. T. Usha", "Athletics (sprints and hurdles)"], pyqExampleId: "3b22a930-f6d2-45e5-8adb-4830cc680956" },
          { cells: ["Dhing Express", "Hima Das", "Athletics (sprints)"] },
          { cells: ["Rawalpindi Express", "Shoaib Akhtar", "Cricket (Pakistan)"] },
          { cells: ["Haryana Hurricane", "Kapil Dev", "Cricket"] },
          { cells: ["Flying Sikh", "Milkha Singh", "Athletics (400 m)"] },
          { cells: ["The Wizard", "Dhyan Chand", "Hockey"] },
          { cells: ["Master Blaster", "Sachin Tendulkar", "Cricket"] },
        ],
      },
      pyqExampleId: "3b22a930-f6d2-45e5-8adb-4830cc680956",
      selfCheckExample: {
        prompt: "Which Indian sprinter from Assam is known as the Dhing Express?",
        steps: [
          "Dhing is a village in the Nagaon district of Assam.",
          "The sprinter from Dhing is Hima Das.",
        ],
        answer: "Hima Das.",
      },
      practiceSet: [
        { prompt: "Which cricketer is known as the Haryana Hurricane?", answer: "Kapil Dev" },
        { prompt: "Who was called the Flying Sikh?", answer: "Milkha Singh" },
        { prompt: "Which hockey player is called The Wizard?", answer: "Dhyan Chand" },
        { prompt: "Which Pakistani fast bowler is called the Rawalpindi Express?", answer: "Shoaib Akhtar" },
      ],
      traps: [
        {
          title: "Two Expresses from India, one from Pakistan",
          body: "**Payyoli Express** is P. T. Usha and **Dhing Express** is Hima Das, both sprinters. **Rawalpindi Express** is the cricketer Shoaib Akhtar. Match the town, not the word Express.",
        },
        {
          title: "The Flying Sikh has no Olympic medal",
          body: "Milkha Singh, the **Flying Sikh**, came **fourth** in the 400 m at Rome 1960. An option calling him an Olympic medallist is false.",
        },
        {
          title: "Master Blaster is Tendulkar alone",
          body: "**Little Master** has been used for both Sunil Gavaskar and Sachin Tendulkar, so it is a weak clue. **Master Blaster** points only to **Sachin Tendulkar**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbsspga-events",
      name: "National Games and cricket trophies",
      intuition:
        "These questions ask when an event began or where it was held. The two that RRB asked are both milestones: the first National Games after independence, and the first season of India's first-class cricket championship.",
      definition:
        "What to know:\n" +
        "- The **National Games** began in **1924** at **Lahore**, as the Indian Olympic Games.\n" +
        "- The first National Games after independence were held in **1948** at **Lucknow**. In **1985**, **New Delhi** held the first National Games in the Olympic style.\n" +
        "- The **Ranji Trophy**, India's first-class domestic cricket championship, began in the **1934-35** season and is named after **K. S. Ranjitsinhji**. **Bombay** won the first final.\n" +
        "- The **Duleep Trophy** (from **1961-62**) is named after **K. S. Duleepsinhji**, Ranjitsinhji's nephew.\n" +
        "- The **Irani Cup** (from **1959-60**) is played between the Ranji Trophy champion and a Rest of India team.\n\n" +
        "**Speed move:** the Ranji Trophy is older than independence, so a season from 1947 onwards cannot be its first.",
      table: {
        columns: ["Event or trophy", "First held", "Fact to remember"],
        rows: [
          { cells: ["National Games", "1924", "Lahore, as the Indian Olympic Games"] },
          { cells: ["National Games after independence", "1948", "Lucknow"], pyqExampleId: "b6a488f9-61f8-4045-8de3-2ad6e7d97a79" },
          { cells: ["National Games in the Olympic style", "1985", "New Delhi"] },
          { cells: ["Ranji Trophy", "1934-35", "Named after K. S. Ranjitsinhji; Bombay won the first final"], pyqExampleId: "c10b0c34-6cb6-4bc4-a513-1d28e2df6673" },
          { cells: ["Irani Cup", "1959-60", "Ranji Trophy champion against Rest of India"] },
          { cells: ["Duleep Trophy", "1961-62", "Named after K. S. Duleepsinhji"] },
        ],
      },
      pyqExampleId: "c10b0c34-6cb6-4bc4-a513-1d28e2df6673",
      selfCheckExample: {
        prompt: "In which year and city were the first National Games held in the Olympic style?",
        steps: [
          "The editions held before 1985 were not run in the Olympic style.",
          "The 1985 edition, held in New Delhi, was the first run like the Olympics.",
        ],
        answer: "1985, in New Delhi.",
      },
      practiceSet: [
        { prompt: "The Duleep Trophy in cricket is named after whom?", answer: "K. S. Duleepsinhji" },
        { prompt: "In which city were the first National Games held, in 1924?", answer: "Lahore" },
        { prompt: "Which team won the first Ranji Trophy final?", answer: "Bombay" },
        { prompt: "The Irani Cup is played between the Ranji Trophy champion and which team?", answer: "A Rest of India team" },
      ],
      traps: [
        {
          title: "1948 is Lucknow, not Delhi",
          body: "The first National Games after independence were at **Lucknow** in 1948. **New Delhi's** famous edition came in **1985**, the first in the Olympic style.",
        },
        {
          title: "Ranji Trophy is pre-independence",
          body: "The Ranji Trophy began in **1934-35**. A season like 1947-48 or 1950-51 sounds right for an Indian championship, but the trophy was already more than ten years old by then.",
        },
        {
          title: "Uncle and nephew, two trophies",
          body: "The **Ranji Trophy** honours **Ranjitsinhji**; the **Duleep Trophy** honours his nephew **Duleepsinhji**. The names are close, so do not swap them.",
        },
        {
          title: "The first National Games were not in present-day India",
          body: "The National Games began at **Lahore** in 1924, now in Pakistan. An option naming an Indian city for the very first Games is the trap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbsspga-basketball",
      name: "Basketball defences and rules",
      intuition:
        "A basketball defence answers one question: does each defender guard a person or a part of the court? Settle that and the term follows.",
      definition:
        "What to know:\n" +
        "- **Man-to-man defence:** each defender marks one opponent, usually matched by size and ability.\n" +
        "- **Zone defence:** each defender guards an area of the court, whoever comes into it.\n" +
        "- **Combination defence:** part zone and part man-to-man, as in the **box-and-one**, where four defenders hold a zone and one marks the best shooter.\n" +
        "- **Full-court press:** the defence pressures the ball over the whole court, from the pass in onwards.\n" +
        "- Each team has **5 players** on court, the ring is **3.05 m** (10 feet) high, and a team has **24 seconds** to shoot.\n\n" +
        "**Speed move:** if the stem says each defender is given a player, the answer is man-to-man; if it says an area, it is zone.",
      table: {
        columns: ["Term or rule", "What it means"],
        rows: [
          { cells: ["Man-to-man defence", "Each defender marks one opponent"], pyqExampleId: "cf54bace-01d0-4676-8931-93620e5c11de" },
          { cells: ["Zone defence", "Each defender guards an area of the court"] },
          { cells: ["Combination defence (box-and-one)", "Four defenders in a zone, one marking a single player"] },
          { cells: ["Full-court press", "Pressure on the ball over the whole court"] },
          { cells: ["Players on court", "5 a side"] },
          { cells: ["Height of the ring", "3.05 m (10 feet)"] },
          { cells: ["Shot clock", "24 seconds to take a shot"] },
        ],
      },
      pyqExampleId: "cf54bace-01d0-4676-8931-93620e5c11de",
      selfCheckExample: {
        prompt: "In basketball, what is a defence called in which each defender guards an area of the court rather than a player?",
        steps: [
          "Guarding a person is man-to-man defence.",
          "Guarding an area of the court is zone defence.",
        ],
        answer: "Zone defence.",
      },
      practiceSet: [
        { prompt: "How many seconds does a basketball team have to take a shot?", answer: "24 seconds" },
        { prompt: "How high is a basketball ring above the floor?", answer: "3.05 m (10 feet)" },
        { prompt: "How many players does each basketball team have on court?", answer: "5" },
        { prompt: "In a box-and-one defence, how many defenders hold the zone?", answer: "Four" },
      ],
      traps: [
        {
          title: "A person or an area",
          body: "**Man-to-man** marks a **player**; **zone** marks an **area**. A stem about matching defenders to opponents by size points to man-to-man, never zone.",
        },
        {
          title: "A press is about where, not whom",
          body: "A **full-court press** says how far up the court the defence attacks the ball. It does not, by itself, say who marks whom, so it is not the answer when the stem describes one defender per opponent.",
        },
      ],
    },
  ],
};
