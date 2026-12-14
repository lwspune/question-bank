import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population and Demographic Transition",
  title: "Population and Demographic Transition",
  oneLineDefinition:
    "The stages of the demographic transition, the social and economic causes of India's high birth rate, the National Population Policy 2000 and the demographic dividend.",
  whyItMatters:
    "Twelve questions in the bank: four on the demographic transition, four on the causes of high fertility and four on population policy and its numbers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiepp-transition",
      name: "Transition, causes and policy",
      intuition: "Population (लोकसंख्या) explodes in the second stage of the transition, when deaths fall but births stay high.",
      definition:
        "- **Demographic transition** follows changes in **mortality and fertility**. Stage I: primitive economy. **Stage II: rapid population growth** (India from **1921**). Stage III: fast industrialisation and urbanisation.\n" +
        "- High fertility: an **economic** factor is **slow urbanisation**; **social** factors are **early marriage** and **religious and social superstitions**. Illiteracy, universal marriage and the joint family raise it; a **better lifestyle** does not.\n" +
        "- **National Population Policy 2000**: the **immediate** objective is to meet the needs of **health infrastructure** and reproductive care; the mid-term objective is the **replacement-level fertility rate**; the long-term one is to **stabilise population by 2045**. Mid-day meals are not part of it.\n" +
        "- Population grew **17.64 per thousand** a year in 2001-11. The **demographic dividend** is a rising share of the **working-age** population.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["One economic and one social factor behind high fertility", "Slow urbanisation and early marriage"], pyqExampleId: "ae0f7426-0b69-4574-8e41-e64de71b0197" },
          { cells: ["Stages I-III and India entering Stage II after 1921", "All correct"], pyqExampleId: "163005e3-092c-436a-bf82-7d5451e11e58" },
          { cells: ["The second stage of the demographic transition", "Rapid growth of population"], pyqExampleId: "9d0e3fd2-cb63-4ab5-9d53-48096eb539af" },
          { cells: ["Two social factors behind a high birth rate", "Early marriage and superstitions"], pyqExampleId: "c3004cc2-aa66-47f4-b02d-06a859ae45fa" },
          { cells: ["Immediate objective of the NPP 2000", "Health infrastructure and reproductive care"], pyqExampleId: "13a40636-f646-48d4-93fa-4f54771f26ab" },
          { cells: ["Demographic transition results from", "Changes in mortality and fertility"], pyqExampleId: "d0ed43b4-f448-42ec-abdf-74ce5f47a8dc" },
          { cells: ["Not an objective of the NPP 2000", "Mid-day meal for poor children"], pyqExampleId: "03beba44-f717-4c5e-b962-185b623ae4df" },
          { cells: ["Not a reason for the population explosion", "A better lifestyle"], pyqExampleId: "bd6fe5dc-5047-46b6-a694-351ef74d0bf5" },
          { cells: ["Population growth, 2001-2011, per thousand", "17.64"], pyqExampleId: "3c3bc081-6787-4670-8180-52303161417c" },
          { cells: ["NPP 2000: lower TFR; stabilise by 2045; gender equality; full urbanisation", "Only the first two"], pyqExampleId: "ffffa1ae-1c6f-4a8f-809a-d9b47cf08753" },
          { cells: ["Demographer who called family planning easy to argue, hard to do", "S. Chandrashekhar"], pyqExampleId: "14e0d967-3cdc-4a4e-aec1-34fd7e25ab3c" },
          { cells: ["The 'dividend' in demographic dividend", "Rising share of working-age population"], pyqExampleId: "df2e010f-d35c-4295-b018-8e4f06513217" },
        ],
      },
      pyqExampleId: "13a40636-f646-48d4-93fa-4f54771f26ab",
      selfCheckExample: {
        prompt: "What is the immediate objective of the National Population Policy 2000?",
        steps: ["The policy has immediate, mid-term and long-term objectives.", "The replacement fertility rate is the mid-term one."],
        answer: "To meet the needs of health infrastructure and provide basic reproductive and child health care.",
      },
      practiceSet: [{ prompt: "By which year did the NPP 2000 aim to stabilise India's population?", answer: "2045" }],
      traps: [
        {
          title: "Immediate is not mid-term",
          body: "Lowering fertility to **replacement level** is the **mid-term** objective, not the immediate one.",
        },
        {
          title: "Poverty is economic",
          body: "Asked for **social** factors, pick early marriage and superstitions; poverty and agriculture are economic.",
        },
      ],
    },
  ],
};
