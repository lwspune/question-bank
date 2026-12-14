import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_POWER_NOTE: SubtopicNote = {
  subtopicName: "Dams, Irrigation and Power",
  title: "Dams, Irrigation and Power",
  oneLineDefinition:
    "The other names of Maharashtra's big reservoirs, which district holds each dam, and where its hydel, thermal and solar power stations stand.",
  whyItMatters:
    "Seventeen questions in the bank, most of them pairing tables of a dam or power station with its district. Learn the names in the two tables below.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmpo-dams",
      name: "Dams and reservoirs",
      intuition:
        "Several reservoirs are better known by a second name, and the paper asks for that name.",
      definition:
        "- **Ujani** reservoir is **Yashwant Sagar**; **Koyna** reservoir is **Shivaji Sagar**.\n" +
        "- **Bhandardara** dam (Ahmednagar) is the **Wilson dam**, and its lake is **Arthur Lake**.\n" +
        "- Irrigation dams: **Kanher** (Satara), **Mukane** (Nashik), **Vishnupuri** (Nanded), **Bembla** (Yavatmal).\n" +
        "- The old irrigation tanks of **Chandrapur** and **Bhandara** are called **Malguzari** tanks (जलसिंचन).",
      table: {
        columns: ["Dam or tank", "Other name or district"],
        rows: [
          { cells: ["Ujani", "Yashwant Sagar; Solapur"], pyqExampleId: "e2e45cd2-736d-4bb9-af35-41ce278e952a" },
          { cells: ["Koyna", "Shivaji Sagar"], pyqExampleId: "e2e45cd2-736d-4bb9-af35-41ce278e952a" },
          { cells: ["Bhandardara", "Wilson dam, Arthur Lake; Ahmednagar"], pyqExampleId: "9c4fb766-906a-4580-ad3a-f6247153719d" },
          { cells: ["Kanher", "Satara"], pyqExampleId: "e6dadeda-5616-4170-abad-4c0146c8d2b9" },
          { cells: ["Mukane", "Nashik"], pyqExampleId: "e6dadeda-5616-4170-abad-4c0146c8d2b9" },
          { cells: ["Vishnupuri", "Nanded"], pyqExampleId: "e6dadeda-5616-4170-abad-4c0146c8d2b9" },
          { cells: ["Bembla", "Yavatmal"], pyqExampleId: "e6dadeda-5616-4170-abad-4c0146c8d2b9" },
          { cells: ["Malguzari tanks", "Chandrapur and Bhandara"], pyqExampleId: "245b960d-38d0-44c5-8be9-a75959d98ac5" },
        ],
      },
      pyqExampleId: "9c4fb766-906a-4580-ad3a-f6247153719d",
      selfCheckExample: {
        prompt: "Which dam is called the Wilson dam, with Arthur Lake behind it?",
        steps: [
          "Wilson dam and Arthur Lake are the British-era names of one dam in Ahmednagar district.",
          "That dam is Bhandardara, on the Pravara.",
        ],
        answer: "Bhandardara dam.",
      },
      practiceSet: [
        { prompt: "What is the Ujani reservoir also called?", answer: "Yashwant Sagar" },
        { prompt: "What is the Koyna reservoir also called?", answer: "Shivaji Sagar" },
        { prompt: "What are the traditional irrigation lakes of Chandrapur and Bhandara called?", answer: "Malguzari tanks" },
      ],
      traps: [
        {
          title: "Sambhaji Sagar is a decoy",
          body: "The options mix in **Sambhaji Sagar** and **Amrut Sagar**. Ujani is **Yashwant Sagar**, Koyna is **Shivaji Sagar**.",
        },
        {
          title: "Malguzari, not Johad",
          body: "**Johad** is a Rajasthan water-harvesting structure. Vidarbha's traditional tanks are **Malguzari** tanks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmpo-power",
      name: "Power stations",
      intuition:
        "Hydel stations sit where the Sahyadri drops steeply to the Konkan; thermal stations sit near coal or big cities.",
      definition:
        "- Hydel (जलविद्युत): **Khopoli** was the **first**; **Koyna** is the **largest**.\n" +
        "- **Bhira** and **Bhivpuri** are in **Raigad**; **Vir** is in **Pune**; **Warna** is in **Sangli**.\n" +
        "- Thermal (औष्णिक): **Chola** (Thane), **Turbhe** (Mumbai), **Fekari** (Bhusawal, Jalgaon), **Paras** (Akola).\n" +
        "- A **150 MW** solar project stands in **Dhule** district, North Maharashtra.",
      table: {
        columns: ["Station", "District or fact"],
        rows: [
          { cells: ["Khopoli", "First hydel station"], pyqExampleId: "1d60eb0e-a93b-4078-af84-5ffeedfa5e8d" },
          { cells: ["Koyna", "Largest hydel project"], pyqExampleId: "42b39361-b559-477f-84d8-c07c656e7ef0" },
          { cells: ["Bhira, Bhivpuri", "Raigad"], pyqExampleId: "b516cd6a-b221-44ab-a06e-69f0b8750ba8" },
          { cells: ["Vir", "Pune"], pyqExampleId: "64327830-f123-433a-b0cf-524ee3dac8ba" },
          { cells: ["Warna", "Sangli"], pyqExampleId: "3c697ce2-8a46-482a-b295-937c257b774b" },
          { cells: ["Chola (thermal)", "Thane"], pyqExampleId: "61b57ad4-b4f3-4297-aa30-895edd996507" },
          { cells: ["Fekari (thermal)", "Bhusawal"], pyqExampleId: "61b57ad4-b4f3-4297-aa30-895edd996507" },
          { cells: ["Paras (thermal)", "Akola"], pyqExampleId: "61b57ad4-b4f3-4297-aa30-895edd996507" },
          { cells: ["150 MW solar", "Dhule"], pyqExampleId: "db6e316c-0fc5-4c10-8600-1f407a149cbe" },
        ],
      },
      pyqExampleId: "64327830-f123-433a-b0cf-524ee3dac8ba",
      selfCheckExample: {
        prompt: "Which of Vaitarna, Yeldari, Bhira and Bhivpuri are hydel stations in Raigad?",
        steps: [
          "Vaitarna and Yeldari both lie outside Raigad; Yeldari is in Marathwada.",
          "Bhira and Bhivpuri both lie on the Sahyadri edge in Raigad.",
        ],
        answer: "Bhira and Bhivpuri.",
      },
      practiceSet: [
        { prompt: "Which was Maharashtra's first hydel station?", answer: "Khopoli" },
        { prompt: "In which district is the Paras thermal station?", answer: "Akola" },
        { prompt: "In which district is the Warna project?", answer: "Sangli" },
      ],
      traps: [
        {
          title: "First is Khopoli, largest is Koyna",
          body: "The two questions sit side by side. **Khopoli** came **first**; **Koyna** is the **largest**.",
        },
        {
          title: "Kanher is Satara, Ujani is Solapur",
          body: "A pairing table lists **Kanher**, **Bhira**, **Warna** and **Ujani**: Satara, Raigad, Sangli and Solapur, in that order.",
        },
      ],
    },
  ],
};
