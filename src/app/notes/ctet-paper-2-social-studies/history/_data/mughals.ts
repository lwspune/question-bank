import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_MUGHALS_NOTE: SubtopicNote = {
  subtopicName: "Creation of an Empire: The Mughals",
  title: "Creation of an Empire: The Mughals",
  oneLineDefinition:
    "The Mughals held a huge empire together by ranking their nobles as mansabdars paid through jagirs, by winning over chiefs such as the Rajputs, and by Todar Mal's zabt, a careful cash assessment of each crop.",
  whyItMatters:
    "4 questions: two from the July 2024 paper and two from 15 December 2024. The papers ask what the word mansabdar means and what the mansabdari system fixed, which chiefs got watan jagirs, and the name of the revenue system Todar Mal introduced, with its own schedule of rates for each crop.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhimu-mansab",
      name: "Mansabdars, jagirs and the Rajputs",
      intuition:
        "Every noble had a number. The number told him how important he was, how much he was paid and how many horsemen he had to bring to war.",
      definition:
        "- A **mansabdar** was an individual who held a **mansab**, meaning a **position or rank**. The **mansabdari** system was a **grading system** the Mughals used to fix **rank, salary and military responsibilities**.\n" +
        "- Rank and salary were set by a number called **zat**: the higher the zat, the more prestigious the noble and the larger his salary. The **sawar** rank showed the number of **cavalrymen** he had to maintain.\n" +
        "- Mansabdars were paid through revenue assignments called **jagirs**, somewhat like the iqtas of the Sultans. Most mansabdars did not live in or administer their jagirs; they had only the **right to the revenue**, which their servants collected.\n" +
        "- Many **Rajput** chiefs married their daughters into Mughal families and received high positions. The **Sisodiya Rajputs** of Mewar refused to accept Mughal authority for a long time. Once defeated, they were treated **honourably** and given their own lands (**watan**) back as assignments: **watan jagir**.\n" +
        "- **Akbar** divided his empire into provinces called **subas**, each under a **subadar**. His idea of **sulh-i kul** ('universal peace') was a policy of tolerance among the many religions of the empire. His friend **Abul Fazl** wrote the **Akbar Nama**.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Mansab", "A position or rank"] },
          { cells: ["Mansabdar", "The individual who holds a mansab"] },
          { cells: ["Zat", "The number fixing rank and salary"] },
          { cells: ["Sawar", "The number of cavalrymen to maintain"] },
          { cells: ["Jagir", "A revenue assignment paying a mansabdar"] },
          {
            cells: ["Watan jagir", "A chief's own homeland given back as an assignment"],
            pyqExampleId: "15eb02f8-0efc-4a86-addc-02d7fde88908",
            noteAmber: "Paper II, July 2024: the Sisodiya Rajputs received their lands back as watan jagirs.",
          },
          { cells: ["Sulh-i kul", "Akbar's idea of universal peace"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Noble P has a higher zat than Noble Q, and Noble Q has a higher sawar than Noble P. Who is paid more, and who must bring more horsemen?",
        steps: [
          "Zat fixes rank and salary, so the higher zat (P) means the larger salary.",
          "Sawar fixes the number of cavalrymen, so Q must maintain more horsemen.",
        ],
        answer: "P is paid more; Q must bring more horsemen",
      },
      practiceSet: [
        { prompt: "Who governed a Mughal suba?", answer: "A subadar" },
        { prompt: "Did most mansabdars live in their jagirs?", answer: "No. They had only the right to the revenue, which their servants collected." },
        { prompt: "What was a Mughal province called?", answer: "A suba" },
        { prompt: "Who wrote the Akbar Nama?", answer: "Abul Fazl" },
      ],
      pyqExampleId: "873ba464-357c-435e-94f2-68de884d6580",
      traps: [
        {
          title: "A jagir is not a homeland",
          body: "An ordinary jagir was a revenue assignment that could be moved. A watan jagir was special: the chief's own homeland given back to him.",
        },
        {
          title: "Zat and zabt are different words",
          body: "Zat is a mansabdar's rank. Zabt is Todar Mal's revenue system. Options put one in place of the other.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhimu-zabt",
      name: "Todar Mal's zabt",
      intuition:
        "To tax fairly you must know what the land gives. So Akbar's minister studied yields and prices for ten years before fixing a cash rate for every crop.",
      definition:
        "- The main source of income for the Mughals was the **tax on the produce** of the peasantry, usually collected through the rural elite, the **zamindars**.\n" +
        "- **Todar Mal**, Akbar's revenue minister, carefully surveyed **crop yields and prices** over a **ten-year period**, from 1570 to 1580. On this basis a **tax was fixed on each crop in cash**.\n" +
        "- Each province was divided into **revenue circles**, each with its **own schedule of revenue rates for individual crops**. This system was called **zabt**.\n" +
        "- Zabt worked where Mughal officials could survey the land and keep careful accounts. It was not possible in provinces such as **Gujarat and Bengal**.",
      table: {
        columns: ["Term", "What it means", "Period"],
        rows: [
          {
            cells: ["Zabt", "Cash revenue rates fixed for each crop, by revenue circle", "Mughal, under Akbar"],
            pyqExampleId: "45dc2280-4033-4b8a-9677-3924c37f1325",
            noteAmber: "Paper II, 15 December 2024: the system introduced by Todar Mal was zabt.",
          },
          { cells: ["Zamindar", "The rural elite through whom revenue was usually collected", "Mughal"] },
          { cells: ["Jagir", "A revenue assignment paying a mansabdar", "Mughal"] },
          { cells: ["Iqta", "A land assignment held by a military commander", "Delhi Sultanate"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Mughal official is told to bring zabt to a province where the land has never been surveyed and no careful accounts are kept. Will it work there? Give the reason.",
        steps: [
          "Zabt rested on a survey of yields and prices and on careful accounts.",
          "Without them no cash rate per crop can be fixed, as in Gujarat and Bengal.",
        ],
        answer: "No; zabt needs surveyed land and careful accounts",
      },
      practiceSet: [
        { prompt: "Who was Akbar's revenue minister?", answer: "Todar Mal" },
        { prompt: "Over how many years did Todar Mal survey yields and prices?", answer: "Ten years" },
        { prompt: "Was the zabt tax fixed in grain or in cash?", answer: "In cash" },
        { prompt: "Through which rural elite was Mughal revenue usually collected?", answer: "The zamindars" },
      ],
      pyqExampleId: "e7e5d01b-f5c0-445f-ac4d-446be0329a50",
      traps: [
        {
          title: "Iqta belongs to the Sultans",
          body: "Iqta was the Delhi Sultanate's assignment. For a Mughal revenue system with rates for each crop, the answer is zabt.",
        },
        {
          title: "Jagir and mansab are not revenue systems",
          body: "A jagir is how a noble was paid and a mansab is his rank. Neither is a way of assessing crops.",
        },
      ],
    },
  ],
};
