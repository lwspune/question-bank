import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_HH_ADDICTION_NOTE: SubtopicNote = {
  subtopicName: "Addiction",
  title: "Addiction: Why It Starts, How to Prevent It, and Smoking",
  oneLineDefinition:
    "The compulsive use of a substance despite its harm: the reasons young people start, how friends and family can prevent it, and the effects of tobacco.",
  whyItMatters:
    "Six exercise questions. Two ask your view on why youngsters take to drugs and how friends influence them, and four are short answers on smoking, nicotine and the diseases it causes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbhh-addiction-causes",
      name: "Addiction: causes and prevention",
      intuition:
        "A drug gives a quick false reward, and the brain learns to want it again and again. Most people take the first dose out of curiosity or to fit in, so the surest guard is never starting and having people to talk to.",
      definition:
        "**Addiction** is a complex condition: the **compulsive use** of a substance **despite its harmful consequences**. It may involve substances (alcohol, opioids, cocaine, nicotine) or behaviours (gambling). It works through the brain's **reward pathways** and the neurotransmitter **dopamine**. The brain changes it causes are reversible.\n\n" +
        "With repeated use the body needs larger doses (**tolerance**) and comes to depend on the drug (**dependence**); stopping suddenly brings a **withdrawal syndrome** of anxiety, trembling, nausea and sweating. Even one trial can lead to addiction.\n\n" +
        "**Why young people start:**\n" +
        "- Curiosity, the expectation of euphoria, and the risk taking of adolescence.\n" +
        "- **Peer pressure:** friends matter more than parents at this age.\n" +
        "- Stress from undue pressure to perform, and failures they cannot cope with.\n" +
        "- Family factors: insufficient parental supervision, lack of communication, poorly defined rules, family conflicts, and favourable parental attitudes to drugs.\n\n" +
        "**Prevention** (prevention is better than cure):\n" +
        "- Avoid undue pressure on the child; give education and counselling to face stress and accept failure.\n" +
        "- Channel energy into **sports**, studies and hobbies.\n" +
        "- Keep open communication with parents and teachers.\n" +
        "- Know the **warning signs** (falling grades, withdrawal, changed sleep and eating habits) and seek counselling or medical help early.",
      table: {
        columns: ["Push towards drugs", "What protects"],
        rows: [
          { cells: ["Peer pressure", "Choosing friends wisely; refusing firmly even one trial"], pyqExampleId: "3a453fa5-9eb4-4ffc-b869-a803647d4513" },
          { cells: ["Stress and failure", "Counselling; accepting failure as part of life"] },
          { cells: ["Poor supervision and communication at home", "Open talk with parents and teachers"] },
          { cells: ["Curiosity and idle time", "Sports, studies and hobbies"] },
        ],
      },
      pyqExampleId: "4d1d5366-defb-4ba3-930f-882b05331bf8",
      selfCheckExample: {
        prompt: "A student whose friends drink starts drinking too, and keeps needing more to feel the same effect. Name the cause that got him started and the term for needing larger doses.",
        steps: [
          "Starting because friends do it is peer pressure.",
          "Needing more of a drug for the same effect is tolerance.",
        ],
        answer: "Peer pressure started it; needing larger doses is tolerance.",
      },
      practiceSet: [
        { prompt: "Define addiction.", answer: "The compulsive use of a substance despite its harmful consequences" },
        { prompt: "Which neurotransmitter is linked to the brain's reward pathway in addiction?", answer: "Dopamine" },
        { prompt: "Give two warning signs of drug abuse in a teenager.", answer: "Any two: a drop in academic performance, withdrawal from family and friends, changed sleeping and eating habits" },
        { prompt: "What is a withdrawal syndrome?", answer: "Anxiety, trembling, nausea and sweating when a drug is stopped suddenly after dependence" },
      ],
      traps: [
        {
          title: "Answer both halves of a two part question",
          body: "\"Why do youngsters take drugs **and how can it be avoided**\" carries marks for each half. Give the causes, then the prevention, under separate headings.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbhh-tobacco",
      name: "Tobacco and smoking",
      intuition:
        "Tobacco hooks you with nicotine and harms you with everything else in the smoke. The habit usually starts young, which is exactly why it is so hard to give up.",
      definition:
        "**Nicotine** is the **addictive component** of tobacco, whether smoked or chewed.\n\n" +
        "**Why smoking is harmful:**\n" +
        "- Cigarette smoke contains **carcinogens**; smoking leads to **cancer of the mouth, lips and lungs**.\n" +
        "- It damages the alveoli and causes **emphysema**, with shortness of breath.\n" +
        "- Because nicotine is addictive, the habit becomes compulsive use despite the harm, and impairs the body's physical and psychological functions.\n" +
        "- It is usually taken up in adolescence, which makes it harder to give up.",
      table: {
        columns: ["Substance", "Main harm"],
        rows: [
          { cells: ["Nicotine (tobacco)", "Addiction"], pyqExampleId: "e3e6d624-4793-452f-b258-d96b2d9add2e" },
          { cells: ["Carcinogens in smoke", "Cancer of mouth, lips and lungs"], pyqExampleId: "e5cf4751-53e3-4fdc-acab-deb7b24dd921" },
          { cells: ["Smoke in the lungs", "Emphysema"], pyqExampleId: "a21d98f4-41f2-4d02-89d8-d6f3044eb524" },
          { cells: ["Alcohol (for contrast)", "Liver cirrhosis"] },
        ],
      },
      pyqExampleId: "0fa54663-b904-4388-9fde-a3f0e58281a8",
      selfCheckExample: {
        prompt: "Which of these is caused by smoking: liver cirrhosis, emphysema or malaria?",
        steps: [
          "Liver cirrhosis comes from chronic alcohol use.",
          "Malaria is caused by *Plasmodium*.",
          "Smoking breaks down the alveoli.",
        ],
        answer: "Emphysema.",
      },
      practiceSet: [
        { prompt: "Name the addictive component of tobacco.", answer: "Nicotine" },
        { prompt: "Name one disease caused by smoking.", answer: "Lung cancer (or emphysema)" },
        { prompt: "Smoking causes cancer of which parts?", answer: "Mouth, lips and lungs" },
      ],
      traps: [
        {
          title: "Cirrhosis is alcohol, not smoking",
          body: "Liver **cirrhosis** is the classic effect of chronic **alcohol** use. Smoking's diseases are **lung cancer** and **emphysema**.",
        },
      ],
    },
  ],
};
