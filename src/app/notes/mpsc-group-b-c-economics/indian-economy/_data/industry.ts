import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_INDUSTRY_NOTE: SubtopicNote = {
  subtopicName: "Industry and Industrial Policy",
  title: "Industry and Industrial Policy",
  oneLineDefinition:
    "India's industrial policies from 1948 to 1991, licensing, small and medium enterprises, disinvestment, the development finance institutions and the leading industries.",
  whyItMatters:
    "Seventeen questions in the bank: ten on industrial policy and enterprise, seven on industries and industrial finance.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiein-policy",
      name: "Industrial policy",
      intuition: "Each industrial policy (औद्योगिक धोरण) moved the line between the state and private business.",
      definition:
        "- **1948**: a **mixed economy**. **1956**: more weight to the **public sector**, and regional balance. The **Karve Committee** on village and small industries dates from **1955**.\n" +
        "- **1991** cut the reserved list to a few industries; the line that 'only 17' remained reserved is the incorrect one. Licensing is still compulsory for **cigarettes, alcohol, industrial explosives and defence equipment**.\n" +
        "- **MSMED Act 2006**: a **medium** enterprise had plant investment of **₹5 to 10 crore**. The **MRTP Act** was replaced by the **Competition Act 2002**.\n" +
        "- The **Rangarajan Committee** (1993) dealt with **disinvestment**. **MUDRA** funds non-corporate small business; the 'missing middle' is weak growth of small firms into bigger ones.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrect about India's industrial policies", "Only 17 industries reserved under 1991"], pyqExampleId: "57874612-ccea-4ef5-891d-f075b5dca5de" },
          { cells: ["Not a cause of weak industry in the 1990s", "Massive liberalisation"], pyqExampleId: "11d3f6c9-9ba3-48bc-8797-3a0333f9c4bb" },
          { cells: ["Industries needing a compulsory licence", "Cigarettes, alcohol, explosives, defence"], pyqExampleId: "a522d9ed-b7b0-4cec-bec8-94f061e86d57" },
          { cells: ["Why PSEs did better by 2004-05", "Autonomy, less control, private culture"], pyqExampleId: "d1326f28-91fa-464f-a0bd-e8ee6a915578" },
          { cells: ["1956 regional equality; Karve 1955; SSI limit ₹10 crore", "First two correct"], pyqExampleId: "eb22b5ba-2924-4f6b-998e-247faf22c39f" },
          { cells: ["Medium enterprise investment under the 2006 Act", "₹5 crore to ₹10 crore"], pyqExampleId: "20f24f14-a1df-46dc-afd7-52d968b650d0" },
          { cells: ["Act that replaced the MRTP Act", "Competition Act 2002"], pyqExampleId: "842434fd-ac23-40fd-a08c-1f050510265c" },
          { cells: ["Chairman of the 1993 disinvestment committee", "C. Rangarajan"], pyqExampleId: "d5c6c213-531a-472e-ad93-4c48a9c47078" },
          { cells: ["Make in India 2.0 sub-sectors: steel, gym equipment, toys, fisheries", "All four"], pyqExampleId: "6a58d3bb-0bfc-4405-b114-655bb3582b84" },
          { cells: ["MUDRA for non-corporate small business; 'missing middle'", "Both correct"], pyqExampleId: "5e580563-26ad-4931-8104-c635ec6c9d2d" },
        ],
      },
      pyqExampleId: "a522d9ed-b7b0-4cec-bec8-94f061e86d57",
      selfCheckExample: {
        prompt: "Which Act replaced the MRTP Act?",
        steps: ["MRTP policed monopolies.", "Its successor polices competition."],
        answer: "The Competition Act 2002.",
      },
      practiceSet: [{ prompt: "What did the 1948 Industrial Policy set up?", answer: "A mixed economy" }],
      traps: [
        {
          title: "Liberalisation helped",
          body: "Slow **investment** and **exports** hurt industry in the 1990s; liberalisation was not a cause.",
        },
        {
          title: "Small is not ₹10 crore",
          body: "₹5 to 10 crore is the **medium** band; a small unit's limit was lower.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiein-industries",
      name: "Industries and industrial finance",
      intuition: "Learn the leading industries and the years of the finance institutions.",
      definition:
        "- **Sugar** is the **second-largest** agro-based industry, after **cotton**, one of the oldest organised industries. **Iron and steel** drive rapid industrialisation. India is the world's largest producer of **jute**.\n" +
        "- **Development Financial Institutions** give **long-term** funds to develop industry and other key sectors: **IFCI 1948**, **NIDC 1954**, **NSIC 1955**, **IDBI 1964**.\n" +
        "- Indian electricity is neither the world's cheapest for homes nor dearest for industry, and cost recovery in distribution is poor.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Second-largest agro-based industry", "Sugar"], pyqExampleId: "7b6ae838-91f2-42e1-939b-fdd8eaf277e0" },
          { cells: ["India is the world's largest producer of", "Jute"], pyqExampleId: "17d4d001-b5e4-4eb9-831a-1337d99c9d63" },
          { cells: ["Sugar, cotton, iron and steel, automobiles matched", "(a)-(iii), (b)-(i), (c)-(ii), (d)-(iv)"], pyqExampleId: "9a2e3b16-73e3-4d8f-8795-e2f748f07806" },
          { cells: ["Purpose of Development Financial Institutions", "Develop industry, agriculture and key sectors"], pyqExampleId: "fb4596d1-0032-4ff9-98bf-bcb5a4719b09" },
          { cells: ["IFCI, IDBI, NSIC, NIDC with their years", "1948, 1964, 1955, 1954"], pyqExampleId: "1b2d92ff-30f9-4b49-b4aa-f491aa8ae2d9" },
          { cells: ["Correct statements on MNCs", "First and fourth"], pyqExampleId: "40f98438-57cb-4485-a624-cee86f0556d0" },
          { cells: ["Electricity cheapest for homes; dearest for industry; cost recovery fine", "None correct"], pyqExampleId: "0b374bc7-ad2e-4b60-8f3f-4534cac04868" },
        ],
      },
      pyqExampleId: "1b2d92ff-30f9-4b49-b4aa-f491aa8ae2d9",
      selfCheckExample: {
        prompt: "Which came first, IFCI or IDBI?",
        steps: ["IFCI was India's first development finance body.", "IDBI followed in the 1960s."],
        answer: "IFCI (1948); IDBI came in 1964.",
      },
      practiceSet: [{ prompt: "Which agro-based industry is the largest in India?", answer: "Cotton textiles" }],
      traps: [
        {
          title: "DFIs lend long",
          body: "Short-term funds and market regulation are not their job; DFIs give **long-term** finance.",
        },
        {
          title: "Sugar is second",
          body: "**Cotton** is the largest agro-based industry; **sugar** is second.",
        },
      ],
    },
  ],
};
