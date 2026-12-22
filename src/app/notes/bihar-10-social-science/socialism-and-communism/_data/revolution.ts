import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_SC_REVOLUTION_NOTE: SubtopicNote = {
  subtopicName: "The Russian Revolution",
  title: "The Russian Revolution",
  oneLineDefinition:
    "The Russian Revolution of 1917 ended the rule of the Czar and brought the Bolsheviks under Lenin to power, after years of poverty among peasants and workers, a failed revolution in 1905 and heavy losses in the First World War.",
  whyItMatters:
    "5 questions. Four are one-mark MCQs: the name of Russia's parliament (2024), who abolished serfdom (2025), the country Russia signed the Treaty of Brest-Litovsk with and the gap between the two calendars (both 2026). One 2024 written answer asked how the intellectual awakening affected the revolution.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxsc-czar",
      name: "Russia under the Czar: serfs, the 1905 revolution and the Duma",
      intuition:
        "Picture a huge empire ruled by one man whose word was law. Most people were poor peasants, factory workers lived in crowded rooms, and there was no parliament to hear them. Each step in this table is one reason that anger grew until 1917.",
      definition:
        "- **Czar (Tsar):** the emperor of Russia. In 1914 Czar **Nicholas II** ruled Russia and its empire, and his power was not limited by any parliament.\n" +
        "- **Serfs:** peasants tied to the land of a noble. Czar **Alexander II** freed them by the Emancipation Edict of **1861**, but most of the land stayed with the nobles.\n" +
        "- **Bloody Sunday (1905):** police fired on a peaceful procession of workers led by Father Gapon at the Winter Palace. Strikes spread across the country. This was the **1905 Revolution**.\n" +
        "- During the 1905 Revolution the Czar allowed an elected consultative parliament, the **Duma**. He dismissed the first Duma within 75 days and later packed the third Duma with conservatives.",
      table: {
        columns: ["Fact", "What to write"],
        rows: [
          {
            cells: ["Serfdom abolished", "By Czar Alexander II, through the Emancipation Edict of 1861"],
            noteAmber: "Board 2025 asked who abolished serfdom in Russia.",
          },
          {
            cells: ["Parliament of Russia", "The Duma, allowed by the Czar during the 1905 Revolution"],
            noteAmber: "Board 2024 asked the name of the Russian parliament.",
          },
          { cells: ["Czar in 1914 to 1917", "Nicholas II, the last Czar"] },
          { cells: ["Bloody Sunday", "1905: police fired on workers marching to the Winter Palace"] },
          { cells: ["Russian Social Democratic Workers Party", "Founded in 1898 by socialists who followed Marx; it later split into Bolsheviks and Mensheviks"] },
        ],
      },
      pyqExampleId: "efacfa75-1cfc-409c-a38d-445c57b17e7b",
      practiceSet: [
        { prompt: "Which Czar ruled Russia when the First World War began in 1914?", answer: "Nicholas II" },
        {
          prompt: "What was the incident of 1905 called in which police fired on workers marching to the Winter Palace?",
          answer: "Bloody Sunday",
        },
        {
          prompt: "Which group in the Russian socialist party was led by Lenin?",
          answer: "The Bolsheviks. The other group, which wanted the party open to all, were the Mensheviks.",
        },
      ],
      traps: [
        {
          title: "Diet, Senate and Duma mixed up",
          body: "Each country names its parliament differently. Russia's was the Duma. The Diet is the name used in Japan, and the Senate is an upper house, as in the USA. Match the name to the country.",
        },
        {
          title: "Lenin freed the serfs",
          body: "Serfdom ended in 1861, more than fifty years before Lenin came to power. It was abolished by Czar Alexander II.",
        },
        {
          title: "The Duma gave the people power",
          body: "The Duma could only advise. The Czar dismissed the first two Dumas quickly and filled the third with conservative members, so people's anger did not end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxsc-awakening",
      name: "How new ideas prepared the people for revolution",
      intuition:
        "People rise only when they believe life can be different. Novels showed Russians how badly peasants and workers lived, and socialist ideas told them who was to blame and what could replace the Czar. A cause answer names the idea, then says what it made people do.",
      definition:
        "A written answer on the **intellectual awakening** gives the writers, the ideas, and the effect, one point a line:\n" +
        "- **Writers:** Leo Tolstoy, Fyodor Dostoevsky, Ivan Turgenev and Maxim Gorky wrote about the misery of peasants and workers and the harsh rule of the Czar.\n" +
        "- **Ideas:** the socialist ideas of **Karl Marx** spread among workers and students: workers are exploited by owners, and they must end private property.\n" +
        "- **Effect:** people became aware of their rights, lost faith in the Czar and were ready to act together. This prepared them for the revolution of 1917.",
      formula: {
        label: "A cause answer in three parts",
        latex: "\\text{Who spread the idea} + \\text{What the idea said} + \\text{What people then did}",
      },
      authoredExample: {
        prompt: "How did the condition of factory workers become a cause of the Russian Revolution? Write three points.",
        steps: [
          "Workers in the new factories worked long hours for low wages and lived in crowded, dirty quarters.",
          "They had no right to form unions or a party openly, since all political parties were illegal in Russia before 1914.",
          "Socialist ideas reached them in factories and discussion circles, so they began to organise strikes and joined the soviets in 1917.",
        ],
        answer: "Hard work for low wages, no right to organise, and socialist ideas that turned their anger into strikes and soviets.",
      },
      selfCheckExample: {
        prompt: "Name two Russian writers whose works showed the suffering of the common people.",
        steps: ["The great Russian novelists of the nineteenth century wrote about peasants and the poor."],
        answer: "Any two of Leo Tolstoy, Fyodor Dostoevsky, Ivan Turgenev and Maxim Gorky.",
      },
      practiceSet: [
        {
          prompt: "Whose socialist ideas spread among Russian workers and students before 1917?",
          answer: "Karl Marx's",
        },
        {
          prompt: "Were political parties legal in Russia before 1914?",
          answer: "No. All political parties were illegal, so the socialist party had to work in secret.",
        },
      ],
      pyqExampleId: "77c72cdd-3707-43d6-9e35-7372a9695f93",
      traps: [
        {
          title: "Only a list of names",
          body: "Writing four writers' names earns little. Say what they showed (the misery of peasants and workers) and what it led to (people ready to rise against the Czar).",
        },
        {
          title: "Leaving out Marx",
          body: "The awakening was not only novels. The spread of Marx's socialist ideas among workers and students is a point of its own.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxsc-events",
      name: "1917 to 1918: two revolutions, two calendars and peace with Germany",
      intuition:
        "Russia used an old calendar until 1918, so its months ran 13 days behind the rest of Europe. That is why one revolution has two names and two dates. Learn each event with both its Russian name and its date by our calendar.",
      definition:
        "- **February Revolution 1917:** food shortages and strikes in Petrograd; soldiers joined the workers; the Czar **abdicated on 2 March**. A **Provisional Government** was formed.\n" +
        "- **April Theses:** Lenin returned from exile in April 1917 with three demands: end the war, give land to the peasants, nationalise the banks.\n" +
        "- **October Revolution 1917:** on 24 October the Bolsheviks rose in Petrograd and took power under **Lenin**.\n" +
        "- **Calendars:** Russia followed the **Julian** calendar until 1 February 1918, then changed to the **Gregorian** calendar. Gregorian dates are **13 days ahead**, so the February Revolution fell on 12 March and the October Revolution on 7 November.\n" +
        "- **Treaty of Brest-Litovsk (March 1918):** the Bolsheviks made peace with **Germany** and took Russia out of the First World War.",
      table: {
        columns: ["Event", "Date or fact"],
        rows: [
          { cells: ["Czar abdicates", "2 March 1917 (Julian), in the February Revolution"] },
          { cells: ["Bolsheviks take power", "October 1917 (Julian), which is 7 November by our calendar"] },
          {
            cells: ["Gap between the calendars", "The Gregorian calendar is 13 days ahead of the Julian"],
            noteAmber: "Board 2026 asked how many days the Gregorian calendar runs ahead of the Julian.",
          },
          {
            cells: ["Treaty of Brest-Litovsk", "March 1918, with Germany: Russia leaves the First World War"],
            noteAmber: "Board 2026 asked with whom Russia signed this treaty.",
          },
          { cells: ["Civil War", "1918 to 1920, between the Bolsheviks and their opponents"] },
        ],
      },
      pyqExampleId: "7d4ff81e-026e-4021-9edb-d7a1ee4ae2d8",
      practiceSet: [
        { prompt: "On which date by our calendar did the February Revolution take place?", answer: "12 March 1917" },
        {
          prompt: "Name the three demands of Lenin's April Theses.",
          answer: "End the war, transfer land to the peasants and nationalise the banks.",
        },
        { prompt: "Which calendar did Russia follow until 1 February 1918?", answer: "The Julian calendar" },
      ],
      traps: [
        {
          title: "The October Revolution in October",
          body: "By our (Gregorian) calendar the October Revolution happened on 7 November 1917. October is its Russian date by the old Julian calendar.",
        },
        {
          title: "Peace with the Allies",
          body: "Brest-Litovsk was a treaty with Germany, the enemy Russia had been fighting. It took Russia out of the war; France and America were Russia's allies, not the other side of this treaty.",
        },
        {
          title: "One revolution in 1917",
          body: "There were two in 1917: February, which ended the Czar's rule, and October, which brought the Bolsheviks to power. Name the right one.",
        },
      ],
    },
  ],
};
