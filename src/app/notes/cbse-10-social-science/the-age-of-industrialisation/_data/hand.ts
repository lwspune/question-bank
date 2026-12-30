import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AI_HAND_NOTE: SubtopicNote = {
  subtopicName: "Hand Labour and Steam Power",
  title: "Hand Labour and Steam Power",
  oneLineDefinition:
    "In Victorian Britain labour was plentiful and cheap, so many industrialists kept hand workers, while workers feared the machines that could replace them.",
  whyItMatters:
    "3 questions, one of them from a board paper: a 2023 MCQ on who improved the steam engine. The NCERT exercises ask why many industrialists preferred hand labour and why women workers attacked the Spinning Jenny.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxai-hand-labour",
      name: "Why hand labour survived in Victorian Britain",
      intuition:
        "If many people are waiting at your gate for work, you can hire them cheaply when busy and let them go when the season ends. A costly machine has to be paid for all year.",
      definition:
        "- Poor peasants and vagrants moved to cities looking for jobs, so **wages were low**.\n" +
        "- Machines needed **large capital**, often broke down and were costly to repair.\n" +
        "- Demand was often **seasonal**: gas works and breweries in the cold months, printers and binders before Christmas, ship repair in winter.\n" +
        "- Buyers wanted **intricate designs and special shapes**. Britain made **500 kinds of hammers** and **45 kinds of axes**, which needed human skill.\n" +
        "- The **upper classes** preferred handmade goods as a sign of refinement; machine made goods were sent to the colonies.\n" +
        "- In the **USA** labour was short, so industrialists wanted machines.",
      formula: {
        label: "A 3 mark frame",
        latex: "\\text{cheap labour} + \\text{seasonal demand} + \\text{need for varied handmade goods} \\rightarrow \\text{hand work preferred}",
      },
      authoredExample: {
        prompt: "Why were American industrialists keener on machines than British ones? (2 marks)",
        steps: [
          "America had a shortage of labour, so industrialists wanted to reduce the need for human hands.",
          "Britain had plenty of workers looking for jobs, so hiring them was cheap and easy.",
        ],
        answer: "Labour was scarce in America and plentiful in Britain",
      },
      selfCheckExample: {
        prompt: "Name one industry with seasonal demand and say when it was busy.",
        steps: ["Gas works and breweries needed extra hands in the cold months."],
        answer: "Gas works (or breweries), busy in the cold months",
      },
      practiceSet: [
        { prompt: "How did a job seeker's chances depend on his connections?", answer: "A relative or friend in a factory made it much more likely that he got a job quickly" },
        { prompt: "What did some workers do at night while waiting for work?", answer: "Slept under bridges, in night shelters, Night Refuges or the Casual Wards of the Poor Law authorities" },
        { prompt: "What share of the urban population was extremely poor at the best of times till the mid nineteenth century?", answer: "About 10 per cent" },
      ],
      pyqExampleId: "860ef1f6-a9b8-43dd-b0f7-978e5cd4de7b",
      traps: [
        {
          title: "Hand work explained only by lack of machines",
          body: "Machines existed. Cheap labour, seasonal demand and the taste for handmade goods made industrialists choose workers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxai-machines",
      name: "Steam engine, Spinning Jenny and the workers' fear",
      intuition:
        "A machine that lets one worker do the work of several is good news for the owner and bad news for the person who did that work by hand.",
      definition:
        "- **James Watt** improved the steam engine made by **Newcomen** and patented it in **1781**. His friend **Mathew Boulton** manufactured it.\n" +
        "- Buyers were slow to come: at the start of the nineteenth century England had only **321** steam engines.\n" +
        "- **James Hargreaves** devised the **Spinning Jenny** in **1764**. One wheel turned many spindles, so fewer spinners were needed.\n" +
        "- Women who lived by hand spinning **attacked the new machines** when the jenny came into the woollen industry. The conflict went on for a long time.\n" +
        "- After the 1840s, building roads, railways, tunnels and drains created more jobs.",
      table: {
        columns: ["Invention or event", "Person and year", "Effect"],
        rows: [
          {
            cells: ["Improved steam engine", "James Watt, patented 1781", "Very powerful, but slow to be accepted"],
            noteAmber: "Board 2023 asked, as an MCQ, who improved it.",
            pyqExampleId: "d4dd3f5b-ac26-4e71-9e9c-a7b5938ea1aa",
          },
          { cells: ["Spinning Jenny", "James Hargreaves, 1764", "Faster spinning and less need for labour; women attacked it"] },
          { cells: ["Cotton mill", "Richard Arkwright", "Machines and workers under one roof"] },
        ],
      },
      practiceSet: [
        { prompt: "Who manufactured Watt's new engine?", answer: "Mathew Boulton" },
        { prompt: "Why did the Spinning Jenny reduce the demand for spinners?", answer: "A worker turning one wheel could now spin several threads at once" },
      ],
      pyqExampleId: "d4dd3f5b-ac26-4e71-9e9c-a7b5938ea1aa",
      traps: [
        {
          title: "Watt said to have invented the first steam engine",
          body: "Newcomen had made one already. Watt improved it.",
        },
        {
          title: "Men named as the Jenny's attackers",
          body: "The NCERT book speaks of women who survived on hand spinning.",
        },
      ],
    },
  ],
};
