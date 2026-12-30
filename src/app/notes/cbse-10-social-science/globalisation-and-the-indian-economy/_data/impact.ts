import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GL_IMPACT_NOTE: SubtopicNote = {
  subtopicName: "Impact of Globalisation in India",
  title: "Impact of Globalisation in India: Winners, Losers and Policy",
  oneLineDefinition:
    "Buyers and some big firms have gained, many small producers and workers have struggled, and the government has tried to attract foreign companies.",
  whyItMatters:
    "32 questions, nineteen of them from board papers: eight in 2022, nine in 2023 and one each in 2024 and 2025. Long answers on the uneven impact and on steps to attract foreign investment come again and again.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgl-uneven",
      name: "The uneven impact: who gained, who lost",
      intuition:
        "The same opening of the market raised some people and pushed others down. A good answer shows both sides.",
      definition:
        "**Gained:**\n" +
        "- Consumers, **especially the well off in cities**: more choice, better quality, lower prices.\n" +
        "- **MNCs** and the industries they invested in, such as **cell phones, automobiles, electronics, soft drinks, fast food and banking**, with **new jobs** and growth for local suppliers.\n" +
        "- **Top Indian firms** with new technology; some became MNCs: **Tata Motors, Infosys, Ranbaxy, Asian Paints, Sundaram Fasteners**.\n" +
        "- Companies giving **IT based services**.\n\n" +
        "**Struggled:**\n" +
        "- **Small producers** of batteries, capacitors, plastics, toys, tyres, dairy products and vegetable oil.\n" +
        "- **Workers**, whose jobs have become insecure.",
      authoredExample: {
        "prompt": "Say who is likely to gain or lose: a city family buying a new phone; the owner of a small plastic toy unit; a young person hired by a call centre; a temporary worker in a garment unit.",
        "steps": [
          "The city family gains from more models and lower prices.",
          "The toy unit owner loses, because cheaper imports take away buyers.",
          "The call centre worker gains a new job created by IT based services.",
          "The temporary garment worker loses security and benefits."
        ],
        "answer": "Two gain and two lose, which shows that the impact is not the same for all"
      },
      selfCheckExample: {
        prompt: "Name two Indian companies that have spread abroad and say what they make or do.",
        steps: ["Tata Motors makes automobiles.", "Infosys works in information technology."],
        answer: "Tata Motors (automobiles) and Infosys (IT)",
      },
      practiceSet: [
        { prompt: "Which consumers benefited most?", answer: "The well off in urban areas" },
        { prompt: "Name two industries where small producers were hit hard.", answer: "Any two: batteries, toys, tyres, plastics, dairy products, vegetable oil" },
        { prompt: "What does Ranbaxy make?", answer: "Medicines" },
      ],
      pyqExampleId: "5fc83988-6ca6-4e60-a7f2-94d2974587b6",
      traps: [
        {
          title: "All good or all bad",
          body: "Words like \"not uniform\" or \"to what extent\" want **both sides** with examples.",
        },
        {
          title: "Saying everyone's living standard rose",
          body: "The gains were not for all. In a \"choose one\" item, \"of all the people\" is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgl-attract",
      name: "Steps to attract foreign investment",
      intuition:
        "Governments lower a company's costs so that it chooses to set up here.",
      definition:
        "- **Special Economic Zones (SEZs):** industrial zones with **world class** electricity, water, roads, transport, storage, recreation and education.\n" +
        "- Units set up in SEZs pay **no taxes for the first five years**.\n" +
        "- **Flexible labour laws:** companies may hire for short periods instead of regularly, which cuts labour cost.\n" +
        "- Barriers on trade and investment have been removed to a large extent.\n" +
        "- Why governments do it: investment brings **money, technology and jobs**.",
      authoredExample: {
        "prompt": "Which of these are steps to attract foreign companies: setting up zones with good roads and power; a heavy tax on imports; five tax free years in those zones; letting firms hire for short periods?",
        "steps": [
          "Special Economic Zones with good facilities invite companies.",
          "A tax holiday of five years lowers their costs.",
          "Flexible hiring lowers labour costs.",
          "A heavy import tax is a trade barrier: it restricts trade and is not one of these steps."
        ],
        "answer": "The zones, the tax holiday and flexible hiring are such steps; the heavy import tax is not"
      },
      selfCheckExample: {
        prompt: "A unit starts in an SEZ in 2024. For how many years does the tax exemption apply?",
        steps: ["The exemption is for an initial period of five years.", "Counting from 2024 gives 2024 to 2028."],
        answer: "Five years",
      },
      practiceSet: [
        { prompt: "What does SEZ stand for?", answer: "Special Economic Zone" },
        { prompt: "Name two facilities an SEZ offers.", answer: "Any two: electricity, water, roads, transport, storage, recreation, education" },
      ],
      pyqExampleId: "6e5aaa5c-aa22-4b94-9c11-42ee5ec04350",
      traps: [
        {
          title: "Saying SEZ companies never pay tax",
          body: "The exemption is for an **initial period of five years**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgl-small-producers",
      name: "Small producers and Ravi's unit",
      intuition:
        "A small factory cannot match a cheaper import, and its buyers move away.",
      definition:
        "- **Ravi** began a **capacitor** unit in **Hosur, Tamil Nadu, in 1992** with a bank loan; within three years he employed **20 workers**.\n" +
        "- After **2001**, when import restrictions on capacitors were removed under WTO agreement, cheap imports came at **half his price**.\n" +
        "- His main buyers, TV makers, turned to assembling for MNCs.\n" +
        "- He now makes **less than half** of what he made in 2000, with **seven** workers.\n" +
        "- Small and medium industries employ about **11 crore** workers, next only to agriculture.\n" +
        "- They need **good infrastructure**, **modern technology** and **timely credit at reasonable rates**.",
      authoredExample: {
        prompt: "Suggest how the government could help a unit like Ravi's to compete. Give three points and why each helps.",
        steps: [
          "Better roads, power and water lower the cost of production and reduce breakdowns.",
          "Help to modernise machines raises quality and output per worker.",
          "Timely loans at fair interest let the owner buy materials and invest without a debt trap.",
        ],
        answer: "Infrastructure, technology and cheap credit, so that the unit can match cheaper goods",
      },
      selfCheckExample: {
        "prompt": "Why did Ravi's main buyers, the television makers, need fewer of his capacitors?",
        "steps": [
          "Competition from MNC brands pushed Indian TV makers into assembling for MNCs.",
          "Those who still bought often chose cheaper imports."
        ],
        "answer": "They turned to assembly work for MNCs, and imports cost half as much"
      },
      practiceSet: [
        { prompt: "What did Ravi's unit make?", answer: "Capacitors" },
        { prompt: "In which year were import restrictions on capacitors removed?", answer: "2001" },
      ],
      pyqExampleId: "ccaea0b6-fb63-4313-916a-547a042f4652",
      traps: [
        {
          title: "Blaming only the owner",
          body: "The cause in the book is the removal of barriers and the cheaper imports, along with weak facilities for small producers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgl-flexible-work",
      name: "Flexible hiring and the worker",
      intuition:
        "A firm that must win a cheap order cuts the one cost it can, wages.",
      definition:
        "- Employers prefer to hire workers **flexibly**, for short periods of heavy work.\n" +
        "- Jobs are **not secure**; workers are not paid through the year.\n" +
        "- They lose benefits such as **health insurance, provident fund and double rate overtime**.\n" +
        "- In the peak season they work **very long hours and night shifts** for low wages.\n" +
        "- In the garment trade, **MNCs seek the cheapest goods**, exporters cut labour costs and workers lose their fair share.",
      authoredExample: {
        "prompt": "A regular worker earns 9,000 rupees a month for 12 months. A temporary worker earns 8,000 rupees a month but is hired for only 5 months. Compare their yearly pay and say what else differs.",
        "steps": [
          "Regular worker: 9,000 times 12 is 1,08,000 rupees.",
          "Temporary worker: 8,000 times 5 is 40,000 rupees.",
          "Difference: 1,08,000 minus 40,000 is 68,000 rupees.",
          "The temporary worker also has no sure job next year and may lose benefits such as provident fund."
        ],
        "answer": "68,000 rupees a year less, plus less security and fewer benefits"
      },
      selfCheckExample: {
        prompt: "Why can a garment exporter not easily cut the cost of cloth, and what does he cut instead?",
        steps: ["Raw material costs cannot be reduced.", "So he reduces labour cost."],
        answer: "Raw material prices are fixed for him, so he cuts labour cost",
      },
      practiceSet: [
        { prompt: "Name one benefit a temporary worker often loses.", answer: "Any one: health insurance, provident fund, double rate overtime" },
        { prompt: "Which workers' jobs did flexible hiring make insecure?", answer: "Those hired only for short periods" },
      ],
      pyqExampleId: "81882d26-7d5c-434a-8f66-a2380218c14b",
      traps: [
        {
          title: "Saying flexible laws help workers",
          body: "The book shows them as helping **companies** cut costs, while workers lose security.",
        },
      ],
    },
  ],
};
