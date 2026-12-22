import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_GENDER_NOTE: SubtopicNote = {
  subtopicName: "Unpacking Gender",
  title: "Unpacking Gender",
  oneLineDefinition:
    "Ideas of what boys and girls 'should' be and do are learnt from society, not fixed by nature; they create gender stereotypes and leave women's unpaid housework unseen and undervalued.",
  whyItMatters:
    "12 questions, from all eight Paper II papers, the August 2023 paper to the 1 March 2026 paper. The papers ask you to name a gender stereotype in a child's drawing or a classroom role play, to pick examples that break stereotypes or make a school gender neutral, and to explain the double burden, why housework is devalued, and which measures help women take up jobs (including creche facilities).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2xspge-stereotypes",
      name: "Spotting and breaking gender stereotypes",
      intuition:
        "Nobody is born knowing that pink is for girls or that engineers are men. Children pick these ideas up from the people around them.",
      definition:
        "- **Gender** is the set of roles and qualities **society** links to being a boy or a girl. These ideas are **learnt**, they differ across societies and times, and they can change.\n" +
        "- A **gender stereotype** is a **fixed belief** about what all girls or all boys are like or can do: 'women make better nurses because they are gentle', 'girls cannot deal with technical things', 'boys are into sports, girls into arts and crafts', 'boys don't cry'. Educated people can hold stereotypes too, so it is not just ignorance.\n" +
        "- When a child refuses a role because 'I am a girl', she is showing a **stereotype she has absorbed**, not suffering discrimination.\n" +
        "- **Breaking a stereotype** means a person taking up a role the stereotype gives to the other gender: a **male nurse**, a **woman farmer**, a woman engineer or pilot.\n" +
        "- A **gender-neutral school** shares tasks without regard to gender: boys arranging refreshments for guests, girls on the science team. Giving girls only rangoli and dance keeps the stereotype alive.\n" +
        "- **Method:** to check an example, name the role, ask which gender the stereotype gives it to, and see whether the person fits the stereotype or goes against it.",
      authoredExample: {
        prompt:
          "In a school sports week, which of the following breaks a gender stereotype?",
        options: [
          "Boys play cricket while girls cheer",
          "A girl captains the football team",
          "Girls decorate the stage with flowers",
          "Boys carry the heavy benches",
        ],
        steps: [
          "Name each role and the gender a stereotype gives it to: cheering and decorating to girls; cricket, football and carrying loads to boys.",
          "Options A, C and D each give the role to the gender the stereotype expects, so they keep the stereotype.",
          "In B a girl takes a role the stereotype gives to boys, so she breaks it.",
        ],
        answer: "(B) A girl captains the football team",
      },
      selfCheckExample: {
        prompt:
          "A Class 7 boy wants to join the cooking club, and his friends laugh, saying cooking is for girls. What does the friends' remark reflect, and what should the teacher do?",
        steps: [
          "The remark ties cooking to one gender: a gender stereotype.",
          "The teacher should welcome him into the club and talk with the class about how skills belong to everyone.",
        ],
        answer: "A gender stereotype; the teacher should welcome him and challenge the idea",
      },
      practiceSet: [
        { prompt: "Is a male nurse an example of breaking a stereotype?", answer: "Yes. Nursing is stereotyped as a woman's job." },
        { prompt: "Is a male pilot an example of breaking a stereotype?", answer: "No. It fits the common stereotype." },
        { prompt: "Are gender roles fixed by nature?", answer: "No. They are learnt from society and can change." },
        { prompt: "Name one task that shows a gender-neutral school if boys do it.", answer: "Arranging refreshments for guests (or another task usually given to girls)." },
      ],
      pyqExampleId: "22e27afd-998c-45ad-b41e-660ce96ded93",
      traps: [
        {
          title: "Stereotype, not discrimination",
          body: "When a child holds or voices a fixed idea about girls and boys, the answer is gender stereotype. Discrimination is unequal treatment in action, and gender constancy or gender typing are psychology terms with other meanings.",
        },
        {
          title: "Not ignorance or illiteracy",
          body: "A belief that women cannot handle technical things is a stereotype; it is not explained by ignorance, illiteracy or caste.",
        },
        {
          title: "Check whom the role is given to",
          body: "Girls doing rangoli or dance fits the stereotype. Only a role crossing the stereotype shows a gender-neutral atmosphere.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspge-work",
      name: "Housework, the double burden and women at work",
      intuition:
        "If a woman cooks for a restaurant she is paid; if she cooks the same meal at home, people say she 'does nothing'.",
      definition:
        "- **Housework** (cooking, cleaning, fetching water, caring for children and the old) takes **long hours** and is hard, but it is **unpaid** and not counted as work. The stereotype says it is **women's natural work**, so it is taken for granted. This is the **devaluation of household work**.\n" +
        "- **Double burden:** women who **work outside the home** (paid work) are still expected to do **all the household chores**.\n" +
        "- The government has passed laws making it **mandatory for organisations with more than 30 women employees to provide creche facilities**, so mothers can work.\n" +
        "- Measures that help women **take up jobs safely**: **child-care centres**, **occupational safety** and **pick-and-drop for night shifts**. Reservation of seats in Parliament concerns political representation, a longer-term matter.",
      table: {
        columns: ["Situation", "Name for it"],
        rows: [
          {
            cells: ["A homemaker's long work goes unpaid and unnoticed, while an office job earns pay and respect", "Devaluation of household work"],
            pyqExampleId: "705f2bc2-d8cf-4273-af63-7444c83c1d0f",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["A woman runs a tea stall, then fetches water, cooks, washes and cleans", "Double burden"],
            pyqExampleId: "dd2e110b-43eb-4b5d-a30d-25b9a3a2c64a",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["The stereotype about housework", "It is women's natural work"],
            pyqExampleId: "492318ea-d503-4b38-824f-2632f4511410",
            noteAmber: "Paper II, 1 March 2026.",
          },
          {
            cells: ["Organisations must provide a creche", "When they have more than 30 women employees"],
            pyqExampleId: "20a97c35-3e10-4be9-90ff-6028bc17ab4d",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Child care, occupational safety, transport for night shifts", "Immediate measures that let women take up jobs"],
            pyqExampleId: "af97df40-23a8-48cd-a247-a78cd68f7221",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A factory has 45 women workers and no creche, so several young mothers have left. What does the law say?",
        steps: [
          "The law makes a creche mandatory where an organisation has more than 30 women employees.",
          "45 is more than 30, so the factory must provide a creche.",
        ],
        answer: "The factory must provide a creche, since it has more than 30 women employees",
      },
      practiceSet: [
        { prompt: "Is housework paid?", answer: "No. It is unpaid and often not counted as work." },
        { prompt: "Name two measures that make it safer for women to take up jobs.", answer: "Any two: child-care centres, occupational safety, pick-and-drop for night shifts." },
        { prompt: "Does housework take less time than other work?", answer: "No. It takes long hours." },
        { prompt: "What does the devaluation of household work mean?", answer: "Society does not see or value housework as real work." },
      ],
      pyqExampleId: "599ca00c-c23a-4dce-9d8a-9e93bdc44573",
      traps: [
        {
          title: "Double burden is about women",
          body: "Double burden means women's paid work plus all the housework. Pressures on boys to be strong, or girls minding siblings, are other things.",
        },
        {
          title: "The problem is devaluation",
          body: "Housework is unnoticed because it is devalued, not because it takes less time or because office work is overvalued.",
        },
      ],
    },
  ],
};
