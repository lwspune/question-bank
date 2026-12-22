import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_FS_LEADERS_NOTE: SubtopicNote = {
  subtopicName: "Leaders of the Freedom Struggle",
  title: "Dr. B. R. Ambedkar and Subhash Chandra Bose",
  oneLineDefinition:
    "Dr. B. R. Ambedkar fought for the rights and dignity of the untouchables through movements, newspapers and the Poona Pact. Subhash Chandra Bose led the Indian National Army and the Provisional Government of Free India.",
  whyItMatters:
    "2 questions, both in 2025: an MCQ on why Dr. Ambedkar started the Mahad Tank and Kalaram movements, and a 4-mark question asking you to justify that Bose's role was a milestone.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxfs-ambedkar",
      name: "Dr. Ambedkar's struggle for the untouchables",
      intuition:
        "For centuries the untouchables were kept away from public wells, tanks and temples. Dr. Ambedkar showed that freedom from British rule meant little if Indians were not free and equal among themselves.",
      definition:
        "- **Aim:** equal rights and self-respect for the untouchables (the depressed classes), who were denied basic facilities such as water, schools and temple entry.\n" +
        "- **Mahad Tank movement:** the untouchables marched to draw water from a public tank at Mahad, to assert the right to use public water.\n" +
        "- **Kalaram temple movement:** a struggle for the right to enter the Kalaram temple at Nasik.\n" +
        "- **Newspapers:** he spread his ideas through papers such as **Mooknayak** (often spelt Mukanayaka).\n" +
        "- **Depressed Classes Association (1930):** he organised the dalits into it, and at the **Second Round Table Conference** he demanded separate electorates for them.\n" +
        "- **Poona Pact (September 1932):** Gandhiji opposed separate electorates and began a fast unto death. Ambedkar accepted his position; the dalits got **reserved seats** in the councils instead.\n" +
        "- After independence he chaired the **Drafting Committee** of the Constitution.",
      table: {
        columns: ["Movement or step", "What it was for"],
        rows: [
          { cells: ["Mahad Tank movement", "The untouchables' right to draw water from a public tank"], pyqExampleId: "2c5a7a52-1f5d-45de-972c-5cb77914d5f6", noteAmber: "Board 2025 MCQ: Mahad and Kalaram were started to prove that the untouchables had been denied basic facilities." },
          { cells: ["Kalaram temple entry movement", "The right of the untouchables to enter the temple at Nasik"] },
          { cells: ["Mooknayak and other newspapers", "To spread awareness among the depressed classes"] },
          { cells: ["Depressed Classes Association, 1930", "To organise the dalits for their rights"] },
          { cells: ["Poona Pact, September 1932", "Reserved seats for the depressed classes in place of separate electorates"] },
        ],
      },
      practiceSet: [
        { prompt: "What right did the Mahad Tank movement fight for?", answer: "The right of the untouchables to draw water from a public tank" },
        { prompt: "Which agreement of 1932 settled the dispute between Gandhiji and Dr. Ambedkar?", answer: "The Poona Pact" },
        { prompt: "What did the depressed classes get under the Poona Pact?", answer: "Reserved seats in the councils, in place of separate electorates" },
      ],
      pyqExampleId: "2c5a7a52-1f5d-45de-972c-5cb77914d5f6",
      traps: [
        {
          title: "The aim mixed up with the means",
          body: "Running newspapers was one of Dr. Ambedkar's tools. The Mahad and Kalaram movements were for something else: to show that the untouchables were denied basic facilities and rights.",
        },
        {
          title: "Separate electorates as the result",
          body: "Ambedkar asked for separate electorates, but under the Poona Pact he accepted reserved seats in a common electorate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxfs-bose",
      name: "Subhash Chandra Bose and the INA",
      intuition:
        "Bose believed India should use Britain's trouble in the Second World War to strike for freedom. He slipped out of house arrest, found help abroad and raised an army of Indians to march on Delhi.",
      definition:
        "- **Gave up the ICS:** he left the Indian Civil Service to join the freedom struggle.\n" +
        "- **Congress President** at the **Haripura (1938)** and **Tripuri (1939)** sessions.\n" +
        "- **Forward Bloc (1939):** he differed with Gandhiji on methods and formed his own party.\n" +
        "- **Escape:** during the Second World War he escaped from house arrest and sought help from **Germany and Japan**.\n" +
        "- **Indian National Army (Azad Hind Fauj):** he took command of it, and in **1943** set up the **Provisional Government of Free India** at **Singapore**.\n" +
        "- **Slogans:** \"Delhi Chalo\" and \"Give me blood, and I will give you freedom\".\n" +
        "- **The INA in battle:** it fought the British on India's north-eastern border and hoisted the national flag at **Moirang** in Manipur.\n" +
        "- **Why a milestone:** the trials of INA officers roused the whole nation and shook the loyalty of Indian soldiers, which weakened British rule.",
      authoredExample: {
        prompt: "Write three differences between the methods of Gandhiji and Subhash Chandra Bose.",
        steps: [
          "Means: Gandhiji relied on non-violent satyagraha; Bose was ready to use an armed force, the INA.",
          "Help: Gandhiji relied on the Indian people; Bose also sought help from Germany and Japan.",
          "The war: Bose saw the war as the moment to strike with an army; Gandhiji answered it with the non-violent Quit India Movement.",
        ],
        answer: "Non-violence against armed struggle, the people alone against foreign help, and a mass movement against an army during the war",
      },
      selfCheckExample: {
        prompt: "Where, and in which year, did Bose set up the Provisional Government of Free India?",
        steps: [
          "He took command of the INA in South East Asia during the Second World War.",
          "He set up the government at Singapore in 1943.",
        ],
        answer: "At Singapore, in 1943",
      },
      practiceSet: [
        { prompt: "Which party did Subhash Chandra Bose form in 1939?", answer: "The Forward Bloc" },
        { prompt: "At which two sessions was Bose elected President of the Congress?", answer: "Haripura (1938) and Tripuri (1939)" },
        { prompt: "Give one slogan of Subhash Chandra Bose.", answer: "\"Delhi Chalo\" (also \"Give me blood, and I will give you freedom\")" },
      ],
      pyqExampleId: "40b837a7-45e8-4ab6-a38b-1f02deb87ad8",
      traps: [
        {
          title: "Bose founded the INA",
          body: "Bose took command of the Indian National Army; he did not start it. Write that he led it and set up the Provisional Government of Free India.",
        },
        {
          title: "A list with no justification",
          body: "\"Justify\" wants the facts and then why they mattered: end with how the INA and its trials roused the nation and weakened British rule.",
        },
      ],
    },
  ],
};
