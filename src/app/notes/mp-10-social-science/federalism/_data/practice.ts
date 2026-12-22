import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_FE_PRACTICE_NOTE: SubtopicNote = {
  subtopicName: "How is Federalism Practised",
  title: "How Federalism Is Practised: Language Policy, Linguistic States and Centre-State Relations",
  oneLineDefinition:
    "Federalism in India succeeded not only because of the Constitution but because of democratic politics: linguistic States, a flexible language policy and better Centre-State relations.",
  whyItMatters:
    "2 questions, both true or false parts on the language policy: that the Constitution gave no language the status of national language (2024), and the number of languages in the Eighth Schedule (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxfe-language-policy",
      name: "Language policy",
      intuition:
        "India has many mother tongues and no single one spoken by most people. So instead of forcing one language on everyone, the Constitution protects many languages and lets each State work in its own.",
      definition:
        "- The Constitution **did not give the status of national language** to any one language.\n" +
        "- **Hindi** was identified as the **official language**, but it is the mother tongue of only about 40 per cent of Indians, so there are many safeguards for other languages.\n" +
        "- **22 languages** are included in the **Eighth Schedule** and are called **Scheduled Languages**. A candidate in a Central Government examination may write it in any of them.\n" +
        "- **States** have their own official languages, and much government work takes place in them.\n" +
        "- The use of English for official purposes was to stop in **1965**. Non-Hindi speaking States demanded that it continue; in **Tamil Nadu** the movement turned violent. The Centre agreed to continue **English along with Hindi**.\n" +
        "- Promotion of Hindi is still official policy, but **promotion does not mean imposing** Hindi on States where people speak another language.",
      table: {
        columns: ["Statement", "True or false", "Why"],
        rows: [
          {
            cells: [
              "Hindi is the national language of India.",
              "False",
              "Hindi is the official language. No language has the status of national language.",
            ],
            pyqExampleId: "ecf259fb-48b2-46bd-aca5-ed195591bbbd",
          },
          {
            cells: [
              "The Scheduled Languages are the languages in the Eighth Schedule.",
              "True",
              "They are listed in the Eighth Schedule of the Constitution, Hindi among them.",
            ],
            pyqExampleId: "64435064-f773-4e11-af26-ccdadff52b03",
          },
          {
            cells: [
              "The Central Government can impose Hindi on any State.",
              "False",
              "Promotion of Hindi does not mean the Centre can impose it on a non-Hindi State.",
            ],
          },
          {
            cells: [
              "English is still used for official purposes along with Hindi.",
              "True",
              "The Centre agreed to continue English after non-Hindi States demanded it.",
            ],
          },
        ],
      },
      selfCheckExample: {
        prompt: "How did the flexible language policy help India avoid the problems Sri Lanka faced?",
        steps: [
          "Sri Lanka made Sinhala its only official language, which led to conflict.",
          "India gave no language the status of national language and protected many Scheduled Languages.",
          "Leaders were cautious in spreading Hindi and kept English for official use when non-Hindi States asked.",
        ],
        answer: "By protecting many languages and never imposing Hindi, India kept its people united",
      },
      practiceSet: [
        { prompt: "Which language was identified as the official language of India?", answer: "Hindi" },
        { prompt: "In which year was the use of English for official purposes to stop under the Constitution?", answer: "1965" },
        { prompt: "In which State did the movement to keep English take a violent form?", answer: "Tamil Nadu" },
      ],
      pyqExampleId: "64435064-f773-4e11-af26-ccdadff52b03",
      traps: [
        {
          title: "Official language read as national language",
          body: "Hindi is the official language. The Constitution gave no language the status of national language, so a statement calling Hindi the national language is false.",
        },
        {
          title: "Hindi left out of the Scheduled Languages",
          body: "The Scheduled Languages include Hindi itself, along with Bengali, Marathi, Tamil, Urdu and others. Count Hindi among them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxfe-states-and-centre",
      name: "Linguistic States and Centre-State relations",
      intuition:
        "The map of India's States has changed a great deal since 1947, and the balance between the Centre and the States has changed too. Both changes made the federation stronger, not weaker.",
      definition:
        "- **Linguistic States:** boundaries of old States were changed so that people who spoke the **same language** lived in the same State. Some States were made on the basis of **culture, ethnicity or geography**: **Nagaland, Uttarakhand and Jharkhand**.\n" +
        "- Some leaders feared linguistic States would break up the country, but they have made the country **more united** and made **administration easier**.\n" +
        "- **Centre-State relations before 1990:** the same party ruled at the Centre and in most States, so States did not use their rights as autonomous units. The Centre often misused the Constitution to **dismiss State Governments** run by rival parties.\n" +
        "- **After 1990:** **regional parties** rose in many States and the era of **coalition governments** at the Centre began. National parties needed regional partners, which built a culture of **respect for State autonomy**.\n" +
        "- A **Supreme Court judgement** made it difficult for the Centre to dismiss State Governments arbitrarily.\n" +
        "- **Coalition government:** a government formed by at least two political parties coming together, usually with a common programme.",
      authoredExample: {
        prompt: "How did the rise of regional parties and coalition governments strengthen federalism in India?",
        steps: [
          "Cause: after 1990 no single party won a clear majority in the Lok Sabha.",
          "Effect 1: national parties had to form alliances with several regional parties to rule at the Centre.",
          "Effect 2: this built a new culture of power sharing and respect for the autonomy of State Governments.",
          "Support: a Supreme Court judgement made it hard for the Centre to dismiss State Governments arbitrarily.",
          "Result: federal power sharing is more effective today than in the early years of the Constitution.",
        ],
        answer: "Coalitions with regional parties made the Centre respect State autonomy, and the courts stopped arbitrary dismissals",
      },
      selfCheckExample: {
        prompt: "Name two States created on the basis of culture, ethnicity or geography rather than language, and say what linguistic States did for the country.",
        steps: [
          "Nagaland and Jharkhand (or Uttarakhand) were made for culture, ethnicity or geography.",
          "Linguistic States made the country more united and made administration easier.",
        ],
        answer: "Nagaland and Jharkhand; linguistic States made India more united and easier to govern",
      },
      practiceSet: [
        { prompt: "What is a coalition government?", answer: "A government formed by at least two political parties coming together, usually with a common programme" },
        { prompt: "Why did some national leaders oppose linguistic States at first?", answer: "They feared it would lead to the disintegration of the country" },
        { prompt: "Before 1990, how did the Centre often weaken State Governments run by rival parties?", answer: "It misused the Constitution to dismiss them" },
      ],
      traps: [
        {
          title: "Linguistic States divided India",
          body: "The fear was that they would break the country up. In practice they made India more united and made administration easier.",
        },
        {
          title: "Every new State made for language",
          body: "Nagaland, Uttarakhand and Jharkhand were created to recognise culture, ethnicity or geography, not language.",
        },
        {
          title: "Cause without effect",
          body: "Naming \"coalition governments\" alone earns little. Lay the answer out in points: the cause, what it changed, and the result for State autonomy.",
        },
      ],
    },
  ],
};
