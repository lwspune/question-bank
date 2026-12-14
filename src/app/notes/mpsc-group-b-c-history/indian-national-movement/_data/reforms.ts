import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_INM_REFORMS_NOTE: SubtopicNote = {
  subtopicName: "Constitutional Reforms and the Road to Independence",
  title: "Constitutional Reforms and the Road to Independence",
  oneLineDefinition:
    "The reforms of 1909 and 1919 and the committee that reviewed them, the Nehru Report, the Round Table Conferences and the Communal Award, the Act of 1935, and the Cabinet Mission.",
  whyItMatters:
    "Fifteen questions in the bank. Two ask you to put events in order and five are about the Act of 1935 or the Communal Award, so this page is a timeline. Learn the years 1909 to 1946 in sequence, then what each Act set up.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscginmrf-1919",
      name: "The reforms of 1909 and 1919",
      intuition:
        "Britain answered each wave of protest with a reform: Morley-Minto in 1909, Montagu-Chelmsford in 1919. MPSC asks why 1919 came, who drafted it and who reviewed it.",
      definition:
        "- **Lord Morley** said that a demand for freedom for the colonies was like **asking for the moon**.\n" +
        "- The **reforms of 1919** came because of unrest from the **revolutionary movement**, the **Congress-League alliance**, the **reunion of moderates and extremists**, and the situation after the **First World War**.\n" +
        "- The **Montagu-Chelmsford Report** was published in **July 1918**; **Bhupendranath Basu** sat on the committee that helped **Lord Chelmsford** draft the scheme.\n" +
        "- The **Muddiman Committee (1924)** inquired into the **defects of the 1919 Act**.",
      table: {
        columns: ["Event", "Detail"],
        rows: [
          { cells: ["\"Asking for the moon\"", "Lord Morley"], pyqExampleId: "554dc668-4622-4517-8583-49b392191e31" },
          { cells: ["Montagu-Chelmsford Report", "July 1918"], pyqExampleId: "c80dac5b-63a0-4931-984f-0cc8c14df2e9" },
          { cells: ["Helped draft the 1919 scheme", "Bhupendranath Basu"], pyqExampleId: "f1541947-3699-42a6-b40d-86e5ebeee87a" },
          { cells: ["Review of the 1919 Act", "Muddiman Committee, 1924"], pyqExampleId: "92e7844d-b27e-4e26-91ea-8580262b1d4d" },
        ],
      },
      pyqExampleId: "92e7844d-b27e-4e26-91ea-8580262b1d4d",
      selfCheckExample: {
        prompt: "Which committee inquired into the defects of the Act of 1919?",
        steps: [
          "The Act's working was reviewed in 1924, before the Simon Commission.",
          "The body was the Muddiman Committee, under Sir Alexander Muddiman.",
        ],
        answer: "The Muddiman Committee.",
      },
      practiceSet: [
        { prompt: "In which month and year was the Montagu-Chelmsford Report published?", answer: "July 1918" },
        { prompt: "Who said that freedom for the colonies was like asking for the moon?", answer: "Lord Morley" },
        { prompt: "Which Indian helped Lord Chelmsford draft the scheme of 1919?", answer: "Bhupendranath Basu" },
      ],
      traps: [
        {
          title: "Muddiman, not Simon or Hunter",
          body: "The **Simon Commission (1927)** was a statutory commission; the **Hunter Committee** looked into the Punjab disturbances. The **review of the 1919 Act** was the **Muddiman Committee**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmrf-rtc",
      name: "Round Tables and the Communal Award",
      intuition:
        "Between 1928 and 1932 the question was how India should be governed: the Nehru Report answered for India, three Round Table Conferences (गोलमेज परिषद) met in London, and the British Prime Minister imposed the Communal Award (जातीय निवाडा).",
      definition:
        "- **Nehru Report**: **1928**.\n" +
        "- **Gandhi-Irwin Pact**: **March 1931**.\n" +
        "- **Second Round Table Conference**: **September to December 1931**. There were **three** Round Table Conferences in **London**, **1930 to 1932**.\n" +
        "- **Communal Award**: declared by Prime Minister **Ramsay MacDonald** on **16 August 1932**.\n" +
        "- A longer chain MPSC asks: **Gandhi-Irwin Pact (1931)**, death of **King George V (1936)**, **Japan** enters the Second World War (**1941**), **Royal Indian Navy mutiny (1946)**.",
      table: {
        columns: ["Event", "Date"],
        rows: [
          { cells: ["Nehru Report", "1928"], pyqExampleId: "13344ea3-76eb-4ad0-bc0b-92e3f8da14e9" },
          { cells: ["Round Table Conferences (three)", "1930 to 1932"], pyqExampleId: "2038f36d-1458-4840-bd80-3d3008773c6c" },
          { cells: ["Communal Award, Ramsay MacDonald", "16 August 1932"], pyqExampleId: "d1003ae8-9a4f-41a3-9838-68e8fabd19b8" },
          { cells: ["Royal Indian Navy mutiny", "1946"], pyqExampleId: "49e3b8c1-bcf4-4be6-8464-93b7ef7930db" },
        ],
      },
      pyqExampleId: "13344ea3-76eb-4ad0-bc0b-92e3f8da14e9",
      selfCheckExample: {
        prompt: "Put in order: Communal Award, Nehru Report, Second Round Table Conference, Gandhi-Irwin Pact.",
        steps: [
          "Nehru Report 1928; Gandhi-Irwin Pact March 1931.",
          "Second Round Table Conference late 1931; Communal Award August 1932.",
        ],
        answer: "Nehru Report, Gandhi-Irwin Pact, Second Round Table Conference, Communal Award.",
      },
      practiceSet: [
        { prompt: "On which date was the Communal Award declared?", answer: "16 August 1932" },
        { prompt: "Which British Prime Minister declared the Communal Award?", answer: "Ramsay MacDonald" },
        { prompt: "How many Round Table Conferences were held?", answer: "Three" },
      ],
      traps: [
        {
          title: "16 August, not 17 or 18",
          body: "MPSC set the **date** of the Communal Award with options a day apart. It is **16 August 1932**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmrf-1935",
      name: "The Act of 1935 and the Cabinet Mission",
      intuition:
        "The Act of 1935 was the longest Britain ever passed for India, and Indian leaders condemned it. Eleven years later a three-member Cabinet Mission came to plan the handover.",
      definition:
        "- The **Government of India Act, 1935** set up a **Federal Court**, the **Reserve Bank of India** and a **Federal Railway Authority**, and created separate constituencies for **Anglo-Indians, Indian Christians and Sikhs**.\n" +
        "- **Nehru** called it **a new charter of slavery**; **Rajagopalachari** called it **worse than dyarchy**.\n" +
        "- The **High Commissioner for India** in London came earlier, with the **Act of 1919**.\n" +
        "- The **Cabinet Mission (1946)** had three members: **Lord Pethick-Lawrence**, **Sir Stafford Cripps** and **A. V. Alexander**.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Set up by the 1935 Act", "Federal Court, RBI, Federal Railway Authority"], pyqExampleId: "7856699f-6b67-4ab2-bf48-6fbefd1325c5" },
          { cells: ["\"A new charter of slavery\"", "Jawaharlal Nehru on the 1935 Act"], pyqExampleId: "5752795d-dc61-4a7c-801f-7966245e4bdf" },
          { cells: ["\"Worse than dyarchy\"", "Rajagopalachari"], pyqExampleId: "6652acad-fd2f-42e1-a052-292650da93ed" },
          { cells: ["Cabinet Mission", "Pethick-Lawrence, Cripps, A. V. Alexander"], pyqExampleId: "93997612-0932-49e7-9675-9f16b3c02b9f" },
        ],
      },
      pyqExampleId: "5752795d-dc61-4a7c-801f-7966245e4bdf",
      selfCheckExample: {
        prompt: "Name the three members of the Cabinet Mission.",
        steps: [
          "The Cabinet Mission came to India in 1946.",
          "Its members were Lord Pethick-Lawrence, Sir Stafford Cripps and A. V. Alexander.",
        ],
        answer: "Pethick-Lawrence, Cripps and A. V. Alexander.",
      },
      practiceSet: [
        { prompt: "Which Act did Nehru call a new charter of slavery?", answer: "The Government of India Act, 1935" },
        { prompt: "Was Mountbatten a member of the Cabinet Mission?", answer: "No" },
        { prompt: "Which court did the Act of 1935 set up?", answer: "The Federal Court" },
      ],
      traps: [
        {
          title: "The High Commissioner is 1919, not 1935",
          body: "Lists for the **1935 Act** slip in the **High Commissioner**. That office came with the **Act of 1919**.",
        },
        {
          title: "Mountbatten and William Wood were not in the Mission",
          body: "The Cabinet Mission was **Pethick-Lawrence, Cripps and Alexander** only. **Mountbatten** came in 1947 as Viceroy.",
        },
      ],
    },
  ],
};
