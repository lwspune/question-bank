import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GW_INTERWAR_NOTE: SubtopicNote = {
  subtopicName: "The Inter-war Economy",
  title: "The Inter-war Economy",
  oneLineDefinition:
    "The years after 1914 brought the First World War, a hard recovery, a boom built on mass production in the United States and then the Great Depression, which struck India too.",
  whyItMatters:
    "7 questions, 4 of them from board papers, all in 2023: the two power blocs of the First World War (an MCQ and a short answer), the country known for mass production, and how the Great Depression affected India. The NCERT exercises add the causes of the Depression and the loss of working-age men.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxgw-first-world-war",
      name: "The First World War and its cost",
      intuition:
        "This war was fought with the output of modern factories, so it destroyed on a scale that older wars could not. The cost went on long after the guns stopped.",
      definition:
        "- The war of **1914 to 1918** was fought mainly in Europe but its effect was felt all over the world.\n" +
        "- **Allies:** Britain, France and Russia (the US joined later). **Central Powers:** Germany, Austria-Hungary and Ottoman Turkey.\n" +
        "- It was the **first modern industrial war**: machine guns, tanks, aircraft and chemical weapons.\n" +
        "- Societies were reorganised: factories made war goods, and women took up jobs once done only by men.\n" +
        "- To pay for it Britain borrowed from US banks and the US public, so the US turned from an **international debtor into an international creditor**.",
      table: {
        columns: ["Point asked", "Facts to write"],
        rows: [
          {
            cells: ["The two hostile blocs", "Allies against Central Powers, with their countries"],
            noteAmber: "Board 2023 asked for both names and countries, and also an MCQ on the Central Powers.",
            pyqExampleId: "0a440936-db11-42bf-a3ee-9473117aee40",
          },
          { cells: ["Deaths and injuries", "About 9 million dead and 20 million injured, mostly men of working age"] },
          { cells: ["Effect on families", "Fewer able-bodied workers, so household incomes fell"] },
          { cells: ["Britain after the war", "Heavy external debt, lost ground in India and against Japan; in 1921 one in five workers was jobless"] },
        ],
      },
      practiceSet: [
        { prompt: "Why did the loss of men matter for Europe's families after the war?", answer: "Most dead and injured were of working age, so there were fewer earners and incomes declined" },
        { prompt: "What does it mean that the US became an international creditor?", answer: "By the end of the war the US and its citizens owned more assets abroad than foreigners owned in the US" },
      ],
      pyqExampleId: "0a440936-db11-42bf-a3ee-9473117aee40",
      traps: [
        {
          title: "Italy and Japan put among the Central Powers",
          body: "The Central Powers were Germany, Austria-Hungary and Ottoman Turkey.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgw-mass-production",
      name: "Mass production and the 1920s boom",
      intuition:
        "If each worker does one small step again and again while the product moves past, goods come out much faster and cheaper, and more people can buy them.",
      definition:
        "- **Mass production** became a characteristic feature of the **US economy in the 1920s**.\n" +
        "- **Henry Ford**, a car maker, adapted the **assembly line** of a Chicago slaughterhouse to his Detroit plant. His **Model T** was the world's first mass-produced car.\n" +
        "- A car came off the line every **three minutes**. Workers could not set their own pace, so many quit.\n" +
        "- In **January 1914** Ford doubled the daily wage to **$5** and banned trade unions from his plants.\n" +
        "- Cheaper goods and **hire purchase** (paying in weekly or monthly instalments) led people to buy cars, refrigerators, washing machines and radios.",
      table: {
        columns: ["Item", "Figure or fact"],
        rows: [
          {
            cells: ["Where mass production led the economy", "The United States in the 1920s"],
            noteAmber: "Board 2023, MCQ.",
            pyqExampleId: "8335b0cb-c7bc-41f4-b3c0-da8a06062384",
          },
          { cells: ["US car output", "From 2 million in 1919 to more than 5 million in 1929"] },
          { cells: ["Effect of higher wages", "More workers could afford durable goods"] },
        ],
      },
      practiceSet: [
        { prompt: "Why did Ford call the doubling of the daily wage a good cost-cutting decision?", answer: "He recovered the higher wage by speeding up the line and making workers work harder" },
        { prompt: "What is hire purchase?", answer: "Buying on credit and repaying in weekly or monthly instalments" },
      ],
      pyqExampleId: "8335b0cb-c7bc-41f4-b3c0-da8a06062384",
      traps: [
        {
          title: "Mass production said to start in the 1920s",
          body: "The move towards it began in the late nineteenth century; in the 1920s it became a characteristic feature of US industry.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgw-great-depression",
      name: "The Great Depression and India",
      intuition:
        "When prices fall and lenders pull back at the same moment, farmers and whole countries that depend on borrowed money cannot keep up.",
      definition:
        "- It began around **1929** and lasted till the mid 1930s. Production, jobs, incomes and trade fell steeply; farm regions suffered most.\n" +
        "- **Causes:** farm overproduction as prices fell, and a sharp cut in **US overseas loans** (over $1 billion in the first half of 1928, a quarter of that a year later). The US also **doubled import duties**, and thousands of its banks failed.\n" +
        "- **India:** exports and imports nearly **halved** from 1928 to 1934; wheat prices fell **50 per cent**; the colonial government did not cut revenue demands; raw jute in Bengal fell over **60 per cent**.\n" +
        "- Peasants mortgaged land and sold gold. Those with fixed incomes in towns became better off.",
      formula: {
        label: "A 5 point cause and effect frame",
        latex: "\\text{prices crash} \\rightarrow \\text{revenue demand stays} \\rightarrow \\text{debt} \\rightarrow \\text{sale of gold} \\rightarrow \\text{rural unrest}",
      },
      authoredExample: {
        prompt: "Explain any two causes of the Great Depression. (3 marks)",
        steps: [
          "Overproduction in farming: as prices slumped, farmers grew and sold more to protect their incomes, which pushed prices down further and left produce to rot.",
          "Withdrawal of US loans: many countries depended on American money, and lenders pulled back at the first sign of trouble, so those countries faced an acute crisis.",
        ],
        answer: "A farm glut with falling prices, and the sudden cut in US lending",
      },
      selfCheckExample: {
        prompt: "How did the depression damage the banks of the United States?",
        steps: [
          "Households and farms could not repay what they had borrowed.",
          "Banks could not recover loans or repay depositors, so thousands closed; over 4,000 had shut by 1933.",
        ],
        answer: "Unpaid loans ruined thousands of banks",
      },
      practiceSet: [
        { prompt: "Name one European currency that collapsed after the US withdrew loans.", answer: "The British pound sterling" },
        { prompt: "In which year did Mahatma Gandhi launch the civil disobedience movement, as the book connects it with the depression?", answer: "1931, at the height of the depression" },
        { prompt: "Why did industrial investment in India grow in the depression years?", answer: "The government extended tariff protection to industries under nationalist pressure" },
      ],
      pyqExampleId: "6f885f79-2b4d-4f3d-bc57-c4f779831778",
      traps: [
        {
          title: "Town dwellers written as the worst sufferers",
          body: "In India peasants suffered most. People with fixed incomes in towns were better off as prices fell.",
        },
        {
          title: "India said to import gold in these years",
          body: "India became an exporter of precious metals, notably gold, as people sold what they had.",
        },
      ],
    },
  ],
};
