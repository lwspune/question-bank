import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_SI_INDIA_NOTE: SubtopicNote = {
  subtopicName: "Primary, Secondary and Tertiary Sectors in India",
  title: "The Three Sectors in India: Production, Jobs and Underemployment",
  oneLineDefinition:
    "In India the tertiary sector now produces the most, but the primary sector still employs the most people, so many farm workers are underemployed and new jobs are needed.",
  whyItMatters:
    "2 questions, both written answers on creating jobs: 2024 asked how more employment can be created, and 2026 asked for four measures that would create more employment in the agriculture sector. Learn the book's list of measures as points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxsi-hidden-jobless",
      name: "Production shifted, jobs did not: underemployment",
      intuition:
        "Five people tending a plot that needs three are all busy, yet two of them add nothing. Nobody looks jobless, but the work is shared thin. That hidden waste is the key fact about jobs in India.",
      definition:
        "- Between 1973-74 and 2013-14 production grew in all three sectors, but most in the **tertiary sector**. By 2013-14 it became the **largest producing sector**, replacing the primary sector.\n" +
        "- Reasons the book gives: basic services (hospitals, schools, post, police, courts, banks, transport) are needed; farming and industry need transport, trade and storage; richer people want more services; and new IT-based services have grown fast.\n" +
        "- Jobs did not shift the same way. The **primary sector is still the largest employer**. Industrial production went up more than nine times but industrial jobs only about three times; service production went up 14 times but service jobs only about five times.\n" +
        "- So more than half the workers are in the primary sector, mainly agriculture, producing only about one sixth of GDP.\n" +
        "- **Underemployment:** people seem to be working, but all of them work less than their potential. If some move out, production does not fall. Because it is hidden, it is also called **disguised unemployment**. It is found in towns too, among casual workers who do not find work every day.",
      formula: {
        label: "The sign of underemployment",
        latex: "\\text{some workers leave} \\Rightarrow \\text{output stays the same}",
      },
      authoredExample: {
        prompt: "Explain disguised unemployment with an example.",
        steps: [
          "A family of six works all year on a small rain-fed plot, because they have nowhere else to work.",
          "Everyone is busy, but the plot needs only four people; the work is divided among more people than needed.",
          "If two members take jobs in a nearby town, the farm produces just as much, and the family earns more.",
          "This hidden kind of unemployment, where people appear to work but work below their capacity, is disguised unemployment.",
        ],
        answer: "People appear employed but work below their potential, so some can leave without any fall in production",
      },
      selfCheckExample: {
        prompt: "Why did employment in India not shift out of the primary sector as production did?",
        steps: [
          "Production in industry and services grew many times over.",
          "But not enough jobs were created in the secondary and tertiary sectors.",
          "So people stayed in agriculture, which remained the largest employer.",
        ],
        answer: "Because not enough jobs were created in the secondary and tertiary sectors",
      },
      practiceSet: [
        { prompt: "Which sector became the largest producing sector in India in 2013-14?", answer: "The tertiary sector" },
        { prompt: "Which sector is still the largest employer in India?", answer: "The primary sector" },
        { prompt: "What is another name for underemployment?", answer: "Disguised unemployment" },
        { prompt: "About what share of GDP does the primary sector produce?", answer: "About one sixth" },
      ],
      traps: [
        {
          title: "Largest producer and largest employer confused",
          body: "In India the tertiary sector produces the most, while the primary sector employs the most. They are not the same sector.",
        },
        {
          title: "Thinking underemployed people are idle",
          body: "The underemployed are busy all day. The problem is that each one works less than he or she could, so the work is spread thin.",
        },
        {
          title: "Saying the whole service sector is booming",
          body: "Only a part of it is growing well. A very large number of small shopkeepers, repair persons and transport persons barely earn a living.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxsi-new-jobs",
      name: "How more employment can be created",
      intuition:
        "Most measures start with the farmer: water, roads, credit and a buyer close by. Each one lets the same land use more hands, or pulls workers into transport, trade and small industry.",
      definition:
        "Measures the book suggests:\n" +
        "- **Irrigation:** a new dam and canals let farmers grow more crops in a year, so more family members find work on their own land.\n" +
        "- **Roads, transport and storage:** better rural roads and storage let farmers sell their crops, and give work in transport and trade too.\n" +
        "- **Cheap credit:** a loan from a bank at a reasonable rate lets a poor farmer buy seeds, fertilisers, equipment and pumpsets in time, instead of borrowing from a moneylender at a high rate.\n" +
        "- **Industries and services in semi-rural areas:** a dal mill for pulses, a cold storage for potatoes and onions, a honey collection centre near forests.\n" +
        "- **Education, health and tourism:** a Planning Commission study estimates nearly **20 lakh jobs** in education alone, and over **35 lakh** extra jobs a year if tourism is improved. Regional crafts and IT can add more.\n" +
        "- **MGNREGA 2005** (Mahatma Gandhi National Rural Employment Guarantee Act), a short-term step: in about 625 districts, everyone in rural areas who is able to work and needs work is **guaranteed 100 days of employment a year**. If the government cannot give work, it pays an **unemployment allowance**. Because it is a legal guarantee, it is called the **Right to Work**.",
      formula: {
        label: "A four-point answer",
        latex: "\\text{water} + \\text{roads and storage} + \\text{cheap credit} + \\text{local industry}",
      },
      authoredExample: {
        prompt: "Apart from farming, how can new jobs be created in a district? Give three ways.",
        steps: [
          "Education: more schools need more teachers and staff; the book cites an estimate of nearly 20 lakh jobs in education alone.",
          "Health: more doctors, nurses and health workers are needed in rural areas.",
          "Tourism and crafts: improving tourism, regional crafts or IT services can employ many; for tourism alone, more than 35 lakh extra jobs a year are estimated.",
        ],
        answer: "By expanding education, health services, and tourism, crafts or IT in that region",
      },
      selfCheckExample: {
        prompt: "Why is MGNREGA 2005 called the Right to Work?",
        steps: [
          "It is a law, not a favour: every rural person able to work and in need of work is guaranteed 100 days of work a year.",
          "If the government fails to give work, it must pay an unemployment allowance.",
        ],
        answer: "Because the law guarantees 100 days of work a year to rural people who need it, with an allowance if work is not given",
      },
      practiceSet: [
        { prompt: "How many days of work a year does MGNREGA guarantee?", answer: "100 days" },
        { prompt: "What does a farmer get if the government cannot give work under MGNREGA?", answer: "An unemployment allowance" },
        { prompt: "Name one small industry that can be set up near pulse-growing villages.", answer: "A dal mill" },
      ],
      pyqExampleId: "089814eb-d639-484c-bebf-597a6c0ae3a1",
      traps: [
        {
          title: "Measures for the wrong sector",
          body: "When the question asks about the agriculture sector, give measures that help farming (water, credit, roads, storage, agro-industries). Tourism and IT jobs answer a different question.",
        },
        {
          title: "MGNREGA days",
          body: "The guarantee is 100 days of work in a year, and it is for people in rural areas, not in cities.",
        },
        {
          title: "One long sentence for a list of four",
          body: "\"Prepare a list of four measures\" means four separate numbered points, each a full idea.",
        },
      ],
    },
  ],
};
