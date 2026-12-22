import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HME_MUGHALS_NOTE: SubtopicNote = {
  subtopicName: "Mughal Empire and the Marathas",
  title: "Mughal Empire and the Marathas",
  oneLineDefinition:
    "The battles that made and unmade the Mughal empire, from Panipat in 1526 to Panipat in 1761, Akbar's mansabdari and Zabti systems, and how a Mughal province was run.",
  whyItMatters:
    "Ten questions in the bank: seven EASY and three MODERATE, six from the June shifts and four from the May shifts. Four ask about a battle, four about Akbar's ranks and revenue, and two about the officers of a province. A battle question is won by its year, so learn the battles as a time line with winner and loser.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmemu-battles",
      name: "The battles from Panipat to Panipat",
      intuition:
        "The Mughal story fits between three battles at the same town. Panipat in 1526 gave Babur Delhi, Panipat in 1556 gave it back to Akbar after the Sur interlude, and Panipat in 1761 broke the Marathas, who had by then taken the Mughals' place as the great power of India. " +
        "Every other battle on the paper slots in between them.",
      definition:
        "The time line:\n" +
        "- **1526, First Panipat**: **Babur** defeated **Ibrahim Lodi**, ending the Delhi Sultanate.\n" +
        "- **1527, Khanwa**: Babur defeated **Rana Sanga** of Mewar.\n" +
        "- **1539, Chausa** (near Buxar, Bihar): **Sher Shah Suri** (then Sher Khan) defeated **Humayun**.\n" +
        "- **1540, Kannauj (Bilgram)**: Sher Shah beat Humayun again and Humayun went into exile. He came back only in **1555**, after the Sur rulers weakened.\n" +
        "- **1556, Second Panipat**: Akbar's army, led by his regent **Bairam Khan**, defeated **Hemu**.\n" +
        "- **1576, Haldighati**: Akbar's army under **Man Singh** fought **Maharana Pratap**.\n" +
        "- **1658, Samugarh**: **Aurangzeb** defeated his brother **Dara Shikoh** in the war of succession.\n" +
        "- **1761, Third Panipat**: the **Marathas** under **Sadashivrao Bhau** were defeated by **Ahmad Shah Abdali** (Durrani) of Afghanistan and his allies.",
      table: {
        columns: ["Battle", "Year", "Winner", "Loser"],
        rows: [
          { cells: ["First Panipat", "1526", "Babur", "Ibrahim Lodi"] },
          { cells: ["Khanwa", "1527", "Babur", "Rana Sanga"], pyqExampleId: "c5b5c34a-21e6-42d2-9f46-f309d6556a45" },
          { cells: ["Chausa", "1539", "Sher Shah Suri", "Humayun"], pyqExampleId: "3d7fa077-d2f3-40d1-b4e7-15dd742da2dd" },
          { cells: ["Kannauj (Bilgram)", "1540", "Sher Shah Suri", "Humayun"] },
          { cells: ["Second Panipat", "1556", "Akbar's army under Bairam Khan", "Hemu"] },
          { cells: ["Samugarh", "1658", "Aurangzeb", "Dara Shikoh"] },
          { cells: ["Third Panipat", "1761", "Ahmad Shah Abdali", "The Marathas under Sadashivrao Bhau"], pyqExampleId: "486fc082-3237-4702-897a-78c34d2027e8" },
        ],
      },
      pyqExampleId: "d230e50e-50a1-43cb-8ee2-8dea852acff5",
      selfCheckExample: {
        prompt: "Which battle of 1540 sent Humayun into exile, and who won it?",
        steps: [
          "Sher Shah beat Humayun twice. The first time was at Chausa in 1539.",
          "The second, in 1540, was at Kannauj (also called Bilgram), after which Humayun left India.",
        ],
        answer: "The Battle of Kannauj (Bilgram), won by Sher Shah Suri.",
      },
      practiceSet: [
        { prompt: "Whom did Akbar's army defeat at the Second Battle of Panipat in 1556?", answer: "Hemu" },
        { prompt: "At which battle of 1658 did Aurangzeb defeat Dara Shikoh?", answer: "Samugarh" },
        { prompt: "Who led the Maratha army at the Third Battle of Panipat?", answer: "Sadashivrao Bhau" },
        { prompt: "Who led Akbar's army against Maharana Pratap at Haldighati in 1576?", answer: "Man Singh" },
        { prompt: "In which year did Humayun win back his throne after his exile?", answer: "1555" },
      ],
      traps: [
        {
          title: "Three Panipats, three centuries",
          body: "**1526**: Babur beat Ibrahim Lodi. **1556**: Akbar's army beat Hemu. **1761**: Abdali beat the Marathas. Match the year to the armies before you look at the options.",
        },
        {
          title: "Chausa comes before Kannauj",
          body: "Sher Shah won at **Chausa in 1539** and at **Kannauj in 1540**. Both were against **Humayun**, never against Babur or Akbar.",
        },
        {
          title: "Bairam Khan was on Akbar's side",
          body: "**Bairam Khan** was Akbar's regent and led his army in 1556. He was never Babur's enemy at Khanwa, where the foe was **Rana Sanga**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmemu-akbar",
      name: "Akbar's mansabdari and Zabti systems",
      intuition:
        "Akbar ran two separate machines. The mansabdari system ranked the men who served him, as soldiers and officials. The Zabti system worked out how much revenue each piece of land owed. " +
        "Most questions are won by keeping the two apart: ranks are about men and horses, Zabti is about land and crops.",
      definition:
        "The two systems:\n" +
        "- **Mansabdari**: every officer held a **mansab** (rank) with two numbers. **Zat** fixed his personal rank and pay; **sawar** fixed how many **cavalrymen** he had to keep. So it was mainly a system of **military administration**, which also ran the civil service. A mansabdar was paid in cash or by a **jagir** (an assignment of land revenue). The ranks carried a **centralised bureaucracy** across the empire.\n" +
        "- **Zabti**: worked out by Akbar's revenue minister **Raja Todar Mal**. The land was **measured**, and the revenue was fixed from the **average yield and prices** of the previous **ten years**. This ten-year version, from **1580**, is the **Dahsala** system.\n" +
        "- **Land by how often it was farmed**: **polaj** every year, **parauti** left fallow now and then, **chachar** fallow three or four years, **banjar** five years or more.\n" +
        "- **Not Mughal**: the **Ryotwari** system came under the British, from **Thomas Munro** in Madras.",
      table: {
        columns: ["Term", "Meaning", "Linked with"],
        rows: [
          { cells: ["Mansab", "Rank of an officer", "Akbar"], pyqExampleId: "8485dd00-0aea-4a98-96d6-a861a97782a8" },
          { cells: ["Zat", "Personal rank and pay", "Mansabdari"] },
          { cells: ["Sawar", "Number of horsemen to keep", "Mansabdari"] },
          { cells: ["Jagir", "Land revenue assigned as pay", "Mansabdars"] },
          { cells: ["Zabti", "Revenue fixed by measuring land", "Akbar and Todar Mal"], pyqExampleId: "e6f369be-4c50-4f41-9203-18af0f1cd1f9" },
          { cells: ["Dahsala", "Ten-year average of yield and prices, 1580", "Todar Mal"] },
          { cells: ["Ryotwari", "Revenue settled with each farmer", "Thomas Munro, British rule"] },
        ],
      },
      pyqExampleId: "67eaa102-ef7a-40d7-abc2-689bcfa7237e",
      selfCheckExample: {
        prompt: "An officer of Akbar holds the rank 1,000 zat and 500 sawar. What does each number tell you?",
        steps: [
          "Zat is the personal rank, which fixed his status and his pay.",
          "Sawar is the number of cavalrymen he had to keep, here 500.",
        ],
        answer: "1,000 is his personal rank and pay grade; 500 is the horsemen he must maintain.",
      },
      practiceSet: [
        { prompt: "Under the mansabdari system, what did the zat rank fix?", answer: "The officer's personal rank and pay" },
        { prompt: "From which year did the Dahsala system fix revenue on a ten-year average?", answer: "1580" },
        { prompt: "What was land farmed every year called under Akbar?", answer: "Polaj" },
        { prompt: "What was a jagir?", answer: "An assignment of land revenue given to a mansabdar in place of cash pay" },
        { prompt: "Who brought in the Ryotwari system?", answer: "Thomas Munro, under British rule" },
      ],
      traps: [
        {
          title: "Mansabdari is about ranks, not revenue",
          body: "The mansabdari system ranked **officers and their troops**; it was mainly **military administration**. Revenue was assessed separately, under **Zabti**. An option of land revenue collection for mansabdari is wrong.",
        },
        {
          title: "Zabti is Akbar's, Ryotwari is British",
          body: "**Zabti** belongs to **Akbar** and **Todar Mal**. **Ryotwari** came with **Thomas Munro** under the British. Aurangzeb, Babur and Humayun did not bring in Zabti.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmemu-suba",
      name: "How a Mughal province was run",
      intuition:
        "The emperor split his empire into provinces called subas and did not trust any one man with a whole province. So each suba had two heads side by side: a governor for order and a diwan for money, each answering to the centre. " +
        "Below the suba came the sarkar, the pargana and the village.",
      definition:
        "From the suba down:\n" +
        "- **Suba (province)**: the **subedar** (also sipahsalar or nazim), appointed by the **emperor**, ran general administration and **law and order**. The provincial **diwan** headed the **revenue** department and kept a check on the subedar.\n" +
        "- Other provincial officers: the **bakhshi** (army pay), the **sadr** (religious grants), the **qazi** (justice), the **waqia-navis** (news writer) and the **daroga-i-dak** (the postal and news network).\n" +
        "- **Sarkar (district)**: the **faujdar** kept order, and the **amalguzar** collected revenue.\n" +
        "- **Pargana**: the **shiqdar** and the **amil**.\n" +
        "- **Town**: the **kotwal**, in charge of police and markets.",
      table: {
        columns: ["Officer", "Level", "Job"],
        rows: [
          { cells: ["Subedar", "Suba", "Head of the province; law and order"] },
          { cells: ["Diwan", "Suba", "Head of revenue and finance"] },
          { cells: ["Daroga-i-dak", "Suba", "Post and communication"], pyqExampleId: "89490364-3859-4533-a6a7-e42d261e07a0" },
          { cells: ["Waqia-navis", "Suba", "Reported news to the court"] },
          { cells: ["Faujdar", "Sarkar", "Law and order in the district"] },
          { cells: ["Amalguzar", "Sarkar", "Revenue collection"] },
          { cells: ["Kotwal", "Town", "Police and markets"] },
        ],
      },
      pyqExampleId: "71131dbd-3c1f-4c7d-b79d-f73c5ec743eb",
      selfCheckExample: {
        prompt: "In a Mughal sarkar, which officer kept law and order, and which collected the revenue?",
        steps: [
          "The sarkar sits one level below the suba and had its own pair of officers.",
          "The faujdar handled law and order; the amalguzar collected the revenue.",
        ],
        answer: "The faujdar kept order; the amalguzar collected the revenue.",
      },
      practiceSet: [
        { prompt: "Which Mughal officer was in charge of police and markets in a town?", answer: "The kotwal" },
        { prompt: "Which Mughal provincial officer sent news reports to the court?", answer: "The waqia-navis" },
        { prompt: "What was a Mughal province called?", answer: "A suba" },
        { prompt: "Which Mughal provincial officer looked after justice?", answer: "The qazi" },
      ],
      traps: [
        {
          title: "Subedar for order, diwan for money",
          body: "The **subedar** ran the province and kept order; the **diwan** headed **revenue**. Both are correct roles, so a two-statement question that gives each its own job has both statements true.",
        },
        {
          title: "Judge each statement alone",
          body: "In a Statement I and Statement II question, test each statement against the table before you read the options. Deciding one and guessing the other is how a third of a mark is lost.",
        },
      ],
    },
  ],
};
