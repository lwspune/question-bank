import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_GENDER_NOTE: SubtopicNote = {
  subtopicName: "Gender as a Social Construct",
  title: "Gender as a Social Construct",
  oneLineDefinition:
    "Sex is biological, but gender roles (what a boy or a girl is expected to do and be) are learnt from family, school, media and peers, so a teacher can question them instead of passing them on.",
  whyItMatters:
    "22 questions: ten from Paper I and twelve from Paper II, ten of them from the February 2026 session. The papers ask you to name the terms (gender role, stereotype, gender typing, constancy), to reject every claim that gender roles are biological or innate, and to pick the teacher action that breaks a stereotype. Many are Assertion and Reason items where a biological Reason is always false.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetcdge-gender-terms",
      name: "The gender words the papers use",
      intuition:
        "Each term answers a different question: what society expects (role), what people wrongly assume (stereotype), how a child learns it (typing), and what the child knows about herself (identity, constancy).",
      definition:
        "- **Sex** is biological. **Gender** is the set of meanings a culture attaches to being male or female, so it is **culturally defined** and changes across societies and times.\n" +
        "- **Gender roles** are the behaviours, interests, attitudes and traits a culture considers appropriate for each gender. They are **learnt throughout childhood and into adulthood**.\n" +
        "- A **gender stereotype** is a **fixed, preconceived generalisation** about what boys or girls can or cannot do.\n" +
        "- **Gender typing** is the **process** by which children learn and take on gender roles.\n" +
        "- **Gender identity** is a person's own sense of their gender; it is influenced by culture and socialization. **Gender constancy** is a child's understanding that gender stays the same over time.\n" +
        "- **Gender bias or discrimination** is unfair treatment because of gender. **Gender equality** and **equity** are ideals of fairness.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          {
            cells: ["Gender role", "Behaviour a culture expects of each gender", "'Boys do outdoor work, girls do housework'"],
            pyqExampleId: "e8c704e2-6a99-4d98-a46c-5b70e829d65c",
            noteAmber: "Paper II, 14 December 2024: gender roles are culturally defined, not genetically determined.",
          },
          {
            cells: ["Gender stereotype", "A fixed generalisation about a gender", "'Girls cannot throw a javelin'"],
            pyqExampleId: "a68d16cf-bf96-4d0d-97f3-30c8f717970e",
            noteAmber: "Paper I, January 2024: Tanuj's remark about his sister is gender stereotyping.",
          },
          {
            cells: ["Gender typing", "The process of learning gender roles", "A child copying what the family expects of a girl"],
            pyqExampleId: "b6cbfb2f-8871-4bcd-a69d-012bb52dd63f",
          },
          {
            cells: ["Gender identity", "One's own sense of one's gender", "A child saying 'I am a girl'"],
            pyqExampleId: "f22bf96a-a11c-4c78-ac26-8707c1331531",
            noteAmber: "Paper II, 1 March 2026: gender identity is influenced by cultural conceptions.",
          },
          { cells: ["Gender constancy", "Knowing gender stays the same over time", "A child knowing she stays a girl with short hair"] },
          { cells: ["Gender bias", "Unfair treatment because of gender", "Giving only boys the science project"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 5 girl says, 'My mother says only boys should become pilots.' Which term names the belief, and which names the process by which the girl is picking it up?",
        steps: [
          "'Only boys should become pilots' is a fixed generalisation about what a gender can do: a stereotype.",
          "The girl is learning her family's ideas about what girls do: that process is gender typing.",
        ],
        answer: "The belief is a gender stereotype; picking it up is gender typing.",
      },
      practiceSet: [
        { prompt: "Are gender roles genetically determined or culturally defined?", answer: "Culturally defined" },
        { prompt: "What is the name for a preconceived generalisation about how boys or girls behave?", answer: "Gender stereotype" },
        { prompt: "What is a child's understanding that gender stays the same over time called?", answer: "Gender constancy" },
        { prompt: "Over what period are gender roles learnt?", answer: "Throughout childhood and into adulthood" },
      ],
      pyqExampleId: "bde20458-1018-4925-a3cc-947a3eb6bbd1",
      traps: [
        {
          title: "Role and stereotype are different",
          body: "A role is the expected behaviour; a stereotype is a fixed belief about what a gender is like or can do. A remark such as 'girls cannot throw a javelin' is a stereotype.",
        },
        {
          title: "Typing is a process, identity is a sense of self",
          body: "If the stem says 'the process by which children become aware of gender roles', the answer is gender typing, not identity or equality.",
        },
        {
          title: "Identity is not constancy",
          body: "Gender identity is a person's own sense of their gender. Gender constancy is knowing that gender stays the same over time, even with short hair or different clothes. Do not swap the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdge-learnt-not-innate",
      name: "Gender roles are learnt, not inborn",
      intuition:
        "Boys and girls are not born preferring cars or dolls. They learn early what their family and culture expect, and they act on it.",
      definition:
        "- Children **organise what their culture expects** of a boy or a girl and behave accordingly. This is why, early on, many girls pick dolls and many boys pick toy cars.\n" +
        "- The **family** gives the child the **first** idea of what it means to be a girl or a boy (primary socialization). **School and curriculum** are powerful agents of **secondary socialization**; peers, relatives, neighbourhood and media add to it.\n" +
        "- Textbooks and stories often show men as strong and adventurous and women as warm and sensitive; this is one way school passes on gender roles.\n" +
        "- In **adolescence**, pressure to fit masculine or feminine expectations **increases**.\n" +
        "- Claims that girls are **genetically** weaker, more emotional, less able, or **innately** more affected by society are **false**. Differences in roles come from socialization, and differences within each gender are larger than between genders.",
      table: {
        columns: ["Agent", "Role in gender learning"],
        rows: [
          {
            cells: ["Family", "Gives the first experiences and expectations of being a girl or a boy"],
          },
          {
            cells: ["School and curriculum", "Secondary socialization: books, teacher expectations, activities"],
            pyqExampleId: "d0a11133-3859-4a40-970a-58e6f8a08d84",
            noteAmber: "Paper II, 8 February 2026: stereotyped characters in books, with school as an agent of secondary socialization.",
          },
          { cells: ["Peers", "Reward or tease children for fitting or breaking roles"] },
          { cells: ["Media", "Shows repeated images of what men and women do"] },
          {
            cells: ["Adolescence", "Pressure to conform to gender expectations grows"],
            pyqExampleId: "ef74e16e-5089-43ae-aff0-b172322c1785",
            noteAmber: "Paper II, July 2024: the Assertion on adolescent pressure is true; the biological Reason is false.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Assertion: In many homes, sons are sent to fetch things from the market while daughters help in the kitchen. Reason: Boys are born with a natural liking for outdoor work. Which part is true?",
        steps: [
          "The Assertion describes a common practice in many homes, so it is true as an observation.",
          "The Reason claims the preference is inborn. Gender roles are learnt through socialization, so the Reason is false.",
        ],
        answer: "The Assertion is true and the Reason is false.",
      },
      practiceSet: [
        { prompt: "True or false: all girls are hardworking and all boys are dominating.", answer: "False: it is a gender stereotype" },
        { prompt: "Name one way textbooks and stories can pass on gender roles.", answer: "By showing men as strong and adventurous and women as warm and sensitive" },
        { prompt: "In which stage of life does pressure to follow gender expectations increase?", answer: "Adolescence" },
        { prompt: "True or false: girls are genetically weaker in coping with a hard curriculum.", answer: "False" },
      ],
      pyqExampleId: "64dbc815-fff1-4033-a1c3-146a93b7e75c",
      traps: [
        {
          title: "A biological Reason is always false",
          body: "In Assertion and Reason items, any Reason saying gender roles, abilities or temperament come from genes, 'two different brains' or innate nature is false. Judge the Assertion on its own.",
        },
        {
          title: "Sweeping 'all girls' or 'all boys' statements are stereotypes",
          body: "'All girls are hardworking, all boys are dominating' is a stereotype, so it is false, however familiar it sounds.",
        },
        {
          title: "The family comes first",
          body: "Media, relatives and neighbourhood matter, but the child's first experience of gender comes from the family.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetcdge-breaking-stereotypes",
      name: "Choosing the teacher action that breaks a stereotype",
      intuition:
        "When a gender question asks what the teacher should do, the right option widens every child's choices; the wrong ones sort children by gender.",
      definition:
        "- **Accept** a child's choice that crosses a gender line, and tell the whole class anyone may choose it. Never shame, redirect or quietly swap the child's choice.\n" +
        "- **Show counter-stereotypical models:** women scientists and maths professors, male nurses, stories and newspaper clippings with men and women in non-traditional roles.\n" +
        "- **Ask critical questions** about how each gender is shown in textbooks and media.\n" +
        "- **Give every child every activity:** sports, art, leading, cleaning. Never assign tasks by gender.\n" +
        "- **Act deliberately:** do not assume children will become free of stereotypes on their own.",
      authoredExample: {
        prompt:
          "In a Class 3 science activity, Anita says, 'I won't be good at making the circuit, that's for boys.' Some boys agree. What is the best response from the teacher?",
        steps: [
          "Spot the idea behind the remark: 'circuits are for boys' is a gender stereotype.",
          "Reject options that agree with it, such as giving Anita a drawing task instead, or that punish anyone.",
          "Pick the action that widens choice: give Anita and every child a turn at the circuit.",
          "Add a counter-model: show pictures of women engineers and scientists and talk about them.",
        ],
        answer: "Give every child, Anita included, a turn at the circuit, and show women engineers and scientists so the class sees the task is open to all.",
      },
      selfCheckExample: {
        prompt:
          "A Class 6 teacher must pick students for the school cooking club and the football team. A colleague suggests girls for cooking and boys for football. What should the teacher do instead?",
        steps: [
          "Splitting activities by gender reinforces gender roles.",
          "Every child should be free to join any activity that interests them.",
        ],
        answer: "Open both clubs to all students and let each child choose by interest.",
      },
      practiceSet: [
        { prompt: "Why would a teacher invite a female maths professor and a male nurse to talk to the class?", answer: "To show counter-stereotypical models and break gender stereotypes" },
        { prompt: "What does asking 'how are different genders shown in our textbooks?' encourage?", answer: "Questioning gender stereotypes" },
        { prompt: "Should a teacher assign sports to boys and decoration to girls?", answer: "No: every child should get every activity" },
        { prompt: "Will children drop gender stereotypes on their own without any effort from the teacher?", answer: "No: the teacher must act deliberately" },
      ],
      pyqExampleId: "182ee03c-ee56-4026-8509-a1377b04cfa0",
      traps: [
        {
          title: "Quiet redirection is still reinforcement",
          body: "Silently taking away a boy's doll and handing him a car teaches the same stereotype as saying it aloud. Reject it.",
        },
        {
          title: "Do not wait for nature",
          body: "'Children will naturally move to gender-neutral interests' is wrong. Children absorb strong messages from society, so the teacher must expose them to diverse roles.",
        },
        {
          title: "Gender-specific materials strengthen stereotypes",
          body: "Separate 'girls' toys' and 'boys' toys', or pushing traditional roles, is never the answer to reducing stereotypes.",
        },
      ],
    },
  ],
};
