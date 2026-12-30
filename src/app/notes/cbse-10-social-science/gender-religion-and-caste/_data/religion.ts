import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GR_RELIGION_NOTE: SubtopicNote = {
  subtopicName: "Religion, Communalism and Politics",
  title: "Religion, Communalism and the Secular State",
  oneLineDefinition:
    "Religion can play a fair part in politics, but it turns into communalism when one religion is pitted against others.",
  whyItMatters:
    "19 questions. Fourteen came from board papers: five in 2023, three in 2024, five in 2025 and one in 2026. The board asks again and again for the constitutional provisions that make India secular, mostly as short answers and statement MCQs, and asked once why communalism harms the nation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgr-communalism",
      name: "Communalism and its forms",
      intuition:
        "Religion in politics is not wrong in itself. The trouble begins when it says: we are one nation of our own faith and the others are our rivals.",
      definition:
        "- **Fair use:** ideals from religion may guide politics (Gandhiji held that religion could not be separated from politics, meaning moral values common to all faiths); communities may voice their needs; rulers may regulate religious practice to stop oppression.\n" +
        "- **Communal politics** takes religion as the **principal basis of social community**: followers of one faith have the same interests, and people of different faiths cannot belong to the same community.\n" +
        "- **Extreme form:** they cannot live as equal citizens; one must dominate or they must form separate nations. This is **flawed**, since people have many roles and there are many voices within each community.\n" +
        "- **Forms:** everyday prejudices and stereotypes; a quest for dominance (majoritarian dominance, or a wish of a minority for a separate unit); **mobilisation on religious lines** with sacred symbols, leaders, emotional appeal and fear; **communal violence**, riots and massacre.",
      formula: {
        label: "Forms from mild to extreme",
        latex: "\\text{Everyday beliefs} \\rightarrow \\text{Quest for dominance} \\rightarrow \\text{Mobilisation} \\rightarrow \\text{Violence}",
      },
      authoredExample: {
        prompt: "An election speech asks voters to choose a candidate because he follows their religion and the other side is a threat to it. Which form of communalism is this, and why is it harmful? (3 marks)",
        steps: [
          "Form: political mobilisation on religious lines, using fear and emotional appeal.",
          "It makes religion, not the work of the candidate, the basis of the vote.",
          "It sets communities against one another and can lead to violence, weakening national unity.",
        ],
        answer: "Mobilisation on religious lines; it divides citizens and threatens unity",
      },
      pyqExampleId: "a0bef78b-d4bd-4f5e-9d1a-f101b311e04e",
      selfCheckExample: {
        prompt: "A joke mocking the followers of another faith is shared among friends. Is this communalism? Which form?",
        steps: [
          "It builds prejudice and stereotypes about a community.",
          "It belongs to everyday beliefs, which we often fail to notice.",
        ],
        answer: "Yes, communalism in everyday beliefs",
      },
      practiceSet: [
        { prompt: "According to communalism, what is the principal basis of social community?", answer: "Religion" },
        { prompt: "What form can communalism take among a minority community, apart from prejudice?", answer: "A desire to form a separate political unit" },
        { prompt: "Which event saw some of the worst communal riots in India and Pakistan?", answer: "The Partition" },
      ],
      traps: [
        {
          title: "Saying any use of religion in politics is communal",
          body: "It becomes communal when one religion is set against another or state power is used for one group's domination.",
        },
        {
          title: "Choosing secular statements for communal politics",
          body: "Equal citizenship of all faiths and no use of state power for domination describe secularism, not communalism.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgr-provisions",
      name: "Constitutional provisions for a secular state",
      intuition:
        "Four lines to remember: no official religion, freedom for all, no discrimination, and the state may step in for equality.",
      definition:
        "- **No official religion.** Sri Lanka gives Buddhism a status, Pakistan Islam, England Christianity; India gives none to any.\n" +
        "- **Freedom** to all individuals and communities to profess, practise and propagate any religion, or not to follow any.\n" +
        "- **No discrimination** on grounds of religion.\n" +
        "- **State intervention** to ensure equality within religious communities, for example the **ban on untouchability**.\n" +
        "- Secularism is not the idea of one party or person but **one of the foundations** of the country. A constitution is necessary but not enough: prejudice must be countered in daily life and politics.",
      formula: {
        label: "Four provisions",
        latex: "\\text{No official religion} \\mid \\text{Freedom} \\mid \\text{No discrimination} \\mid \\text{Intervention for equality}",
      },
      authoredExample: {
        prompt: "A temple trust refuses entry to a section of people on grounds of caste. Can the state act? Which idea of secularism allows it? (2 marks)",
        steps: [
          "Yes. The state may intervene in religious matters to secure equality within a community.",
          "The ban on untouchability is the book's example of such action.",
        ],
        answer: "Yes, secularism in India allows state action for equality within religious communities",
      },
      pyqExampleId: "8f7444d9-b4e0-4d5e-94e5-ae4b3fd6063b",
      selfCheckExample: {
        prompt: "Why is a secular constitution not enough on its own to stop communalism?",
        steps: [
          "Communal prejudice lives in daily talk and in political campaigns.",
          "Laws cannot change these by themselves.",
        ],
        answer: "Prejudice has to be countered in daily life and religion based mobilisation in politics",
      },
      practiceSet: [
        { prompt: "Which country is given as having Islam as a religion with special status?", answer: "Pakistan" },
        { prompt: "Are citizens free not to follow any religion?", answer: "Yes" },
        { prompt: "Name the practice banned by the Constitution as an example of state intervention.", answer: "Untouchability" },
      ],
      traps: [
        {
          title: "Saying India is secular because it opposes religion",
          body: "Secularism here gives no religion a special status and lets everyone practise freely.",
        },
        {
          title: "Saying the state can never act in religious matters",
          body: "It may intervene to ensure equality within religious communities.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgr-secular-check",
      name: "Judging statements on secularism",
      intuition:
        "Test every statement against the four provisions. One that gives a religion a special place or allows discrimination is out.",
      definition:
        "- **True:** no official religion; freedom to profess, practise and propagate; no discrimination on religion; the state can step in for equality.\n" +
        "- **False:** an official religion; discrimination made legal; theocracy; a claim that religion can never be separated from politics is written in the Constitution.\n" +
        "- **Secular** is the word for a state with no official religion and freedom of faith.",
      formula: {
        label: "Method",
        latex: "\\text{Test each statement} \\rightarrow \\text{Strike the false one} \\rightarrow \\text{Pick the matching code}",
      },
      authoredExample: {
        prompt: "Which of these is false about India: (a) no religion has special status, (b) the state may favour its majority faith, (c) citizens may change their faith, (d) religious discrimination is banned?",
        steps: [
          "(a), (c) and (d) follow from the provisions.",
          "(b) gives one faith a special place, which the Constitution does not allow.",
        ],
        answer: "(b)",
      },
      pyqExampleId: "82e80c41-552b-4871-a3d4-c76b1517c284",
      selfCheckExample: {
        prompt: "Which term describes rule in the name of a particular religion, and does India follow it?",
        steps: [
          "Rule in the name of one religion is theocracy.",
          "India gives no religion an official place.",
        ],
        answer: "Theocracy. India does not follow it",
      },
      practiceSet: [
        { prompt: "Which constitutional term describes a state with no official religion?", answer: "Secular" },
        { prompt: "Does the Constitution give any one religion official status?", answer: "No" },
      ],
      traps: [
        {
          title: "Reading Gandhiji's view as a constitutional rule",
          body: "Gandhiji spoke of moral values drawn from all religions. The Constitution does not say religion can never be separated from politics.",
        },
      ],
    },
  ],
};
