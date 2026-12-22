import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HMO_EUROPE_NOTE: SubtopicNote = {
  subtopicName: "European Trading and Early British Conquest",
  title: "European Trading and Early British Conquest",
  oneLineDefinition:
    "How the Portuguese, Dutch, English and French came to India by sea, how the English beat their rivals, and how the Company won Bengal and then spread its rule by treaty and annexation.",
  whyItMatters:
    "Fourteen questions in the bank, 11 of them EASY: ten from the June shifts and four from the May shifts. RRB asks each one as a pairing (a power and its base, a battle and its winner, a policy and its Governor-General), so a student who keeps the order of events straight can rule out two options at sight.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmoeu-arrival",
      name: "The Europeans arrive by sea",
      intuition:
        "Spices from the East were worth a fortune in Europe, but the land routes ran through lands the Ottoman Turks held. " +
        "So the Europeans looked for a way round Africa by sea. The Portuguese came first, then the Dutch, the English, the Danes and the French, and each set up trading posts called factories.",
      definition:
        "In the order they came:\n" +
        "- **Portuguese**: **Vasco da Gama** reached **Calicut** in **1498** and was received by the **Zamorin**. **Albuquerque** captured **Goa** in **1510**, and from **1530** Goa was the capital of their **Estado da India**.\n" +
        "- **English**: the **East India Company** got its charter from Queen Elizabeth I in **1600**. Its first lasting factory was at **Surat** (1613).\n" +
        "- **Dutch**: their company was formed in **1602**, with bases at **Masulipatnam** and **Pulicat**. The English beat them at **Bedara** (near Chinsurah) in **1759**.\n" +
        "- **Danes**: company formed in **1616**, bases at **Tranquebar** and **Serampore**, sold to the British in **1845**.\n" +
        "- **French**: company formed in **1664**. **Pondicherry** (founded **1674**) was their headquarters; **Chandernagore**, **Mahe** and **Karaikal** were smaller posts. The English and French fought three **Carnatic Wars**; at **Wandiwash (1760)** **Sir Eyre Coote** beat **Count de Lally**, and the French never challenged the English again.",
      table: {
        columns: ["Power", "Company or arrival", "Main base", "How it ended"],
        rows: [
          { cells: ["Portuguese", "Vasco da Gama, 1498", "Goa, capital from 1530", "Kept Goa until 1961"], pyqExampleId: "d7596ea9-89de-4858-98ba-5b89e4416f89" },
          { cells: ["English", "Charter of 1600", "Surat, then Madras, Bombay, Calcutta", "Became the ruling power"] },
          { cells: ["Dutch", "Company of 1602", "Pulicat, Masulipatnam", "Beaten by the English at Bedara, 1759"], pyqExampleId: "2ad63028-90cb-4554-8676-ce4fee3b89ee" },
          { cells: ["Danish", "Company of 1616", "Tranquebar, Serampore", "Sold to the British in 1845"] },
          { cells: ["French", "Company of 1664", "Pondicherry, founded 1674", "Beaten at Wandiwash, 1760"], pyqExampleId: "3edf9e7d-f328-463e-9220-2fb9f94b6dba" },
        ],
      },
      pyqExampleId: "60404d79-f0da-4698-8556-7fd654451959",
      selfCheckExample: {
        prompt: "Put these three in time order: the French company is formed, the English company gets its charter, the Dutch company is formed.",
        steps: [
          "The English charter came in 1600.",
          "The Dutch company followed in 1602.",
          "The French company came last, in 1664.",
        ],
        answer: "English (1600), Dutch (1602), French (1664).",
      },
      practiceSet: [
        { prompt: "Who captured Goa for the Portuguese in 1510?", answer: "Afonso de Albuquerque" },
        { prompt: "At which battle did the English defeat the Dutch in 1759?", answer: "Bedara, near Chinsurah" },
        { prompt: "Who led the English army that beat the French at Wandiwash in 1760?", answer: "Sir Eyre Coote" },
        { prompt: "Where did the English East India Company set up its first lasting factory in India, in 1613?", answer: "Surat" },
        { prompt: "Why did European traders of the 15th century look for a sea route to India?", answer: "The Ottoman Turks held the land routes to the spice trade." },
      ],
      traps: [
        {
          title: "Diaz did not reach India",
          body: "**Bartholomew Diaz** rounded the Cape of Good Hope in **1488** but turned back. **Vasco da Gama** was the first to reach India by sea, at Calicut in 1498.",
        },
        {
          title: "Pondicherry was the French headquarters",
          body: "**Chandernagore**, **Mahe** and **Karaikal** were French too, so they appear as options. The headquarters was **Pondicherry**.",
        },
        {
          title: "The Dutch fell to the English",
          body: "The Dutch had pushed the **Portuguese** out of the spice islands, which makes Portuguese a tempting option. In India the Dutch were finished by the **English** at Bedara in 1759.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmoeu-bengal",
      name: "Plassey, Buxar and the Dual Government",
      intuition:
        "Bengal was the richest province, and two battles seven years apart handed it to the Company. " +
        "Plassey made the Company the power behind the Nawab; Buxar and the treaty after it gave the Company the right to collect Bengal's revenue.",
      definition:
        "The steps:\n" +
        "- **1756**: Nawab **Siraj-ud-Daulah**, angry at the Company's misuse of duty-free passes (**dastaks**) and its new forts, seized the factory at **Kasimbazar** and captured **Calcutta**. This was the event that started the war.\n" +
        "- **Plassey, 23 June 1757**: **Robert Clive** defeated Siraj-ud-Daulah, helped by the betrayal of **Mir Jafar**, whom the Company then made Nawab.\n" +
        "- **Buxar, 1764**: **Major Hector Munro** defeated three allies at once: **Mir Qasim**, **Shuja-ud-Daula** of Awadh and the Mughal emperor **Shah Alam II**.\n" +
        "- **Treaty of Allahabad, 1765**: Shah Alam II gave the Company the **Diwani** (the right to collect revenue) of **Bengal, Bihar and Orissa**. Awadh was handed back to Shuja-ud-Daula.\n" +
        "- **Dual Government, 1765 to 1772**: Clive's arrangement. The Company held the **Diwani** (revenue); the Nawab kept the **Nizamat** (administration and justice). The Company had power without responsibility. **Warren Hastings** ended it in **1772**.",
      table: {
        columns: ["Event", "Year", "Who and what"],
        rows: [
          { cells: ["Siraj-ud-Daulah takes Calcutta", "1756", "The trigger for the war with the Company"], pyqExampleId: "36d6f88c-b962-42e3-a049-d8af5c493b99" },
          { cells: ["Battle of Plassey", "1757", "Clive beats Siraj-ud-Daulah; Mir Jafar made Nawab"] },
          { cells: ["Battle of Buxar", "1764", "Hector Munro beats Mir Qasim, Shuja-ud-Daula and Shah Alam II"] },
          { cells: ["Treaty of Allahabad", "1765", "Diwani of Bengal, Bihar and Orissa to the Company"], pyqExampleId: "9e6c1f3e-ce70-41b5-acbc-db357020bd87" },
          { cells: ["Dual Government", "1765 to 1772", "Company takes the revenue, the Nawab keeps the administration"], pyqExampleId: "cc1bc6f0-5515-45ae-97e9-906680be4f0d" },
        ],
      },
      pyqExampleId: "8fe4396c-3586-4bc8-92cc-363091905446",
      selfCheckExample: {
        prompt: "How many years separate the Battle of Buxar from the grant of the Diwani, and which came first?",
        steps: [
          "Buxar was fought in 1764.",
          "The Diwani was granted by the Treaty of Allahabad in 1765.",
        ],
        answer: "One year: Buxar (1764) came first, then the Diwani (1765).",
      },
      practiceSet: [
        { prompt: "Who commanded the Company's army at Buxar in 1764?", answer: "Major Hector Munro" },
        { prompt: "Which Mughal emperor granted the Company the Diwani of Bengal, Bihar and Orissa?", answer: "Shah Alam II" },
        { prompt: "Who ended the Dual Government in Bengal in 1772?", answer: "Warren Hastings" },
        { prompt: "Whom did the Company make Nawab of Bengal after Plassey?", answer: "Mir Jafar" },
      ],
      traps: [
        {
          title: "Diwani is revenue, Nizamat is administration",
          body: "Under the Dual Government the **Company** held the **Diwani** (revenue) and the **Nawab** held the **Nizamat** (administration and justice). An option that swaps them is the usual wrong answer.",
        },
        {
          title: "A grievance is not the trigger",
          body: "The misuse of **dastaks** angered the Nawab for years, but the event that set off the war was **Siraj-ud-Daulah seizing Calcutta in 1756**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmoeu-expand",
      name: "Subsidiary Alliance and annexation",
      intuition:
        "After Bengal the Company spread without fighting every state. Two Governors-General did most of it: Wellesley tied rulers to the Company by treaty, and Dalhousie took states over when a ruler died without a son or was said to rule badly.",
      definition:
        "Two policies:\n" +
        "- **Subsidiary Alliance (1798)**, **Lord Wellesley**: the ruler kept a **British army** in his state and **paid for it**, accepted a **British Resident**, and made no war or treaty without the Company's consent. The **Nizam of Hyderabad** accepted first (**1798**), then **Mysore** (1799, after Tipu Sultan's death), **Awadh** (1801) and the **Peshwa Baji Rao II** (**Treaty of Bassein**, 1802).\n" +
        "- **Doctrine of Lapse**, **Lord Dalhousie** (1848 to 1856): a dependent state whose ruler died **without a natural heir** passed to the Company; an adopted son could not inherit. **Satara** (1848), **Jhansi** (1853) and **Nagpur** (1854) were taken this way.\n" +
        "- **Awadh** was annexed by Dalhousie in **1856** on the charge of **misgovernment**, not by lapse, and Nawab **Wajid Ali Shah** was deposed. The anger it caused fed the Revolt of 1857.",
      table: {
        columns: ["Policy", "Governor-General", "Example"],
        rows: [
          { cells: ["Subsidiary Alliance, 1798", "Lord Wellesley", "Nizam of Hyderabad first, 1798"] },
          { cells: ["Treaty of Bassein, 1802", "Lord Wellesley", "The Peshwa Baji Rao II joins the alliance"] },
          { cells: ["Doctrine of Lapse", "Lord Dalhousie", "Satara 1848, Jhansi 1853, Nagpur 1854"] },
          { cells: ["Annexation for misgovernment", "Lord Dalhousie", "Awadh, 1856; Wajid Ali Shah deposed"], pyqExampleId: "82912002-d641-4833-b879-fceca4f273a5" },
        ],
      },
      pyqExampleId: "a45de393-ae18-42a9-b005-24ae2903864e",
      selfCheckExample: {
        prompt: "Was Awadh taken under the Doctrine of Lapse? Give the reason the Company used.",
        steps: [
          "Lapse applied only when a ruler died without a natural heir.",
          "Awadh's Nawab was alive; Dalhousie deposed him and annexed Awadh in 1856 for misgovernment.",
        ],
        answer: "No. Awadh was annexed in 1856 on the charge of misgovernment.",
      },
      practiceSet: [
        { prompt: "Which Governor-General applied the Doctrine of Lapse?", answer: "Lord Dalhousie" },
        { prompt: "Which state was the first to be taken under the Doctrine of Lapse, in 1848?", answer: "Satara" },
        { prompt: "By which treaty did the Peshwa Baji Rao II accept the Subsidiary Alliance in 1802?", answer: "The Treaty of Bassein" },
        { prompt: "Under the Subsidiary Alliance, who paid for the British troops kept in an Indian state?", answer: "The Indian ruler of that state" },
      ],
      traps: [
        {
          title: "Awadh was not a lapse case",
          body: "Jhansi, Satara and Nagpur were taken by **lapse**. **Awadh (1856)** was taken for **misgovernment**. Both were Dalhousie's work, so the two are easily swapped.",
        },
        {
          title: "Wellesley made the alliance, Dalhousie the lapse",
          body: "The **Subsidiary Alliance** is **Wellesley's** (1798); the **Doctrine of Lapse** is **Dalhousie's**. RRB puts each name as the wrong option for the other.",
        },
      ],
    },
  ],
};
