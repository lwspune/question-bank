import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_SR_MAHARASHTRA_NOTE: SubtopicNote = {
  subtopicName: "Early Reform in Maharashtra: Sabhas and Journals",
  title: "Early Reform in Maharashtra: Sabhas and Journals",
  oneLineDefinition:
    "Balshastri Jambhekar and the first Marathi papers, the Manav Dharma Sabha and the secret Paramahansa Sabha, the reply to the missionaries, Lokhitwadi, and Behramji Malabari.",
  whyItMatters:
    "Ten questions in the bank, the most of any page in this chapter, and the hardest: five are match-the-pairs or pick-the-set questions that put four reformers and four works side by side. A single wrong pair loses the mark, so learn each person with his society, his paper and his book together.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgsrma-jambhekar",
      name: "Balshastri Jambhekar and the first Marathi papers",
      intuition:
        "Reform in Maharashtra began in print. Jambhekar started the first Marathi newspaper and the first Marathi monthly, and the papers that followed carried the debate on caste, widows and religion.",
      definition:
        "- **Acharya Balshastri Jambhekar** started **Darpan** (दर्पण, **1832**), the first Marathi newspaper, printed in Marathi and English, and **Digdarshan** (दिग्दर्शन, **1840**), the first Marathi monthly. He taught at **Elphinstone College** and was made a **Justice of the Peace** in 1840.\n" +
        "- In **1843** he led the move to take **Shripad Sheshadri**, a boy who had been in the care of Christian missionaries, back into his caste.\n" +
        "- **Bhau Mahajan** started **Prabhakar** (**1841**). **Gopal Hari Deshmukh**, called **Lokhitwadi** (लोकहितवादी), wrote his **Shatapatre** (hundred letters) on social reform in it.\n" +
        "- **Dnyan Prakash** (**1849**, Pune) was started by **Krishnaji Trimbak Ranade**.",
      table: {
        columns: ["Paper", "Year", "Started by"],
        rows: [
          { cells: ["Darpan (first Marathi newspaper)", "1832", "Balshastri Jambhekar"] },
          { cells: ["Digdarshan (first Marathi monthly)", "1840", "Balshastri Jambhekar"], pyqExampleId: "3a099d25-a97c-45e1-875e-ff1ee2d6303c" },
          { cells: ["Prabhakar", "1841", "Bhau Mahajan"] },
          { cells: ["Dnyan Prakash", "1849", "Krishnaji Trimbak Ranade"] },
        ],
      },
      pyqExampleId: "3a099d25-a97c-45e1-875e-ff1ee2d6303c",
      selfCheckExample: {
        prompt: "Which two Marathi firsts did Balshastri Jambhekar start, and in which years?",
        steps: [
          "In 1832 he started Darpan, the first Marathi newspaper.",
          "In 1840 he started Digdarshan, the first Marathi monthly.",
        ],
        answer: "Darpan (1832), the first Marathi newspaper, and Digdarshan (1840), the first Marathi monthly.",
      },
      practiceSet: [
        { prompt: "In which paper did Lokhitwadi write his Shatapatre?", answer: "Prabhakar (Bhau Mahajan's weekly)" },
        { prompt: "Who started the Marathi weekly Prabhakar in 1841?", answer: "Bhau Mahajan" },
        { prompt: "Which reformer led the move in 1843 to take Shripad Sheshadri back into his caste?", answer: "Balshastri Jambhekar" },
        { prompt: "By what name is the reformer Gopal Hari Deshmukh known?", answer: "Lokhitwadi" },
      ],
      traps: [
        {
          title: "Darpan is a newspaper, Digdarshan a monthly",
          body: "**Darpan (1832)** was the first Marathi **newspaper**; **Digdarshan (1840)** the first Marathi **monthly**. Both were Jambhekar's, so the trap is the year or the kind.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgsrma-sabhas",
      name: "Manav Dharma Sabha and Paramahansa Sabha",
      intuition:
        "Two early societies tried to break caste. The first worked openly in Surat; the second met in secret in Bombay and ended when its list of members was stolen. Dadoba Pandurang links both.",
      definition:
        "- **Manav Dharma Sabha** (मानव धर्म सभा), **Surat, 1844**: founded by **Dadoba Pandurang Tarkhadkar** and **Durgaram Mancharam (Mehtaji)**. It preached one God and the equality of all people.\n" +
        "- **Paramahansa Sabha** (परमहंस सभा), **Bombay, 1849**: a **secret** society of the same circle (Dadoba Pandurang, with **Ram Balkrishna Jaykar** as its president). Members ate food cooked by people of every caste to **break the caste barrier**, and it also stood for **women's education** and **widow remarriage**. It broke up around 1860 after the list of its members was stolen and made public.\n" +
        "- **Dadoba Pandurang** also wrote **Dharma Vivechan**, and a grammar of Marathi.",
      table: {
        columns: ["Society", "Place and year", "Founder"],
        rows: [
          { cells: ["Manav Dharma Sabha", "Surat, 1844", "Dadoba Pandurang and Durgaram Mancharam"], pyqExampleId: "aaf1b6bf-9dd8-49d3-86fd-ca892ea1e14b" },
          { cells: ["Paramahansa Sabha", "Bombay, 1849", "Dadoba Pandurang's circle (secret)"], pyqExampleId: "3173f59b-cf55-4934-9f23-11d8ddf57e58" },
        ],
      },
      pyqExampleId: "8e90929d-5287-42c2-bfa5-5c9d42c43e36",
      selfCheckExample: {
        prompt: "Which early reform society of Maharashtra worked in secret, and why did it end?",
        steps: [
          "The Paramahansa Sabha of Bombay (1849) met in secret, because breaking caste rules openly meant being thrown out of one's caste.",
          "It broke up after the list of its members was stolen and made public.",
        ],
        answer: "The Paramahansa Sabha; it ended when its list of members was stolen and made public.",
      },
      practiceSet: [
        { prompt: "In which city was the Manav Dharma Sabha founded in 1844?", answer: "Surat" },
        { prompt: "What was the chief aim of the Paramahansa Sabha?", answer: "To break the caste barrier" },
        { prompt: "Which book on religion did Dadoba Pandurang write?", answer: "Dharma Vivechan" },
      ],
      traps: [
        {
          title: "Manav Dharma Sabha was in Surat",
          body: "The **Manav Dharma Sabha** began in **Surat** (1844), not Bombay or Pune. The **Paramahansa Sabha** was the Bombay society (1849).",
        },
        {
          title: "The Paramahansa Sabha never worshipped idols",
          body: "Its aims were breaking caste, women's education and widow remarriage. **Idol worship** is always the wrong statement in these sets.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgsrma-debates",
      name: "Replies to the missionaries, and Malabari",
      intuition:
        "Christian missionaries attacked Hindu customs in their papers, and Hindu writers answered in print and in open debate. Later Behramji Malabari, a Parsi journalist, fought child marriage. MPSC asks who wrote what.",
      definition:
        "- **Dnyanodaya** (ज्ञानोदय, **1842**) was the periodical of the **American Marathi Mission** at **Ahmednagar**. Papers were started to answer it, among them **Vicharlahari**, edited by **Krishnashastri Chiplunkar**.\n" +
        "- **Vishnubawa Brahmachari** debated the missionaries in public on the Bombay seashore; the debates are printed as **Samudra Kinaricha Vad Vivad**. He also wrote **Vedokta Dharma Prakash**.\n" +
        "- **Behramji Malabari** wrote **Notes on Infant Marriage and Enforced Widowhood (1884)**. His campaign helped pass the **Age of Consent Act, 1891**, and with **Dayaram Gidumal** he founded the **Seva Sadan** in Bombay (1908).",
      table: {
        columns: ["Person", "Work"],
        rows: [
          { cells: ["Krishnashastri Chiplunkar", "Vicharlahari"], pyqExampleId: "9ea9d361-db20-4369-b302-a7b4ec55e77d" },
          { cells: ["Vishnubawa Brahmachari", "Samudra Kinaricha Vad Vivad; Vedokta Dharma Prakash"], pyqExampleId: "0a2bf0ac-8d77-40b5-81ad-309f82e36ddd" },
          { cells: ["Dadoba Pandurang", "Dharma Vivechan"], pyqExampleId: "134eb3bd-d85a-473e-a7af-e5dee1f621b9" },
          { cells: ["Behramji Malabari", "Notes on Infant Marriage and Enforced Widowhood (1884)"] },
        ],
      },
      pyqExampleId: "699b0efe-44a4-4c1e-9319-8225dd32c7dc",
      selfCheckExample: {
        prompt: "Which book records Vishnubawa Brahmachari's public debates with the missionaries?",
        steps: [
          "Vishnubawa Brahmachari argued with Christian missionaries in open meetings on the Bombay seashore.",
          "These debates were printed as Samudra Kinaricha Vad Vivad, the debate on the seashore.",
        ],
        answer: "Samudra Kinaricha Vad Vivad.",
      },
      practiceSet: [
        { prompt: "Which mission published the periodical Dnyanodaya?", answer: "The American Marathi Mission, Ahmednagar" },
        { prompt: "Who edited Vicharlahari?", answer: "Krishnashastri Chiplunkar" },
        { prompt: "Whose campaign helped pass the Age of Consent Act, 1891?", answer: "Behramji Malabari" },
      ],
      traps: [
        {
          title: "Vedokta Dharma Prakash is the book, the seashore debate is another",
          body: "Both are Vishnubawa's, but the **debates with the missionaries** are in **Samudra Kinaricha Vad Vivad**. Vedokta Dharma Prakash sets out his own teaching.",
        },
        {
          title: "Malabari, not Jambhekar, wrote against child marriage",
          body: "**Behramji Malabari** wrote the 1884 notes on **infant marriage and enforced widowhood**. Jambhekar is remembered for Darpan and Digdarshan.",
        },
      ],
    },
  ],
};
