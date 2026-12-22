import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XNI_INDUSTRY_NOTE: SubtopicNote = {
  subtopicName: "Industrial Policy and Reforms",
  title: "Industrial Policy and Reforms",
  oneLineDefinition:
    "India's industrial policy from the state-led resolutions of 1948 and 1956, through the slow decades, to the 1991 policy, disinvestment, Make in India and private-sector growth.",
  whyItMatters:
    "Eight questions in the bank, two from the shifts of May 2026 and six from June. Two are MODERATE, and both ask a year (the 1956 resolution and the 1999 disinvestment department), so the dates in these tables are where the marks are. The rest ask which way a policy pushed: towards the state before 1991, towards private firms after.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxniin-before",
      name: "The state-led years",
      intuition:
        "For forty years after independence the government decided which industries it would run and which private firms could enter, through licences. Growth stayed slow, and that slow pace got a nickname.",
      definition:
        "The landmarks:\n" +
        "- **Industrial Policy Resolution 1948**: set up a **mixed economy**, with both public and private sectors.\n" +
        "- **Industrial Policy Resolution 1956** (adopted **30 April 1956**): sorted industries into **three schedules** and gave the **public sector** the leading role, for a socialistic pattern of society. Private firms needed a **licence** to set up or expand.\n" +
        "- **Hindu rate of growth**: the economist **Raj Krishna's** name for India's slow growth of about **3.5%** a year from the 1950s to the 1980s.",
      table: {
        columns: ["Year or term", "What it stands for"],
        rows: [
          { cells: ["1948", "First Industrial Policy Resolution, mixed economy"] },
          { cells: ["1956", "Industrial Policy Resolution, three schedules, public sector leads"], pyqExampleId: "a04ea97a-db28-4170-b065-a2c01fd7160d" },
          { cells: ["Hindu rate of growth", "Slow growth of about 3.5% a year, coined by Raj Krishna"], pyqExampleId: "15d038d8-7d4f-4c68-a4b5-f304089fe810" },
        ],
      },
      pyqExampleId: "a04ea97a-db28-4170-b065-a2c01fd7160d",
      selfCheckExample: {
        prompt: "Which industrial policy resolution first set India on the path of a mixed economy, and in which year?",
        steps: [
          "There were two resolutions before 1991: 1948 and 1956.",
          "The 1948 resolution created the mixed economy; the 1956 one later gave the public sector the lead.",
        ],
        answer: "The Industrial Policy Resolution of 1948.",
      },
      practiceSet: [
        { prompt: "Into how many schedules did the 1956 resolution sort industries?", answer: "Three" },
        { prompt: "Who coined the phrase \"Hindu rate of growth\"?", answer: "Raj Krishna" },
        { prompt: "About how fast did India grow each year in the \"Hindu rate\" decades?", answer: "About 3.5%" },
      ],
      traps: [
        {
          title: "1948 and 1956 are both resolutions",
          body: "Both the **1948** and the **1956** policies are called Industrial Policy Resolutions. The three schedules and the public sector's lead belong to **1956**.",
        },
        {
          title: "Fiscal drag is not a growth nickname",
          body: "**Fiscal drag** is a tax effect (rising incomes pushed into higher tax slabs). The name for India's slow growth is the **Hindu rate of growth**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxniin-disinvest",
      name: "The 1991 policy and disinvestment",
      intuition:
        "In 1991 the licence wall came down for most industries, and later the government began selling its stake in companies it owned. The sale of Air India is the best-known case.",
      definition:
        "The steps:\n" +
        "- **New Industrial Policy, July 1991**: **abolished industrial licensing** for all but a short list of industries and cut the list reserved for the public sector from 17 to 8.\n" +
        "- **Department of Disinvestment**: set up in **December 1999**, made a full **Ministry in 2001**. Today it is the **Department of Investment and Public Asset Management (DIPAM)**, under the Ministry of Finance.\n" +
        "- **Air India**: founded by J.R.D. Tata as Tata Airlines and nationalised in 1953. Tata's company Talace won the sale in October 2021, and the airline was handed back to the **Tata Group on 27 January 2022**.",
      table: {
        columns: ["Event", "Year"],
        rows: [
          { cells: ["Industrial licensing abolished for most industries", "1991"], pyqExampleId: "1ebe2111-6562-483b-b62b-23636c6b3e48" },
          { cells: ["Department of Disinvestment set up", "1999"], pyqExampleId: "80fd5318-78e6-4caa-a25e-db2bb7cb7f2a" },
          { cells: ["Department becomes a Ministry", "2001"] },
          { cells: ["Air India handed to the Tata Group", "2022"], pyqExampleId: "8203950e-44eb-4a71-b538-630a68200335" },
        ],
      },
      pyqExampleId: "80fd5318-78e6-4caa-a25e-db2bb7cb7f2a",
      selfCheckExample: {
        prompt: "What did the New Industrial Policy of 1991 do to industrial licensing?",
        steps: [
          "Before 1991, private firms needed a licence to start or grow.",
          "The 1991 policy removed that need for all but a short list of industries.",
        ],
        answer: "It abolished licensing for most industries.",
      },
      practiceSet: [
        { prompt: "What is the Department of Disinvestment called today?", answer: "DIPAM, the Department of Investment and Public Asset Management" },
        { prompt: "In which year was Air India nationalised?", answer: "1953" },
        { prompt: "How many industries stayed reserved for the public sector under the 1991 policy?", answer: "Eight" },
      ],
      traps: [
        {
          title: "Won in 2021, handed over in 2022",
          body: "Tata's company won the Air India sale in **October 2021**, but the takeover was completed on **27 January 2022**. The takeover year is **2022**.",
        },
        {
          title: "1999 department, 2001 ministry",
          body: "The **Department** of Disinvestment came first, in **1999**. It became a **Ministry** in **2001**. Neither came in 1991, the year of the reforms.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxniin-growth",
      name: "Make in India and private growth",
      intuition:
        "After 1991 the question changed from what the state should run to how to get more factories, roads and jobs. The answers were invitations: to investors, to private partners and to firms ready to grow abroad.",
      definition:
        "The ideas asked:\n" +
        "- **Make in India** (launched **25 September 2014**): make India a global **manufacturing** hub and so create **jobs**. Its symbol is a lion made of gears.\n" +
        "- **Public-private partnership (PPP)**: the government and a private firm build and run roads, ports or power plants together, sharing cost and risk.\n" +
        "- **Private firms abroad**: freed by 1991, Indian companies bought foreign ones, such as **Tata Steel buying Corus** (2007) and **Tata Motors buying Jaguar Land Rover** (2008).",
      table: {
        columns: ["Idea", "Main aim"],
        rows: [
          { cells: ["Make in India, 2014", "Manufacturing and job creation"], pyqExampleId: "dd1041ec-c04e-45b7-bed7-f70ca9862943" },
          { cells: ["Public-private partnership", "Infrastructure with private money and skill"], pyqExampleId: "844d1682-b746-4694-b5f7-43b2a273d23c" },
          { cells: ["Private firms after 1991", "Growth at home and buying firms abroad"], pyqExampleId: "38c94e9e-5ec8-42f2-97fa-5cd3c4f3a7cb" },
        ],
      },
      pyqExampleId: "dd1041ec-c04e-45b7-bed7-f70ca9862943",
      selfCheckExample: {
        prompt: "A state wants a new highway but lacks the money. A private builder pays for it and collects tolls for 20 years before handing it back. What kind of arrangement is this?",
        steps: [
          "Government and a private firm share the cost and the running of the road.",
          "That sharing is the public-private partnership model.",
        ],
        answer: "A public-private partnership.",
      },
      practiceSet: [
        { prompt: "In which month and year was Make in India launched?", answer: "September 2014" },
        { prompt: "Which British steel maker did Tata Steel buy in 2007?", answer: "Corus" },
        { prompt: "Which car maker did Tata Motors buy in 2008?", answer: "Jaguar Land Rover" },
      ],
      traps: [
        {
          title: "Make in India is about factories",
          body: "Make in India is a **manufacturing** drive. It is not a farm-export, health or tourism scheme, the usual decoys.",
        },
      ],
    },
  ],
};
