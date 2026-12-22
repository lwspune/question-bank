import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_LOCAL_NOTE: SubtopicNote = {
  subtopicName: "Local Government",
  title: "Local Government",
  oneLineDefinition:
    "Local government takes power down to villages and towns: the Gram Sabha, Gram Panchayat, Panchayat Samiti and Zila Parishad in rural areas, the Patwari and Tehsildar for land records, and municipal bodies in cities.",
  whyItMatters:
    "8 questions, from four Paper II papers: both December 2024 papers and the 7 and 8 February 2026 papers. The papers ask about the Gram Sabha and its Secretary, who is elected and who is appointed, the aim of Panchayati Raj (decentralisation, not centralisation), the order of the tiers and what each tier does, rural land officials, and what a Municipal Corporation does.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xsplo-panchayat",
      name: "Panchayati Raj",
      intuition:
        "Decisions about a village well are best made by the people who drink from it, not by an office in a faraway capital.",
      definition:
        "- **Panchayati Raj** is **democratic decentralisation**: power is taken down to the village so that people **take part** in decisions about their own area (**participatory governance**). It is decentralisation, not centralisation.\n" +
        "- **Gram Sabha:** a meeting of **all adults** who live in the area of a panchayat and are voters. It is the base. It **approves the work** of the Gram Panchayat and the list of families **below the poverty line (BPL)**, and keeps the panchayat accountable.\n" +
        "- **Gram Panchayat:** the village is divided into **wards**; each ward elects a **ward member (panch)**, and the village elects the **Sarpanch** (Panchayat President). It does works such as maintaining **water sources**, roads and drains.\n" +
        "- The **Secretary** of the Gram Panchayat is also the Secretary of the Gram Sabha. The Secretary is **not elected** but **appointed by the government**; he or she **calls the meetings** and **keeps the record** of proceedings.\n" +
        "- The tiers, from the bottom: **Gram Sabha → Gram Panchayat → Panchayat Samiti** (block level, called Janpad Panchayat in some states), which **coordinates** the panchayats under it **→ Zila Parishad** (district level), which also regulates the distribution of money among Gram Panchayats.\n" +
        "- In towns, **ward councillors** are elected to the Municipal Council or Corporation.",
      table: {
        columns: ["Body or person", "How chosen", "Key work"],
        rows: [
          {
            cells: ["Gram Sabha Secretary", "Appointed by the government", "Calls meetings, keeps records"],
            pyqExampleId: "6d808a7d-2b11-4047-bae3-f0dab53b5415",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["Ward member, Sarpanch, ward councillor", "Elected", "Represent the people of a ward, village or town ward"],
            pyqExampleId: "87d7b605-5682-4065-9f42-134c11abe62b",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["Gram Sabha; Gram Panchayat; Janpad Panchayat; Zila Parishad", "Gram Sabha is all adult voters; the others are elected bodies", "Approves the BPL list; maintains water sources; coordinates panchayats; regulates money among panchayats"],
            pyqExampleId: "3eff83ce-cdf4-4349-8e87-5e987e242825",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["Panchayati Raj as a whole", "A system of elected local self-government", "Participatory governance through democratic decentralisation"],
            pyqExampleId: "fd81450b-d998-414d-acff-dda3a76f70ff",
            noteAmber: "Paper II, 14 December 2024: cultural homogeneity and religious diversity are not its aims.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "At a meeting of all the adult voters of a village, the people question why the new hand-pump has not been fixed. Which body is meeting, and what is it doing?",
        steps: [
          "A meeting of all adult voters of the panchayat area is the Gram Sabha.",
          "By questioning the Gram Panchayat about its work, it is keeping the panchayat accountable.",
        ],
        answer: "The Gram Sabha, keeping the Gram Panchayat accountable",
      },
      practiceSet: [
        { prompt: "Is the Secretary of the Gram Panchayat elected?", answer: "No. The Secretary is appointed by the government." },
        { prompt: "Which tier of Panchayati Raj works at the district level?", answer: "The Zila Parishad." },
        { prompt: "Who is the head of the Gram Panchayat?", answer: "The Sarpanch (Panchayat President)." },
        { prompt: "Which body approves the list of families below the poverty line?", answer: "The Gram Sabha." },
      ],
      pyqExampleId: "a281c7d6-42e0-4e43-a92f-b05bcf14a352",
      traps: [
        {
          title: "The Secretary is appointed",
          body: "Ward members, the Sarpanch and ward councillors are elected. The Secretary is a government appointee, the usual 'incorrect statement'.",
        },
        {
          title: "Decentralisation, not centralisation",
          body: "Any statement calling Panchayati Raj a centralisation of power is false.",
        },
        {
          title: "Gram Sabha is the base",
          body: "In hierarchy items the Gram Sabha comes first, then the Gram Panchayat, Panchayat Samiti and Zila Parishad.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xsplo-administration",
      name: "Rural and urban administration",
      intuition:
        "When two farmers quarrel about where one field ends and the next begins, the land records keeper is the person who settles it.",
      definition:
        "- **Rural administration:** the **Patwari** keeps the **land records** of a group of villages and measures land. The post has other names in different states: **Lekhpal**, Kanungo, Karamchari, Village Officer.\n" +
        "- The **Tehsildar** supervises the Patwaris and the land revenue work of a **tehsil**, and hears land disputes. Above them all in a district is the **District Collector**.\n" +
        "- Keeping **law and order** is the work of the **police**, which comes under the **state government**.\n" +
        "- **Urban administration:** big cities have a **Municipal Corporation**, smaller towns a **Municipal Council**. Elected **ward councillors** decide on issues; the **Commissioner** and other officials are **appointed** to carry out the work.\n" +
        "- A municipal body provides **water, sanitation and garbage collection, street lights, parks, schools and hospitals**, and raises money through **property and other local taxes**.",
      table: {
        columns: ["Official or body", "Rural or urban", "Work"],
        rows: [
          { cells: ["Patwari, Lekhpal, Tehsildar", "Rural", "Land records and land revenue"] },
          { cells: ["Ward councillor", "Urban", "Elected member of the municipal body"] },
          { cells: ["Municipal Commissioner", "Urban", "Appointed officer who carries out decisions"] },
          { cells: ["Municipal Corporation", "Urban", "Water, sanitation, street lights, parks, schools"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A farmer in a village needs a copy of the record showing how much land he owns. Which official should he approach first?",
        steps: [
          "Land records of a group of villages are kept by the Patwari (Lekhpal in some states).",
          "So he goes to the Patwari; disputes he cannot settle go up to the Tehsildar.",
        ],
        answer: "The Patwari",
      },
      practiceSet: [
        { prompt: "Who supervises the Patwaris of a tehsil?", answer: "The Tehsildar." },
        { prompt: "Is the Municipal Commissioner elected?", answer: "No. The Commissioner is appointed." },
        { prompt: "Name two services a Municipal Corporation provides.", answer: "Any two: water, sanitation, garbage collection, street lights, parks, schools, hospitals." },
        { prompt: "Which government is responsible for law and order through the police?", answer: "The state government." },
      ],
      pyqExampleId: "fe2361d0-e4ee-46b5-b35d-7a3e5bae643a",
      traps: [
        {
          title: "Ward councillors are urban",
          body: "A Ward Councillor sits on a municipal body in a town, so he is not part of rural administration.",
        },
        {
          title: "Law and order is not a municipal job",
          body: "A Municipal Corporation runs civic services; policing comes under the state government.",
        },
      ],
    },
  ],
};
