import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AI_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "The Peculiarities of Industrial Growth",
  title: "The Peculiarities of Industrial Growth",
  oneLineDefinition:
    "Indian industry grew in special ways: yarn before cloth, a war boom for mills, and small workshops and handlooms that went on beside them.",
  whyItMatters:
    "5 questions, 3 of them from board papers of 2023, all from one source based set: what helped India regain its market, why cotton cloth output doubled from 1900 to 1912 and what Swadeshi meant. The NCERT exercises ask about war production and the fly shuttle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxai-swadeshi-war",
      name: "From yarn to cloth: Swadeshi, China and the war",
      intuition:
        "Indian mills first sold thread to China. When that market was lost and patriots asked people to shun foreign cloth, mills began weaving cloth for India.",
      definition:
        "- European agencies invested in **tea, coffee, mining, indigo and jute**, mostly for export.\n" +
        "- Early Indian mills avoided competing with Manchester cloth and made **coarse yarn**.\n" +
        "- The **Swadeshi movement** urged a **boycott of foreign cloth**, and industrialists asked for **tariff protection**.\n" +
        "- From **1906** yarn exports to China fell as Chinese and Japanese mills flooded that market, so mills turned to cloth. Piece goods **doubled from 1900 to 1912**.\n" +
        "- Growth stayed slow till the **First World War**, when imports fell and war orders poured in.",
      formula: {
        label: "Why output rose",
        latex: "\\text{Swadeshi boycott} + \\text{lost China yarn market} + \\text{war demand} \\rightarrow \\text{more Indian cloth}",
      },
      authoredExample: {
        prompt: "Why did early Indian cotton mills produce yarn instead of cloth? (2 marks)",
        steps: [
          "Indian businessmen did not want to compete with Manchester cloth in the home market.",
          "Yarn was not a major British import, and it could be sold to handloom weavers in India or to China.",
        ],
        answer: "Yarn avoided direct competition with Manchester and had buyers in India and China",
      },
      selfCheckExample: {
        prompt: "Where did Indian mills send their yarn before 1906?",
        steps: ["Handloom weavers in India used it, and much was exported to China."],
        answer: "To Indian handloom weavers and to China",
      },
      practiceSet: [
        { prompt: "What did industrial groups ask the government for, besides other concessions?", answer: "Higher tariff protection" },
        { prompt: "What share of large industries in 1911 was located in Bengal and Bombay?", answer: "About 67 per cent" },
      ],
      pyqExampleId: "868ad201-6106-4bd8-b461-adc828cee58e",
      traps: [
        {
          title: "Cloth said to be the first product of Indian mills",
          body: "The early mills mainly spun coarse yarn. Cloth grew after the market for yarn in China shrank.",
        },
        {
          title: "Swadeshi taken as buying British goods",
          body: "Swadeshi asked people to boycott foreign, mainly British, cloth and buy Indian goods.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxai-handloom",
      name: "Small workshops and handlooms that survived",
      intuition:
        "A small weaver with a better tool can still sell, especially if his sari has a design that a mill cannot copy.",
      definition:
        "- Large industry was a small part of the economy. Only **5 per cent** of industrial labour worked in registered factories in **1911** and **10 per cent** in **1931**.\n" +
        "- Handloom cloth output **almost trebled** between **1900** and **1940**.\n" +
        "- Weavers adopted the **fly shuttle**, which raised output per worker and cut labour demand.\n" +
        "- Rich buyers still wanted **fine cloth**: Banarasi and Baluchari saris, and Madras lungis and handkerchiefs.\n" +
        "- Weavers often lived hard lives; the whole family worked long hours.",
      table: {
        columns: ["Item", "Detail"],
        rows: [
          {
            cells: ["Fly shuttle", "A device worked by ropes and pulleys that placed the weft threads into the warp, so weavers could use large looms"],
            pyqExampleId: "7416deba-d232-4cb7-914a-777beae7781f",
          },
          { cells: ["Spread by 1941", "Over 35 per cent of handlooms; 70 to 80 per cent in Travancore, Madras, Mysore, Cochin and Bengal"] },
          { cells: ["Coarse cloth", "Bought by the poor; demand crashed in famines"] },
          { cells: ["Fine cloth", "Demand stayed steadier because the rich could still buy"] },
        ],
      },
      practiceSet: [
        { prompt: "Why did mills find it hard to replace some handloom weavers?", answer: "Mills could not copy specialised weaves such as woven borders" },
        { prompt: "Which type of cloth buyers suffered most in famines?", answer: "The rural poor, who bought coarse cloth" },
      ],
      pyqExampleId: "7416deba-d232-4cb7-914a-777beae7781f",
      traps: [
        {
          title: "Handlooms said to have vanished",
          body: "Cheap machine thread ruined hand spinning, but weaving survived and grew in the twentieth century.",
        },
      ],
    },
  ],
};
