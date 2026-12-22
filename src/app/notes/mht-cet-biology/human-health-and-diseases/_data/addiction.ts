import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HH_ADDICTION_NOTE: SubtopicNote = {
  subtopicName: "Addiction",
  title: "Addiction: dependence, withdrawal and the diseases of smoking",
  oneLineDefinition:
    "What addiction, tolerance, dependence and withdrawal mean, why teenagers fall into them, and the lung and other diseases that smoking and alcohol cause.",
  whyItMatters:
    "2 questions, both from the 2026 papers. 25 April Shift II asked which diseases smoking causes, from a list of five, and 10 May Shift I matched amnesia, anorexia nervosa, depression and bulimia with their meanings, which the Adolescence page teaches.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhhac-addiction",
      name: "Addiction, dependence and the harm of tobacco and alcohol",
      intuition:
        "A drug gives a pleasant rush through the brain's reward chemical, dopamine. Each time the body needs a little more for the same rush (tolerance), and soon it cannot do without it (dependence). Stop suddenly and the body protests (withdrawal). Smoke does its own slow damage on the way in, to the airways and the air sacs.",
      definition:
        "- **Addiction** is the **compulsive use** of a substance (alcohol, opioids, cocaine, nicotine) or a behaviour (gambling) **despite its harm**. It works through the brain's reward pathways and the neurotransmitter **dopamine**. The brain changes can reverse once the habit stops.\n" +
        "- **Tolerance:** with repeated use the receptors respond only to **higher doses**.\n" +
        "- **Dependence:** the body shows a **withdrawal syndrome** when the regular dose stops suddenly: **anxiety, trembling, nausea and sweating**, relieved when use resumes.\n" +
        "- **Why teenagers start:** too little parental supervision, poor talk between parent and child, loose rules, family conflict, parents who accept drinking or drugs, curiosity and risk taking, and **peer pressure**.\n" +
        "- **Smoking:** damages the bronchi and alveoli, causing **chronic bronchitis** and **emphysema**, and raises the risk of cancer of the **lungs, mouth, lips and throat**, heart disease and gastric ulcer. Carbon monoxide of smoke lowers the oxygen the blood carries. **Nicotine** makes the adrenal glands release adrenaline and noradrenaline, raising blood pressure and heart rate. Chewing tobacco causes **mouth cancer**.\n" +
        "- **Alcohol:** in the teens it can cause loss of balance, **liver cirrhosis** and pancreatitis, and cancer of the oesophagus, stomach, intestine and liver.\n" +
        "- **Shared needles** used for drugs carry **HIV and hepatitis B**.\n" +
        "- **Prevention:** prevention is better than cure; no undue pressure on the child; education and counselling; help from parents and friends; watching for danger signs; professional and medical help.",
      table: {
        columns: ["Habit or term", "What it means or causes"],
        rows: [
          { cells: ["Tolerance", "Higher doses needed for the same effect"] },
          { cells: ["Withdrawal syndrome", "Anxiety, trembling, nausea, sweating when the dose stops"] },
          { cells: ["Smoking", "Chronic bronchitis, emphysema; lung, mouth and throat cancer"] },
          { cells: ["Alcohol", "Liver cirrhosis, pancreatitis, loss of balance"] },
          { cells: ["Drugs by injection", "HIV and hepatitis B from shared needles"] },
        ],
      },
      pyqExampleId: "7ea6344c-5e07-4f7e-96d8-c15580961245",
      selfCheckExample: {
        prompt: "A man who has drunk heavily every day for years stops all at once. Within a day his hands shake, he sweats, feels sick and is restless. What is this state called, and what does it show?",
        steps: [
          "Trembling, sweating, nausea and anxiety after a sudden stop are the withdrawal syndrome.",
          "A withdrawal syndrome shows that the body has become dependent on the substance.",
        ],
        answer: "The withdrawal syndrome; it shows dependence on alcohol.",
      },
      practiceSet: [
        { prompt: "Which neurotransmitter is involved in the reward pathway of addiction?", answer: "Dopamine" },
        { prompt: "What is tolerance to a drug?", answer: "Needing higher doses to get the same effect, as the receptors respond less" },
        { prompt: "Which liver disease does long term alcohol use cause?", answer: "Liver cirrhosis" },
        { prompt: "Which hormones does nicotine make the adrenal glands release?", answer: "Adrenaline and noradrenaline" },
      ],
      traps: [
        {
          title: "Smoking hits the bronchi and alveoli",
          body: "The two lung diseases smoking causes are **chronic bronchitis** (bronchi) and **emphysema** (alveoli). That pair is what the textbooks list; options that bring in sinusitis, laryngitis or pneumonia are the traps.",
        },
        {
          title: "Dependence is not the same as tolerance",
          body: "**Tolerance** means a bigger dose is needed. **Dependence** means a withdrawal syndrome appears when the dose stops. A question describing trembling and sweating after stopping wants dependence (withdrawal).",
        },
      ],
    },
  ],
};
