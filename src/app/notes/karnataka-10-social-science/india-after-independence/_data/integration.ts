import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_AI_INTEGRATION_NOTE: SubtopicNote = {
  subtopicName: "Integration of the Princely States",
  title: "Integration of the Princely States, Goa and Pondicherry",
  oneLineDefinition:
    "Under Sardar Vallabhbhai Patel almost every princely state joined India by signing the Instrument of Accession, while Junagadh, Hyderabad and Kashmir joined only after crises, and Goa and Pondicherry were freed from European rule later.",
  whyItMatters:
    "4 questions: how Kashmir's joining was unique (4 marks, 2023), how Junagadh was merged (2 marks, 2024), how Goa was freed from the Portuguese (2 marks, 2025) and who is called the Iron Man of India (1 mark, 2025). The paper asks one state's story at a time, so learn each in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxai-patel",
      name: "Sardar Patel and the Instrument of Accession",
      intuition:
        "In 1947 a large part of India was not ruled by the British directly but by kings, each with his own small state. If every king had stayed apart, the map of India would have been full of holes. One man, by persuasion and firmness, filled almost all of them in two years.",
      definition:
        "- There were **more than 500 princely states**, ruled by kings under British protection. In 1947 they were free to join India or Pakistan.\n" +
        "- **Sardar Vallabhbhai Patel**, the first **Home Minister** and **Deputy Prime Minister**, led their integration, helped by **V. P. Menon**. For his firmness he is called the **Iron Man of India**.\n" +
        "- A king joined India by signing the **Instrument of Accession**, handing over defence, foreign affairs and communications to the Indian government.\n" +
        "- Almost all states joined peacefully. **Junagadh, Hyderabad and Kashmir** did not, and each needed a different solution.",
      table: {
        columns: ["State", "What the ruler wanted", "How it joined India"],
        rows: [
          { cells: ["Junagadh", "To join Pakistan", "People rose against the ruler; army sent; plebiscite in 1948"] },
          { cells: ["Hyderabad", "To stay independent", "Army action in September 1948; the Nizam gave in"] },
          { cells: ["Jammu and Kashmir", "To stay independent", "Instrument of Accession, 26 October 1947, after Pakistan-backed raids"] },
        ],
        caption: "The three states that did not join at once. Board 2025 asked, as a 1-mark question, who is called the Iron Man of India.",
      },
      selfCheckExample: {
        prompt: "What did a ruler hand over to India when he signed the Instrument of Accession?",
        steps: [
          "The document joined the state to the Indian Union.",
          "It gave the Indian government control of three subjects.",
        ],
        answer: "Defence, foreign affairs and communications",
      },
      practiceSet: [
        { prompt: "Who helped Sardar Patel in the integration of the princely states?", answer: "V. P. Menon" },
        { prompt: "Name the three princely states that did not join India at once.", answer: "Junagadh, Hyderabad and Kashmir" },
        { prompt: "Which posts did Sardar Patel hold in the first government of free India?", answer: "Home Minister and Deputy Prime Minister" },
      ],
      pyqExampleId: "bf331bb0-c102-4184-baf5-972e1414b4c7",
      traps: [
        {
          title: "Naming Nehru as the Iron Man",
          body: "The Iron Man of India is Sardar Vallabhbhai Patel. Jawaharlal Nehru was the first Prime Minister.",
        },
        {
          title: "Thinking all princely states were forced to join",
          body: "Almost all of them joined peacefully by signing the Instrument of Accession. Only Junagadh, Hyderabad and Kashmir needed other steps.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxai-junagadh",
      name: "Junagadh and Hyderabad",
      intuition:
        "In both states the ruler wanted one thing and the people wanted another. In Junagadh the ruler looked to Pakistan; in Hyderabad the Nizam wanted to stand alone. In the end the people's wish to be with India won.",
      definition:
        "- **Junagadh** (in Gujarat today): its ruler, the **Nawab**, wanted to join **Pakistan**, though most of his people wanted India.\n" +
        "- The people came out on the streets against him. Unable to face them, the **Nawab fled** to Pakistan.\n" +
        "- On the request of the state's **dewan**, the Indian government sent the **army to restore peace**. A **plebiscite** (vote of the people) in **1948** went in favour of India, and in **1949** Junagadh was merged into the Indian Union.\n" +
        "- **Hyderabad:** its ruler, the **Nizam**, wanted to stay **independent**. His armed force, the **Razakars**, attacked people who wanted to join India.\n" +
        "- In **September 1948** the Indian army moved in, the Nizam surrendered and Hyderabad joined India. The Kannada districts of Hyderabad (**Bidar, Kalaburagi, Raichur**) were freed with it, on **17 September 1948**.",
      table: {
        columns: ["Step", "Junagadh"],
        rows: [
          { cells: ["1", "The Nawab wants to join Pakistan"] },
          { cells: ["2", "The people protest in the streets"] },
          { cells: ["3", "The Nawab flees; the dewan asks India for help"] },
          { cells: ["4", "The Indian army restores peace"] },
          { cells: ["5", "A plebiscite in 1948 votes for India"] },
          { cells: ["6", "Junagadh is merged with India in 1949"] },
        ],
        caption: "Board 2024 asked how Junagadh was merged, as a 2-mark question: tell it in order, one step a line.",
      },
      selfCheckExample: {
        prompt: "How did Hyderabad become a part of India?",
        steps: [
          "The Nizam wanted Hyderabad to stay independent.",
          "His Razakars attacked people who wanted to join India.",
          "In September 1948 the Indian army moved in and the Nizam surrendered.",
        ],
        answer: "After army action in September 1948 the Nizam surrendered and Hyderabad joined India",
      },
      practiceSet: [
        { prompt: "What was the armed force of the Nizam of Hyderabad called?", answer: "The Razakars" },
        { prompt: "What is a plebiscite?", answer: "A direct vote of the people on an important question" },
        { prompt: "Name two Kannada-speaking districts that were part of Hyderabad state.", answer: "Bidar and Kalaburagi (also Raichur)" },
      ],
      pyqExampleId: "ada48267-a979-4a3d-8888-14a95fc4d3ea",
      traps: [
        {
          title: "Saying the Nawab of Junagadh wanted independence",
          body: "The Nawab of Junagadh wanted to join Pakistan. It was the Nizam of Hyderabad who wanted to stay independent.",
        },
        {
          title: "Leaving out the people's role",
          body: "Junagadh's story begins with the people rising against the Nawab. An answer that jumps straight to the army misses the first mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxai-kashmir",
      name: "Why Kashmir's integration was unique",
      intuition:
        "Most states joined India with a signature on a table. Kashmir joined in the middle of an invasion, its case went to the United Nations, and it was given a special place in the Constitution. No other state went through all three.",
      definition:
        "- At independence **Raja Hari Singh**, ruler of **Jammu and Kashmir**, wanted to stay independent and joined neither India nor Pakistan.\n" +
        "- In **October 1947** tribal raiders backed by **Pakistan** invaded Kashmir.\n" +
        "- Unable to stop them, Hari Singh asked India for help and signed the **Instrument of Accession** on **26 October 1947**.\n" +
        "- The **Indian army** drove the raiders back from most of the state.\n" +
        "- India took the matter to the **United Nations**; a **ceasefire** came in **1949**. A part of Kashmir remained under Pakistan's occupation.\n" +
        "- Jammu and Kashmir was given **special status under Article 370**. This was removed in **2019**, and the state became two union territories, **Jammu and Kashmir** and **Ladakh**.",
      formula: {
        label: "Kashmir in order",
        latex: "\\text{Stays apart} \\rightarrow \\text{Pakistan-backed raid} \\rightarrow \\text{Accession (26 Oct 1947)} \\rightarrow \\text{UN ceasefire (1949)} \\rightarrow \\text{Article 370}",
      },
      authoredExample: {
        prompt: "Why did Raja Hari Singh sign the Instrument of Accession with India?",
        steps: [
          "Tribal raiders backed by Pakistan invaded Kashmir in October 1947.",
          "His own forces could not stop them.",
          "India could send its army only if Kashmir joined India, so he signed the Instrument of Accession.",
        ],
        answer: "To get India's military help against the Pakistan-backed raiders",
      },
      selfCheckExample: {
        prompt: "What happened to the special status of Jammu and Kashmir in 2019?",
        steps: [
          "The special status under Article 370 was removed.",
          "The state was reorganised into two union territories.",
        ],
        answer: "Article 370's special status ended and two union territories were formed: Jammu and Kashmir, and Ladakh",
      },
      practiceSet: [
        { prompt: "On what date did Raja Hari Singh sign the Instrument of Accession?", answer: "26 October 1947" },
        { prompt: "To which international body did India take the Kashmir issue?", answer: "The United Nations" },
        { prompt: "In which year did the ceasefire in Kashmir come into effect?", answer: "1949" },
      ],
      pyqExampleId: "ee5dc9f5-6a0f-41e1-a86f-a50229b46662",
      traps: [
        {
          title: "Saying Hari Singh wanted to join Pakistan",
          body: "Hari Singh wanted Kashmir to stay independent. He joined India when Pakistan-backed raiders attacked.",
        },
        {
          title: "Stopping at the accession for a 4-mark answer",
          body: "Unique means you must show what was different: the invasion, the army's help, the UN case and ceasefire, and the special status under Article 370. Four marks want four of these.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxai-goa",
      name: "Goa and Pondicherry",
      intuition:
        "When the British left, two other European powers still held pieces of India's coast: the French at Pondicherry and the Portuguese at Goa. The French left by talks; the Portuguese refused, so India had to act.",
      definition:
        "- **Pondicherry** (now **Puducherry**) and a few other places were held by the **French**. After talks, France handed them to India in **1954**.\n" +
        "- **Goa** was held by the **Portuguese**, who refused to leave even after India became free.\n" +
        "- The people of Goa and **satyagrahis** from all over India agitated for its freedom, but the Portuguese crushed them.\n" +
        "- When talks failed, the Indian government sent the **army in December 1961** (**Operation Vijay**). The Portuguese surrendered and **Goa joined the Indian Union**.",
      table: {
        columns: ["Territory", "European ruler", "How it joined India", "Year"],
        rows: [
          { cells: ["Pondicherry", "French", "Handed over after talks", "1954"] },
          { cells: ["Goa", "Portuguese", "Satyagraha, then Operation Vijay", "1961"] },
        ],
        caption: "Board 2025 asked how Goa was freed, as a 2-mark question: give the agitation, then the army action and the year.",
      },
      selfCheckExample: {
        prompt: "How was the joining of Pondicherry with India different from that of Goa?",
        steps: [
          "The French handed Pondicherry over after talks, without any fighting.",
          "The Portuguese refused to leave Goa, so India had to send its army.",
        ],
        answer: "Pondicherry came peacefully by talks; Goa needed army action",
      },
      practiceSet: [
        { prompt: "Which European power ruled Pondicherry?", answer: "France (the French)" },
        { prompt: "What was the Indian army's action in Goa called?", answer: "Operation Vijay" },
      ],
      pyqExampleId: "5d61b935-9f82-4267-877a-93edb379a011",
      traps: [
        {
          title: "Saying Goa was ruled by the French",
          body: "Goa was ruled by the Portuguese. The French held Pondicherry.",
        },
        {
          title: "Dating Goa's freedom to 1947",
          body: "Goa stayed under Portuguese rule for fourteen more years and was freed only in December 1961.",
        },
        {
          title: "Calling Operation Vijay a satyagraha",
          body: "The satyagraha was the people's peaceful struggle, which the Portuguese crushed. Operation Vijay was the Indian army's action that finally freed Goa.",
        },
      ],
    },
  ],
};
