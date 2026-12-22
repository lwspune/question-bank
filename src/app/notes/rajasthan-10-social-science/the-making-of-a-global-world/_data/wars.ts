import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GW_WARS_NOTE: SubtopicNote = {
  subtopicName: "The Inter-war Economy",
  title: "The Inter-war Economy",
  oneLineDefinition:
    "The First World War of 1914 to 1918, fought mainly in Europe, left the world economy weak; a decade later came the Great Depression, and then a second world war between the Axis powers and the Allies.",
  whyItMatters:
    "5 questions, the biggest page of the chapter. 2023 asked, as a blank, the continent where the First World War was mainly fought; 2024 asked two results of that war for 2 marks; 2025 asked two causes of the Great Depression for 2 marks and, in an MCQ, which country was not an Axis power; 2026 asked the Axis powers by name for 2 marks. Learn both wars' sides by heart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxgw-first-war",
      name: "The First World War and what it left behind",
      intuition:
        "Earlier wars were fought with swords, horses and cannons. This one was fought with the machines of modern factories. So it killed and wounded more people than anyone had imagined, and it left countries tired, in debt and short of workers.",
      definition:
        "- The First World War (**1914 to 1918**) was fought **mainly in Europe**, but its effects were felt across the world. When it began in August 1914, many governments thought it would end by Christmas; it lasted more than four years.\n" +
        "- It was the **first modern industrial war**: machine guns, tanks, aircraft and chemical weapons were used on a huge scale. Millions of soldiers were brought from around the world on ships and trains.\n" +
        "- Factories were changed over to make war goods. As men went to fight, **women took up jobs** that only men had done before.\n" +
        "- **For 2 marks on its results**, give any two of the rows below, each as one full point.",
      table: {
        columns: ["Result of the war", "What happened"],
        rows: [
          {
            cells: ["Huge loss of life", "About 9 million dead and 20 million injured, most of them men of working age; Europe lost able-bodied workers and family incomes fell"],
            noteAmber: "Board 2023 asked, as a blank, where the war was mainly fought: Europe. Board 2024 asked any two results for 2 marks.",
            pyqExampleId: "0c4390e8-f7de-4ac6-8dbc-e6dcffebd872",
          },
          { cells: ["The US became a creditor", "Britain borrowed large sums from US banks and the US public; the US turned from an international debtor into an international creditor"] },
          { cells: ["Britain lost ground", "While Britain was busy with the war, industry grew in India and Japan; after the war Britain found it hard to compete with Japan and carried huge debts"] },
          { cells: ["Boom, then slump", "The war boom ended, production fell and unemployment rose; in 1921 one in every five British workers had no work"] },
          { cells: ["Wheat glut", "Eastern Europe's wheat supply had stopped in the war, so Canada, America and Australia grew more; when the east recovered there was too much wheat and prices fell"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the First World War called the first modern industrial war?", answer: "It used machine guns, tanks, aircraft and chemical weapons, products of modern large-scale industry, on a massive scale" },
        { prompt: "Name the three Central Powers of the First World War.", answer: "Germany, Austria-Hungary and Ottoman Turkey" },
        { prompt: "How did the war change women's work?", answer: "As men went to battle, women took up jobs that only men had been expected to do" },
      ],
      pyqExampleId: "536f0230-d058-424e-8599-cd296a3edb7b",
      traps: [
        {
          title: "The war called short",
          body: "Governments expected it to be over by Christmas of its first year. It went on for more than four years.",
        },
        {
          title: "Britain came out richer",
          body: "Britain borrowed heavily from the US and ended the war in debt. It was the US that became an international creditor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxgw-depression",
      name: "The Great Depression: two causes",
      intuition:
        "Imagine a farmer whose crop price keeps falling. To earn the same money he grows even more, but now there is so much in the market that the price falls again. At the same time the bank that lent him money asks for it back. Put millions of such farmers and countries together, and the whole world economy sinks.",
      definition:
        "- The **Great Depression** began around **1929** and lasted till the **mid-1930s**. Most of the world saw steep falls in production, jobs, incomes and trade.\n" +
        "- **Agricultural regions were hit hardest**, because farm prices fell further and for longer than the prices of industrial goods.\n" +
        "- **Cause 1, agricultural overproduction:** as farm prices fell, farmers grew more to keep their incomes up. This made the glut worse and pushed prices down further. Farm produce rotted for lack of buyers.\n" +
        "- **Cause 2, withdrawal of US loans:** in the mid-1920s many countries paid for their investment with loans from the US. At the first sign of trouble US lenders panicked. US overseas loans were over $1 billion in the first half of 1928; a year later they were a quarter of that. Countries that depended on them were in deep crisis.\n" +
        "- In Europe major banks failed and currencies such as the British pound sterling collapsed. The US doubled its import duties, a further blow to world trade.",
      formula: {
        label: "Why the Depression came",
        latex: "\\text{farm overproduction (falling prices)} + \\text{withdrawal of US loans} \\rightarrow \\text{the Great Depression}",
      },
      authoredExample: {
        prompt: "How did the Great Depression affect India? Give three points.",
        steps: [
          "India's exports and imports nearly halved between 1928 and 1934, and wheat prices in India fell by 50 per cent in the same years.",
          "Peasants suffered more than town dwellers: prices fell, but the colonial government did not cut its revenue demand. The price of raw jute in Bengal crashed by more than 60 per cent.",
          "Peasants used up savings, mortgaged land and sold jewellery, so India exported precious metals, mostly gold; rural unrest grew, and Gandhi launched the Civil Disobedience Movement in 1931.",
        ],
        answer: "Trade nearly halved and prices fell; peasants fell into debt and sold gold; rural unrest led into Civil Disobedience",
      },
      selfCheckExample: {
        prompt: "Why were farming regions hit harder than industrial ones in the Great Depression?",
        steps: [
          "Prices of farm goods fell more sharply than prices of industrial goods.",
          "They also stayed low for longer, so farm incomes stayed down for longer.",
        ],
        answer: "Farm prices fell further and for longer than industrial prices",
      },
      practiceSet: [
        { prompt: "By 1933, how many banks had closed in the US during the Depression?", answer: "Over 4,000 banks" },
        { prompt: "What did the US do to its import duties during the Depression?", answer: "It doubled them, which hurt world trade further" },
        { prompt: "Which city-dwellers in India gained during the Depression?", answer: "Those with fixed incomes, such as town-dwelling landowners and middle-class salaried employees, because everything cost less" },
      ],
      pyqExampleId: "56db7904-4370-4433-adfd-bd4ae44ec424",
      traps: [
        {
          title: "Overproduction read as a shortage",
          body: "The farm problem was too much produce, not too little. Growing more to keep incomes up only pushed prices lower.",
        },
        {
          title: "US loans said to have stopped at once",
          body: "US overseas loans fell sharply, to about a quarter within a year. Write that the US withdrew or cut its loans; that is the point the cause needs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxgw-axis-allies",
      name: "Who fought whom in the two world wars",
      intuition:
        "Britain fought on the winning side in both world wars, so it is never in the enemy group. Learn each war as two teams with three or four names each, and an MCQ on the sides becomes easy.",
      definition:
        "- The **Second World War** broke out just **two decades** after the First ended.\n" +
        "- Its two sides were the **Axis powers**, mainly **Nazi Germany, Japan and Italy**, and the **Allies**: **Britain, France, the Soviet Union and the US**.\n" +
        "- In the First World War the **Allies** were Britain, France and Russia (later joined by the US), and the **Central Powers** were Germany, Austria-Hungary and Ottoman Turkey.\n" +
        "- **For 2 marks** on the Axis powers, write all three names: Nazi Germany, Italy and Japan.",
      table: {
        columns: ["War", "One side", "The other side"],
        rows: [
          { cells: ["First World War, 1914 to 1918", "Allies: Britain, France, Russia, later the US", "Central Powers: Germany, Austria-Hungary, Ottoman Turkey"] },
          {
            cells: ["Second World War", "Axis powers: Nazi Germany, Japan, Italy", "Allies: Britain, France, the Soviet Union, the US"],
            noteAmber: "Board 2025 asked, as an MCQ, which country was NOT an Axis power: Britain. Board 2026 asked the Axis powers by name.",
            pyqExampleId: "3afd2347-607c-4111-8adb-e632b1eb1015",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the four Allies of the Second World War.", answer: "Britain, France, the Soviet Union and the US" },
        { prompt: "Which country was on the Central Powers' side in the First World War but led the Axis in the Second?", answer: "Germany" },
        { prompt: "How long after the First World War did the Second break out?", answer: "A mere two decades" },
      ],
      pyqExampleId: "82cc84e6-76dd-498c-bdaa-bc738c5b869f",
      traps: [
        {
          title: "Britain put among the Axis",
          body: "Britain was one of the Allies in both world wars. The Axis was Nazi Germany, Japan and Italy.",
        },
        {
          title: "The two wars' sides mixed up",
          body: "Central Powers is a First World War name and Axis is a Second World War name. Italy and Japan are Axis names; do not write them as Central Powers.",
        },
      ],
    },
  ],
};
