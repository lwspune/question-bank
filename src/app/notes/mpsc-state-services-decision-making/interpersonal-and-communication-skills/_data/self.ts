import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IP_SELF_NOTE: SubtopicNote = {
  subtopicName: "Honesty and Self-respect",
  title: "Honesty and Self-respect",
  oneLineDefinition:
    "Situations from personal life: an unpaid bus ticket, a friend caught shoplifting, peer pressure to drink, the value of humble work and standing up for your rights.",
  whyItMatters:
    "These are the shortest situations in the paper, and the key is usually the plainly honest act. Options that dodge, lie or run away get zero or low marks, even when the lie sounds harmless.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsipse-honest",
      name: "Do the honest thing yourself, directly",
      intuition:
        "Pay the conductor yourself, refuse the drink yourself, apologise and pay for your friend. Passing it to someone else or making up an excuse scores less.",
      definition:
        "- **Full marks:** the direct, honest act by you.\n" +
        "- **Part marks:** the right result through someone else (giving the fare to the driver) or with an excuse (my parents forbid it).\n" +
        "- **Low marks:** a lie, even one that works (I have a liver disease).\n" +
        "- **Zero:** running away, standing aside, or going along with the wrong.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Your stop comes and you have not bought a ticket in the rush", "Call the conductor, pay and take the ticket", "Jump out quickly to avoid embarrassment"], pyqExampleId: "7253aaea-2c32-4599-9bfc-89a5b9feb22f" },
          { cells: ["The shop alarm rings and your friend has a book hidden in his jacket", "Apologise on his behalf and offer to pay for the book", "Stand aside and let him handle it"], pyqExampleId: "83261d9a-f48d-445f-a2c8-b56c5f6c3da8" },
          { cells: ["Friends push you to drink alcohol", "Refuse (a lie about a liver disease gets 1)", "Drink because they are drinking"], pyqExampleId: "eb924a55-5a8e-4727-8661-df56ffc156e7" },
        ],
      },
      pyqExampleId: "7253aaea-2c32-4599-9bfc-89a5b9feb22f",
      selfCheckExample: {
        prompt: "A shopkeeper gives you ₹100 too much in change. Rank: (a) return it yourself, (b) keep it, (c) tell your friend to return it later.",
        steps: ["Keeping it is zero.", "Sending it through someone else is weaker than doing it yourself."],
        answer: "(a), then (c), then (b).",
      },
      practiceSet: [
        { prompt: "Refusing a drink by saying your parents forbid it earns what?", answer: "Part marks (1.5): the refusal is right, the reason is borrowed" },
      ],
      traps: [
        {
          title: "The clever lie",
          body: "Saying you have a liver disease gets you out of drinking, but MPSC gives it 1 of 2.5 because it is a lie.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsipse-respect",
      name: "Respect all work and stand up for your rights",
      intuition:
        "Every job has dignity, and a rule that gives you a right is worth defending through the proper authorities, not by giving up or by agitation.",
      definition:
        "- **Full marks:** see the value a person gives his own work, however humble; take a denied right to the higher authorities, up to the national body for such cases.\n" +
        "- Judge a person by what they understood, not by a label such as selfish or obedient.\n" +
        "- **Part marks:** an agitation, or reminding the officer of the rules.\n" +
        "- **Zero:** giving up, sneering at humble work, or condemning a person.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["A sweeper at the Apollo launch says he is helping send a man to the moon", "He values his work, however humble it may seem to others", "He is taking undue credit"], pyqExampleId: "8ac4c536-7bf7-4162-8749-7e4de25e4817" },
          { cells: ["A sanitation worker who earned a foreign fellowship is refused the study leave the rules allow", "Take the rejection to all higher authorities, including the national body for such cases", "Give up your education"], pyqExampleId: "d0f6c688-27bf-4000-9817-14cd113b0973" },
          { cells: ["Classmates walk out of an exam with out-of-syllabus questions; Pratima stays and passes", "Pratima understood the importance of the exam", "She will never be a good friend"], pyqExampleId: "d46fba78-92c0-401f-b4c7-716e133d15a1" },
        ],
      },
      pyqExampleId: "8ac4c536-7bf7-4162-8749-7e4de25e4817",
      selfCheckExample: {
        prompt: "A peon in your office says, 'I keep this office running.' How do you see it?",
        steps: ["Sneering at it is the zero option.", "The full-marks reading respects his pride in his work."],
        answer: "He values his work and sees his part in the whole office.",
      },
      practiceSet: [
        { prompt: "Where does a worker take a rightful leave that his head refused?", answer: "To the higher authorities, including the national body for such cases" },
      ],
      traps: [
        {
          title: "Agitation looks strong",
          body: "Organising an agitation through activists and the media earns 1.5. Taking the case to the proper authorities earns 2.5.",
        },
      ],
    },
  ],
};
