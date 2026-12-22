import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_CO_EFFECTIVE_NOTE: SubtopicNote = {
  subtopicName: "Effective communication",
  title: "Effective communication",
  oneLineDefinition:
    "Effective communication rests on knowledge and skill: clear, concise speaking, body language that supports the words, attentive listening, and an assertive way of handling conflict.",
  whyItMatters:
    "4 questions, from three of the 20 shifts. Two ask the features of effective communication (a match list, and the 5 Cs in order), one asks the basic factors of listening, and one names the assertive way of dealing with conflict.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugncoef-skills",
      name: "Features of effective communication and listening",
      intuition:
        "A speaker who knows the subject, says it plainly and looks the listener in the eye is understood. Take away the knowledge, and no style can save the message.",
      definition:
        "- Effective communication as a whole rests on **knowledge and skills**.\n" +
        "- Effective **verbal** communication shows itself in **effective speaking**: clear words, a suitable pace and tone, and a logical order.\n" +
        "- Effective **non-verbal** communication is carried by **body language**: posture, gestures, eye contact and facial expression that match the words.\n" +
        "- **Insufficient knowledge** is a barrier: a speaker who does not know the subject cannot make it clear.\n" +
        "- The **5 Cs** in the order the paper gives them: **clear**, **concise**, **compelling**, **curious** and **compassionate**.\n" +
        "- **Hearing** is the physical reception of sound; **listening** adds attention, understanding, remembering and responding.\n" +
        "- How well we listen depends on the **listener** (our self-interest in the subject), the **speaker** (who it is and how far we trust them) and the speaker's **style of speaking**; the setting and the facts also play a part.\n" +
        "- **Active listening** means attending fully, not interrupting, asking questions and giving feedback.",
      table: {
        columns: ["Term", "Feature"],
        rows: [
          { cells: ["Effective verbal communication", "Effective speaking"] },
          { cells: ["Effective communication", "Knowledge and skills"] },
          { cells: ["Effective non-verbal communication", "Body language"] },
          { cells: ["Barrier of communication", "Insufficient knowledge"] },
          {
            cells: ["The 5 Cs, in order", "Clear, concise, compelling, curious, compassionate"],
            pyqExampleId: "f165c161-cee6-4a1f-87dc-4ad606e59316",
            noteAmber: "23 August 2024, Shift 2.",
          },
          { cells: ["Hearing and listening", "Hearing receives sound; listening attends, understands and responds"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A guest lecturer knows her subject thoroughly, speaks in short, clear sentences, and keeps an open posture and steady eye contact. Which feature makes her verbal communication effective, and which her non-verbal communication?",
        steps: [
          "Short, clear sentences are spoken words used well: effective speaking, the verbal side.",
          "Posture and eye contact carry meaning without words: body language, the non-verbal side.",
          "Her knowledge of the subject is what both rest on.",
        ],
        answer: "Effective speaking makes the verbal side effective; body language makes the non-verbal side effective",
      },
      practiceSet: [
        { prompt: "Is insufficient knowledge a feature of effective communication or a barrier?", answer: "A barrier." },
        { prompt: "Which of the 5 Cs comes first in the paper's order?", answer: "Clear." },
        { prompt: "Which of the 5 Cs comes last in the paper's order?", answer: "Compassionate." },
        { prompt: "Is listening the same as hearing?", answer: "No. Hearing receives the sound; listening also attends, understands and responds." },
      ],
      pyqExampleId: "8523b2bd-6ce3-4204-b45f-4d7161f0cfc7",
      traps: [
        {
          title: "Body language is the non-verbal match",
          body: "In a match list, body language goes with effective non-verbal communication and effective speaking with verbal communication. Do not swap them.",
        },
        {
          title: "Knowledge is the base, its lack a barrier",
          body: "Knowledge and skills describe effective communication; insufficient knowledge describes a barrier. An option that pairs insufficient knowledge with effective communication is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugncoef-conflict",
      name: "Styles of dealing with conflict",
      intuition:
        "Assertive people say what they need and still listen. They neither give in nor push others down.",
      definition:
        "- The **assertive style**: express your feelings openly, ask for what you want, say 'no' to what you do not want and act in your own best interests, while **respecting others**.\n" +
        "- The **aggressive style**: push your own interests **at others' expense**, by blaming, dominating or shouting.\n" +
        "- The **passive style**: hide your own needs and give in to avoid a clash.\n" +
        "- The **manipulative style**: pursue your needs **indirectly**, through guilt, flattery or hidden pressure.\n" +
        "- Only the assertive style respects both one's own needs and the other person's, so it is the healthy way to deal with conflict.",
      table: {
        columns: ["Style", "What the person does", "Whose needs count"],
        rows: [
          { cells: ["Assertive", "States needs openly and says no when needed", "Both one's own and the other's"] },
          { cells: ["Aggressive", "Pushes own interests, blames and dominates", "Only one's own"] },
          { cells: ["Passive", "Hides needs and gives in", "Only the other's"] },
          { cells: ["Manipulative", "Gets their way indirectly, by guilt or flattery", "One's own, pursued in hidden ways"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A colleague asks Ravi to cover her work over the weekend. Ravi replies calmly: 'I can't this weekend, but I can help you on Monday morning.' Which style is he using?",
        steps: [
          "He says no to what he does not want, so he is not passive.",
          "He says it calmly and offers help, so he is not aggressive.",
          "He states his position openly, so he is not manipulative.",
          "Open, respectful and firm: the assertive style.",
        ],
        answer: "The assertive style",
      },
      practiceSet: [
        { prompt: "A person who agrees to everything just to avoid an argument uses which style?", answer: "The passive style." },
        { prompt: "Shouting others down to win a point is which style?", answer: "The aggressive style." },
        { prompt: "Getting one's way by making others feel guilty is which style?", answer: "The manipulative style." },
        { prompt: "Which style respects both one's own needs and the other person's?", answer: "The assertive style." },
      ],
      pyqExampleId: "c7750e1f-e7b9-46e8-b491-2051e4860d30",
      traps: [
        {
          title: "Assertive is not aggressive",
          body: "Acting in your own best interests sounds selfish, but when it comes with open, respectful expression it is assertive. Aggression is pushing your interests at others' expense.",
        },
      ],
    },
  ],
};
