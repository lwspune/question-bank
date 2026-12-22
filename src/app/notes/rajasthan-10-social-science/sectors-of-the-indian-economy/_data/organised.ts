import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_SI_ORGANISED_NOTE: SubtopicNote = {
  subtopicName: "Division of Sectors as Organised and Unorganised",
  title: "Organised and Unorganised Sectors",
  oneLineDefinition:
    "This grouping looks at how people are employed: regular, registered work under government rules (organised) or small, scattered units where the rules are not followed (unorganised).",
  whyItMatters:
    "4 questions: 2023 asked how unorganised workers in rural areas can be protected (a one-line answer), 2024 asked an MCQ on which job is unorganised and the terms of employment in the organised sector, and 2025 asked for two activities of the informal sector.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxsi-two-kinds-of-work",
      name: "Organised and unorganised work compared",
      intuition:
        "One clerk has a letter of appointment, fixed hours and a provident fund. A hawker outside the same office has none of these, and loses a day's income when it rains. That gap is this whole classification.",
      definition:
        "- **Organised sector:** enterprises or places of work where the terms of employment are **regular**, so people have **assured work**. They are **registered by the government** and follow its laws, such as the Factories Act, Minimum Wages Act, Payment of Gratuity Act and Shops and Establishments Act.\n" +
        "- Its workers have **job security** and fixed working hours, with **overtime** pay for extra hours. They get paid leave, holiday pay, provident fund, gratuity and medical benefits, and a **pension** on retiring. The employer must give drinking water and a safe workplace.\n" +
        "- **Unorganised sector:** **small and scattered units**, largely **outside the control of the government**. Rules exist but are not followed.\n" +
        "- Its jobs are **low-paid and often not regular**. There is no overtime, paid leave or sick leave, and a worker can be asked to leave without any reason. It also covers people who work on their own, such as street sellers and repair workers. The words **informal** and unorganised mean the same here.",
      table: {
        columns: ["Point", "Organised sector", "Unorganised sector"],
        rows: [
          {
            cells: ["Terms of employment", "Regular and assured", "Low-paid and often not regular"],
            noteAmber: "Board 2024 asked how the terms of employment are in the organised sector: regular, with assured work.",
            pyqExampleId: "e9c0835b-9b0d-4936-a2df-402577b191ae",
          },
          { cells: ["Registration and laws", "Registered; follows the Factories Act and other laws", "Largely outside government control; rules not followed"] },
          { cells: ["Benefits", "Paid leave, provident fund, gratuity, medical benefits, pension", "No paid leave, overtime or sick leave"] },
          {
            cells: ["Typical worker", "A school teacher, a factory worker, a hospital doctor", "A daily wage labourer, a head-load worker, a street vendor"],
            noteAmber: "Board 2024 asked which of a teacher, a factory worker, a doctor and a daily wage labourer is unorganised: the labourer.",
            pyqExampleId: "55060887-4010-427c-a40e-83afaac369db",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name two laws that organised sector enterprises must follow.", answer: "Any two: Factories Act, Minimum Wages Act, Payment of Gratuity Act, Shops and Establishments Act" },
        { prompt: "What must an employer in the organised sector pay for work beyond fixed hours?", answer: "Overtime" },
        { prompt: "Is a handloom weaver working in her house in the organised or the unorganised sector?", answer: "The unorganised sector" },
        { prompt: "Can a worker in the unorganised sector be asked to leave without any reason?", answer: "Yes. Employment there is not secure" },
      ],
      selfCheckExample: {
        prompt: "A worker in a garment unit is sent home without pay whenever orders are few. Which sector does this show, and which two features of that sector?",
        steps: [
          "He can be asked to leave without a reason and in slack seasons: employment is not secure.",
          "He is not paid when there is no work: earnings are low and not regular.",
        ],
        answer: "The unorganised sector: insecure jobs, and low, irregular earnings",
      },
      pyqExampleId: "225d695a-5f72-463e-874f-3d6f2bdec1f5",
      traps: [
        {
          title: "Calling every farmer organised",
          body: "Farmers work on their own and hire labourers as and when needed. Most of agriculture is unorganised.",
        },
        {
          title: "A self-employed person is always unorganised",
          body: "Not quite. Some people in the organised sector work on their own, but they register with the government and follow its rules.",
        },
        {
          title: "Rules do not exist in the unorganised sector",
          body: "The book says rules and regulations exist, but they are not followed. Write \"not followed\", not \"no rules\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxsi-protect-workers",
      name: "Protecting workers in the unorganised sector",
      intuition:
        "Unorganised workers carry all the risk with none of the cover. Protection means giving them what the organised worker already has: support in time, fair pay and security.",
      definition:
        "- Organised sector jobs have grown very slowly, and since the 1990s many organised workers have lost their jobs and moved into low-paid unorganised work. So unorganised workers need both **more work** and **protection**.\n" +
        "- **Rural areas:** the unorganised sector is mostly landless farm labourers, small and marginal farmers, sharecroppers and artisans (weavers, blacksmiths, carpenters, goldsmiths). Nearly 80 per cent of rural households are small and marginal farmers. They need **timely seeds, farm inputs, credit, storage facilities and marketing outlets**.\n" +
        "- **Urban areas:** workers in small-scale industry, casual workers in construction, trade and transport, street vendors, head-load workers, garment makers and rag pickers. **Small-scale industry** needs government help to buy raw material and sell its output.\n" +
        "- Casual workers in both villages and towns need protection.\n" +
        "- Most workers from scheduled castes, tribes and backward communities are in this sector and also face social discrimination, so protection serves both economic and social development.",
      formula: {
        label: "Protection, by area",
        latex: "\\text{rural: inputs, credit, storage, markets} \\quad \\text{urban: raw material, marketing}",
      },
      authoredExample: {
        prompt: "How can workers of the unorganised sector in urban areas be protected? Give two ways.",
        steps: [
          "Small-scale industries can be helped by the government to buy raw material and to market their output.",
          "Casual workers in construction, trade and transport need protection, because they are often exploited, paid less than a fair wage and have no job security.",
        ],
        answer: "Government help to small-scale industry for raw material and marketing, and protection for casual workers against low, unfair pay",
      },
      selfCheckExample: {
        prompt: "Name four groups who make up the unorganised sector in rural India.",
        steps: [
          "Those with no land: landless agricultural labourers.",
          "Those with little land, or who farm another's land: small and marginal farmers, sharecroppers.",
          "Those who make things by hand: artisans such as weavers and blacksmiths.",
        ],
        answer: "Landless agricultural labourers, small and marginal farmers, sharecroppers and artisans",
      },
      practiceSet: [
        { prompt: "What share of rural households in India are small and marginal farmers?", answer: "Nearly 80 per cent" },
        { prompt: "Since which decade have many workers lost organised sector jobs?", answer: "Since the 1990s" },
      ],
      pyqExampleId: "20a7ae0a-8950-4237-87d2-03391520e62c",
      traps: [
        {
          title: "Protection with no example",
          body: "The 2023 question asked for one example. Name a real support, such as timely seeds and credit for small farmers.",
        },
        {
          title: "Mixing rural and urban needs",
          body: "Seeds, credit and storage help rural farmers. Raw material and marketing help small-scale industry in towns. Match the help to the area asked.",
        },
      ],
    },
  ],
};
