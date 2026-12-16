import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_MC_REVOLT_NOTE: SubtopicNote = {
  subtopicName: "The Revolt of 1857",
  title: "The Revolt of 1857",
  oneLineDefinition:
    "The revolt of 1857 began with sepoys angry at the Company, spread from Meerut to Delhi under the last Mughal emperor Bahadur Shah Zafar, was led in each region by its own leaders, and ended with the Crown taking over India.",
  whyItMatters:
    "Six questions are on this page. Three are about Mangal Pandey (why he was hanged, and the date 29 March 1857 twice) and three about the leaders and the end of the revolt (the last Mughal emperor, his prison in Rangoon, and a match of leaders with their regions).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9mcre-start",
      name: "How the revolt began",
      intuition:
        "The sepoys had many grievances: low pay, being sent overseas, and kingdoms of their own rulers being taken. A rumour about greased cartridges was the spark that set it all alight.",
      definition:
        "- The new **Enfield rifle** cartridges were said to be greased with the fat of **cows and pigs**. Biting them hurt the faith of both Hindu and Muslim sepoys.\n" +
        "- On **29 March 1857**, at **Barrackpore**, the young sepoy **Mangal Pandey** **attacked his officers**. He was **hanged** for this attack.\n" +
        "- On **10 May 1857** the sepoys at **Meerut** rose up, freed their jailed comrades and marched to **Delhi**.\n" +
        "- In Delhi they proclaimed the old Mughal emperor **Bahadur Shah Zafar** their leader.\n" +
        "- The Company's policies, such as the **Doctrine of Lapse** and the annexation of **Awadh**, had already angered many rulers.",
      table: {
        columns: ["Date or place", "What happened"],
        rows: [
          { cells: ["29 March 1857, Barrackpore", "Mangal Pandey attacked his officers and was hanged for it"] },
          { cells: ["10 May 1857, Meerut", "The sepoys rose up and marched to Delhi"] },
          { cells: ["11 May 1857, Delhi", "The sepoys proclaimed Bahadur Shah Zafar their leader"] },
          { cells: ["September 1857, Delhi", "The British took back Delhi"] },
        ],
      },
      selfCheckExample: {
        prompt: "From which town did the rebel sepoys march to Delhi in May 1857?",
        steps: ["The sepoys rose at Meerut on 10 May 1857 and marched to Delhi."],
        answer: "Meerut",
      },
      practiceSet: [
        { prompt: "At which place did Mangal Pandey attack his officers?", answer: "Barrackpore" },
        { prompt: "The new cartridges were rumoured to be greased with the fat of which animals?", answer: "Cows and pigs" },
        { prompt: "On which date did the sepoys at Meerut rise up?", answer: "10 May 1857" },
        { prompt: "Whom did the rebel sepoys proclaim their leader in Delhi?", answer: "Bahadur Shah Zafar" },
      ],
      pyqExampleId: "de7da12d-62dc-4174-ac7e-55b65dedc08a",
      traps: [
        {
          title: "Hanged for attacking, not for refusing",
          body: "The cartridges were the background, but Mangal Pandey was hanged for attacking his officers. He did not kill them.",
        },
        {
          title: "29 March 1857 is Mangal Pandey's date",
          body: "He attacked his officers at Barrackpore on 29 March 1857 and was hanged on 8 April. Some books give 29 March as the day of the hanging. Bhagat Singh, Rajguru and Sukhdev were hanged in 1931.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9mcre-leaders",
      name: "Leaders and the end of the revolt",
      intuition:
        "The revolt had no single commander. In each region a local ruler or leader, often one who had lost a kingdom to the Company, took charge. Learn each leader with a place.",
      definition:
        "- **Bahadur Shah Zafar** was the **last Mughal emperor**. After the revolt he was tried and sent to prison in **Rangoon** (Burma) with his wife **Begum Zinat Mahal**. He died there in **1862**.\n" +
        "- **Rani Lakshmibai** led the revolt at **Jhansi**, **Nana Saheb** at **Kanpur**, **Kunwar Singh** in **Bihar**, and **Begum Hazrat Mahal** at **Lucknow**, where her son **Birjis Qadr** was proclaimed Nawab.\n" +
        "- **Tantia Tope** fought on in central India. **Bakht Khan** led the sepoys in Delhi, and **Ahmadullah Shah** was a maulvi of Faizabad who fought the British.\n" +
        "- In **1858** the British Crown took over India from the Company, and the Governor General was also called the **Viceroy**.",
      table: {
        columns: ["Leader", "Region"],
        rows: [
          { cells: ["Rani Lakshmibai", "Jhansi"] },
          { cells: ["Nana Saheb", "Kanpur"] },
          { cells: ["Kunwar Singh", "Bihar"] },
          { cells: ["Begum Hazrat Mahal and Birjis Qadr", "Lucknow (Awadh)"] },
          { cells: ["Bahadur Shah Zafar and Bakht Khan", "Delhi"] },
          { cells: ["Ahmadullah Shah", "Faizabad"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who led the rebel sepoys in Delhi in 1857?",
        steps: ["Bahadur Shah Zafar was the emperor in whose name they fought; the sepoys in Delhi were led by Bakht Khan."],
        answer: "Bakht Khan",
      },
      practiceSet: [
        { prompt: "In which year did the British Crown take over India from the Company?", answer: "1858" },
        { prompt: "Who led the revolt of 1857 at Lucknow, with her son proclaimed Nawab?", answer: "Begum Hazrat Mahal" },
        { prompt: "In which year did Bahadur Shah Zafar die in prison?", answer: "1862" },
        { prompt: "Which leader of 1857 fought on in central India after the fall of Kanpur?", answer: "Tantia Tope" },
      ],
      pyqExampleId: "8f4bca7e-2e03-4e80-a3c6-7a059d13c1e6",
      traps: [
        {
          title: "Rangoon, not Delhi",
          body: "Bahadur Shah Zafar was exiled to Rangoon in Burma, far from Delhi, and died there.",
        },
        {
          title: "Nana Saheb at Kanpur, Kunwar Singh in Bihar",
          body: "Do not swap these two: Nana Saheb led at Kanpur, Kunwar Singh in Bihar.",
        },
        {
          title: "The last emperor was Bahadur Shah Zafar",
          body: "Wajid Ali Shah was the Nawab of Awadh, and Bakht Khan and Ahmadullah Shah were rebel leaders. The last Mughal emperor was Bahadur Shah Zafar.",
        },
      ],
    },
  ],
};
