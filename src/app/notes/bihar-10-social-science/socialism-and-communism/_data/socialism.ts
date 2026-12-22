import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_SC_SOCIALISM_NOTE: SubtopicNote = {
  subtopicName: "Socialism after the Revolution",
  title: "Socialism after the Revolution",
  oneLineDefinition:
    "Socialism is the idea that the means of production should be owned by society, not by private owners; Karl Marx gave it a scientific theory, and after 1917 Lenin and then Stalin tried to build it in the Soviet Union, which broke up in 1991.",
  whyItMatters:
    "6 questions, all from the 2025 and 2026 papers. Four 2025 MCQs asked the father of scientific socialism, who renamed the Bolshevik Party, the gift of economic planning and the year the Soviet Union broke up. Two written answers asked the meaning of historical materialism (2025) and how the New Economic Policy was a compromise with Marxist theory (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxsc-marx",
      name: "Karl Marx, scientific socialism and historical materialism",
      intuition:
        "Earlier socialists dreamed of fair villages and factories and hoped kind owners would build them. Marx asked a harder question: why are workers poor at all? His answer was a theory of history, so his socialism is called scientific and theirs utopian, meaning a dream.",
      definition:
        "- **Socialism:** society, not private owners, should own and control the means of production (land, factories, banks), so that wealth is shared fairly.\n" +
        "- **Early (utopian) socialists:** Saint Simon and Louis Blanc in France, Robert Owen in England. Owen tried to build a cooperative community called New Harmony in the USA.\n" +
        "- **Karl Marx (1818 to 1883)**, with **Friedrich Engels**, wrote the **Communist Manifesto (1848)**; Marx wrote **Das Kapital**. They gave socialism a scientific basis, so Marx is called the **father of scientific socialism**.\n" +
        "**Main ideas of Marx:**\n" +
        "- **Historical materialism:** the way people produce their living (the economy) shapes society, politics and ideas.\n" +
        "- **Class struggle:** history moves through stages, primitive communism, slavery, feudalism and capitalism, each driven by the struggle between owners and workers.\n" +
        "- **Surplus value:** the profit of the capitalist is produced by the workers' labour.\n" +
        "- Workers would overthrow capitalism, and society would move to socialism and then to **communism**, a society without classes and without private property.",
      formula: {
        label: "Marx's stages of history",
        latex: "\\text{Primitive communism} \\to \\text{Slavery} \\to \\text{Feudalism} \\to \\text{Capitalism} \\to \\text{Socialism} \\to \\text{Communism}",
      },
      authoredExample: {
        prompt: "What is meant by class struggle in Marx's thought? Write three points.",
        steps: [
          "In every stage of history society is divided into two classes: those who own the means of production and those who work for them.",
          "Their interests clash, as the owners want more profit and the workers want a fair share. This clash is class struggle.",
          "Marx held that this struggle moves history forward, and that under capitalism the workers would finally overthrow the capitalists.",
        ],
        answer: "The conflict between the owning class and the working class, which Marx saw as the force that moves history and ends capitalism.",
      },
      selfCheckExample: {
        prompt: "Name the book Karl Marx wrote together with Friedrich Engels in 1848.",
        steps: ["It was a short pamphlet calling on the workers of the world to unite."],
        answer: "The Communist Manifesto.",
      },
      practiceSet: [
        { prompt: "Who founded the cooperative community called New Harmony?", answer: "Robert Owen" },
        {
          prompt: "Why are Saint Simon and Robert Owen called utopian socialists?",
          answer: "Because they hoped to reach a fair society through ideal communities and goodwill, without a scientific theory of how society changes.",
        },
        { prompt: "According to Marx, who produces the profit of the capitalist?", answer: "The workers, through their labour" },
      ],
      pyqExampleId: "5890c3d2-5229-4478-8e04-708e117e6c1a",
      traps: [
        {
          title: "Saint Simon as the father of scientific socialism",
          body: "Saint Simon was an early socialist, often called utopian. The father of scientific socialism is Karl Marx. Hegel was a philosopher whose method Marx used, not a socialist leader.",
        },
        {
          title: "Historical materialism without the stages",
          body: "A one-line meaning is not enough for a written answer. Say that the economy shapes society, name the stages, and add that class struggle drives the change.",
        },
        {
          title: "Socialism and communism as the same word",
          body: "In Marx's plan socialism comes first: society owns the means of production. Communism is the final stage, with no classes and no private property.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxsc-lenin",
      name: "Lenin's Russia: the Communist Party and the New Economic Policy",
      intuition:
        "After the revolution and three years of civil war, Russia's farms and factories were ruined and people were hungry. Lenin had to choose between strict theory and feeding the country, so he allowed a little private trade for a time. A compromise answer says what Marxism wants, what the NEP allowed, and why.",
      definition:
        "- After the October Revolution the Bolsheviks nationalised most industry and banks (November 1917) and declared land social property.\n" +
        "- **Lenin** renamed the **Bolshevik Party** the **Russian Communist Party (Bolshevik)** in 1918.\n" +
        "- The **Civil War** (1918 to 1920) left the economy in ruins.\n" +
        "**New Economic Policy (NEP), 1921:**\n" +
        "- Peasants paid a fixed tax and could sell their surplus grain in the open market.\n" +
        "- Small private businesses and private trade were allowed again.\n" +
        "- Big industries, banks and foreign trade stayed with the state.\n" +
        "- Marxism wants an end to private property and the market. The NEP brought back some private ownership and profit for a time to revive production, so it was a **compromise with Marxist theory**.",
      formula: {
        label: "A compromise answer",
        latex: "\\text{What theory says} + \\text{What the policy allowed} + \\text{Why it was needed}",
      },
      authoredExample: {
        prompt: "Write three steps the Bolsheviks took soon after the October Revolution of 1917.",
        steps: [
          "Most industry and banks were nationalised, so the government took over their ownership and management.",
          "Land was declared social property, and peasants were allowed to seize the land of the nobility.",
          "The Bolshevik Party was renamed the Russian Communist Party (Bolshevik), and Russia made peace with Germany.",
        ],
        answer: "Industry and banks nationalised, land made social property, and the party renamed the Communist Party.",
      },
      selfCheckExample: {
        prompt: "In which year did Lenin introduce the New Economic Policy?",
        steps: ["It came after the Civil War of 1918 to 1920 had ruined the economy."],
        answer: "1921",
      },
      practiceSet: [
        {
          prompt: "Under the New Economic Policy, which parts of the economy stayed in the hands of the state?",
          answer: "Large industries, banks and foreign trade",
        },
        {
          prompt: "What could a peasant do with surplus grain under the New Economic Policy?",
          answer: "Sell it in the open market after paying a fixed tax to the state.",
        },
      ],
      pyqExampleId: "1a2fc1ca-5813-4429-9e1d-4b673ffa69db",
      traps: [
        {
          title: "Stalin renamed the party",
          body: "The Bolshevik Party became the Communist Party in 1918, when Lenin led it. Stalin headed the party only after Lenin's death.",
        },
        {
          title: "The NEP as full capitalism",
          body: "The NEP allowed small private trade, but the state kept big industry, banks and foreign trade. Say both halves, or the word compromise is not explained.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxsc-soviet",
      name: "The Soviet Union: planning, collective farms and the break-up",
      intuition:
        "The Soviet Union was the first country to plan its whole economy from the centre, setting targets for five years at a time. Other countries, India among them, borrowed the idea. Seventy years after the revolution, the union itself broke apart.",
      definition:
        "- **USSR (Union of Soviet Socialist Republics):** the state formed from the Russian empire after the revolution.\n" +
        "- **Economic planning:** officials set targets for five years at a time, the **Five Year Plans**, which began in the late 1920s. This is the Russian Revolution's gift to the world; India too adopted Five Year Plans.\n" +
        "- **Stalin**, who headed the party after Lenin's death, forced peasants into **collective farms (kolkhoz)** from 1929. Well-to-do peasants, called **kulaks**, were attacked.\n" +
        "- **Break-up:** in **1991** the Soviet Union broke up into **fifteen** independent countries.",
      table: {
        columns: ["Topic", "What to write"],
        rows: [
          {
            cells: ["Economic planning", "A gift of the Russian Revolution: targets set for five years at a time"],
            noteAmber: "Board 2025 asked whose contribution economic planning is.",
          },
          { cells: ["Collectivisation", "From 1929 under Stalin, peasants made to farm on collective farms (kolkhoz)"] },
          { cells: ["Kulaks", "Well-to-do peasants, raided for hoarding grain"] },
          {
            cells: ["End of the Soviet Union", "1991, into fifteen independent countries"],
            noteAmber: "Board 2025 asked when the Soviet Union disintegrated.",
          },
        ],
      },
      pyqExampleId: "d89435d4-9f9a-4245-96ba-afda1f18f66d",
      practiceSet: [
        { prompt: "What were well-to-do peasants in Soviet Russia called?", answer: "Kulaks" },
        { prompt: "What were the collective farms of Soviet Russia called?", answer: "Kolkhoz" },
        { prompt: "Into how many independent countries did the Soviet Union break up?", answer: "Fifteen" },
      ],
      traps: [
        {
          title: "1990 or 1985 for the break-up",
          body: "Germany was united in 1990 and Gorbachev came to power in 1985. The Soviet Union itself broke up in 1991.",
        },
        {
          title: "Planning from the French or American Revolution",
          body: "Those revolutions gave ideas of liberty, equality and rights. Centralised economic planning came from Soviet Russia after the Russian Revolution.",
        },
      ],
    },
  ],
};
