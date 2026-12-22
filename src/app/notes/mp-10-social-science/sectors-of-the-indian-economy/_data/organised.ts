import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_SI_ORGANISED_NOTE: SubtopicNote = {
  subtopicName: "Division of Sectors as Organised and Unorganised",
  title: "Organised and Unorganised Sectors",
  oneLineDefinition:
    "The organised sector has registered workplaces that follow the government's labour laws and give regular, secure jobs; the unorganised sector has small, scattered units where jobs are low-paid, irregular and unprotected.",
  whyItMatters:
    "1 question: 2024 asked two characteristics of the organised sector, a 2-mark answer. Learn both columns of the table, because a question can just as easily ask for the unorganised side or the difference between the two.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxsi-organised",
      name: "Organised against unorganised: the differences",
      intuition:
        "Think of a worker with an appointment letter in a registered factory and a daily labourer hired at the roadside each morning. The first knows his hours, pay and leave; the second does not know if there will be work tomorrow.",
      definition:
        "- **Organised sector:** enterprises or places of work where the terms of employment are **regular**, so people have assured work. They are **registered by the government** and must follow its laws, such as the **Factories Act**, the **Minimum Wages Act**, the Payment of Gratuity Act and the Shops and Establishments Act.\n" +
        "- Its workers have **security of employment**, fixed working hours (with **overtime** pay for extra hours), **paid leave**, payment during holidays, **provident fund**, gratuity, medical benefits, a safe workplace with drinking water, and a **pension** after retiring.\n" +
        "- **Unorganised sector:** **small and scattered units**, largely **outside the control of the government**. Rules exist but are not followed. Jobs are **low-paid and often not regular**, with no overtime, paid leave, holidays or sick leave. Workers can be asked to leave without any reason.\n" +
        "- Who is in it: in villages, landless farm labourers, small and marginal farmers, sharecroppers and artisans such as weavers and blacksmiths; in towns, workers in small-scale industry, casual workers in construction, trade and transport, street vendors, head load workers, garment makers and rag pickers.\n" +
        "- Nearly 80 per cent of rural households are small and marginal farmers, and most of India's workers are in the unorganised sector. So these workers need **protection and support** on wages, safety and health.",
      table: {
        columns: ["Point", "Organised sector", "Unorganised sector"],
        rows: [
          {
            cells: [
              "Registration",
              "Registered with the government",
              "Small, scattered units, mostly not registered",
            ],
            noteAmber: "Board 2024 asked two characteristics of the organised sector.",
            pyqExampleId: "6ab2aadc-406d-42b6-8c19-02d81af59d92",
          },
          {
            cells: [
              "Laws",
              "Follows laws such as the Factories Act and the Minimum Wages Act",
              "Rules exist but are not followed",
            ],
          },
          {
            cells: [
              "Job security",
              "Regular, assured work",
              "Work is not secure; a worker can be asked to leave without any reason",
            ],
          },
          {
            cells: [
              "Working hours",
              "Fixed hours, with overtime pay for extra work",
              "No fixed hours and no overtime pay",
            ],
          },
          {
            cells: [
              "Pay and benefits",
              "Paid leave, holiday pay, provident fund, gratuity, medical benefits, pension",
              "Low pay; no paid leave, holidays or sick leave",
            ],
          },
          {
            cells: [
              "Examples",
              "A teacher in a school, a doctor in a hospital, a worker in a big factory",
              "A head load worker, a street vendor, a daily wage labourer under a contractor",
            ],
          },
        ],
        caption: "A \"distinguish between\" answer takes the same point for both sides on each line.",
      },
      selfCheckExample: {
        prompt: "Write two characteristics of the unorganised sector.",
        steps: [
          "It is made up of small and scattered units that are largely outside the control of the government.",
          "Jobs are low-paid and irregular, with no paid leave or overtime, and a worker can be asked to leave without reason.",
        ],
        answer: "Small scattered units outside government control; low-paid, insecure jobs without benefits",
      },
      practiceSet: [
        { prompt: "A head load worker carrying cement in a market: organised or unorganised sector?", answer: "Unorganised" },
        { prompt: "Name one law that an organised-sector enterprise must follow.", answer: "Any one: Factories Act, Minimum Wages Act, Payment of Gratuity Act, Shops and Establishments Act" },
        { prompt: "What do organised-sector workers get when they retire?", answer: "A pension" },
        { prompt: "Do most workers in India work in the organised or the unorganised sector?", answer: "The unorganised sector" },
      ],
      pyqExampleId: "6ab2aadc-406d-42b6-8c19-02d81af59d92",
      traps: [
        {
          title: "Organised does not mean big or public",
          body: "The test is registration and following the labour laws, not size or who owns it. A private company can be in the organised sector.",
        },
        {
          title: "Benefits listed as one point",
          body: "\"Paid leave, provident fund, pension\" is one characteristic (benefits). For a second mark, add another, such as registration with the government or regular, secure work.",
        },
      ],
    },
  ],
};
