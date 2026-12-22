import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_EG_NITI_NOTE: SubtopicNote = {
  subtopicName: "NITI Aayog",
  title: "The NITI Aayog",
  oneLineDefinition:
    "The NITI Aayog (National Institution for Transforming India) replaced the Planning Commission in 2015. It is the government's think tank: it works with the states to plan for development, with the Prime Minister as its Chairman.",
  whyItMatters:
    "2 questions: a 2023 MCQ on who runs its day-to-day work (the Vice-Chairman), and a 2-mark question in 2026 on its aims and objectives.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxeg-niti-structure",
      name: "Who is who in the NITI Aayog",
      intuition:
        "The Prime Minister heads it, but cannot run it every day. So, as in a school where the head sets the direction and a deputy runs the day, a Vice-Chairman manages its daily work.",
      definition:
        "- **Full name:** National Institution for Transforming India. **Set up:** 1 January 2015, in place of the **Planning Commission**.\n" +
        "- **Chairman:** the **Prime Minister**.\n" +
        "- **Vice-Chairman:** appointed by the Prime Minister; looks after the **day-to-day administration**.\n" +
        "- **Chief Executive Officer (CEO):** a senior officer who runs its office.\n" +
        "- **Governing Council:** the **Chief Ministers** of all states and of Union Territories with a legislature, and the Lieutenant Governors of other Union Territories. Through it the states take part in planning.",
      table: {
        columns: ["Post or body", "Who holds it", "Its work"],
        rows: [
          { cells: ["Chairman", "The Prime Minister", "Heads the NITI Aayog"] },
          { cells: ["Vice-Chairman", "Appointed by the Prime Minister", "Looks after the day-to-day work"], pyqExampleId: "447c6938-f3f4-41d6-9732-2c97e3234d82", noteAmber: "Board 2023 MCQ: the day-to-day work is looked after by the Vice-Chairman." },
          { cells: ["Chief Executive Officer", "A senior government officer", "Runs the office"] },
          { cells: ["Governing Council", "Chief Ministers and Lieutenant Governors", "Brings the states into planning"] },
        ],
      },
      practiceSet: [
        { prompt: "Who is the Chairman of the NITI Aayog?", answer: "The Prime Minister" },
        { prompt: "Which body did the NITI Aayog replace?", answer: "The Planning Commission" },
        { prompt: "Who are members of the Governing Council of the NITI Aayog?", answer: "The Chief Ministers of all states and of Union Territories with a legislature, and the Lieutenant Governors of other Union Territories" },
      ],
      pyqExampleId: "447c6938-f3f4-41d6-9732-2c97e3234d82",
      traps: [
        {
          title: "The President heads it",
          body: "The NITI Aayog is chaired by the Prime Minister. The President has no post in it.",
        },
        {
          title: "Chairman and Vice-Chairman swapped",
          body: "The Prime Minister is the Chairman. The Vice-Chairman, whom he appoints, runs the daily work.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxeg-niti-aims",
      name: "Aims of the NITI Aayog",
      intuition:
        "The old Planning Commission made plans at the centre and told states what to do. The NITI Aayog works the other way round: it plans with the states, thinks long term and checks that the benefits reach the poor.",
      definition:
        "- **Shared vision with the states:** plan national development with the active part of the states. This is called **co-operative federalism**.\n" +
        "- **Long-term strategy:** prepare strategic, long-term plans and policies.\n" +
        "- **Growth for all:** make sure the benefits of growth reach the weaker sections of society.\n" +
        "- **Think tank:** give knowledge and advice to the central and state governments.\n" +
        "- **Monitoring:** watch how programmes are carried out and judge their results.",
      authoredExample: {
        prompt: "Write two differences between the Planning Commission and the NITI Aayog.",
        steps: [
          "Approach: the Planning Commission made plans at the centre for the states; the NITI Aayog plans together with the states (co-operative federalism).",
          "Plans: the Planning Commission made Five Year Plans; the NITI Aayog prepares long-term strategy and acts as a think tank.",
        ],
        answer: "Top-down planning against planning with the states, and Five Year Plans against long-term strategy and advice",
      },
      selfCheckExample: {
        prompt: "What is meant by co-operative federalism in the work of the NITI Aayog?",
        steps: [
          "The centre and the states work together as partners.",
          "Through the Governing Council the Chief Ministers help shape the plans.",
        ],
        answer: "The centre and the states plan together as partners, through the Governing Council",
      },
      practiceSet: [
        { prompt: "Expand NITI.", answer: "National Institution for Transforming India" },
        { prompt: "Write one aim of the NITI Aayog for the weaker sections.", answer: "To make sure the benefits of growth reach the weaker sections of society" },
      ],
      pyqExampleId: "5bedb3ec-2f83-4adf-be76-7bdb1684d544",
      traps: [
        {
          title: "NITI Aayog makes Five Year Plans",
          body: "The Five Year Plans ended with the Twelfth (2012 to 2017). The NITI Aayog makes long-term strategy and advises; it does not make Five Year Plans.",
        },
        {
          title: "Aims with no states in them",
          body: "A 2-mark aims answer should name working with the states (co-operative federalism) as one point; it is what sets the NITI Aayog apart.",
        },
      ],
    },
  ],
};
