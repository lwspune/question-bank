import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PS_DESIRABLE_NOTE: SubtopicNote = {
  subtopicName: "Why Power Sharing is Desirable",
  title: "Why Power Sharing is Desirable: Prudential and Moral Reasons",
  oneLineDefinition:
    "Power sharing is good for two sets of reasons: it brings better results, and it is right in itself.",
  whyItMatters:
    "24 questions, the biggest page of the chapter. Nineteen came from board papers: four in 2023 and five in each of 2024, 2025 and 2026. The board asked for the reasons in short and three-point answers, and tested them through statement and code MCQs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxps-prudential",
      name: "Prudential reasons: the practical gains",
      intuition:
        "Prudential means worked out by weighing gains and losses. Ask: what does a country get if it shares power, and what does it risk if it does not?",
      definition:
        "- Sharing power **reduces the possibility of conflict** between social groups.\n" +
        "- Social conflict often leads to violence and political instability, so sharing keeps the **political order stable**.\n" +
        "- Forcing the will of the majority may look attractive for a short time, but in the long run it **damages the unity of the nation**.\n" +
        "- **Tyranny of the majority** hurts the minority and often the majority as well.\n" +
        "- In MCQs, **for** power sharing: fewer conflicts, less arbitrary use of power, room for diversities, more participation. **Against** it: delay in decisions, instability, weaker unity. The chapter rejects these.",
      formula: {
        label: "The prudential chain",
        latex: "\\text{Share power} \\rightarrow \\text{Less conflict} \\rightarrow \\text{Stable order} \\rightarrow \\text{United nation}",
      },
      authoredExample: {
        prompt: "A country's largest community says, \"We are the majority, so sharing power only slows us down.\" Answer it with two practical arguments. (2 marks)",
        steps: [
          "Argument one: a group with no say has reason to fight, and conflict that turns violent costs far more time than talking does.",
          "Argument two: ruling alone may work for a while, but later it breaks national unity, and the majority suffers too.",
        ],
        answer: "Sharing prevents costly conflict and keeps the nation together, which helps the majority as well",
      },
      pyqExampleId: "333db7a9-e5e8-41c4-b368-01c24f90f53a",
      selfCheckExample: {
        prompt: "Which of these is a prudential argument: \"It is fair that people are asked\" or \"It keeps peace in the streets\"? Say why.",
        steps: [
          "A prudential argument points to a useful result.",
          "Peace in the streets is a result. Fairness is about what is right in itself.",
        ],
        answer: "\"It keeps peace in the streets\", because it points to a gain",
      },
      practiceSet: [
        { prompt: "What does the book call the oppression that follows when the majority alone decides?", answer: "Tyranny of the majority" },
        { prompt: "Is delay in decision making an argument for or against power sharing?", answer: "Against it" },
        { prompt: "Which kind of reason stresses better outcomes, prudential or moral?", answer: "Prudential" },
      ],
      traps: [
        {
          title: "Ticking \"instability\" as a benefit",
          body: "Code MCQs mix points against power sharing with points for it. Delay, instability and weak unity are the objections.",
        },
        {
          title: "Calling majority rule the spirit of democracy",
          body: "A statement that majoritarianism is the real spirit of democracy is false. Power sharing is.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxps-moral",
      name: "The moral reason: the spirit of democracy",
      intuition:
        "Leave results aside for a moment. In a democracy power comes from the people, so those who live under a decision have a claim to be heard about it.",
      definition:
        "- Power sharing is **the very spirit of democracy**.\n" +
        "- Democratic rule means sharing power with those affected by its use and who have to live with its effects.\n" +
        "- People have a **right to be consulted** on how they are governed.\n" +
        "- A **legitimate government** is one where citizens, through participation, acquire a stake in the system.\n" +
        "- The moral reason values the act of sharing itself, even before any result shows.",
      formula: {
        label: "The moral chain",
        latex: "\\text{Power comes from people} \\rightarrow \\text{Right to be consulted} \\rightarrow \\text{Participation} \\rightarrow \\text{Legitimate government}",
      },
      authoredExample: {
        prompt: "A state plans a dam that will move many villages, and decides without hearing the villagers. Which reason for power sharing is ignored? Explain. (3 marks)",
        steps: [
          "Name it: the moral reason.",
          "Link it to the case: the villagers will live with the effects of the decision, so they have a right to be consulted.",
          "Say what is lost: without their part in it, they have no stake in the decision, and it loses legitimacy in their eyes.",
        ],
        answer: "The moral reason, because those affected by the use of power were not consulted",
      },
      pyqExampleId: "fea2e47a-e517-45d1-9a2a-5469c4208189",
      selfCheckExample: {
        prompt: "What makes a government legitimate, going by the chapter?",
        steps: [
          "Citizens take part in it.",
          "By taking part they gain a stake in the system.",
        ],
        answer: "Citizens acquire a stake in the system through participation",
      },
      practiceSet: [
        { prompt: "Who is the source of all political power in a democracy?", answer: "The people" },
        { prompt: "What right do people have about the way they are governed?", answer: "The right to be consulted" },
        { prompt: "Which reason says sharing power is valuable in itself?", answer: "The moral reason" },
      ],
      traps: [
        {
          title: "Answering a moral question with peace and stability",
          body: "If the stem says spirit of democracy, lead with the right to be consulted and legitimacy. Add conflict only as an extra point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxps-written-answer",
      name: "Writing the long answer on why power is shared",
      intuition:
        "The board words this one question in many ways: necessary, essential, desirable, increases trust, cannot be divided. The content is the same. Change your first line to fit the wording.",
      definition:
        "- **Opening line:** repeat the idea of the question and say whether you agree.\n" +
        "- **Point 1:** less conflict between social groups.\n" +
        "- **Point 2:** a stable political order and a united nation.\n" +
        "- **Point 3:** the spirit of democracy and the right to be consulted.\n" +
        "- **Point 4:** a legitimate government with citizens having a stake.\n" +
        "- **Example:** Belgium shared and stayed united. Sri Lanka did not and faced war.\n" +
        "- If the question is about **India**, use the division between the Union and the states, or reserved constituencies.",
      formula: {
        label: "Answer plan",
        latex: "\\text{Stand} + \\text{Prudential points} + \\text{Moral points} + \\text{One example}",
      },
      authoredExample: {
        prompt: "\"Sharing power makes a government slow, so it is a bad idea.\" Do you agree? Answer with arguments. (5 marks)",
        steps: [
          "Stand: I do not agree. A few extra talks are a small price.",
          "A decision made with all groups on board is less likely to start a conflict.",
          "Fewer conflicts mean a stable political order, and the nation stays united.",
          "Those affected have a right to be consulted, which is the spirit of democracy.",
          "Citizens who take part feel the government is theirs, so it is more legitimate.",
          "Example: Belgium's arrangement is complicated, yet it has worked well and avoided a split.",
        ],
        answer: "Disagree: sharing may take time, but it gives peace, unity and a legitimate government",
      },
      pyqExampleId: "bb1f7b5b-3ecd-4c76-ad65-3acf70656e33",
      selfCheckExample: {
        prompt: "Give one reason for sharing power even in a small country that has no religious or language divisions.",
        steps: [
          "Power has to be checked in every society, or one organ may grow too strong.",
          "Its citizens still have a right to be consulted.",
        ],
        answer: "Sharing power is the spirit of democracy, so every society needs some form of it",
      },
      practiceSet: [
        { prompt: "Give the Indian example of sharing power between two levels of government.", answer: "The Union government and the state governments" },
        { prompt: "Which of the two, Belgium or Sri Lanka, would you quote as a warning against refusing to share power?", answer: "Sri Lanka" },
        { prompt: "Is power sharing needed only in big countries?", answer: "No. The reasons apply to every democracy" },
      ],
      traps: [
        {
          title: "Giving only one set of reasons",
          body: "A question on why power sharing is desirable wants both the practical and the moral side. Label them.",
        },
        {
          title: "No Indian example when one is asked",
          body: "The textbook question asks for reasons with an example from India. Belgium does not count there.",
        },
      ],
    },
  ],
};
