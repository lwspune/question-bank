import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LS_ORIGINS_NOTE: SubtopicNote = {
  subtopicName: "Panchayati Raj Origins and Committees",
  title: "Panchayati Raj Origins and Committees",
  oneLineDefinition:
    "The committees that shaped Panchayati Raj, from Balwantrai Mehta to the Maharashtra committees on the Sarpanch, and the states that adopted it first.",
  whyItMatters:
    "Six questions in the bank. Four ask which committee did what, so a short list of committees, years and one recommendation each covers most of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscglsor-committees",
      name: "The committees",
      intuition: "Each committee is asked as a name and one job; keep the national ones and the Maharashtra ones apart.",
      definition:
        "- **Balwantrai Mehta Committee (1957)**: set up to make the **Community Development Programme** (1952) and the National Extension Service work better. It recommended a **three-tier** Panchayati Raj (पंचायत राज): a **directly elected** village panchayat, an **indirectly elected** Panchayat Samiti and Zilla Parishad, and the **District Collector** as chairman of the Zilla Parishad.\n" +
        "- **Ashok Mehta (1977)**: a two-tier system. **L. M. Singhvi (1986)**: constitutional status. **Thungon (1988)**: also constitutional status.\n" +
        "- **Rajamannar Committee (1969)**: **Centre-State relations**, not Panchayati Raj.\n" +
        "- Maharashtra: **Vasantrao Naik** (1960) shaped its Zilla Parishad law; **P. B. Patil** (1984) recommended the **direct election of the Sarpanch**; Bongirwar and Baburao Kale also reviewed the system.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Purpose for which the Balwantrai Mehta Committee was set up", "Better working of the community development projects"], pyqExampleId: "b58808ca-ee50-4787-a0b2-ad552d5b4bfc" },
          { cells: ["Its recommendations: directly elected village panchayat; directly elected Samiti and ZP; Collector as ZP chairman", "First and third"], pyqExampleId: "ce93d04f-af77-4cc0-b0f2-e043a866103b" },
          { cells: ["Committee not related to Panchayati Raj", "Rajamannar"], pyqExampleId: "0ec1a935-2533-4ed6-b66f-d9c14b2ba4e4" },
          { cells: ["Committee that recommended direct election of the Sarpanch in Maharashtra", "P. B. Patil"], pyqExampleId: "fb0f12d3-dbf2-4c45-951a-63c644d20b0a" },
        ],
      },
      pyqExampleId: "ce93d04f-af77-4cc0-b0f2-e043a866103b",
      selfCheckExample: {
        prompt: "How many tiers did the Balwantrai Mehta Committee recommend?",
        steps: ["Village, block and district each got a body.", "Gram Panchayat, Panchayat Samiti, Zilla Parishad."],
        answer: "Three.",
      },
      practiceSet: [{ prompt: "Which committee recommended a two-tier Panchayati Raj in 1977?", answer: "Ashok Mehta Committee" }],
      traps: [
        {
          title: "Purpose, not result",
          body: "Democratic decentralisation was what the Balwantrai Mehta Committee **recommended**. It was **set up** to review the community development projects.",
        },
        {
          title: "Only the village level was direct",
          body: "Balwantrai Mehta wanted the Panchayat Samiti and Zilla Parishad **indirectly** elected. Only the village panchayat was directly elected.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscglsor-firsts",
      name: "First states",
      intuition: "Rajasthan started it on 2 October 1959; Andhra Pradesh followed the same year.",
      definition:
        "- **Rajasthan** was the first state to adopt Panchayati Raj, at **Nagaur** on **2 October 1959**; **Andhra Pradesh** came next.\n" +
        "- **Maharashtra** set up its Zilla Parishads and Panchayat Samitis on **1 May 1962**.\n" +
        "- **Bihar** was the first state to reserve **50 per cent** of panchayat seats for **women** (2006).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Panchayati Raj adopted first by ______ and then ______", "Rajasthan and Andhra Pradesh"], pyqExampleId: "cd19db29-9c6b-4846-b5d3-9630396e325f" },
          { cells: ["India first country with 50% for women in local bodies; Bihar first state with it", "Both correct"], pyqExampleId: "5544fd2c-d96a-4ae1-b257-06618f25617d" },
        ],
      },
      pyqExampleId: "cd19db29-9c6b-4846-b5d3-9630396e325f",
      selfCheckExample: {
        prompt: "Where was Panchayati Raj inaugurated in Rajasthan?",
        steps: ["It was inaugurated on 2 October 1959.", "The district was in western Rajasthan."],
        answer: "Nagaur.",
      },
      practiceSet: [{ prompt: "In which year did Maharashtra set up its Zilla Parishads?", answer: "1962" }],
      traps: [
        {
          title: "Order matters",
          body: "Rajasthan **then** Andhra Pradesh. An option with the same two states the other way round is wrong.",
        },
        {
          title: "Bihar, not Maharashtra",
          body: "Bihar was the **first** state with 50 per cent reservation for women in panchayats; Maharashtra came later.",
        },
      ],
    },
  ],
};
