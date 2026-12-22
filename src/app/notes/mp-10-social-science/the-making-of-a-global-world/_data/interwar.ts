import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GW_INTERWAR_NOTE: SubtopicNote = {
  subtopicName: "The Inter-war Economy",
  title: "The Inter-war Economy: The First World War",
  oneLineDefinition:
    "The First World War of 1914 to 1918 was the first modern industrial war, and it left Europe short of workers, Britain deep in debt and the US a lender to the world.",
  whyItMatters:
    "1 question: in 2024 the paper asked, as a two-mark OR choice, why the First World War was called an industrial war. The same part of the book explains how the war changed the world economy, which is what the effects questions on this chapter draw on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxgw-industrialwar",
      name: "The First World War as an industrial war",
      intuition:
        "Earlier wars were fought with what soldiers could carry. In 1914 whole factories went to war: they made the machine guns, tanks and planes, and trains and ships carried millions of soldiers to the front.",
      definition:
        "- The **First World War (1914 to 1918)** was fought between the **Allies** (Britain, France and Russia, later joined by the US) and the **Central Powers** (Germany, Austria-Hungary and Ottoman Turkey). It began in **August 1914** and lasted more than four years.\n" +
        "- **Why an industrial war:** the world's leading industrial nations used modern industry to destroy their enemies. **Machine guns, tanks, aircraft and chemical weapons** were used on a massive scale, all products of large-scale industry. Millions of soldiers were moved to the front on **large ships and trains**. About **9 million died and 20 million were injured**.\n" +
        "- **Effects on society:** most of the dead and maimed were men of working age, so Europe's workforce shrank and household incomes fell. Industries were **restructured** to make war goods, and women took up jobs once done only by men.\n" +
        "- **Effects on money:** Britain borrowed large sums from US banks and the US public, so the **US turned from an international debtor into an international creditor**.\n" +
        "- **After the war:** when the war boom ended, production fell and jobs were lost. In 1921 one in every five British workers was out of work.",
      formula: {
        label: "What made it an industrial war",
        latex:
          "\\text{industrial weapons} + \\text{soldiers moved by ships and trains} + \\text{industry reorganised for war}",
      },
      authoredExample: {
        prompt: "Explain the effect of the death of men of working age in Europe because of the First World War.",
        steps: [
          "Point 1: Most of the people killed and maimed in the war were men of working age.",
          "Point 2: Their loss reduced the able-bodied workforce in Europe.",
          "Point 3: With fewer earning members in each family, household incomes fell after the war.",
        ],
        answer: "Europe lost a large part of its workforce, and families became poorer.",
      },
      selfCheckExample: {
        prompt: "How did the First World War turn the US into an international creditor?",
        steps: [
          "To pay for the war, Britain borrowed large sums of money from US banks and the US public.",
          "So at the war's end the US and its citizens owned more overseas assets than foreigners owned in the US.",
        ],
        answer: "War loans to Britain made the US a lender to the world instead of a borrower.",
      },
      practiceSet: [
        { prompt: "Name the three Central Powers of the First World War.", answer: "Germany, Austria-Hungary and Ottoman Turkey" },
        { prompt: "Who stepped into jobs in Europe that earlier only men did, while the men fought?", answer: "Women" },
        { prompt: "In 1921, how many British workers in every five were out of work?", answer: "One" },
      ],
      pyqExampleId: "7f810aa4-254b-4409-ac73-3493ffbbad65",
      traps: [
        {
          title: "Allies and Central Powers swapped",
          body: "Germany, Austria-Hungary and Ottoman Turkey were the Central Powers. Britain, France and Russia, later joined by the US, were the Allies.",
        },
        {
          title: "Weapons only",
          body: "A full answer on the industrial war gives the industrial weapons AND the mass movement of soldiers by ships and trains, with the huge toll of dead and injured.",
        },
        {
          title: "The US as the borrower",
          body: "It was Britain that borrowed from the US. The war made the US a CREDITOR.",
        },
      ],
    },
  ],
};
