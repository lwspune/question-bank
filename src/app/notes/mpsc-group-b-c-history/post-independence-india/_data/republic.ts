import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PI_REPUBLIC_NOTE: SubtopicNote = {
  subtopicName: "Building the Republic, 1947 to 1960",
  title: "Building the Republic, 1947 to 1960",
  oneLineDefinition:
    "How the princely states joined India, who sat in the Constituent Assembly and held the first offices, and how the Samyukta Maharashtra movement won the state of Maharashtra in 1960.",
  whyItMatters:
    "Nine questions in the bank, the most of any page in this chapter. Three of them are about the Samyukta Maharashtra movement, which MPSC asks in a way no other exam does: a leader's resignation, a newspaper, the day the state was born. Learn each event with its year and its main person.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgpire-integration",
      name: "Joining the princely states",
      intuition:
        "In 1947 India had more than 500 princely states. Nearly all of them signed the Instrument of Accession by 15 August 1947. Three did not, and each was settled in its own way: a vote, a war, a police action. MPSC asks which method went with which state.",
      definition:
        "The princely states (संस्थाने) were brought in by **Sardar Vallabhbhai Patel**, the Home Minister, with his secretary **V. P. Menon**. A ruler signed the **Instrument of Accession**, giving the Centre defence, foreign affairs and communications.\n" +
        "- **Junagadh**: the Nawab joined Pakistan, though most of his people were Hindu. A **plebiscite** in February 1948 voted for India.\n" +
        "- **Jammu and Kashmir**: Maharaja **Hari Singh** signed the Instrument of Accession on **26 October 1947**, after raiders from Pakistan attacked.\n" +
        "- **Hyderabad**: the **Nizam** wanted to stay independent. The Indian Army moved in under **Operation Polo** in **September 1948**, and the state joined in a few days.\n\n" +
        "In return the rulers kept titles and a yearly allowance, the **privy purse** (तनखा). In 1970 the Home Minister **Yashwantrao Chavan** negotiated with the princes and moved a bill to end these privileges; it fell short in the Rajya Sabha. The **26th Amendment (1971)** finally abolished the privy purses.",
      table: {
        columns: ["State", "Ruler's stand", "How it joined", "When"],
        rows: [
          { cells: ["Junagadh", "Nawab joined Pakistan", "Plebiscite", "February 1948"] },
          { cells: ["Jammu and Kashmir", "Maharaja Hari Singh delayed", "Instrument of Accession", "October 1947"] },
          { cells: ["Hyderabad", "Nizam wanted independence", "Operation Polo (police action)", "September 1948"], pyqExampleId: "f63c861e-9efd-4521-bba5-a659e546d02d" },
          { cells: ["Privy purses ended", "Princes kept allowances till then", "26th Amendment", "1971"], pyqExampleId: "047df191-1573-4ab6-a16f-ccfb2a876f34" },
        ],
      },
      pyqExampleId: "f63c861e-9efd-4521-bba5-a659e546d02d",
      selfCheckExample: {
        prompt: "One princely state joined India after a plebiscite and another after a military action. Name both.",
        steps: [
          "Junagadh's Nawab had joined Pakistan, so a plebiscite was held in February 1948 and the people chose India.",
          "Hyderabad's Nizam held out, so the army moved in under Operation Polo in September 1948.",
        ],
        answer: "Plebiscite: Junagadh. Military action (Operation Polo): Hyderabad.",
      },
      practiceSet: [
        { prompt: "Which document did a princely ruler sign to join India?", answer: "The Instrument of Accession" },
        { prompt: "Which ruler of Jammu and Kashmir signed the Instrument of Accession in October 1947?", answer: "Maharaja Hari Singh" },
        { prompt: "Which constitutional amendment abolished the privy purses of the former princes?", answer: "The 26th Amendment (1971)" },
        { prompt: "Who was Sardar Patel's secretary in the work of integrating the princely states?", answer: "V. P. Menon" },
      ],
      traps: [
        {
          title: "Polo is Hyderabad, not Junagadh",
          body: "**Operation Polo** (1948) was the army action in **Hyderabad**. **Junagadh** was settled by a **plebiscite**, and Kashmir by the Instrument of Accession.",
        },
        {
          title: "Chavan, not Patel, moved the privy purse bill",
          body: "Patel integrated the states in 1947 and 1948 and died in 1950. The bill to end the princes' privileges came in **1970**, moved by the Home Minister **Yashwantrao Chavan**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgpire-assembly",
      name: "The Constituent Assembly and the first offices",
      intuition:
        "The Constitution was written by an elected Assembly over three years, and while it worked, India still had a Governor-General. MPSC asks who was in the Assembly, who held which office first, and which commissions planned the new education system.",
      definition:
        "- The **Constituent Assembly** (घटना समिती) first met on **9 December 1946**. **Dr Rajendra Prasad** was its President and **Dr B. R. Ambedkar** chaired the **Drafting Committee**. It adopted the Constitution on **26 November 1949**; it came into force on **26 January 1950**.\n" +
        "- Fifteen **women** sat in the Assembly, among them **Hansa Mehta**, **Renuka Ray**, **Begum Aizaz Rasul** (its only Muslim woman member), Sarojini Naidu, Durgabai Deshmukh and Rajkumari Amrit Kaur.\n" +
        "- **Lord Mountbatten** stayed on as the first Governor-General of free India until June 1948. **C. Rajagopalachari** followed him (June 1948 to January 1950): the **first and only Indian Governor-General** (गव्हर्नर जनरल). The office ended when **Rajendra Prasad** became the first **President** in 1950.\n" +
        "- Education commissions: the **University Education Commission (1948 to 1949)** under **S. Radhakrishnan**, the **Secondary Education Commission (1952 to 1953)** under **Lakshmanaswami Mudaliar**, and the **Education Commission (1964 to 1966)** under **D. S. Kothari**.",
      table: {
        columns: ["Office or body", "First holder or head", "Years"],
        rows: [
          { cells: ["Governor-General of free India", "Lord Mountbatten", "1947 to 1948"] },
          { cells: ["First Indian Governor-General", "C. Rajagopalachari", "1948 to 1950"] },
          { cells: ["President of the Constituent Assembly", "Dr Rajendra Prasad", "1946 to 1950"] },
          { cells: ["Women members of the Assembly", "Hansa Mehta, Renuka Ray, Begum Aizaz Rasul", "1946 to 1950"], pyqExampleId: "bf1c9f76-68a1-4a0b-8a6c-681acfd5d1ba" },
          { cells: ["University Education Commission", "S. Radhakrishnan", "1948 to 1949"] },
        ],
      },
      pyqExampleId: "8174a166-6557-4188-ad9c-99243ed04952",
      selfCheckExample: {
        prompt: "Between 15 August 1947 and 26 January 1950, which two men held the office of Governor-General of India, in order?",
        steps: [
          "Lord Mountbatten stayed on as Governor-General after independence, until June 1948.",
          "C. Rajagopalachari took over and held the office until the Republic began in January 1950.",
        ],
        answer: "Lord Mountbatten, then C. Rajagopalachari.",
      },
      practiceSet: [
        { prompt: "Who chaired the Drafting Committee of the Constituent Assembly?", answer: "Dr B. R. Ambedkar" },
        { prompt: "On which date did the Constituent Assembly adopt the Constitution?", answer: "26 November 1949" },
        { prompt: "Who chaired the Secondary Education Commission of 1952 to 1953?", answer: "Lakshmanaswami Mudaliar" },
        { prompt: "Who was the only Muslim woman member of the Constituent Assembly?", answer: "Begum Aizaz Rasul" },
        { prompt: "Who was the first President of India?", answer: "Dr Rajendra Prasad" },
      ],
      traps: [
        {
          title: "Rajagopalachari was Governor-General, Prasad was President",
          body: "The first **Indian Governor-General** was **C. Rajagopalachari**. **Rajendra Prasad** was the first **President**, an office that began only in 1950.",
        },
        {
          title: "'Towards Equality' came 25 years later",
          body: "**Towards Equality (1974)** was the report of the Committee on the Status of Women in India. It has nothing to do with the women who sat in the Constituent Assembly.",
        },
        {
          title: "Radhakrishnan for universities, Kothari for the whole system",
          body: "The **1948 to 1949** commission on **university** education was under **Radhakrishnan**. The **Kothari** Commission (1964 to 1966) looked at education at every level.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgpire-samyukta",
      name: "The Samyukta Maharashtra movement",
      intuition:
        "When states were redrawn by language, the Marathi-speaking people were left in a two-language Bombay State, and Bombay city itself was in doubt. Five years of protest, with firing, resignations and newspapers, ended with Maharashtra on 1 May 1960.",
      definition:
        "- The **States Reorganisation Commission** (राज्य पुनर्रचना आयोग), with **Fazl Ali**, **H. N. Kunzru** and **K. M. Panikkar**, reported in **1955**. It did not give the Marathi speakers a state of their own.\n" +
        "- The **Samyukta Maharashtra movement** (संयुक्त महाराष्ट्र चळवळ) demanded one Marathi state **with Mumbai**. Its leaders included **S. M. Joshi**, **S. A. Dange**, **Acharya P. K. Atre** and **Prabodhankar Thackeray**. Police firing in Mumbai in 1955 and 1956 killed **106** people; Flora Fountain was later renamed **Hutatma Chowk** in their memory.\n" +
        "- **C. D. Deshmukh**, the Union **Finance Minister** and the Lok Sabha member from **Kolaba**, **resigned in 1956** in protest against Mumbai being kept out of Maharashtra.\n" +
        "- **Acharya Atre** started the daily **Maratha** (मराठा) in **1956** to carry the movement to the people.\n" +
        "- From 1 November 1956 a large **bilingual Bombay State** (द्विभाषिक मुंबई राज्य) was formed, with **Yashwantrao Chavan** as Chief Minister.\n" +
        "- The **Bombay Reorganisation Act, 1960** split it into **Maharashtra** and **Gujarat** on **1 May 1960**. Yashwantrao Chavan became the **first Chief Minister of Maharashtra**.",
      table: {
        columns: ["Event", "Year", "Person or body"],
        rows: [
          { cells: ["States Reorganisation Commission report", "1955", "Fazl Ali, Kunzru, Panikkar"] },
          { cells: ["Resignation over Mumbai", "1956", "C. D. Deshmukh"], pyqExampleId: "27aea5b2-78de-41da-8a0d-0bad70a139d4" },
          { cells: ["Daily Maratha started", "1956", "Acharya P. K. Atre"], pyqExampleId: "74911f15-9445-434f-a89f-0543c0c8379e" },
          { cells: ["Bilingual Bombay State", "1956", "Chief Minister Yashwantrao Chavan"] },
          { cells: ["State of Maharashtra formed", "1960", "First Chief Minister Yashwantrao Chavan"] },
        ],
      },
      pyqExampleId: "27aea5b2-78de-41da-8a0d-0bad70a139d4",
      selfCheckExample: {
        prompt: "Which daily newspaper did Acharya P. K. Atre start in 1956, and for what purpose?",
        steps: [
          "Atre was one of the leading voices of the Samyukta Maharashtra movement.",
          "In 1956 he started the daily Maratha to take the movement's message to ordinary readers.",
        ],
        answer: "The daily Maratha, to spread the Samyukta Maharashtra movement among the people.",
      },
      practiceSet: [
        { prompt: "On which date was the state of Maharashtra formed?", answer: "1 May 1960" },
        { prompt: "Who was the first Chief Minister of Maharashtra?", answer: "Yashwantrao Chavan" },
        { prompt: "Which Union Finance Minister resigned in 1956 because Mumbai was kept out of Maharashtra?", answer: "C. D. Deshmukh" },
        { prompt: "Which Act of 1960 divided Bombay State into Maharashtra and Gujarat?", answer: "The Bombay Reorganisation Act, 1960" },
        { prompt: "What was Flora Fountain in Mumbai renamed, in memory of the movement's martyrs?", answer: "Hutatma Chowk" },
      ],
      traps: [
        {
          title: "1956 gave a bilingual state, 1960 gave Maharashtra",
          body: "On **1 November 1956** Marathi and Gujarati areas were put together in one **bilingual Bombay State**. Maharashtra as a state came only on **1 May 1960**.",
        },
        {
          title: "Deshmukh resigned as Finance Minister",
          body: "**C. D. Deshmukh** was the **Union Finance Minister** when he resigned in 1956. He was not the Chief Minister of Bombay State.",
        },
      ],
    },
  ],
};
