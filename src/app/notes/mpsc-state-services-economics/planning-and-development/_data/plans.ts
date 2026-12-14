import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PD_PLANS_NOTE: SubtopicNote = {
  subtopicName: "Five Year Plans, NITI Aayog and Planning Strategy",
  title: "Five Year Plans, NITI Aayog and Planning Strategy",
  oneLineDefinition:
    "What each Five Year Plan aimed at and achieved, the plan holiday, the poverty programmes and their years, and the ideas behind Indian planning: its strategy, objectives, perspective planning and NITI Aayog.",
  whyItMatters:
    "Twenty-two questions in the bank: fourteen on the Five Year Plans and programmes, eight on planning strategy and NITI Aayog.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspdpl-plans",
      name: "The Five Year Plans",
      intuition: "Tie each plan to its years, its theme or its one unusual feature.",
      definition:
        "- **First Plan 1951-56**, **Fourth 1969-74**. The **Second** built steel plants at **Rourkela, Bhilai and Durgapur** (Bokaro came later). **1966-69**: three annual plans, the **'plan holiday'**.\n" +
        "- **Seventh Plan**: the largest share went to **energy**. The **Tenth** first set **targets for each state**. Inflation averaged about **4 per cent** in the Ninth and **5 per cent** in the Tenth.\n" +
        "- **Eleventh** (2007-12): 'towards **faster and more inclusive** growth', with **27 monitorable targets** in **6** categories (including income and poverty, education, health, infrastructure, environment). **Twelfth** (2012-17): '**faster, sustainable and more inclusive** growth', with inclusiveness as poverty reduction, group equality, regional balance and income inequality.\n" +
        "- Programme years: **IRDP 1978**, **RLEGP 1983**, **Jawahar Rozgar Yojana 1989**, **SGRY 2001**. The **20-point programme** (26 June 1975) aimed at living standards and poverty alleviation.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Inflation in the 9th and 10th Plans", "4% and 5%"], pyqExampleId: "a13c20d1-ec07-405f-a5c3-e63ad769d628" },
          { cells: ["Plan that first set targets for each state", "Tenth"], pyqExampleId: "a727ef8c-c8a7-4e7d-a7dd-a0cd5f18e824" },
          { cells: ["Theme of the Eleventh Plan", "Towards faster and more inclusive development"], pyqExampleId: "4d4f723d-f284-42f1-b428-27fcc8d7d5f0" },
          { cells: ["Years of the 'plan holiday'", "1966-69"], pyqExampleId: "d7515bdb-fe14-4717-8ce3-a4db866d74de" },
          { cells: ["Steel plant not begun in the Second Plan", "Bokaro"], pyqExampleId: "c50f84c6-1eda-455a-a379-14a9f8c755c4" },
          { cells: ["Aim of the Twelfth Plan", "Faster, sustainable and more inclusive growth"], pyqExampleId: "e778e428-d21a-42bf-a8dd-6c4eb4c6de81" },
          { cells: ["Eleventh Plan inclusiveness targets", "Infrastructure, environment, income and poverty, education and health"], pyqExampleId: "1e28c6d7-c02a-4071-b80a-013dd4ceb134" },
          { cells: ["Categories of the Eleventh Plan's 27 targets", "6"], pyqExampleId: "79da9179-281e-430a-bd34-e7fbe8c6488f" },
          { cells: ["Years of the First and Fourth Plans", "1951-56 and 1969-74"], pyqExampleId: "44b9d391-b407-47d2-b4e6-f27de5792c13" },
          { cells: ["Dimensions of inclusiveness in the Twelfth Plan", "All four"], pyqExampleId: "8c3333cb-8b41-46a7-9f02-661e656267e7" },
          { cells: ["Largest allocation in the Seventh Plan", "Energy"], pyqExampleId: "9e548474-5db3-4d21-916f-b99dd3379068" },
          { cells: ["IRDP, RLEGP, JRY, SGRY with launch years", "1978, 1983, 1989, 2001"], pyqExampleId: "6cad756d-1406-41ef-870c-b8828b9304fe" },
          { cells: ["Objectives of the 20-point programme of 1975", "Living standards and poverty alleviation"], pyqExampleId: "f169d0e8-ff88-4c50-9815-457e03220eb1" },
        ],
      },
      pyqExampleId: "6cad756d-1406-41ef-870c-b8828b9304fe",
      selfCheckExample: {
        prompt: "Why are 1966-69 called the 'plan holiday'?",
        steps: ["The Fourth Plan was delayed after war and drought.", "Annual plans filled the gap."],
        answer: "Because three annual plans ran instead of a Five Year Plan.",
      },
      practiceSet: [{ prompt: "Which plan gave the largest share to energy?", answer: "The Seventh" }],
      traps: [
        {
          title: "Bokaro came later",
          body: "Bokaro was not a **Second Plan** plant; Rourkela, Bhilai and Durgapur were.",
        },
        {
          title: "Sustainable is the Twelfth",
          body: "'Faster and more **inclusive**' is the Eleventh; the Twelfth added '**sustainable**'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspdpl-strategy",
      name: "Planning strategy and NITI Aayog",
      intuition: "Indian planning aimed at growth, self-reliance, jobs, equity and modernisation; NITI Aayog replaced the Planning Commission in 2015.",
      definition:
        "- Early strategy: a sound **base for long-term growth**, priority to **industrialisation**, and emphasis on **capital goods**. Long-term objectives: growth, self-reliance, jobs, less inequality, an end to poverty, modernisation, and **inclusive (सर्वसमावेशक), sustainable** growth.\n" +
        "- Successful planning needs a planning body, data, targets and priorities, resources, and honest, efficient administration.\n" +
        "- **Perspective planning**: long-range targets set in advance for **15, 20 or 25 years**.\n" +
        "- Government's role in inclusive growth shows in the **revenue-GDP** and **public investment-GDP** ratios.\n" +
        "- **NITI Aayog** replaced the Planning Commission in **January 2015**. Its three-year action agenda (2017-20) aimed at **doubling farmers' income** and **electricity for all homes** by 2022.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Three aspects of the early planning strategy", "Base for growth, industrialisation, capital goods"], pyqExampleId: "f99dff8a-54f4-409b-b0b5-74104b36e42a" },
          { cells: ["Planning era 1951-2011: food fourfold; import substitution and exports", "Both"], pyqExampleId: "7ae82bf1-2ca4-4d86-8840-39646c2a0218" },
          { cells: ["Indicators of government's role in inclusive growth", "Revenue-GDP and public investment-GDP ratios"], pyqExampleId: "7195ef21-cd89-4959-a81b-9d36303ef727" },
          { cells: ["NITI replaced the Planning Commission in Jan 2015; normative planning", "Both correct"], pyqExampleId: "70fa117b-b835-4816-a8b5-d2a2cb1d502b" },
          { cells: ["NITI's action agenda 2017-20", "Doubling farm income and electricity for all"], pyqExampleId: "e8e2f018-87f7-42fa-b3fd-9676c6efdc6a" },
          { cells: ["Long-term objectives of planning", "All four"], pyqExampleId: "e2d878cd-89c4-4950-abd0-595e69823be7" },
          { cells: ["Perspective planning means", "Long-range targets set ahead for 15, 20 or 25 years"], pyqExampleId: "7e8b379e-f847-4e25-be67-6cccea5b8fe6" },
          { cells: ["Requirements for a plan to succeed", "All four"], pyqExampleId: "e99bd0f6-afb9-4132-b789-3fcd0ec99794" },
        ],
      },
      pyqExampleId: "7e8b379e-f847-4e25-be67-6cccea5b8fe6",
      selfCheckExample: {
        prompt: "What did NITI Aayog's 2017-20 action agenda promise for farmers by 2022?",
        steps: ["It was a headline target of the time.", "It was about income, not output."],
        answer: "Doubling farmers' income.",
      },
      practiceSet: [{ prompt: "When did NITI Aayog replace the Planning Commission?", answer: "January 2015" }],
      traps: [
        {
          title: "Targets, not one plan",
          body: "Perspective planning sets **long-range targets**; it is not a single plan for the whole period.",
        },
        {
          title: "No universities target",
          body: "Central universities in every state was not part of NITI's 2017-20 agenda.",
        },
      ],
    },
  ],
};
