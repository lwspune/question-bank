import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_PLANNING_NOTE: SubtopicNote = {
  subtopicName: "Planning, Five Year Plans and NITI Aayog",
  title: "Planning, Five Year Plans and NITI Aayog",
  oneLineDefinition:
    "What each Five Year Plan aimed at and achieved, the Mahalanobis model and the steel plants, growth targets, and the bodies that ran planning: the Planning Commission, the National Development Council and NITI Aayog.",
  whyItMatters:
    "Twenty questions in the bank: twelve on the Five Year Plans and eight on the planning bodies.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiepl-plans",
      name: "The Five Year Plans",
      intuition: "Tie each Five Year Plan (पंचवार्षिक योजना) to its one signature: a model, a slogan or a target.",
      definition:
        "- **First Plan 1951-56**; the early plans aimed at a **socialistic pattern of society**, with the **public sector** as the main instrument; **taxation** was the main internal source of plan finance.\n" +
        "- **Second Plan**: the **Mahalanobis model**, capital goods and basic industries; steel plants at **Rourkela, Bhilai and Durgapur**.\n" +
        "- **1966** annual plan: the **High Yielding Varieties** programme. **Fifth Plan**: 'Garibi Hatao'. **Eighth**: modernisation of industries. **Eleventh**: **inclusive growth**.\n" +
        "- Growth targets: Fifth **4.4**, Sixth **5.2**, Ninth **6.5**, Tenth and Twelfth **8** per cent. The Twelfth also aimed at infant mortality of **25** per 1,000 and infrastructure investment of **9 per cent** of GDP.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["First Plan; 1966 plan; 1991-92; Tenth Plan", "UGC; HYV programme; LPG; 8% growth"], pyqExampleId: "0afac41d-d032-43aa-b97f-f1d3764b7e28" },
          { cells: ["Plan mainly aimed at modernising industries", "Eighth"], pyqExampleId: "325ad252-29f2-4195-82da-ae1be8582f3b" },
          { cells: ["Main internal source of plan finance", "Taxation"], pyqExampleId: "131909ea-45e3-4326-b5c0-313dab2c9e1c" },
          { cells: ["Plan of the 'Garibi Hatao' slogan", "Fifth"], pyqExampleId: "2857b640-c5cf-4ca9-aeb8-468c6c70e52d" },
          { cells: ["Plan aimed at inclusive growth", "Eleventh"], pyqExampleId: "6b0180f3-5470-4ea1-8187-68547f8b6f9d" },
          { cells: ["Main objective of the first three plans", "A socialistic pattern of society"], pyqExampleId: "d279bdb0-3b58-4a8d-b563-c11caca15260" },
          { cells: ["Model behind the Second Plan", "Mahalanobis"], pyqExampleId: "50ad223a-7751-4e6d-b9f5-9492f3d24b3c" },
          { cells: ["Years of the First Plan", "1951-1956"], pyqExampleId: "ea03ed11-c24c-4d97-8a4b-5b28487ff2db" },
          { cells: ["Plan that built Rourkela, Bhilai and Durgapur", "Second"], pyqExampleId: "a57bc4b9-2ce2-4374-8329-735e25a22ddb" },
          { cells: ["Fifth, Sixth, Ninth, Twelfth growth targets", "4.4, 5.2, 6.5, 8.0"], pyqExampleId: "69274920-37c9-4889-b106-2759482aa51e" },
          { cells: ["Twelfth Plan targets: 8% growth; IMR 25; infrastructure 9% of GDP", "All three"], pyqExampleId: "783b075f-d87e-4319-8eb3-ae8fdc6c1868" },
          { cells: ["Sector given the dominant role after Independence", "The public sector"], pyqExampleId: "316f560a-2f3f-4c34-8f81-a4f98333ec9d" },
        ],
      },
      pyqExampleId: "69274920-37c9-4889-b106-2759482aa51e",
      selfCheckExample: {
        prompt: "In which plan were the Bhilai, Rourkela and Durgapur steel plants built?",
        steps: ["They were heavy industry.", "Heavy industry was the Mahalanobis plan's focus."],
        answer: "The Second Plan (1956-61).",
      },
      practiceSet: [{ prompt: "Which plan's theme was inclusive growth?", answer: "The Eleventh" }],
      traps: [
        {
          title: "Eleventh, not Twelfth",
          body: "**Inclusive growth** is the Eleventh Plan's theme; the Twelfth added 'faster' and 'more sustainable'.",
        },
        {
          title: "1951, not 1950",
          body: "The First Plan ran **1951-56**, though the Planning Commission was set up in 1950.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiepl-bodies",
      name: "Planning bodies",
      intuition: "The Planning Commission (नियोजन आयोग) was chaired by the Prime Minister; NITI Aayog (निती आयोग) replaced it in 2015.",
      definition:
        "- India's planning is **democratic**; regional planning began in **America**; the **Rolling Plan** (1978-80) was **flexible**. The Prime Minister chaired the Planning Commission, so **Manmohan Singh** chaired it while the Twelfth Plan was prepared.\n" +
        "- **National Development Council**: the **Prime Minister**, **Union Cabinet ministers** and **Chief Ministers**; not the Finance Commission's chairman.\n" +
        "- **NITI Aayog**: **National Institution for Transforming India**, set up **1 January 2015**, chaired by the **Prime Minister**; a **think tank** that **consults states**, with **no power to allocate funds** and none to impose policy.\n" +
        "- **Special Area Development Programmes** cover **hill, tribal and drought-prone** areas. The **Fourteenth Finance Commission** was chaired by **Y. V. Reddy**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Democratic planning; regional planning in America; Mohan Dharia chaired; Rolling Plan flexible", "All but the third"], pyqExampleId: "eab0e81b-a8ed-4d02-87c8-bc2114d4512b" },
          { cells: ["Planning Commission chairman when the Twelfth Plan was prepared", "Dr. Manmohan Singh"], pyqExampleId: "c8549521-9dbc-4f2e-ad67-aea0f28a2934" },
          { cells: ["Members of the National Development Council", "PM, Cabinet ministers, Chief Ministers"], pyqExampleId: "4dfdfb6f-43c8-480e-8734-f193b5299445" },
          { cells: ["NITI Aayog: no funds; think tank; imposes policy; consults states", "All but 'imposes policy'"], pyqExampleId: "e70bbfbd-fe5e-4830-8ff3-d037db90ff2b" },
          { cells: ["Wrong about NITI Aayog", "It stands for National Institute for Transforming India"], pyqExampleId: "ba1bad59-22fc-4d68-a036-ec78ce599cf8" },
          { cells: ["Date NITI Aayog was established", "1 January 2015"], pyqExampleId: "94c285cb-95da-4a6a-8944-22659a863e75" },
          { cells: ["Aims of the Special Area Development Programme", "Hilly, tribal and drought-prone areas"], pyqExampleId: "1c43f3dc-2a57-4bb9-8aec-1586249cf531" },
          { cells: ["Correct match", "Fourteenth Finance Commission, Y. V. Reddy"], pyqExampleId: "71faa016-90cd-4e73-a321-6cd580c150ea" },
        ],
      },
      pyqExampleId: "e70bbfbd-fe5e-4830-8ff3-d037db90ff2b",
      selfCheckExample: {
        prompt: "What does NITI in NITI Aayog stand for?",
        steps: ["It is an institution, not an institute.", "Its job is to transform India."],
        answer: "National Institution for Transforming India.",
      },
      practiceSet: [{ prompt: "Who chairs NITI Aayog?", answer: "The Prime Minister" }],
      traps: [
        {
          title: "Institution, not Institute",
          body: "NITI is the National **Institution** for Transforming India.",
        },
        {
          title: "No money to give",
          body: "Unlike the Planning Commission, **NITI Aayog** does not allocate funds to states.",
        },
      ],
    },
  ],
};
