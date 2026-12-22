import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_FE_PRACTICE_NOTE: SubtopicNote = {
  subtopicName: "How is Federalism Practised",
  title: "How is Federalism Practised",
  oneLineDefinition:
    "Federalism worked in India because of democratic politics: States were redrawn by language and culture, no language was forced on anyone, and the Centre learned to respect the States.",
  whyItMatters:
    "2 questions, both one mark. 2024 asked for one State formed on the basis of geography, culture or ethnicity, and a 2025 MCQ asked which language most Indians speak. Learn the three example States by name, and the language facts in the table.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxfe-new-states",
      name: "Linguistic States and Centre-State relations",
      intuition:
        "A family stays together when every member feels heard. India redrew its States so that people who share a language, a culture or a region could live in one State, and over time the Centre stopped treating State governments as its juniors.",
      definition:
        "- Rules in the Constitution are needed, but they are **not enough**. Federalism succeeded in India mainly because of the nature of its **democratic politics**, which made respect for diversity a shared ideal.\n" +
        "- **Linguistic States** were the first big test. After independence the boundaries of several old States were changed so that people who spoke the same language lived in the same State.\n" +
        "- Some leaders feared this would break up the country, and the Central Government resisted for a while. Experience showed it made the country **more united** and administration **easier**.\n" +
        "- **Centre-State relations:** for a long time one party ruled at the Centre and in most States, so the States did not use their rights as autonomous units. When a rival party ruled a State, the Centre often misused the Constitution to **dismiss** that State government.\n" +
        "- **After 1990** regional parties rose in many States, and **coalition governments** began at the Centre. A **coalition government** is one formed by at least two parties coming together. A Supreme Court judgement also made it hard to dismiss State governments arbitrarily, so power sharing is more effective now.",
      table: {
        columns: ["Basis of the State", "Examples"],
        rows: [
          { cells: ["Language: people who speak the same language in one State", "Several old States, redrawn after independence"] },
          {
            cells: ["Culture, ethnicity or geography, not language", "Nagaland, Uttarakhand and Jharkhand"],
            noteAmber: "Board 2024 asked for one such State as a one-line answer: any one of Nagaland, Uttarakhand, Jharkhand.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What was the first major test for democratic politics in India's federation?", answer: "The creation of linguistic States" },
        { prompt: "What is a coalition government?", answer: "A government formed by the coming together of at least two political parties" },
        { prompt: "What changed in Centre-State relations after 1990?", answer: "Regional parties rose and coalition governments began at the Centre, which led to more respect for State autonomy" },
      ],
      pyqExampleId: "9b981aae-661f-45c4-b349-e491047b9449",
      traps: [
        {
          title: "Every State drawn on language",
          body: "Most States were drawn on language, but Nagaland, Uttarakhand and Jharkhand were formed on culture, ethnicity or geography.",
        },
        {
          title: "Linguistic States weakened India",
          body: "Some leaders feared this at first. Experience showed that linguistic States actually made the country more united and administration easier.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxfe-language",
      name: "India's language policy",
      intuition:
        "If one language had been forced on everyone, people of other languages would have felt like outsiders, as Tamils did in Sri Lanka. India chose to promote Hindi gently while protecting every other language.",
      definition:
        "- The Constitution did **not** give any one language the status of **national language**. **Hindi** was named the **official language**.\n" +
        "- Besides Hindi, **22 other languages** are recognised as **Scheduled Languages**. Someone sitting an examination for a Central Government post can choose to write it in any of these. States have their own official languages too.\n" +
        "- The Constitution said English would stop being used for official work in **1965**. Many States where Hindi is not spoken wanted English kept, and in **Tamil Nadu** the protest became violent. So the Centre let **English go on beside Hindi**.\n" +
        "- The Government of India still promotes Hindi, but it **cannot force Hindi** on a State whose people speak a different language.\n" +
        "- The 2011 Census recorded more than **1300** distinct mother tongues, grouped under major languages. **No one language** is the mother tongue of a majority of Indians.",
      table: {
        columns: ["Language (2011 Census)", "Mother tongue of (per cent of Indians)"],
        rows: [
          {
            cells: ["Hindi", "43.63 (about 44)"],
            noteAmber: "Board 2025 asked, as an MCQ, the language spoken by most Indians: Hindi.",
          },
          { cells: ["Bengali", "8.03"] },
          { cells: ["Marathi", "6.86"] },
          { cells: ["Telugu", "6.70"] },
          { cells: ["Tamil", "5.70"] },
          { cells: ["English", "0.02 (another 11 per cent knew it as a second or third language)"] },
        ],
      },
      practiceSet: [
        { prompt: "How many languages besides Hindi are Scheduled Languages?", answer: "22" },
        { prompt: "In which year was the official use of English meant to stop?", answer: "1965" },
        { prompt: "Does the promotion of Hindi mean it can be forced on a State?", answer: "No. The Centre may promote Hindi but cannot force it on a State whose people speak another language" },
      ],
      pyqExampleId: "d3afe5f5-1b1c-444d-9a14-47702fccb142",
      traps: [
        {
          title: "Hindi called the national language",
          body: "Under the Constitution India has no national language. Hindi is the official language.",
        },
        {
          title: "Hindi spoken by a majority",
          body: "Hindi is the largest mother tongue but only about 44 per cent of Indians; even with second and third language speakers it was under 50 per cent in 2011.",
        },
      ],
    },
  ],
};
