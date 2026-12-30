import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_OD_DIGNITY_NOTE: SubtopicNote = {
  subtopicName: "Dignity and Freedom of the Citizens",
  title: "Dignity and Freedom of the Citizens",
  oneLineDefinition:
    "Democracy is far ahead of any other form of government in promoting the dignity and freedom of the individual, though not fully in practice.",
  whyItMatters:
    "20 questions, 19 of them from board papers of 2022 to 2026. The board asked about respect and freedom, women, disadvantaged castes, the change from subject to citizen and complaints as a sign of success.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxod-respect-freedom",
      name: "Respect, freedom and the citizen",
      intuition:
        "A subject is told what to do. A citizen can ask why, say no and help choose who decides.",
      definition:
        "- Every individual wants **respect** from others. Conflicts often arise when people feel they are not treated with due respect.\n" +
        "- The passion for respect and freedom is the **basis of democracy**.\n" +
        "- Democracies across the world accept this at least in principle, and have achieved it in different degrees.\n" +
        "- For societies long built on subordination and domination, it is not easy to accept that all are equal.\n" +
        "- These expectations also serve as the criteria for judging any democracy.",
      formula: {
        label: "Dignity answer",
        latex: "\\text{Respect and freedom} \\rightarrow \\text{Women} \\rightarrow \\text{Castes} \\rightarrow \\text{Citizen}",
      },
      authoredExample: {
        prompt: "Give three ways in which a citizen of a democracy is different from a subject of a ruler.",
        steps: [
          "A citizen chooses the rulers and can change them; a subject cannot.",
          "A citizen has rights and may express opinions; a subject is expected to obey.",
          "A citizen can expect equal respect and complain when it is denied.",
        ],
        answer: "Choice of rulers, rights with free expression, and a claim to equal respect.",
      },
      selfCheckExample: {
        prompt: "Why do some societies find it hard to accept that all individuals are equal?",
        steps: ["Some societies were built for long on subordination and domination.", "Old habits do not change at once."],
        answer: "Because they have long rested on the rule of some over others.",
      },
      practiceSet: [
        { prompt: "What often causes conflicts among individuals, according to the chapter?", answer: "The feeling of not being treated with due respect." },
        { prompt: "Which fundamental principle describes democracy: rule by one person, by birth, by soldiers or by free people?", answer: "Rule of the people with freedom." },
      ],
      pyqExampleId: "18e50c60-aa60-423d-853a-1665347af9ce",
      traps: [
        {
          title: "Saying dignity is fully achieved",
          body: "Write that democracies accept dignity and freedom in principle and have achieved them in different degrees.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-women-caste",
      name: "Dignity of women and caste equality",
      intuition:
        "Writing equality into law does not end unfair treatment, but it gives the person treated unfairly something to stand on.",
      definition:
        "- Most societies were historically **male dominated**. Long struggles by women created the awareness that respect and equal treatment of women are necessary to a democratic society.\n" +
        "- Women are not always treated with respect even now. Once the principle is recognised, it is easier to fight what is **legally and morally** unacceptable.\n" +
        "- In a non-democratic set up this would lack legal basis.\n" +
        "- In India, democracy has strengthened the claims of **disadvantaged and discriminated castes** to equal status and opportunity.\n" +
        "- Caste inequality and atrocities still occur, but they lack moral and legal foundations.",
      formula: {
        label: "Chain of change",
        latex: "\\text{Struggle} \\rightarrow \\text{Principle accepted} \\rightarrow \\text{Legal and moral claim}",
      },
      authoredExample: {
        prompt: "A shop refuses to serve a man because of his caste. How does democracy help him? Answer in three points.",
        steps: [
          "He is an equal citizen, so the refusal has no moral basis.",
          "The law recognises his claim to equal treatment, so he can challenge the refusal.",
          "He can also speak up and organise with others, which keeps the issue before the government.",
        ],
        answer: "Democracy gives him a legal and moral claim and the freedom to press it, though it does not end every such act.",
      },
      selfCheckExample: {
        prompt: "A temple once kept separate doors for dalits and non-dalits and opened one door only after a High Court directive. What challenge does this show?",
        steps: ["Separate doors mark people as unequal by birth.", "The change came only after a court order."],
        answer: "Caste inequality and the denial of dignity, with equality still needing enforcement.",
      },
      practiceSet: [
        { prompt: "What created today's sensitivity to the equal treatment of women?", answer: "Long struggles by women." },
        { prompt: "Why is unequal treatment easier to challenge once equality is accepted in principle?", answer: "Because it becomes unacceptable both legally and morally." },
      ],
      pyqExampleId: "dd05938c-b68e-4ed7-baf7-673ec969cc59",
      traps: [
        {
          title: "Claiming caste inequality has ended",
          body: "Atrocities and inequality still happen. What democracy has changed is that they no longer have moral or legal support.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-complaints",
      name: "Complaints as a testimony to success",
      intuition:
        "You only complain to someone who is supposed to listen. A public complaint shows you believe you have a right to be heard.",
      definition:
        "- People who have gained something from democracy expect more, so complaints keep coming.\n" +
        "- A complaint shows **awareness** and the ability to look critically at those who hold power.\n" +
        "- Saying it in public shows that the democratic project is succeeding.\n" +
        "- It marks the change from a **subject** to a **citizen**, who believes the vote makes a difference.",
      formula: {
        label: "Why a complaint counts",
        latex: "\\text{Awareness} \\rightarrow \\text{Public complaint} \\rightarrow \\text{Citizen, not subject}",
      },
      authoredExample: {
        prompt: "Parents write to the district office that their school has too few teachers. Explain how this reflects democracy.",
        steps: [
          "They know what a government school should provide, which shows awareness.",
          "They feel free to criticise those responsible and ask for action.",
          "They act as citizens with a claim, not as subjects who accept what they get.",
        ],
        answer: "The complaint shows aware citizens who expect a government to answer them.",
      },
      selfCheckExample: {
        prompt: "Which belief about voting do most individuals hold today?",
        steps: ["They think their vote counts.", "It affects how the government is run and their own interest."],
        answer: "That their vote makes a difference to the government and to their self-interest.",
      },
      practiceSet: [
        { prompt: "What two things will people bring up when asked how democracy works?", answer: "More expectations and many complaints." },
        { prompt: "From what status to what status does dissatisfaction voiced in public move people?", answer: "From subjects to citizens." },
      ],
      pyqExampleId: "080e74e5-897a-4463-87d7-ea946caed4f8",
      traps: [
        {
          title: "Treating a complaint as distrust of democracy",
          body: "People who complain are asking democracy to do better, not asking to give it up.",
        },
      ],
    },
  ],
};
