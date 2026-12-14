import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_MH_REVOLT_NOTE: SubtopicNote = {
  subtopicName: "The Revolt of 1857 in Maharashtra",
  title: "The Revolt of 1857 in Maharashtra",
  oneLineDefinition:
    "How the revolt of 1857 reached Maharashtra: the Kolhapur rising, the Satara plot, the southern Maratha states, the Koli and Bhil risings, and Bombay.",
  whyItMatters:
    "Eleven questions in the bank, and eight of them are statement sets or matches, so each centre has to be known with its leader. Learn the centres as pairs: Kolhapur and Chimasaheb, Nargund and Bhave, Peth and Bhagwantrao.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgmhrv-kolhapur",
      name: "Kolhapur and Satara",
      intuition:
        "In Maharashtra the revolt (1857 चा उठाव) began among the soldiers at Kolhapur and in a plot to restore the Satara throne.",
      definition:
        "- On **31 July 1857** soldiers of the **27th Native Infantry** rose at **Kolhapur**, led by **Ramji Shirsat**; they plundered the treasury.\n" +
        "- **Chimasaheb**, of the Kolhapur royal family, joined the revolt.\n" +
        "- At **Satara**, **Rango Bapuji Gupte** organised a plot for the line of the deposed **Chhatrapati Pratapsinh**. The British hanged several of the plotters, among them **Inayatullah Khan**, **Vilayat Khan**, **Nawab Kadar Khan**, **Deedar Khan** and a landlord named **Bapurao**. Rango Bapuji himself **escaped** and was never hanged.",
      table: {
        columns: ["Centre", "Leader", "Detail"],
        rows: [
          { cells: ["Kolhapur, 31 July 1857", "Ramji Shirsat", "27th Native Infantry"], pyqExampleId: "bb605e89-9288-4c38-819e-25d561878a92" },
          { cells: ["Kolhapur", "Chimasaheb", "Royal family joined the revolt"], pyqExampleId: "29d28e89-572e-45d7-b5e2-18d7bb2ac095" },
          { cells: ["Satara", "Rango Bapuji Gupte", "Plot for Pratapsinh's line; plotters hanged"], pyqExampleId: "344cac71-8bd4-4be7-bc55-bc4df526194d" },
        ],
      },
      pyqExampleId: "bb605e89-9288-4c38-819e-25d561878a92",
      selfCheckExample: {
        prompt: "Which regiment rose at Kolhapur on 31 July 1857, and under whom?",
        steps: [
          "The soldiers at Kolhapur belonged to the 27th Native Infantry.",
          "They rose under Ramji Shirsat.",
        ],
        answer: "The 27th Native Infantry, under Ramji Shirsat.",
      },
      practiceSet: [
        { prompt: "Which member of the Kolhapur royal family joined the revolt?", answer: "Chimasaheb" },
        { prompt: "Who organised the 1857 plot at Satara?", answer: "Rango Bapuji Gupte" },
        { prompt: "Was Rango Bapuji Gupte hanged by the British?", answer: "No: he escaped" },
      ],
      traps: [
        {
          title: "The 27th, not the 21st or 28th",
          body: "The Kolhapur rising was of the **27th Native Infantry**. A statement naming the **21st and 28th regiments** is false.",
        },
        {
          title: "Rango Bapuji, not Rangrao Page",
          body: "The man who worked to restore **Pratapsinh's** Satara line was **Rango Bapuji Gupte**. A statement giving this to **Rangrao Page** is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhrv-south",
      name: "Nargund, Jamkhandi and the southern states",
      intuition:
        "The small states of the southern Maratha country and the Deccan had their own risings, each led by its chief.",
      definition:
        "- **Nargund**: **Bhaskarrao Bhave**, called **Babasaheb**, rose in **May 1858** after the British refused to recognise his adopted son.\n" +
        "- **Jamkhandi**: **Appasaheb (Ramchandrarao) Patwardhan**.\n" +
        "- **Shorapur**: **Raja Venkatappa Naik**.\n" +
        "- **Aurangabad**: **Phida Ali**.",
      table: {
        columns: ["Centre", "Leader"],
        rows: [
          { cells: ["Nargund", "Babasaheb (Bhaskarrao) Bhave"], pyqExampleId: "6d8191dc-2c37-49cd-b6d0-74d8641db170" },
          { cells: ["Jamkhandi", "Appasaheb (Ramchandrarao) Patwardhan"] },
          { cells: ["Shorapur", "Raja Venkatappa Naik"] },
          { cells: ["Aurangabad", "Phida Ali"] },
        ],
      },
      pyqExampleId: "29d28e89-572e-45d7-b5e2-18d7bb2ac095",
      selfCheckExample: {
        prompt: "Who led the revolt at Nargund, and why did he rise?",
        steps: [
          "Nargund's chief was Bhaskarrao Bhave, called Babasaheb.",
          "The British refused to recognise his adopted son, and he rose in May 1858.",
        ],
        answer: "Babasaheb Bhave, after his adopted son was not recognised.",
      },
      practiceSet: [
        { prompt: "Who led the revolt at Jamkhandi?", answer: "Appasaheb (Ramchandrarao) Patwardhan" },
        { prompt: "Who led the revolt at Aurangabad?", answer: "Phida Ali" },
        { prompt: "Who led the revolt at Shorapur?", answer: "Raja Venkatappa Naik" },
      ],
      traps: [
        {
          title: "Patwardhan is Jamkhandi, Bhave is Nargund",
          body: "The matches swap these two. **Jamkhandi** belongs to **Patwardhan**, **Nargund** to **Bhave**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhrv-koli",
      name: "Koli and Bhil risings, and Bombay",
      intuition:
        "In the hills of Nashik and Khandesh the Kolis and Bhils fought the British; in Bombay the police chief hunted down anyone who joined the revolt.",
      definition:
        "- The **Kolis** of **Nashik** district rose at **Peth**, **Surgana** and **Harsul**.\n" +
        "- **Bhagwantrao**, the Koli ruler of **Peth**, was **hanged on 20 May 1857** on suspicion of helping the rebels.\n" +
        "- **Captain Henry** was killed fighting the **Bhils** at **Nandur Shingote**; the Bhils were **defeated at Amba Pani** on **11 April 1858**.\n" +
        "- In **Bombay**, police chief **Charles Forjett** set up a **gallows** for those who acted against British rule.",
      table: {
        columns: ["Event", "Place", "Detail"],
        rows: [
          { cells: ["Koli rising", "Peth, Surgana, Harsul (Nashik)", "Kolis rose"], pyqExampleId: "2ef90ce7-b315-436d-9754-8ad33dc10bf0" },
          { cells: ["Ruler hanged, 20 May 1857", "Peth", "Bhagwantrao"], pyqExampleId: "5bfd767c-b128-49e2-87a7-8a5d90196609" },
          { cells: ["Captain Henry killed", "Nandur Shingote", "Fighting the Bhils"], pyqExampleId: "6090ce0d-9354-4e72-a520-2595d08cc42c" },
          { cells: ["Gallows in Bombay", "Bombay", "Charles Forjett"], pyqExampleId: "54562e5e-7793-471c-8c99-2ecc2e469f18" },
        ],
      },
      pyqExampleId: "5bfd767c-b128-49e2-87a7-8a5d90196609",
      selfCheckExample: {
        prompt: "Which Bombay police chief set up a gallows during the revolt of 1857?",
        steps: [
          "Bombay's police were headed from 1855 to 1863 by Charles Forjett.",
          "He set up a gallows for those who acted against British rule.",
        ],
        answer: "Charles Forjett.",
      },
      practiceSet: [
        { prompt: "Of which estate was Bhagwantrao, hanged in 1857, the ruler?", answer: "Peth" },
        { prompt: "Where was Captain Henry killed fighting the Bhils?", answer: "Nandur Shingote" },
        { prompt: "Name the three places in Nashik district where the Kolis rose.", answer: "Peth, Surgana and Harsul" },
      ],
      traps: [
        {
          title: "Peth was Bhagwantrao's kingdom",
          body: "**Nandur Shingote** is where **Captain Henry** died, and **Harsul** was a Koli centre. Bhagwantrao's own estate was **Peth**.",
        },
      ],
    },
  ],
};
