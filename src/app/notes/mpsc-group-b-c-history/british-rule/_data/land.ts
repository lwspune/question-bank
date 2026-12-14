import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BR_LAND_NOTE: SubtopicNote = {
  subtopicName: "Land Revenue Systems and Famines",
  title: "Land Revenue Systems and Famines",
  oneLineDefinition:
    "The three British land revenue systems, who made each and where it applied, how the ryotwari settlement came to Maharashtra, and the famine commissions that led to the Famine Code.",
  whyItMatters:
    "Eleven questions in the bank. Most ask which system applied where, who gained from it, or who designed it, and MPSC adds a Maharashtra layer other exams skip: Elphinstone's settlement and Pringle's survey of the Deccan. Two recent questions ask about the Strachey Commission, so learn the famine commissions too.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbrla-systems",
      name: "Permanent settlement, ryotwari and mahalwari",
      intuition:
        "The question behind every system is: who pays the revenue to the government? A zamindar for a whole estate, the cultivator himself, or the village as a body. Answer that and the rest of the system follows.",
      definition:
        "- **Permanent settlement** (कायमधारा), **Lord Cornwallis, 1793**, in **Bengal, Bihar and Orissa**: the **zamindars** became owners of the land and paid a **fixed** revenue for ever. The zamindars gained most; the cultivators became tenants at their mercy.\n" +
        "- **Ryotwari** (रयतवारी पद्धत), **Thomas Munro** (with Alexander Read) in **Madras**, later in **Bombay**: the **cultivator (ryot)** dealt directly with the government, paid the revenue himself and was recognised as **owner** of his land. The rate was revised every few decades.\n" +
        "- **Mahalwari**, designed by **Holt Mackenzie (1822)** and revised under **Lord William Bentinck (1833)**, in the **North-Western Provinces** and Punjab: the **village (mahal)** as a whole paid the revenue.\n\n" +
        "In **Maharashtra**, after 1818 **Mountstuart Elphinstone** first kept the old village-wise collection, then the ryotwari system was brought in, partly to avoid the faults of the permanent settlement and to keep out landlordism. **R. K. Pringle** surveyed the Deccan in the 1820s using **Ricardo's theory of rent**; the survey failed and was redone by **Wingate and Goldsmid** from **Indapur** in the 1830s.",
      table: {
        columns: ["System", "Made by", "Region", "Who paid"],
        rows: [
          { cells: ["Permanent settlement", "Cornwallis, 1793", "Bengal, Bihar, Orissa", "Zamindar"], pyqExampleId: "9da49c75-403f-4d2e-b011-ba3ed73f9118" },
          { cells: ["Ryotwari", "Thomas Munro", "Madras, Bombay", "Cultivator"], pyqExampleId: "3da0a1bf-0ebb-4433-a690-27662931284a" },
          { cells: ["Mahalwari", "Holt Mackenzie; Bentinck", "North-Western Provinces, Punjab", "Village as a body"] },
        ],
      },
      pyqExampleId: "8bf0472b-e9c6-490f-b9ee-4e88fea6ed19",
      selfCheckExample: {
        prompt: "Under which land revenue system did the cultivator himself pay the government and become owner of his land, and in which two provinces did it apply?",
        steps: [
          "In the permanent settlement the zamindar paid; in the mahalwari system the village paid.",
          "In the ryotwari system the ryot paid directly and was treated as owner. It applied in Madras and Bombay.",
        ],
        answer: "The ryotwari system, in Madras and Bombay.",
      },
      practiceSet: [
        { prompt: "Which class gained most from the permanent settlement?", answer: "The zamindars" },
        { prompt: "Who designed the ryotwari system in Madras?", answer: "Thomas Munro (with Alexander Read)" },
        { prompt: "Under the mahalwari system, who paid the revenue?", answer: "The village as a body" },
        { prompt: "Whose theory of rent did Pringle use in his survey of the Deccan?", answer: "Ricardo's" },
      ],
      traps: [
        {
          title: "Permanent settlement was Bengal, not Bombay",
          body: "**Cornwallis** made the permanent settlement for **Bengal, Bihar and Orissa** in 1793. **Bombay and Madras** were ryotwari provinces.",
        },
        {
          title: "Ryotwari came to Maharashtra to keep landlords out",
          body: "The British chose **ryotwari** in Maharashtra to avoid the faults of the **permanent settlement** and to stop a class of **landlords** growing. It was not chosen to help farmers or merely to measure land.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbrla-famine",
      name: "Famine commissions and the Famine Code",
      intuition:
        "Each great famine produced a commission, and the commissions slowly built a system of relief. MPSC asks which commission led to the Famine Code, and what the Strachey Commission was about.",
      definition:
        "- **George Campbell Commission (1866)**: on the Orissa famine.\n" +
        "- **Richard Strachey Commission (1880)**: the first **Famine Commission**, under Lytton, on **famine and drought relief**. Its recommendations were turned into the **Famine Code (1883)** (दुष्काळ संहिता).\n" +
        "- **James Lyall Commission (1898)** and **Antony MacDonnell Commission (1901)**: on the famines of the 1890s.",
      table: {
        columns: ["Commission", "Year", "Result"],
        rows: [
          { cells: ["George Campbell", "1866", "Report on the Orissa famine"] },
          { cells: ["Richard Strachey", "1880", "Famine Code, 1883"], pyqExampleId: "9cad36f7-f09a-4e0a-9374-2d5337beb2b4" },
          { cells: ["James Lyall", "1898", "Report on the famine of 1896 to 1897"] },
          { cells: ["Antony MacDonnell", "1901", "Report on the famine of 1899 to 1900"] },
        ],
      },
      pyqExampleId: "2606d400-4cd5-490a-8c68-cbde3ef816fb",
      selfCheckExample: {
        prompt: "What was the Strachey Commission of 1880 about, and what did it lead to?",
        steps: [
          "The Strachey Commission was India's first Famine Commission, on famine and drought relief.",
          "Its recommendations were put together as the Famine Code of 1883.",
        ],
        answer: "Famine and drought relief; it led to the Famine Code of 1883.",
      },
      practiceSet: [
        { prompt: "On the recommendation of which commission was the Famine Code of 1883 prepared?", answer: "The Richard Strachey Commission (1880)" },
        { prompt: "Which commission of 1866 reported on the Orissa famine?", answer: "The George Campbell Commission" },
        { prompt: "In which year was the Antony MacDonnell famine commission set up?", answer: "1901" },
      ],
      traps: [
        {
          title: "Strachey, not Campbell, led to the Famine Code",
          body: "The **Famine Code (1883)** came from the **Strachey Commission (1880)**. Campbell's commission was on the Orissa famine of **1866**.",
        },
      ],
    },
  ],
};
