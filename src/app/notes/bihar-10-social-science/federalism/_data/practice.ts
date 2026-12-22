import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_FE_PRACTICE_NOTE: SubtopicNote = {
  subtopicName: "How is Federalism Practised",
  title: "How Federalism Is Practised: Languages, New States and the Centre with the States",
  oneLineDefinition:
    "Indian federalism works in practice through a language policy that protects many languages, States redrawn on the basis of language and culture, and bodies such as the Governor's office and the National Development Council that link the Centre with the States.",
  whyItMatters:
    "10 questions, the second most of any page here. The Bihar paper asked how many languages the Eighth Schedule holds and which Schedule lists them (2024, 2025, 2026), the 22nd State and the State Meghalaya came from (2024, 2025), who chaired the States Reorganisation Commission (2025), who appoints the Governor and what the National Development Council was for (2025), the year of the Planning Commission (2024), and in a written answer of 2024, how federalism helps national integration.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxfe-scheduled-languages",
      name: "Language policy and the Scheduled Languages",
      intuition:
        "India speaks hundreds of mother tongues and none of them is spoken by most Indians. So the Constitution chose not to crown one language. It protects many, and lets every State work in its own.",
      definition:
        "- The Constitution gives **no language** the status of **national language**.\n" +
        "- **Hindi** is the **official language** of the Union. It is the mother tongue of only about 40 per cent of Indians, so other languages are protected.\n" +
        "- The **Eighth Schedule** lists **22 languages**, called the **Scheduled Languages**. Hindi is one of them, so there are 21 Scheduled Languages besides Hindi.\n" +
        "- A candidate in an examination for a Central Government post may write it in any Scheduled Language.\n" +
        "- Each State has its **own official language**, and much State work is done in it.\n" +
        "- English was to stop being an official language in **1965**. Non-Hindi States, above all **Tamil Nadu**, protested, and the Centre agreed to keep **English along with Hindi**.",
      table: {
        columns: ["Schedule", "What it holds"],
        rows: [
          { cells: ["Seventh Schedule", "The Union List, the State List and the Concurrent List"] },
          {
            cells: ["Eighth Schedule", "The 22 Scheduled Languages, Hindi among them"],
            noteAmber: "Board 2026 asked which Schedule gives place to the Scheduled Languages.",
            pyqExampleId: "f9085390-e5bc-413f-ac22-eb56028501ed",
          },
        ],
        caption: "Lists in the Seventh, languages in the Eighth: the two Schedules are the usual swap in the options.",
      },
      selfCheckExample: {
        prompt: "Is Hindi the national language of India? Give a reason.",
        steps: [
          "No. The Constitution gives no language the status of national language.",
          "Hindi is the official language of the Union, used for its work along with English.",
        ],
        answer: "No: Hindi is the official language, and India has no national language",
      },
      practiceSet: [
        { prompt: "What are the languages listed in the Eighth Schedule called?", answer: "Scheduled Languages" },
        { prompt: "In which year was English to stop being used for official work?", answer: "1965" },
        { prompt: "In which State did the protest to keep English become violent?", answer: "Tamil Nadu" },
        { prompt: "Which language is the official language of the Union?", answer: "Hindi" },
      ],
      pyqExampleId: "f9085390-e5bc-413f-ac22-eb56028501ed",
      traps: [
        {
          title: "Forgetting that Hindi is a Scheduled Language",
          body: "The Eighth Schedule holds 22 languages in all, Hindi included. A question that says besides Hindi wants one less than the total.",
        },
        {
          title: "Hindi as the national language",
          body: "Hindi is the official language. The Constitution names no national language, so a statement calling Hindi the national language is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxfe-states-reorganisation",
      name: "Linguistic States and the making of new States",
      intuition:
        "The map of India in 1947 looks very different from the map today. Old States were redrawn so that people speaking one language lived together, and new States kept being added. Each change gave people a government closer to them, and the country grew more united, not less.",
      definition:
        "- **Linguistic States:** State borders were redrawn so that people who speak the **same language** live in one State. **Andhra State** (1953) was the first formed on the basis of language.\n" +
        "- The **States Reorganisation Commission** was set up in **1953** under **Justice Fazal Ali**. On its report the States were reorganised on linguistic lines in **1956**.\n" +
        "- Some States were made on the basis of **culture, ethnicity or geography**, not language: **Nagaland, Uttarakhand and Jharkhand**.\n" +
        "- Leaders feared that linguistic States would break up the country. In fact they made India **more united** and made **administration easier**.",
      table: {
        columns: ["State", "How it was formed"],
        rows: [
          { cells: ["Meghalaya", "Carved out of **Assam**: an autonomous State in 1970, a full State in 1972"] },
          { cells: ["Sikkim", "Joined India as its **22nd State** in **1975**"] },
          { cells: ["Mizoram, Arunachal Pradesh, Goa", "Became States in **1987**, after Sikkim"] },
          { cells: ["Jharkhand", "Carved out of **Bihar** in **2000**"] },
          { cells: ["Uttarakhand, Chhattisgarh", "Carved out of Uttar Pradesh and Madhya Pradesh in **2000**"] },
        ],
        caption: "Sikkim is the answer for the 22nd State. Mizoram and Goa came later, in 1987.",
      },
      selfCheckExample: {
        prompt: "Which State was carved out of Bihar, in which year, and on what basis?",
        steps: [
          "Jharkhand was carved out of Bihar in 2000.",
          "It was made to recognise differences of culture, ethnicity and geography, not language.",
        ],
        answer: "Jharkhand, in 2000, on the basis of culture, ethnicity and geography",
      },
      practiceSet: [
        { prompt: "Which was the first State formed on the basis of language?", answer: "Andhra State (1953)" },
        { prompt: "In which year were the States reorganised on linguistic lines?", answer: "1956" },
        { prompt: "Name a State made on the basis of culture or geography rather than language.", answer: "Nagaland (or Uttarakhand, or Jharkhand)" },
        { prompt: "Did linguistic States weaken the unity of India?", answer: "No. They made the country more united and made administration easier" },
      ],
      pyqExampleId: "cd2f54dc-5b2e-46ad-983c-5fb6b662ba4d",
      traps: [
        {
          title: "Sardar Patel as head of the Commission",
          body: "Sardar Patel led the joining of the princely states. The States Reorganisation Commission was headed by Justice Fazal Ali.",
        },
        {
          title: "Meghalaya from Nagaland",
          body: "Meghalaya was carved out of Assam. Nagaland, Mizoram and Arunachal Pradesh were also once parts of Assam, but the question asks about Meghalaya.",
        },
        {
          title: "Linguistic States divided India",
          body: "That was the fear in the 1950s. In practice the linguistic States made India more united and easier to govern.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxfe-centre-and-states",
      name: "The Centre and the States: the Governor, planning and national integration",
      intuition:
        "A federation needs threads that tie the Centre to the States, or the two would pull apart. In India the Governor's office and joint planning bodies are such threads, and the sharing of power itself keeps every region feeling part of one nation.",
      definition:
        "- **Governor:** the constitutional head of a State, **appointed by the President** of India on the advice of the Union Government. The Governor is a link between the Centre and the State.\n" +
        "- **Planning Commission:** set up in **1950**, with the Prime Minister as its chairman, to make the Five Year Plans. **NITI Aayog** replaced it in **2015**.\n" +
        "- **National Development Council:** formed in **1952** so that the **States take part in economic planning**. Its members are the Prime Minister, Union ministers and the Chief Ministers of all States; it approved the Five Year Plans.\n" +
        "- **Federalism and national integration:** a written answer is laid out in points, each point a cause with its effect: respect for languages, linguistic States, shared power, local government, help for backward States.",
      authoredExample: {
        prompt: "Explain the position of the Governor in a State of India.",
        steps: [
          "Who: the Governor is the constitutional head of the State.",
          "Appointment: the Governor is appointed by the President of India, on the advice of the Union Government.",
          "Work: the State government is run in the Governor's name, while the real power lies with the Chief Minister and the council of ministers.",
          "Link: the Governor keeps the Union Government informed about the State and so links the Centre with the State.",
        ],
        answer: "The Governor is the constitutional head of a State, appointed by the President, and links the Centre with the State",
      },
      selfCheckExample: {
        prompt: "Why was the National Development Council formed, and who are its members?",
        steps: [
          "It was formed in 1952 so that the States could take part in economic planning.",
          "Its members are the Prime Minister, the Union ministers and the Chief Ministers of all the States.",
        ],
        answer: "For the States to share in planning; the Prime Minister, Union ministers and all Chief Ministers",
      },
      practiceSet: [
        { prompt: "Who appoints the Governor of a State?", answer: "The President of India" },
        { prompt: "In which year was the Planning Commission set up?", answer: "1950" },
        { prompt: "Which body replaced the Planning Commission in 2015?", answer: "NITI Aayog" },
        { prompt: "Who is the constitutional head of a State of India?", answer: "The Governor" },
      ],
      pyqExampleId: "c75bc979-4273-4ac4-81de-5e8d6252cacd",
      traps: [
        {
          title: "The Prime Minister appoints the Governor",
          body: "The Governor is appointed by the President. The Prime Minister and the Union Government only advise the President.",
        },
        {
          title: "Planning Commission and National Development Council swapped",
          body: "The Planning Commission (1950) made the plans. The National Development Council (1952) was formed so that the States share in planning.",
        },
        {
          title: "Points with no reason",
          body: "\"Language policy, linguistic States\" as bare words earn little in a written answer. Write each point as a sentence that says how it keeps the country united.",
        },
      ],
    },
  ],
};
