import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PS_FORMS_NOTE: SubtopicNote = {
  subtopicName: "Forms of Power-sharing",
  title: "Why Power is Shared, and the Forms of Power-sharing",
  oneLineDefinition:
    "In a modern democracy power is spread out in four common ways: among organs, among levels, among social groups, and among parties and groups.",
  whyItMatters:
    "2 questions, both MCQs: in 2023, the country whose community government shares power among social groups (Belgium), and in 2026, an example of the vertical distribution of power. Be clear which arrangement is horizontal, which is vertical and which is among social groups, because the options mix all three.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxps-four-forms",
      name: "Horizontal, vertical, social groups, parties",
      intuition:
        "Think of power as a cake. It can be cut side by side among the organs, cut top to bottom among the levels of government, shared out among communities, or passed between rival parties. Each cut has a name and a book example.",
      definition:
        "- **Form 1, the organs:** the legislature, the executive and the judiciary hold different powers at one level. This is the **horizontal distribution** of power. No organ gets unlimited power, because every organ keeps a watch on the other two; the book calls this **checks and balances**. For instance, the executive appoints judges, but judges can still question the executive's acts and the legislature's laws.\n" +
        "- **Form 2, the levels:** one government runs the whole country (in India the Union or Central Government) and others run the states or provinces. The constitution fixes what each level may do: the **federal division** of power. Carry it further down, to the municipality and the panchayat, and the sharing between higher and lower levels is the **vertical division** of power.\n" +
        "- **Form 3, the social groups:** religious and language groups get a share. The book's example is Belgium's **community government**; India's **reserved constituencies** for weaker sections are another.\n" +
        "- **Form 4, the parties and groups:** rival parties compete, so power cannot stay with one of them for ever. Parties that fight an election as an alliance and win form a **coalition government**. Pressure groups and movements (of traders, farmers, workers) also influence those in power.",
      formula: {
        label: "The four forms in one line",
        latex: "\\text{organs (horizontal)} \\mid \\text{levels (vertical)} \\mid \\text{social groups} \\mid \\text{parties and groups}",
      },
      authoredExample: {
        prompt: "Sort these into the form of power sharing each shows: (a) the Supreme Court striking down a law; (b) a city municipal corporation running local roads; (c) three parties forming a government together.",
        steps: [
          "(a) The judiciary checks a law made by the legislature: sharing among organs, the horizontal distribution.",
          "(b) A lower level of government below the state does its own work: the vertical division of power.",
          "(c) An alliance of parties shares power in government: sharing among political parties, a coalition government.",
        ],
        answer: "(a) horizontal, (b) vertical, (c) among political parties",
      },
      selfCheckExample: {
        prompt: "Parliament makes laws, the ministers carry them out and the courts settle disputes. Which form of power sharing is this, and why is it given that name?",
        steps: [
          "Parliament, the ministers and the courts are the three organs of one government.",
          "They stand on one level and divide the work across, not up and down.",
        ],
        answer: "Horizontal distribution of power, because the organs are side by side at one level and each checks the others",
      },
      practiceSet: [
        { prompt: "What is the sharing of power among the Union, State and local governments called?", answer: "The vertical division of power" },
        { prompt: "Under which form does the book put Belgium's community government?", answer: "Power shared among social groups" },
        { prompt: "What is a government formed by an alliance of parties called?", answer: "A coalition government" },
        { prompt: "Which form do reserved constituencies in India show?", answer: "Power shared among social groups" },
      ],
      traps: [
        {
          title: "Calling the three organs vertical",
          body: "Legislature, executive and judiciary are at the same level, so sharing among them is horizontal. Vertical means between levels: centre, state, local.",
        },
        {
          title: "Where the community government goes",
          body: "The book lists Belgium's community government under power shared among social groups. In the 2026 MCQ it was the only option that was not one of the three organs, so it was the answer there; in a written answer, put it under social groups.",
        },
        {
          title: "Forgetting checks and balances",
          body: "The horizontal form is not just a split of work. Its point is that each organ checks the others, so none has unlimited power.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxps-reasons",
      name: "Two reasons for sharing power: prudential and moral",
      intuition:
        "Ask why a country should share power and you get two kinds of answer. One looks at results: it is safer. The other looks at what is right: people should have a say.",
      definition:
        "- **Prudential** means worked out by weighing gains against losses.\n" +
        "- **The prudential reason:** when groups share power, they fight less. Fewer fights mean less violence and a steadier political order. Imposing the majority's wishes can seem to work for a while, yet over time it breaks a nation's unity. The book's name for this danger is the **tyranny of the majority**, and it hurts the majority too, not only the minority.\n" +
        "- **The moral reason:** sharing power is the very spirit of democracy. Those who must live with the effects of a decision deserve to be asked about it.\n" +
        "- **Legitimate government:** one in which citizens take part and so come to have a stake in the system.\n" +
        "- In short, the prudential reason values the good results, while the moral reason values the sharing itself.",
      formula: {
        label: "Two reasons",
        latex: "\\text{Prudential: better results} \\quad \\text{Moral: the right thing in a democracy}",
      },
      authoredExample: {
        prompt: "Give one prudential and one moral reason for power sharing, using the story of Sri Lanka or Belgium.",
        steps: [
          "Prudential: Belgium shared power and avoided civic strife and a split on language lines, while Sri Lanka refused and fell into civil war. Sharing power keeps a country stable.",
          "Moral: the Tamils of Sri Lanka lived with the effects of government decisions but had little say in them. In a democracy people affected by power have a right to be consulted.",
        ],
        answer: "Prudential: it prevents conflict and keeps the country stable. Moral: people affected by power have a right to be consulted",
      },
      selfCheckExample: {
        prompt: "Does the tyranny of the majority harm only the minority?",
        steps: [
          "It clearly harms the minority, whose wishes are ignored.",
          "The book adds that it often affects the majority adversely as well, as the Sri Lankan civil war shows.",
        ],
        answer: "No. It harms the minority and often the majority as well",
      },
      practiceSet: [
        { prompt: "\"Sharing power is the very spirit of democracy.\" Is this a prudential reason or a moral reason?", answer: "A moral reason" },
        { prompt: "\"Sharing power cuts down conflict between groups.\" Is this a prudential reason or a moral reason?", answer: "A prudential reason" },
      ],
      traps: [
        {
          title: "Prudential and moral swapped",
          body: "Prudential looks at what you gain: peace and a steady country. Moral looks at what is right: every citizen deserves a voice in how the country is run.",
        },
        {
          title: "Believing sharing power weakens a country",
          body: "The chapter's lesson runs the other way. Belgium shared power and stayed united; Sri Lanka refused and its unity suffered.",
        },
      ],
    },
  ],
};
