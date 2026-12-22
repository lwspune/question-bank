import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_NI_WAR_NOTE: SubtopicNote = {
  subtopicName: "The First World War, Khilafat and Non-Cooperation",
  title: "The First World War, Khilafat and Non-Cooperation",
  oneLineDefinition:
    "Gandhiji came back from South Africa with satyagraha; the Rowlatt Act, the Jallianwala Bagh killings and the Khilafat issue then led to the Non-Cooperation Movement adopted at Nagpur in December 1920.",
  whyItMatters:
    "10 questions, the joint biggest page of the chapter: five in 2024, four in 2025 and one in 2026. Seven are MCQs: the Kaiser-i-Hind title (2024 and 2025), Sabarmati Ashram, the law behind the Jallianwala Bagh meeting, another name for the 1919 Act, the Nagpur session and the head of the Khilafat movement. Three are written answers: the economic effects of Non-Cooperation and the role of the Congress (2024), and the role of Gandhiji (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxni-gandhi-return",
      name: "Gandhiji's return and his first satyagrahas",
      intuition:
        "Gandhiji came home already famous. In South Africa he had fought unfair laws without hitting back, and the British had even given him a medal for his service there. In India he first went where people were suffering most, one place at a time, before he tried to move the whole country.",
      definition:
        "- Gandhiji came back from **South Africa in January 1915**. There he had used **satyagraha**: holding on to truth and resisting injustice without violence, by appealing to the conscience of the oppressor.\n" +
        "- The British gave him the **Kaiser-i-Hind** medal for his work in South Africa. He **returned it in 1920** in protest, as Non-Cooperation began.\n" +
        "- The title **Mahatma** came from the people and is credited to Rabindranath Tagore, not to the British.\n" +
        "- He set up the **Sabarmati Ashram** at **Ahmedabad** in **1917**; the Dandi March of 1930 started from here.\n" +
        "- First satyagrahas: **Champaran (Bihar, 1917)** for peasants against the oppressive indigo plantation system; **Kheda (Gujarat)** for peasants who could not pay revenue after crop failure and plague; **Ahmedabad (1918)** for cotton mill workers.",
      table: {
        columns: ["Event", "Year", "Place"],
        rows: [
          { cells: ["Return from South Africa", "1915", "Bombay"] },
          { cells: ["Sabarmati Ashram set up", "1917", "Ahmedabad, Gujarat"], pyqExampleId: "bc9ac551-087f-4b35-9a50-b5bdbbfbbe18", noteAmber: "Board 2025 asked where the ashram is: Ahmedabad, not Gandhinagar." },
          { cells: ["Champaran satyagraha", "1917", "Bihar"] },
          { cells: ["Ahmedabad mill strike", "1918", "Ahmedabad, Gujarat"] },
          { cells: ["Kaiser-i-Hind medal returned", "1920", "As non-cooperation began"], pyqExampleId: "6ea2635a-c6c5-4d97-b364-d2b4692c1b09", noteAmber: "Board 2024 and 2025 both asked who got this title, or which title the British gave Gandhiji." },
        ],
      },
      selfCheckExample: {
        prompt: "Why did the peasants of Champaran need Gandhiji's help?",
        steps: [
          "Champaran is in Bihar.",
          "Its peasants were forced to grow indigo under an oppressive plantation system.",
          "Gandhiji went there in 1917 to inspire them to resist it.",
        ],
        answer: "They were oppressed by the indigo plantation system, and Gandhiji led them in a satyagraha in 1917",
      },
      practiceSet: [
        { prompt: "What does satyagraha mean?", answer: "Holding firmly to truth and fighting injustice without violence" },
        { prompt: "Who is credited with calling Gandhiji 'Mahatma'?", answer: "Rabindranath Tagore" },
        { prompt: "Whom did Gandhiji lead in Ahmedabad in 1918?", answer: "The cotton mill workers" },
      ],
      pyqExampleId: "eef9b408-55cd-4ed1-ab7a-40a7383939cd",
      traps: [
        {
          title: "Mahatma as a British title",
          body: "The British gave the Kaiser-i-Hind medal. 'Mahatma' was given by the people, so an option 'All of these' is wrong.",
        },
        {
          title: "Sabarmati placed in Gandhinagar",
          body: "The ashram is on the bank of the Sabarmati river at Ahmedabad. Gandhinagar is the state capital built much later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxni-rowlatt-jallianwala",
      name: "The Rowlatt Act, Jallianwala Bagh and the 1919 reforms",
      intuition:
        "In 1919 the British offered Indians a small share of power with one hand and took away their basic freedom with the other. The Rowlatt Act let them jail people with no trial, and when a crowd met at Amritsar to protest, it was shot at with no warning.",
      definition:
        "- **Government of India Act, 1919:** also called the **Montagu-Chelmsford Reforms**, after the Secretary of State Montagu and the Viceroy Chelmsford. It brought **dyarchy** (double rule) in the provinces.\n" +
        "- **Rowlatt Act, 1919:** rushed through the Imperial Legislative Council although every Indian member opposed it. It let the government keep political prisoners in jail **without trial for two years**.\n" +
        "- Gandhiji called for non-violent civil disobedience against it, beginning with a **hartal on 6 April 1919**.\n" +
        "- **Jallianwala Bagh, Amritsar, 13 April 1919:** people gathered, some to protest against the Rowlatt Act and the arrest of local leaders, some for the Baisakhi fair. **General Dyer** closed the exits and fired on them; hundreds were killed.\n" +
        "- Rabindranath Tagore gave up his knighthood in protest.",
      table: {
        columns: ["Law or event", "When", "What to remember"],
        rows: [
          { cells: ["Montagu-Chelmsford Reforms", "1919", "Dyarchy in the provinces"], pyqExampleId: "82fa584f-c5bd-41e4-acb7-6179cbed7d48", noteAmber: "Board 2025 asked another name for the Government of India Act, 1919." },
          { cells: ["Rowlatt Act", "1919", "Jail without trial for two years"] },
          { cells: ["Jallianwala Bagh massacre", "13 April 1919", "General Dyer fired on a crowd at Amritsar"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why were Indians angry about the Rowlatt Act? Give two reasons.",
        steps: [
          "It was passed although all the Indian members of the council opposed it.",
          "It allowed political prisoners to be kept in jail without any trial.",
        ],
        answer: "It ignored the Indian members' opposition and allowed detention without trial",
      },
      practiceSet: [
        { prompt: "Which officer ordered the firing at Jallianwala Bagh?", answer: "General Dyer" },
        { prompt: "What did the Montagu-Chelmsford Reforms bring in the provinces?", answer: "Dyarchy, or double rule" },
        { prompt: "Which festival had brought many villagers to Amritsar on the day of the massacre?", answer: "Baisakhi" },
      ],
      pyqExampleId: "df60ee0a-ff93-4480-a14a-b8e2b7d37cef",
      traps: [
        {
          title: "Jallianwala meeting against the Simon Commission",
          body: "The meeting of 13 April 1919 was against the Rowlatt Act. The Simon Commission came almost ten years later.",
        },
        {
          title: "Montagu-Chelmsford confused with the Ilbert Bill",
          body: "The Ilbert Bill (1883) was about Indian judges trying Europeans. The 1919 Act is the Montagu-Chelmsford Reforms.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxni-khilafat-noncoop",
      name: "Khilafat and the Non-Cooperation Movement",
      intuition:
        "Gandhiji's reasoning was short: the British ruled India only because Indians worked with them. Stop working with them, and their rule could not last. To make the whole country stop at once, Hindus and Muslims had to act together, and the Khilafat issue gave them a common cause.",
      definition:
        "- **Khilafat:** after the First World War, Muslims feared a harsh treaty on the **Khalifa**, the Ottoman emperor of Turkey and spiritual head of the Islamic world. The brothers **Muhammad Ali and Shaukat Ali** led the Khilafat movement. Gandhiji presided over the All India Khilafat Conference in Delhi in November 1919 and joined Khilafat to the national movement.\n" +
        "- **The plan:** Gandhiji's book **Hind Swaraj (1909)** said British rule survived only through Indian cooperation.\n" +
        "- **Sessions:** at **Calcutta (September 1920)** the leaders were persuaded; at **Nagpur (December 1920)** the programme was adopted. The movement began in **January 1921**.\n" +
        "- **Programme:** give up government titles; boycott government schools, courts, councils and foreign goods.\n" +
        "- **Economic effects:** foreign cloth was boycotted and burnt; its import **halved between 1921 and 1922**, falling from Rs 102 crore to Rs 57 crore; traders refused to deal in foreign goods; Indian mills and handlooms produced more.\n" +
        "- **End:** after the violence at **Chauri Chaura (February 1922)** Gandhiji withdrew the movement.",
      table: {
        columns: ["Step", "Date", "What happened"],
        rows: [
          { cells: ["Calcutta session", "September 1920", "Gandhiji convinced the leaders to start non-cooperation"] },
          { cells: ["Nagpur session", "December 1920", "The Non-Cooperation programme was adopted"], pyqExampleId: "1cc152ab-bc65-4703-aa8e-3aad5f97f116", noteAmber: "Board 2024 asked in which session it was adopted: Nagpur." },
          { cells: ["Movement begins", "January 1921", "Boycott of schools, courts, councils and foreign cloth"] },
          { cells: ["Chauri Chaura", "February 1922", "Violence at Gorakhpur; the movement was withdrawn"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two reasons why Gandhiji took up the Khilafat issue.",
        steps: [
          "He wanted a movement of the whole country, not just the towns.",
          "Such a movement needed Hindus and Muslims to stand together, and Khilafat brought Muslims into the national movement.",
        ],
        answer: "To widen the movement and to unite Hindus and Muslims in it",
      },
      practiceSet: [
        { prompt: "Who was the Khalifa?", answer: "The Ottoman emperor of Turkey, spiritual head of the Islamic world" },
        { prompt: "Which incident made Gandhiji withdraw the Non-Cooperation Movement?", answer: "The violence at Chauri Chaura in February 1922" },
        { prompt: "Name the book in which Gandhiji argued that British rule rested on Indian cooperation.", answer: "Hind Swaraj (1909)" },
      ],
      pyqExampleId: "2836497d-9c4d-4610-87f1-966428207d47",
      traps: [
        {
          title: "Lahore for the Non-Cooperation session",
          body: "Lahore (1929) declared Purna Swaraj. Non-Cooperation was adopted at Nagpur in December 1920.",
        },
        {
          title: "Shaukat Ali as head of the Khilafat Conference",
          body: "The Ali brothers led the Khilafat movement, but Gandhiji presided over the All India Khilafat Conference in Delhi in November 1919, so the answer is Gandhiji.",
        },
        {
          title: "Economic effects answered with political points",
          body: "For economic effects write about cloth imports, traders and Indian mills. Students leaving councils or schools is a political point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxni-mass-movement",
      name: "A long answer on Gandhiji or the Congress in the national movement",
      intuition:
        "A long answer on 'the role of' a leader or a party is a story told in order. Put each stage on its own line with its year, and end with what it achieved. The examiner counts the points and checks the years.",
      definition:
        "- **Congress:** founded 1885; the moderates built awareness through petitions; the extremists led the Swadeshi movement of 1905; under Gandhiji it led Non-Cooperation (1920 to 1922), Civil Disobedience (1930) and Quit India (1942); at Lahore in 1929 it set Purna Swaraj as its goal; it united people across religion, caste and region.\n" +
        "- **Gandhiji:** returned in 1915 with satyagraha; Champaran, Kheda and Ahmedabad; Rowlatt satyagraha (1919); Non-Cooperation and Khilafat (1920 to 1922); Dandi March and Civil Disobedience (1930); Quit India (1942).\n" +
        "- **What Gandhiji changed:** the movement became a mass movement of peasants, workers, women and the poor; he worked for Hindu-Muslim unity, against untouchability, and for swadeshi and khadi.\n" +
        "- **End line:** India became free in 1947; Gandhiji is called the Father of the Nation.",
      formula: {
        label: "The order of a 'role of' answer",
        latex: "\\text{start} \\rightarrow \\text{stage 1} \\rightarrow \\text{stage 2} \\rightarrow \\text{stage 3} \\rightarrow \\text{what it achieved}",
      },
      authoredExample: {
        prompt: "Write four points on how Gandhiji made the freedom struggle a mass movement.",
        steps: [
          "He used satyagraha, a method ordinary people could follow without weapons.",
          "He took up local problems first: indigo peasants in Champaran, peasants of Kheda, mill workers in Ahmedabad.",
          "He joined the Khilafat issue to Non-Cooperation, bringing Muslims into the struggle.",
          "He chose salt in 1930, a thing every rich and poor Indian used, and many women joined the Civil Disobedience that followed.",
        ],
        answer: "Through non-violent satyagraha, local struggles, Hindu-Muslim unity on Khilafat, and the salt symbol that drew everyone in",
      },
      selfCheckExample: {
        prompt: "Name the three all-India movements led by the Congress under Gandhiji, with their years.",
        steps: [
          "Non-Cooperation Movement: 1920 to 1922.",
          "Civil Disobedience Movement: 1930, beginning with the Dandi March.",
          "Quit India Movement: 1942.",
        ],
        answer: "Non-Cooperation (1920 to 1922), Civil Disobedience (1930), Quit India (1942)",
      },
      practiceSet: [
        { prompt: "At which session did the Congress set Purna Swaraj as its goal?", answer: "Lahore, 1929" },
        { prompt: "In which year did the Quit India Movement begin?", answer: "1942" },
        { prompt: "Who led the Swadeshi movement against the partition of Bengal?", answer: "The extremist leaders, such as Tilak, Lala Lajpat Rai and Bipin Chandra Pal" },
      ],
      pyqExampleId: "d3ff99e2-b11d-4502-8aa4-cfe3a018339c",
      traps: [
        {
          title: "Movements out of order",
          body: "The order is Non-Cooperation (1920), Civil Disobedience (1930), Quit India (1942). A long answer that swaps them loses its year marks.",
        },
        {
          title: "A list of names with no stages",
          body: "Writing 'Gandhiji was great and led India to freedom' earns little. Give each movement as a separate point with its year and what it did.",
        },
      ],
    },
  ],
};
