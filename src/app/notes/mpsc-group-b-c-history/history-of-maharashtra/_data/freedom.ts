import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_MH_FREEDOM_NOTE: SubtopicNote = {
  subtopicName: "Revolutionaries, Freedom Struggle and Samyukta Maharashtra",
  title: "Revolutionaries, Freedom Struggle and Samyukta Maharashtra",
  oneLineDefinition:
    "Vasudev Balwant Phadke and the secret societies, the Quit India movement in Satara and Tasgaon, the princely states' people's movements, and the making of Maharashtra in 1960.",
  whyItMatters:
    "Thirteen questions in the bank. Three are about Vasudev Balwant Phadke, and four are lists or matches of names. Learn Phadke first, then each group of leaders by place.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgmhfr-revolutionaries",
      name: "Phadke and the secret societies",
      intuition:
        "Armed resistance in Maharashtra began with one government clerk who raised a band of Ramoshis in 1879; the secret societies of Vidarbha and Belgaum followed.",
      definition:
        "- **Vasudev Balwant Phadke** is called the **first revolutionary** (आद्य क्रांतिकारक). With his comrades he made his **first raid on Dhamari** village (1879).\n" +
        "- Organisers of **secret militant societies** and their areas:\n" +
        "- **Shridhar Paranjape**: **Wardha and Nagpur**.\n" +
        "- **Dr. Siddhanath Kane**: **Yavatmal**.\n" +
        "- **Dadasaheb Khaparde**: **Amravati**.\n" +
        "- **Gangadhar Deshpande**: **Belgaum**.",
      table: {
        columns: ["Person", "Fact"],
        rows: [
          { cells: ["Vasudev Balwant Phadke", "First revolutionary"], pyqExampleId: "56500ce4-4cff-4a49-a008-d573915c9819" },
          { cells: ["Vasudev Balwant Phadke", "First raid at Dhamari"], pyqExampleId: "d2053d4f-55b7-4bab-89b8-70db98b8a009" },
          { cells: ["Shridhar Paranjape", "Wardha and Nagpur"], pyqExampleId: "f59b19f8-fcc1-4314-8050-acc3020fdb18" },
          { cells: ["Dadasaheb Khaparde", "Amravati"] },
          { cells: ["Gangadhar Deshpande", "Belgaum"] },
        ],
      },
      pyqExampleId: "56500ce4-4cff-4a49-a008-d573915c9819",
      selfCheckExample: {
        prompt: "Which village did Vasudev Balwant Phadke raid first?",
        steps: [
          "Phadke formed an armed band to raise money for a revolt against the British.",
          "Their first raid was on the village of Dhamari.",
        ],
        answer: "Dhamari.",
      },
      practiceSet: [
        { prompt: "Who is called the first revolutionary of India?", answer: "Vasudev Balwant Phadke" },
        { prompt: "In which area did Dr. Siddhanath Kane organise a secret society?", answer: "Yavatmal" },
        { prompt: "In which area did Gangadhar Deshpande organise a secret society?", answer: "Belgaum" },
      ],
      traps: [
        {
          title: "Phadke, not Savarkar, was the first",
          body: "**Savarkar** and **Shyamji Krishna Varma** came a generation later. The **first revolutionary** is **Vasudev Balwant Phadke**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhfr-quit",
      name: "Satara, Tasgaon and the War Council",
      intuition:
        "In 1942 the underground movement (भूमिगत चळवळ) started first in Satara, where a parallel government later ruled the countryside. MPSC asks the leaders, place by place.",
      definition:
        "- The **underground movement** of 1942 started first in **Satara** district.\n" +
        "- The members of the **War Council** (वॉर कौन्सिल) and their places: **G. V. Ketkar**, **Pune**; **V. V. Athalye**, **Satara**; **S. P. Patwardhan**, **Ratnagiri**; **V. V. Dastane**, **Bhusawal**.\n" +
        "- On **3 September 1942** a march on the **Mamledar's court at Tasgaon** was led by **Krishna Rama Kurhade**, **V. S. Page**, **Govind Khot** and **Dr. Y. K. Sovani**.\n" +
        "- Earlier, **Bal Gandharva** and **Keshavrao Bhosle** staged **Sangeet Manapaman** together and gave the takings, **Rs 15,000**, to the **Tilak Swarajya Fund**.",
      table: {
        columns: ["Event", "Detail"],
        rows: [
          { cells: ["Underground movement began", "Satara"], pyqExampleId: "414ef1dd-e12f-434b-917c-0bdb506b6bd8" },
          { cells: ["War Council", "Ketkar Pune, Athalye Satara, Patwardhan Ratnagiri, Dastane Bhusawal"], pyqExampleId: "ef87e9db-fa4a-43f2-8d1c-07e939414ed3" },
          { cells: ["March to Tasgaon court, 3 September 1942", "Kurhade, Page, Khot, Sovani"], pyqExampleId: "15bcabbd-3213-4e0d-a881-4b0ef1c635ca" },
          { cells: ["Sangeet Manapaman", "Rs 15,000 for the Tilak Swarajya Fund"], pyqExampleId: "f7ae0066-a2a1-447e-8fb1-fa96c6f640db" },
        ],
      },
      pyqExampleId: "414ef1dd-e12f-434b-917c-0bdb506b6bd8",
      selfCheckExample: {
        prompt: "For which fund did Bal Gandharva and Keshavrao Bhosle stage Sangeet Manapaman?",
        steps: [
          "The two stars performed Sangeet Manapaman together.",
          "They gave the Rs 15,000 collected to the Tilak Swarajya Fund.",
        ],
        answer: "The Tilak Swarajya Fund.",
      },
      practiceSet: [
        { prompt: "In which district did the underground movement of 1942 start first?", answer: "Satara" },
        { prompt: "On which date was the march to the Tasgaon Mamledar's court?", answer: "3 September 1942" },
        { prompt: "Which War Council member came from Bhusawal?", answer: "V. V. Dastane" },
      ],
      traps: [
        {
          title: "Satara, not Thane or Chandrapur",
          body: "The underground movement **started first** in **Satara**. Other districts joined later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhfr-states",
      name: "Princely states and Samyukta Maharashtra",
      intuition:
        "The princely states had their own freedom movements, and after 1947 the people fought again, this time for a Marathi-speaking state (संयुक्त महाराष्ट्र चळवळ).",
      definition:
        "- The **Kolhapur Praja Parishad** was founded (1939) through the efforts of **Madhavrao Bagal** and **Ratnappa Kumbhar**.\n" +
        "- **Swami Ramanand Tirth**, the architect of the **Hyderabad liberation struggle**, was born **Vyankatesh Bhavanrao Khedgikar**.\n" +
        "- **Senapati Bapat** took part in the **Goa liberation movement**, the **Hyderabad liberation movement**, the **Samyukta Maharashtra movement** and the **Maharashtra-Mysore border agitation**.\n" +
        "- **Yashwantrao Chavan** became the **first Chief Minister of Maharashtra** (1960).",
      table: {
        columns: ["Person", "Link"],
        rows: [
          { cells: ["Madhavrao Bagal, Ratnappa Kumbhar", "Kolhapur Praja Parishad"], pyqExampleId: "fe31bda7-107b-408f-8660-c5faa44ef478" },
          { cells: ["Swami Ramanand Tirth", "Hyderabad liberation; born V. B. Khedgikar"], pyqExampleId: "f97c08bf-4023-4379-ac66-306e719a0b8e" },
          { cells: ["Senapati Bapat", "Goa, Hyderabad, Samyukta Maharashtra, border agitation"], pyqExampleId: "25082ade-647f-46f4-a66e-7775fe7b0c7d" },
          { cells: ["Yashwantrao Chavan", "First Chief Minister of Maharashtra"], pyqExampleId: "ffdd005b-9143-4bcf-884c-7b32f605b873" },
        ],
      },
      pyqExampleId: "25082ade-647f-46f4-a66e-7775fe7b0c7d",
      selfCheckExample: {
        prompt: "Through whose efforts was the Kolhapur Praja Parishad founded?",
        steps: [
          "The Praja Parishad in Kolhapur State was started in 1939.",
          "Madhavrao Bagal founded it with Ratnappa Kumbhar.",
        ],
        answer: "Madhavrao Bagal and Ratnappa Kumbhar.",
      },
      practiceSet: [
        { prompt: "What was Swami Ramanand Tirth's original name?", answer: "Vyankatesh Bhavanrao Khedgikar" },
        { prompt: "Who became the first Chief Minister of Maharashtra?", answer: "Yashwantrao Chavan" },
        { prompt: "In how many of these movements did Senapati Bapat take part: Goa liberation, Hyderabad liberation, Samyukta Maharashtra, the border agitation?", answer: "All four" },
      ],
      traps: [
        {
          title: "Bapat joined all four movements",
          body: "Goa, Hyderabad, Samyukta Maharashtra and the border agitation: Senapati Bapat was in **all four**.",
        },
        {
          title: "Yashwantrao Chavan, not Vasantrao Naik",
          body: "**Vasantrao Naik** was Chief Minister later and longest. The **first** was **Yashwantrao Chavan**.",
        },
      ],
    },
  ],
};
