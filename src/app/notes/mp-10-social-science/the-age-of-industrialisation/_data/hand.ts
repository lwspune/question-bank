import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_AI_HAND_NOTE: SubtopicNote = {
  subtopicName: "Hand Labour and Steam Power",
  title: "Hand Labour and Steam Power: Why Victorian Britain Kept Its Hand Workers",
  oneLineDefinition:
    "In Victorian Britain labour was plentiful and cheap, so many industrialists chose hand workers over costly machines, and workers feared the machines that could take away their jobs.",
  whyItMatters:
    "4 questions, the most of any page: why the demand for labour went up and down with the seasons (2023, 2 marks), why the upper classes preferred things made by hand (a 2024 true or false and a 2026 question of 3 marks), and two qualities of the Spinning Jenny (2025, 2 marks).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxai-cheap-labour",
      name: "Why industrialists preferred hand labour",
      intuition:
        "If a hundred people are waiting at the factory gate for work, why spend a fortune on a machine? Cheap hands were easy to hire for a busy season and easy to let go after it.",
      definition:
        "- In **Victorian Britain** there was **no shortage of human labour**. Poor peasants and vagrants moved to the cities in large numbers looking for jobs.\n" +
        "- Plenty of labour meant **low wages**. So industrialists did not want machines that removed human labour and needed **large capital investment**.\n" +
        "- **Seasonal demand:** gas works and breweries were busiest through the **cold months**; bookbinders and printers needed extra hands **before December** for Christmas; ships were repaired and spruced up at the waterfront in **winter**. Where production went up and down with the season, industrialists hired hand workers **for the season** only.\n" +
        "- **Goods only hands could make:** machines made uniform, standardised goods for a mass market, but buyers often wanted intricate designs and specific shapes. Mid-nineteenth-century Britain made **500 varieties of hammers** and **45 kinds of axes**, which needed human skill.\n" +
        "- In countries **short of labour**, such as nineteenth-century **America**, industrialists were keen on mechanical power. Britain had no such problem.\n" +
        "- **Will Thorne** walked to London with two friends in **November 1881** looking for seasonal work and got a job at the Old Kent Road Gas Works.",
      formula: {
        label: "Frame for a hand labour answer",
        latex:
          "\\text{plenty of cheap labour} + \\text{seasonal work} + \\text{varied shapes and designs} \\rightarrow \\text{hand labour}",
      },
      authoredExample: {
        prompt: "Give two reasons why many industrialists in Victorian Britain did not want to bring in machines.",
        steps: [
          "There was plenty of labour, so wages were low and there was no shortage of workers to solve.",
          "Machines got rid of human labour but needed a large capital investment, which was not worth it when workers were cheap.",
        ],
        answer: "Labour was plentiful and cheap, and machines needed large capital investment",
      },
      selfCheckExample: {
        prompt: "Why could many products in mid-nineteenth-century Britain be made only by hand?",
        steps: [
          "Machines were built to make uniform, standardised goods for a mass market.",
          "Buyers wanted intricate designs and specific shapes: 500 varieties of hammers and 45 kinds of axes were made, and these needed human skill.",
        ],
        answer: "Machines made only standard goods, while the market wanted many designs and shapes that needed human skill",
      },
      practiceSet: [
        { prompt: "Which country, short of labour, was keen on mechanical power in the nineteenth century?", answer: "America" },
        { prompt: "Why were wages low in Victorian Britain?", answer: "Poor peasants and vagrants crowded into the cities looking for work, so labour was plentiful" },
        { prompt: "In which month and year did Will Thorne walk to London looking for work?", answer: "November 1881" },
      ],
      pyqExampleId: "21e13492-5b6f-45b7-9b36-430286518442",
      traps: [
        {
          title: "Britain was short of workers",
          body: "Britain had more workers than jobs. It was nineteenth-century America that was short of labour and turned to machines.",
        },
        {
          title: "A seasonal worker had a job all year",
          body: "The job lasted only for the busy season. After it, the worker was back on the street looking for odd jobs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxai-handmade",
      name: "Handmade and machine-made goods in Victorian Britain",
      intuition:
        "A rich family wanted things nobody else had: a carved, finely finished piece made for them alone. A machine copy that thousands owned said nothing about their status.",
      definition:
        "- In Victorian Britain the **upper classes, the aristocrats and the bourgeoisie, preferred things produced by hand**.\n" +
        "- Handmade products came to **symbolise refinement and class**.\n" +
        "- They were **better finished, individually produced and carefully designed**.\n" +
        "- **Machine-made goods were for export to the colonies.**\n" +
        "- A 3-mark answer gives these as three separate points.",
      table: {
        columns: ["Point", "Handmade goods", "Machine-made goods"],
        rows: [
          {
            cells: ["Who wanted them", "The upper classes: the aristocrats and the bourgeoisie", "Buyers in the colonies, where they were exported"],
            noteAmber: "Board 2024 asked this as a true or false; Board 2026 asked why, for 3 marks.",
          },
          { cells: ["What they stood for", "Refinement and class", "Goods for a mass market and for export"] },
          { cells: ["How they were made", "Better finished, individually produced and carefully designed", "Uniform and standardised"] },
          { cells: ["Skill needed", "Human skill, for intricate designs and shapes", "Mechanical technology"] },
        ],
      },
      practiceSet: [
        { prompt: "Where were most machine-made goods of Victorian Britain sent?", answer: "To the colonies, as exports" },
        { prompt: "Did making 45 kinds of axes need human skill or mechanical technology?", answer: "Human skill" },
        { prompt: "Name the two upper classes of Victorian Britain the book mentions.", answer: "The aristocrats and the bourgeoisie" },
      ],
      pyqExampleId: "2d3e2a19-9c13-42c4-b4c9-523839136c07",
      traps: [
        {
          title: "The rich wanted modern machine goods",
          body: "It was the other way round. The upper classes preferred handmade things; machine-made goods went to the colonies.",
        },
        {
          title: "Missing the word not in a true or false",
          body: "Read the statement twice. If it says the upper classes did not prefer handmade things, it is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxai-jenny",
      name: "Life of the workers and the Spinning Jenny",
      intuition:
        "A woman who earned her bread by spinning by hand saw a machine that let one worker spin many threads at once. To her it meant one thing: her job was gone.",
      definition:
        "- Getting a job depended on **networks of friends and relatives**. Without them, job seekers waited for weeks, sleeping under bridges or in night shelters. Some went to **Night Refuges** set up by private individuals, others to **Casual Wards** run by the **Poor Law authorities**.\n" +
        "- **Seasonal work** meant long periods without work. After the busy season, the poor were on the streets again.\n" +
        "- Wages rose somewhat in the early nineteenth century, but during the long **Napoleonic War** prices rose sharply, so the same wages bought fewer things. Income also depended on the **number of days of work**.\n" +
        "- Till the mid-nineteenth century about **10 per cent** of the urban population was extremely poor. In slumps like the **1830s**, unemployment rose to between **35 and 75 per cent** in different regions.\n" +
        "- **Spinning Jenny:** devised by **James Hargreaves in 1764**. By turning **one single wheel**, a worker could set **a number of spindles** in motion and **spin several threads at the same time**. It speeded up spinning and **reduced the demand for labour**.\n" +
        "- The **fear of unemployment** made workers hostile to new technology. When the jenny came into the **woollen industry**, women who lived by hand spinning attacked the machines.\n" +
        "- After the **1840s**, building work in cities gave more jobs: roads were widened, railway stations and lines built, tunnels dug, drains and sewers laid. Workers in transport **doubled in the 1840s** and doubled again in the next 30 years.",
      formula: {
        label: "Frame for a workers' life answer",
        latex:
          "\\text{too many job seekers} \\rightarrow \\text{seasonal work} \\rightarrow \\text{fear of unemployment} \\rightarrow \\text{attacks on machines}",
      },
      authoredExample: {
        prompt: "Why were many workers hostile to the Spinning Jenny? Write two points.",
        steps: [
          "Workers lived in fear of unemployment, because job seekers were always more than the jobs.",
          "The jenny let one worker run many spindles, so fewer spinners were needed. Women who lived by hand spinning in the woollen industry attacked the new machines.",
        ],
        answer: "It cut the need for spinners, and workers who feared losing their jobs attacked it",
      },
      selfCheckExample: {
        prompt: "From the start of the 1840s to about thirty years after that decade, how many times did the number of transport workers in Britain grow?",
        steps: [
          "The number doubled in the 1840s, so it became 2 times the first number.",
          "It doubled again in the next 30 years, so it became 2 times 2, that is 4 times.",
        ],
        answer: "About four times",
      },
      practiceSet: [
        { prompt: "Who ran the Casual Wards where some job seekers stayed?", answer: "The Poor Law authorities" },
        { prompt: "Why did the real value of workers' wages fall during the Napoleonic War?", answer: "Prices rose sharply, so the same wages could buy fewer things" },
        { prompt: "In which industry did women attack the Spinning Jenny?", answer: "The woollen industry" },
      ],
      pyqExampleId: "ef87e3e9-8126-4b6b-a714-fd5ccbcac32f",
      traps: [
        {
          title: "Arkwright and the jenny",
          body: "James Hargreaves devised the Spinning Jenny in 1764. Richard Arkwright created the cotton mill.",
        },
        {
          title: "A higher wage rate means a better life",
          body: "Income depended on the number of days of work too, and rising prices could cut what wages bought, as in the Napoleonic War.",
        },
      ],
    },
  ],
};
