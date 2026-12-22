import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_WE_WORKERS_NOTE: SubtopicNote = {
  subtopicName: "Organised and Unorganised Workers",
  title: "Organised and Unorganised Sector Workers",
  oneLineDefinition:
    "Organised sector workers have regular jobs on terms fixed by law with security and benefits, while unorganised sector workers work in small, scattered units with low, irregular pay and no security.",
  whyItMatters:
    "3 questions: the problems of unorganised sector workers (3 marks, 2023), an MCQ in 2025 on which of four workers is unorganised, and the characteristics of organised sector workers (3 marks, 2026). Expect one side or the other every year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxwe-organised",
      name: "Workers of the organised sector",
      intuition:
        "A clerk in a bank knows her salary will come on the first of every month, she gets paid leave when she is ill, and she will get a pension when she retires. The law guarantees all of this. That certainty is what organised means.",
      definition:
        "- The **organised sector** covers enterprises where the **terms of employment are regular**, so people have **assured work**.\n" +
        "- They are **registered by the government** and must follow laws such as the **Factories Act, Minimum Wages Act, Payment of Gratuity Act and Shops and Establishments Act**.\n" +
        "- Characteristics of its workers:\n" +
        "- **Security of employment** and **regular, fixed salaries**.\n" +
        "- **Fixed working hours**, and **overtime pay** for extra hours.\n" +
        "- **Paid leave, payment during holidays, provident fund, gratuity**, medical benefits and a **pension** after retirement.\n" +
        "- A **safe working place** with drinking water, and the right to form **trade unions**.",
      table: {
        columns: ["Feature", "Organised sector worker"],
        rows: [
          { cells: ["Job", "Secure, on terms fixed by law"] },
          { cells: ["Pay", "Regular, fixed salary; overtime paid"] },
          { cells: ["Hours", "Fixed working hours"] },
          { cells: ["Benefits", "Paid leave, provident fund, gratuity, medical care, pension"] },
          { cells: ["Examples", "Bank and insurance staff, police, government teachers"] },
        ],
        caption: "Board 2026 asked for these characteristics as a 3-mark question: write at least three features as separate points.",
      },
      selfCheckExample: {
        prompt: "Name any two laws that a registered factory in the organised sector must follow.",
        steps: [
          "Registered units must follow the government's labour laws.",
          "Two of these are the Factories Act and the Minimum Wages Act.",
        ],
        answer: "The Factories Act and the Minimum Wages Act (also the Payment of Gratuity Act, the Shops and Establishments Act)",
      },
      practiceSet: [
        { prompt: "What must an organised sector employer pay a worker who works beyond the fixed hours?", answer: "Overtime" },
        { prompt: "Give two benefits an organised sector worker gets after retirement or during service.", answer: "A pension after retirement; provident fund and paid leave during service" },
        { prompt: "Why do organised sector workers have assured work?", answer: "Their terms of employment are regular and fixed by law" },
      ],
      pyqExampleId: "9b955a9d-3d6f-4e48-b20c-6127a2ef167e",
      traps: [
        {
          title: "Only writing good salary",
          body: "A high salary is not what makes a job organised. The marks go to security, fixed hours, legal benefits like provident fund and pension, and registration with the government.",
        },
        {
          title: "Thinking every self-employed person is unorganised",
          body: "People who work on their own but register with the government and follow its rules also belong to the organised sector. What counts is registration and regular terms.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxwe-unorganised",
      name: "Workers of the unorganised sector and their problems",
      intuition:
        "A construction labourer waits at a crossroads at dawn hoping a contractor picks him for the day. If it rains, there is no work and no pay. If he is hurt, there is no help. Most Indian workers live like this.",
      definition:
        "- The **unorganised sector** has **small and scattered units**, largely **outside the control of the government**. Rules exist but are not followed.\n" +
        "- Examples: **domestic servants**, construction and daily wage labourers, headload workers, street vendors, small repair workers and farm labourers.\n" +
        "- Problems of its workers:\n" +
        "- **No job security**: they can be asked to leave at any time, without reason.\n" +
        "- **Low wages**, often **not fixed and not regular**.\n" +
        "- **Long, unfixed hours** and **no overtime**.\n" +
        "- **No paid leave, holidays, sick leave, provident fund or pension**.\n" +
        "- Often **unsafe and unhealthy** work places.\n" +
        "- They are **not organised into unions**, so they are easily exploited.",
      table: {
        columns: ["Worker", "Sector", "Why"],
        rows: [
          { cells: ["Domestic servant", "Unorganised", "No fixed terms, wages or job security"] },
          { cells: ["Daily wage labourer under a contractor", "Unorganised", "Hired by the day, no benefits"] },
          { cells: ["Police constable", "Organised", "Government job on fixed terms"] },
          { cells: ["Bank or insurance employee", "Organised", "Regular salary and legal benefits"] },
        ],
        caption: "Board 2023 asked for the problems as a 3-mark question; board 2025 asked which worker is unorganised as an MCQ.",
      },
      selfCheckExample: {
        prompt: "Is a street vendor selling fruit an organised or an unorganised sector worker? Give two reasons.",
        steps: [
          "The vendor works alone in a small unit that is not registered.",
          "There is no fixed income, no paid leave and no pension.",
        ],
        answer: "Unorganised: the work is small and unregistered, with no fixed income or benefits",
      },
      practiceSet: [
        { prompt: "Why are unorganised workers easily exploited?", answer: "They are not organised into unions and the rules that exist are not followed" },
        { prompt: "Give two examples of unorganised sector workers.", answer: "Construction labourers and street vendors (also domestic servants, headload workers)" },
        { prompt: "What happens to many unorganised workers in a season when there is less work?", answer: "They are asked to leave and lose their income" },
      ],
      pyqExampleId: "312fdda8-b784-4bb9-a7ba-b4b0c81c064b",
      traps: [
        {
          title: "Calling police or bank staff unorganised",
          body: "The police, bank staff and insurance staff are organised sector workers. In the MCQ only the domestic servant has no fixed terms or security.",
        },
        {
          title: "Listing one problem in many words",
          body: "Low pay, no security, long hours, no benefits, unsafe places and no unions are six different problems. Write three or more of them, one a line, for 3 marks.",
        },
      ],
    },
  ],
};
