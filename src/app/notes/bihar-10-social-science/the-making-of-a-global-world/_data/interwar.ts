import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GW_INTERWAR_NOTE: SubtopicNote = {
  subtopicName: "The Inter-war Economy",
  title: "The Inter-war Economy: The Great Depression",
  oneLineDefinition:
    "The Great Depression began around 1929 and lasted till the mid-1930s: production, jobs, incomes and trade fell sharply across the world, and India's farmers were among the worst hit.",
  whyItMatters:
    "3 questions, all short answers, the most of any page. The 2024 paper asked the main causes of the depression of 1929 and why the New Deal was brought in; 2026 asked the impact of the world depression on India.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxgw-depression-causes",
      name: "Why the Great Depression came",
      intuition:
        "Farmers who earn less try to grow more, which pushes prices still lower. Countries running on borrowed money are stuck when the lender stops lending. Put both together and a whole world economy can slide down.",
      definition:
        "- **Agricultural overproduction:** farm prices were falling. To keep their income, farmers grew even more, so the market was flooded and prices fell further. Farm produce rotted for lack of buyers.\n" +
        "- **US loans withdrawn:** in the mid-1920s many countries ran their investment on loans from the US. When trouble began, US lenders panicked. Their overseas loans in the first half of 1928 were over 1 billion dollars; a year later they were a quarter of that.\n" +
        "- **The crash:** the US stock market at Wall Street crashed in October 1929. US banks cut lending and called back loans, businesses closed, and in the end the US banking system collapsed.\n" +
        "- **World trade hit:** the US doubled its import duties to protect itself, which dealt another blow to world trade. In Europe major banks failed and the British pound collapsed.",
      formula: {
        label: "The chain of the depression",
        latex:
          "\\text{overproduction} \\rightarrow \\text{falling farm prices} \\rightarrow \\text{US loans cut} \\rightarrow \\text{banks fail} \\rightarrow \\text{jobs and trade fall}",
      },
      authoredExample: {
        prompt: "Explain how the withdrawal of US loans spread the depression to other countries.",
        steps: [
          "Step 1: Many countries had borrowed from the US to pay for their investments.",
          "Step 2: When US lenders took fright, they stopped lending and asked for money back.",
          "Step 3: Countries that depended on these loans faced a sudden crisis.",
          "Step 4: In Europe major banks failed and currencies such as the British pound collapsed; in Latin America farm and raw material prices fell further.",
        ],
        answer: "Countries living on US loans were left without money, so banks failed and prices fell across the world.",
      },
      selfCheckExample: {
        prompt: "Why did growing more crops make the farmers' problem worse?",
        steps: [
          "Prices were already falling, so farmers grew more to keep the same income.",
          "More produce in the market meant an even bigger glut.",
          "A bigger glut pushed prices down still further.",
        ],
        answer: "Extra produce flooded the market and drove prices even lower.",
      },
      practiceSet: [
        { prompt: "What did the US do to its import duties during the depression?", answer: "It doubled them" },
        { prompt: "Which country was the industrial country most severely affected by the depression?", answer: "The USA" },
        { prompt: "By about which year had a modest recovery begun in most industrial countries?", answer: "1935" },
      ],
      pyqExampleId: "2c3d6ab1-ba49-4c69-9e29-8e479a48f0fa",
      traps: [
        {
          title: "Only the stock market crash",
          body: "The crash is one cause. A full answer also gives farm overproduction and the withdrawal of US loans, the two causes the book stresses.",
        },
        {
          title: "Loans cut in the mid-1920s",
          body: "The mid-1920s were when countries borrowed freely from the US. The loans were pulled back later, from 1928.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxgw-new-deal",
      name: "The New Deal",
      intuition:
        "When a house is falling down, you first give shelter to the family, then repair the walls, and then fix the cracks so it does not fall again. The New Deal tried to do these three things for the American economy.",
      definition:
        "- The **New Deal** was a set of programmes started by US President **Franklin D. Roosevelt** from **1933**.\n" +
        "- **Why:** to pull the USA out of the **Great Depression**, when millions were out of work, farms could not sell crops and banks had failed.\n" +
        "- It is remembered by **three Rs**: **Relief** for the unemployed and the poor, **Recovery** of the economy through public works and government spending, and **Reform** of banks and business so that such a crash would not happen again.",
      table: {
        columns: ["Aim", "What it meant"],
        rows: [
          {
            cells: ["Relief", "Help and jobs for the unemployed and the poor"],
            noteAmber: "Board 2024 asked why the New Deal was brought in.",
          },
          { cells: ["Recovery", "Public works and government spending to restart production"] },
          { cells: ["Reform", "New rules for banks and business to stop another crash"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the three aims of the New Deal.",
        steps: ["Relief for the jobless and the poor.", "Recovery of production and jobs.", "Reform of banks and business."],
        answer: "Relief, recovery and reform.",
      },
      practiceSet: [
        { prompt: "Which US President started the New Deal?", answer: "Franklin D. Roosevelt" },
        { prompt: "How did the New Deal try to create jobs?", answer: "Through public works paid for by government spending" },
      ],
      pyqExampleId: "afcbd4de-7d00-463a-90a4-96a4b0e3dbf1",
      traps: [
        {
          title: "Wrong President",
          body: "The New Deal was Franklin D. Roosevelt's programme. Do not confuse it with any other US President.",
        },
        {
          title: "Only one aim",
          body: "Writing \"to give jobs\" alone is thin. Name all three: relief, recovery and reform.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxgw-depression-india",
      name: "How the depression hit India",
      intuition:
        "India sold farm goods to the world. When world prices crashed, the Indian farmer got far less for his crop, yet the government still wanted the same tax. Town people on fixed salaries, by contrast, found everything cheaper.",
      definition:
        "- **Trade:** India's exports and imports **nearly halved between 1928 and 1934**.\n" +
        "- **Prices:** Indian prices fell with world prices. Wheat prices in India fell by **50 per cent** between 1928 and 1934. Raw jute prices in Bengal crashed by more than 60 per cent.\n" +
        "- **Peasants suffered most:** farm prices fell, but the colonial government **refused to reduce revenue demands**. Peasants used up savings, mortgaged land and sold jewellery and gold, so **indebtedness increased**.\n" +
        "- India became an **exporter of gold**, which helped Britain's recovery but did little for the peasant.\n" +
        "- **Unrest:** rural India was full of anger when Mahatma Gandhi launched the **Civil Disobedience Movement**.\n" +
        "- **Towns were less hit:** people with fixed incomes, such as salaried employees and landowners getting rent, were better off as prices fell. Industry got tariff protection and investment grew.",
      table: {
        columns: ["Group", "Effect of the depression"],
        rows: [
          {
            cells: ["Peasants", "Lower crop prices, same revenue demand, more debt"],
            noteAmber: "Board 2026 asked the impact of the world recession on India.",
          },
          { cells: ["Jute growers of Bengal", "Raw jute price crashed, deeper debt"] },
          { cells: ["Salaried town people", "Better off, as things cost less"] },
          { cells: ["Industry", "Investment grew under tariff protection"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did the depression prove less grim for urban India?",
        steps: [
          "Prices fell, so goods cost less.",
          "People with fixed incomes, such as salaried employees and landowners receiving rent, kept the same income.",
          "So they could buy more and were better off.",
        ],
        answer: "Falling prices helped people with fixed incomes in the towns.",
      },
      practiceSet: [
        { prompt: "By how much did wheat prices in India fall between 1928 and 1934?", answer: "By 50 per cent" },
        { prompt: "Which precious metal did India export in the depression years?", answer: "Gold" },
        { prompt: "Which movement did Gandhiji launch when rural India was full of unrest in the depression years?", answer: "The Civil Disobedience Movement" },
      ],
      pyqExampleId: "b3119846-790c-4f2b-b027-ed58479b3b32",
      traps: [
        {
          title: "Saying all Indians suffered alike",
          body: "Peasants suffered most. Salaried town people with fixed incomes were better off because prices fell.",
        },
        {
          title: "Revenue was cut",
          body: "The colonial government did NOT reduce land revenue, even as crop prices fell. That is why peasants fell into debt.",
        },
      ],
    },
  ],
};
