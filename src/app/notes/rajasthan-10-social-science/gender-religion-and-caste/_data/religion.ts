import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GR_RELIGION_NOTE: SubtopicNote = {
  subtopicName: "Religion, Communalism and Politics",
  title: "Religion, Communalism and Politics",
  oneLineDefinition:
    "Religion in politics turns communal when one religion is set against another; to fight communalism, the makers of India's Constitution chose the model of a secular state.",
  whyItMatters:
    "2 questions. A one-line answer in 2026 asked for an example of the worst form of communalism, and the 4-mark OR of 2025 asked to discuss why the Constitution's makers chose a secular state. Learn the forms of communalism in order, from everyday beliefs to riots, and the secular provisions as four points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxgr-communalism",
      name: "When religion in politics turns communal",
      intuition:
        "Asking the government to stop riots, or to make family laws fairer to women, brings religion into politics without harm. The trouble starts when politics says that people of one religion are one bloc whose interests clash with everyone else's.",
      definition:
        "- Religion and politics can meet without harm. **Gandhiji** said religion can never be separated from politics; he meant the **moral values** common to all religions, not any one religion. Ideas from religion may guide politics, as long as **every religion is treated equally**.\n" +
        "- **Communal politics** begins when religion is seen as the **basis of the nation**, and one religion and its followers are pitted against another: when one religion's beliefs are shown as superior, one group's demands are set against another's, or state power is used to make one group dominate.\n" +
        "- Communal politics rests on the idea that religion is the **principal basis of social community**: followers of one religion form one community with the same interests, and people of different religions cannot be one community.\n" +
        "- This belief is **fundamentally flawed**. People of one religion do not have the same interests in every context; everyone has many other roles and identities, and every community has many voices.\n" +
        "- **Family laws:** laws on marriage, divorce, adoption and inheritance. In India different family laws apply to followers of different religions.",
      formula: {
        label: "The four forms, mildest to worst",
        latex: "\\text{everyday prejudice} \\rightarrow \\text{quest for political dominance} \\rightarrow \\text{mobilisation on religious lines} \\rightarrow \\text{communal violence, riots, massacre}",
      },
      authoredExample: {
        prompt: "Explain the forms that communalism can take in politics.",
        steps: [
          "Everyday beliefs: religious prejudice, stereotypes of other communities and the belief that one's own religion is superior. This is the most common form.",
          "A quest for political dominance: for the majority, majoritarian dominance; for a minority, a wish to form a separate political unit.",
          "Political mobilisation on religious lines: sacred symbols, religious leaders, emotional appeal and fear used to bring one religion's followers together, often with appeals to voters of one religion.",
          "Communal violence, riots and massacre: the ugliest form, as India and Pakistan suffered at the time of the Partition.",
        ],
        answer: "Everyday prejudice, a quest for dominance, religious mobilisation, and at worst communal violence",
      },
      selfCheckExample: {
        prompt: "Why is the communal belief that one religion's followers share all interests wrong?",
        steps: [
          "People of one religion do not have the same interests and hopes in every situation.",
          "Each person also has other roles and identities, and every community has many voices that have a right to be heard.",
        ],
        answer: "Followers of a religion differ in their interests and roles, and every community has many voices",
      },
      practiceSet: [
        { prompt: "What did Gandhiji mean by religion when he said it can never be separated from politics?", answer: "The moral values that inform all religions, not any particular religion" },
        { prompt: "What are family laws?", answer: "Laws that deal with family matters such as marriage, divorce, adoption and inheritance" },
        { prompt: "What is the most common expression of communalism?", answer: "Everyday beliefs: religious prejudices, stereotypes and the belief that one's religion is superior" },
      ],
      pyqExampleId: "3775c245-50aa-4b7c-94f0-a9718478946d",
      traps: [
        {
          title: "Any religion in politics is communal",
          body: "Religion's values may guide politics, and the state may regulate religion to stop discrimination. It becomes communal only when one religion is pitted against others.",
        },
        {
          title: "Everyday prejudice named as the worst form",
          body: "Everyday prejudice is the most COMMON form. The worst, ugliest form is communal violence, riots and massacres, as at the Partition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxgr-secular-state",
      name: "Why India chose a secular state",
      intuition:
        "A fair referee does not wear any team's shirt, but steps in when a player is hurt. India's Constitution keeps the state free of any one religion and still lets it act to stop injustice within a religion.",
      definition:
        "- Communalism was, and still is, one of the major **challenges to democracy** in India. The makers of the Constitution knew this, so they chose the model of a **secular state**.\n" +
        "- Secularism is not just an ideology of some parties or persons; it is one of the **foundations** of India. Communalism threatens the very idea of India.\n" +
        "- A secular Constitution is **necessary but not sufficient**. Communal prejudice must also be countered in everyday life, and religion-based mobilisation in politics.\n" +
        "- **For 4 marks**, open with why it was chosen (to meet the challenge of communalism), give the four provisions in the table, and end with secularism as a foundation of the country.",
      table: {
        columns: ["Secular provision of the Constitution", "What it means"],
        rows: [
          {
            cells: ["No official religion", "The state gives special status to no religion, unlike Buddhism in Sri Lanka, Islam in Pakistan and Christianity in England"],
            noteAmber: "Board 2025 asked, as a 4-mark OR, to discuss why the makers of the Constitution chose secular governance.",
          },
          { cells: ["Freedom of religion", "Every person and community is free to profess, practise and propagate any religion, or to follow none"] },
          { cells: ["No discrimination", "Discrimination on grounds of religion is prohibited"] },
          { cells: ["The state may step in", "To ensure equality within religious communities; for example, the Constitution bans untouchability"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the religion with a special status in Sri Lanka, and in Pakistan.", answer: "Buddhism in Sri Lanka; Islam in Pakistan" },
        { prompt: "Is a secular Constitution enough on its own to defeat communalism?", answer: "No. It is necessary but not sufficient; prejudice must be countered in daily life and religious mobilisation in politics" },
        { prompt: "Give one example of the state stepping into religious matters to ensure equality.", answer: "The ban on untouchability" },
      ],
      pyqExampleId: "f47581ea-b61c-47c4-b790-d291464587e7",
      traps: [
        {
          title: "Secular means the state can never touch religion",
          body: "India's Constitution allows the state to intervene in religion to ensure equality within communities, for example by banning untouchability.",
        },
        {
          title: "England given as a country with no official religion",
          body: "England gives Christianity a special status, as Sri Lanka does Buddhism and Pakistan Islam. India gives no religion special status.",
        },
      ],
    },
  ],
};
