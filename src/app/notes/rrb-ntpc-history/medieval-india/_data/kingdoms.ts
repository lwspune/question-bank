import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HME_KINGDOMS_NOTE: SubtopicNote = {
  subtopicName: "Early Medieval Kingdoms",
  title: "Early Medieval Kingdoms",
  oneLineDefinition:
    "The regional kingdoms that rose after the Guptas: how their kings shared power with feudatories, the three-way fight for Kannauj, and the southern dynasties with their capitals.",
  whyItMatters:
    "This page holds 9 questions, five EASY and four MODERATE. Most of them name a dynasty and ask for its capital, its founder or its rival, so a clear map of who ruled where, and who served whom, settles nearly all of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmeki-feudal",
      name: "After the Guptas: hereditary kings and their samantas",
      intuition:
        "Once the Gupta empire broke up, no single emperor ran north India. Many smaller kingdoms took its place, each passed from father to son, and each king leaned on local chiefs who held land, kept troops and sent them when called.",
      definition:
        "The pattern from about the sixth century:\n" +
        "- **Smaller hereditary kingdoms** replaced one central empire: the Pushyabhutis of Thanesar (Harsha's family), the Maukharis of Kannauj and the Maitrakas of Valabhi in Gujarat are three of them.\n" +
        "- **Samantas** were feudatory chiefs. They governed their own lands, brought soldiers to the king and gave him presents. A strong samanta took a grand title such as **maha-samanta** or **maha-mandaleshvara**.\n" +
        "- In the Deccan the **Chalukyas** and the **Rashtrakutas** ruled the same way. The Rashtrakutas themselves began as Chalukya feudatories: their chief **Dantidurga** overthrew his Chalukya overlord in the mid-eighth century.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Hereditary rule", "The throne passed within one family, not by appointment"], pyqExampleId: "de3c1be1-c280-4c23-a015-b8d2bcb720a5" },
          { cells: ["Samanta", "A feudatory chief who held land, governed it and supplied troops"], pyqExampleId: "75344991-b465-4da3-9f79-e33bb23439e9" },
          { cells: ["Maha-samanta, maha-mandaleshvara", "Titles taken by a samanta who grew powerful"] },
          { cells: ["Dantidurga", "Rashtrakuta chief who overthrew the Chalukyas of Badami"] },
        ],
      },
      pyqExampleId: "de3c1be1-c280-4c23-a015-b8d2bcb720a5",
      selfCheckExample: {
        prompt: "A question says that power in the Rashtrakuta kingdom was held entirely by the king's council. Is that a fair description?",
        steps: [
          "Rashtrakuta kings ruled through feudatory chiefs who governed their own areas and supplied soldiers.",
          "So power was shared out, not held entirely at the centre.",
        ],
        answer: "No. The Rashtrakutas shared power with feudatory chiefs (samantas).",
      },
      practiceSet: [
        { prompt: "What were the feudatory chiefs of early medieval Indian kings called?", answer: "Samantas" },
        { prompt: "Which Rashtrakuta chief overthrew his Chalukya overlord in the eighth century?", answer: "Dantidurga" },
        { prompt: "Which title might a powerful samanta of the early medieval period take?", answer: "Maha-samanta (or maha-mandaleshvara)" },
      ],
      traps: [
        {
          title: "Early medieval rule was spread out, not centralised",
          body: "An option that speaks of one central bureaucracy, or a council that ran everything, describes nothing in this period. The correct answer points to **regional kingdoms** under **hereditary** kings who shared power with **feudatories**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmeki-tripartite",
      name: "Palas, Pratiharas and Rashtrakutas: the fight for Kannauj",
      intuition:
        "Kannauj on the Ganga was the prize city of north India. Three powers from three directions spent about two centuries fighting over it: the Palas from the east, the Gurjara-Pratiharas from the west and the Rashtrakutas from the Deccan.",
      definition:
        "The **Tripartite Struggle** (eighth to tenth century):\n" +
        "- **Palas** of Bengal and Bihar: **Gopala** founded the dynasty; **Dharmapala** founded the **Vikramashila** monastery-university (Bhagalpur, Bihar); **Devapala** was another strong king.\n" +
        "- **Gurjara-Pratiharas** of western India: **Nagabhata I** held back the Arab armies that came from Sind; **Nagabhata II** made Kannauj their capital; **Mihira Bhoja** was their greatest king.\n" +
        "- **Rashtrakutas** of the Deccan raided north several times but never held Kannauj for long. Their capital was **Manyakheta**.\n" +
        "- Of the three, the **Pratiharas** are the ones who ruled Kannauj.",
      table: {
        columns: ["Dynasty", "Region", "Kings to know"],
        rows: [
          { cells: ["Palas", "Bengal and Bihar", "Gopala (founder), Dharmapala (Vikramashila), Devapala"], pyqExampleId: "8c6f796c-f9b8-40f7-8d83-dda326d88000" },
          { cells: ["Gurjara-Pratiharas", "Western India, then Kannauj", "Nagabhata I (stopped the Arabs), Nagabhata II, Mihira Bhoja"], pyqExampleId: "33a032b3-7d10-476d-b5c1-9c87b255eee2" },
          { cells: ["Rashtrakutas", "Deccan, capital Manyakheta", "Dantidurga, Krishna I, Govinda III"] },
        ],
      },
      pyqExampleId: "d4a5fee9-8ab7-4bf0-be3c-d0ced69a122a",
      selfCheckExample: {
        prompt: "Name the three dynasties of the Tripartite Struggle and the city they fought over.",
        steps: ["The eastern power was the Palas.", "The western power was the Gurjara-Pratiharas.", "The Deccan power was the Rashtrakutas.", "The prize was Kannauj."],
        answer: "Palas, Gurjara-Pratiharas and Rashtrakutas, fighting over Kannauj.",
      },
      practiceSet: [
        { prompt: "Which Pala king founded the Vikramashila university?", answer: "Dharmapala" },
        { prompt: "Who founded the Pala dynasty?", answer: "Gopala" },
        { prompt: "Which Pratihara king is remembered for holding back the Arab armies from Sind?", answer: "Nagabhata I" },
        { prompt: "What was the capital of the Rashtrakutas?", answer: "Manyakheta" },
      ],
      traps: [
        {
          title: "Three powers fought for Kannauj, but only one ruled it",
          body: "The Palas and Rashtrakutas both won battles near Kannauj. The dynasty that actually **ruled from Kannauj** was the **Gurjara-Pratiharas**. The Cholas and Chalukyas had no part in this struggle.",
        },
        {
          title: "Dharmapala, not Gopala, founded Vikramashila",
          body: "**Gopala** started the Pala line. **Vikramashila** was the work of his son **Dharmapala**. Devapala and Mahipala are later Pala kings put in as wrong options.",
        },
        {
          title: "Nagabhata I fought the Arabs; Mihira Bhoja was the great later king",
          body: "Mihira Bhoja is the famous Pratihara, so students pick him for every Pratihara question. The king credited with stopping the **Arab** advance is the earlier **Nagabhata I**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmeki-south",
      name: "Pallavas, Chalukyas and Cholas in the south",
      intuition:
        "In the south each big dynasty had a capital you can tie it to, and the Cholas grew out of the Pallava kingdom before they replaced it. Chola inscriptions also tell us how land was given out, which gives a few words worth knowing.",
      definition:
        "The southern dynasties:\n" +
        "- **Pallavas**: capital **Kanchipuram**; **Mahendravarman I** and **Narasimhavarman I** (called Mamalla, after whom Mamallapuram is named).\n" +
        "- **Chalukyas of Badami**: capital **Vatapi**, the old name of **Badami**; **Pulakeshin II** defeated Harsha on the Narmada.\n" +
        "- **Pandyas**: capital **Madurai**.\n" +
        "- **Cholas**: **Vijayalaya**, a **feudatory of the Pallavas**, took **Thanjavur** from the Muttaraiyar chiefs in the mid-ninth century and began the Chola empire. **Rajaraja I** and his son **Rajendra I** made it the strongest power in the south.\n" +
        "- **Chola land words**: **brahmadeya** was land given to Brahmanas, and a Brahmana settlement on such tax-free land was an **agraharam**. Its assembly was the **sabha**; the assembly of an ordinary village was the **ur**. A **nadu** was a group of villages and a **valanadu** a larger division.",
      table: {
        columns: ["Dynasty or word", "Capital or meaning"],
        rows: [
          { cells: ["Pallavas", "Kanchipuram"], pyqExampleId: "60c7e6f0-b770-40f2-ada4-0c54048b1be9" },
          { cells: ["Chalukyas of Badami", "Vatapi (Badami)"] },
          { cells: ["Pandyas", "Madurai"] },
          { cells: ["Cholas", "Thanjavur, taken by Vijayalaya, a Pallava feudatory"], pyqExampleId: "935054dc-296e-4bd5-bad7-124d031b4420" },
          { cells: ["Agraharam", "Settlement of Brahmanas on tax-free gifted land"], pyqExampleId: "a72ada7e-6f90-4b9b-b447-05d5189c40d0" },
          { cells: ["Ur and sabha", "Assembly of a peasant village; assembly of a Brahmana village"] },
        ],
      },
      pyqExampleId: "935054dc-296e-4bd5-bad7-124d031b4420",
      selfCheckExample: {
        prompt: "Two of these four cities are the same place: Kanchipuram, Vatapi, Madurai, Badami. Which two, and which dynasty ruled from it?",
        steps: ["Kanchipuram was the Pallava capital and Madurai the Pandya capital.", "Vatapi is the old name of Badami, the capital of the Chalukyas."],
        answer: "Vatapi and Badami; it was the capital of the Chalukyas of Badami.",
      },
      practiceSet: [
        { prompt: "Which city was the capital of the Pallavas?", answer: "Kanchipuram" },
        { prompt: "Which city did Vijayalaya capture to found the Chola empire?", answer: "Thanjavur" },
        { prompt: "What was the capital of the Pandyas?", answer: "Madurai" },
        { prompt: "In Chola times, what was the assembly of a Brahmana village called?", answer: "The sabha" },
        { prompt: "Which Chalukya king defeated Harsha on the Narmada?", answer: "Pulakeshin II" },
      ],
      traps: [
        {
          title: "Vatapi and Badami are the Chalukya capital, not the Pallava one",
          body: "The **Pallavas** ruled from **Kanchipuram**. Vatapi and Badami are one place, the capital of their rivals the **Chalukyas**, and Madurai belonged to the **Pandyas**.",
        },
        {
          title: "Agraharam is the settlement; the sabha is its meeting",
          body: "The **agraharam** is the Brahmana village on gifted tax-free land. Its assembly is the **sabha** (mahasabha), and a **valanadu** is a unit of territory, not a kind of land grant.",
        },
      ],
    },
  ],
};
