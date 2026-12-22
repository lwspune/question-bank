import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_IB_ADMIN_NOTE: SubtopicNote = {
  subtopicName: "Administrative and Judicial System",
  title: "Civil Services, Courts and the Army under the British",
  oneLineDefinition:
    "The British ruled India through a trained civil service, a system of civil and criminal courts, and a large army of Indian soldiers led by British officers.",
  whyItMatters:
    "3 questions, all written: in 2024, justify that the army was the base of British rule; in 2025, Woodrow Wilson's meaning of public administration (1 mark); in 2026, how the Union Public Service Commission is formed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxib-civil-service",
      name: "Public administration and the civil services",
      intuition:
        "Laws on paper do nothing by themselves. Someone has to collect taxes, keep records and carry out orders in every district. The British built a paid, trained service of officers to do this, and India still recruits its top officers through a commission.",
      definition:
        "- **Public administration**, in the words of **Woodrow Wilson**, is the **detailed and systematic execution of public law**.\n" +
        "- **Lord Cornwallis** organised the civil services of the Company and is called the **father of the civil services** in India.\n" +
        "- Under the British, the top posts were held by the British. Indians had to compete in an examination held far away in England, so very few could enter.\n" +
        "- Today the **Union Public Service Commission (UPSC)** recruits officers to the all-India and central services. It is set up under **Article 315** of the Constitution.\n" +
        "- Its **chairman and members are appointed by the President of India**. A member holds office for **six years or until the age of 65**, whichever comes first.\n" +
        "- It holds **competitive examinations and interviews** and advises the government on appointments, promotions and disciplinary matters.",
      formula: {
        label: "How the UPSC works",
        latex: "\\text{President appoints members} \\rightarrow \\text{UPSC holds exams and interviews} \\rightarrow \\text{Officers recruited}",
      },
      authoredExample: {
        prompt: "Explain the work done by the Union Public Service Commission.",
        steps: [
          "It conducts competitive examinations for the all-India and central services.",
          "It interviews candidates and selects officers.",
          "It advises the government on appointments and promotions.",
          "It also advises on disciplinary matters concerning officers.",
        ],
        answer: "The UPSC recruits officers by examination and interview and advises the government on appointments, promotions and discipline",
      },
      selfCheckExample: {
        prompt: "Who appoints the chairman of the Union Public Service Commission?",
        steps: [
          "The UPSC is a body set up under the Constitution.",
          "Its chairman and members are appointed by the head of the state.",
        ],
        answer: "The President of India",
      },
      practiceSet: [
        { prompt: "Who is called the father of the civil services in India?", answer: "Lord Cornwallis" },
        { prompt: "Complete the definition: according to Woodrow Wilson, public administration is the detailed and systematic execution of ________.", answer: "Public law" },
        { prompt: "Name the body that recruits officers to the all-India services today.", answer: "The Union Public Service Commission (UPSC)" },
      ],
      pyqExampleId: "0e77c868-e98c-4092-8ef9-6343c6f942d8",
      traps: [
        {
          title: "Saying the Prime Minister appoints UPSC members",
          body: "The chairman and members of the UPSC are appointed by the President of India.",
        },
        {
          title: "Writing only one line for a 2-mark question",
          body: "For the formation of the UPSC, give at least two points: who appoints its members and how long they hold office. A third point on its work is safer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxib-army-courts",
      name: "Courts and the army under the British",
      intuition:
        "A ruler from far away needs two things to stay in power: force to crush any challenge, and courts to settle disputes in his own way. The British had both, and the force was made up mostly of Indians.",
      definition:
        "- **Courts:** Warren Hastings set up a **Diwani Adalat** (civil court) and a **Faujdari Adalat** (criminal court) in each district. Appeals went to the higher Sadar courts at Calcutta.\n" +
        "- The **Regulating Act of 1773** set up a **Supreme Court at Calcutta**.\n" +
        "- **Army:** the British recruited Indians as soldiers and brought the whole of India under their control with the help of this army.\n" +
        "- The army protected British power against **enemies from outside and revolts from inside**.\n" +
        "- The **officers were British**. An Indian could rise only up to the rank of **Subedar**.",
      table: {
        columns: ["Part of the system", "What the British did", "Why it mattered"],
        rows: [
          { cells: ["Civil courts", "Diwani Adalat in each district", "Settled disputes over land and property"] },
          { cells: ["Criminal courts", "Faujdari Adalat in each district", "Tried crimes and punished offenders"] },
          { cells: ["Supreme Court", "Set up at Calcutta by the Regulating Act", "Gave a highest court for the Company's lands"] },
          { cells: ["Army", "Indian soldiers led by British officers", "Won and held India and put down revolts"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the civil court set up in each district by Warren Hastings.", answer: "Diwani Adalat" },
        { prompt: "Name the criminal court set up in each district by Warren Hastings.", answer: "Faujdari Adalat" },
        { prompt: "Which Act set up a Supreme Court at Calcutta?", answer: "The Regulating Act of 1773" },
        { prompt: "Up to which rank could an Indian rise in the British army?", answer: "Subedar" },
      ],
      pyqExampleId: "9297382a-90a5-4fc5-a42b-d276d73615a3",
      traps: [
        {
          title: "Swapping Diwani and Faujdari",
          body: "Diwani Adalat was the civil court and Faujdari Adalat the criminal court. Remember: Faujdari deals with crime.",
        },
        {
          title: "Justifying with a single sentence",
          body: "A Justify question wants reasons in points: the army won India for the British, guarded it from outside and inside threats, and kept command in British hands.",
        },
      ],
    },
  ],
};
