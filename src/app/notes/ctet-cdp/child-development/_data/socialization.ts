import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_SOCIALIZATION_NOTE: SubtopicNote = {
  subtopicName: "Socialization: Teachers, Parents and Peers",
  title: "Socialization: Teachers, Parents and Peers",
  oneLineDefinition:
    "Socialization is the lifelong, complex process by which a child learns the values, norms and meanings of her group, first from the family and then from school, teachers, siblings, peers and the wider world.",
  whyItMatters:
    "6 questions: one from Paper I and five from Paper II. Paper I (August 2023) asks which agencies matter in infancy and in early childhood. Paper II (August 2023, January 2024 and the February 2026 session) asks what socialization is like (complex, multidimensional, cultural, lifelong), how children learn norms overtly and covertly, and the place of siblings and peers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetcdso-agencies",
      name: "Agencies and nature of socialization",
      intuition:
        "A child learns how to live in her society from everyone around her: first her family, then school, friends and the wider world.",
      definition:
        "- **Socialization** is the process by which a person learns the values, norms, beliefs, language and roles of the group, and so comes to share its meanings. It goes on **throughout life**.\n" +
        "- It is **complex and multidimensional**: not linear, and not a simple handing over of customs and rituals. The child is active, making sense of what she learns.\n" +
        "- It is **shaped by culture and context**: each culture socializes its members in its own way.\n" +
        "- Children learn values and norms in **overt** ways (direct teaching, rules, instructions) and **covert** ways (watching and imitating how adults behave).\n" +
        "- **Primary agency**: the **family**, most important in infancy.\n" +
        "- **Secondary agencies**: school and **teachers**, peers, neighbourhood and media. They become important from early childhood.\n" +
        "- **Siblings** form a relationship of their own, different from both parents and peers, and they matter throughout childhood.\n" +
        "- **Peers** gain influence with age: their influence is greater in adolescence than in early childhood.\n" +
        "- The **teacher** is a secondary agent: through her words and through how she treats every child, she teaches values both overtly and covertly.",
      table: {
        columns: ["Agent or feature", "When", "What to remember"],
        rows: [
          { cells: ["Family (primary agency)", "Most important in infancy", "First language, habits, values and sense of self"] },
          { cells: ["School and teachers (secondary)", "From early childhood", "Rules, cooperation, and values taught openly and by example"] },
          {
            cells: ["Peers (secondary)", "Grows with age; strongest in adolescence", "Identity, approval, values and social skills"],
            pyqExampleId: "0070b850-d6aa-40ed-a26a-74100f121b55",
            noteAmber: "Paper II, 8 February 2026: peers influence socialization more in adolescence than in early childhood.",
          },
          {
            cells: ["Siblings", "Throughout childhood", "Different from parent and peer relationships: caring, rivalry, teaching and company"],
            pyqExampleId: "e0a99c3a-15f1-4a3c-8dde-9cbd6d7133ba",
            noteAmber: "Paper II, August 2023: sibling relationships differ from parent and peer ones and matter throughout childhood.",
          },
          {
            cells: ["Overt and covert learning", "At every age", "Norms are learnt by direct teaching and by watching and imitating"],
            pyqExampleId: "64ed4296-7025-4b04-b643-d07b59d41891",
            noteAmber: "Paper II, 7 February 2026: norms are learnt overtly and covertly; socialization is not a simple passing on of customs.",
          },
          {
            cells: ["Socialization as a whole", "Throughout life", "Builds shared meanings and values; differs from culture to culture"],
            pyqExampleId: "928381ec-b84b-4daf-9433-76ac2998eb59",
            noteAmber: "Paper II, 1 March 2026: socialization cultivates shared sources of meaning and value.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 4 teacher tells her pupils that everyone deserves respect, but she speaks sharply to children from poor homes and gently to the rest. What are the children learning, and in which way?",
        steps: [
          "Her words teach respect overtly, through direct instruction.",
          "Her behaviour teaches covertly: children watch and imitate how she treats others.",
          "A teacher is a secondary agent of socialization, so her behaviour teaches the children that some people deserve less respect, whatever her words say.",
        ],
        answer: "Respect, overtly through her words; unequal respect, covertly through her behaviour",
      },
      practiceSet: [
        { prompt: "Is a child's relationship with her siblings the same as her relationship with her parents or her peers?", answer: "No: it is a different kind of relationship, and it matters throughout childhood" },
        { prompt: "Name two secondary agencies of socialization.", answer: "Any two: school and teachers, peers, neighbourhood, media" },
        { prompt: "Is the influence of peers on socialization greater in early childhood or in adolescence?", answer: "In adolescence" },
        { prompt: "Does socialization end when childhood ends?", answer: "No: it goes on throughout life" },
      ],
      pyqExampleId: "b85ab9e6-b037-49a6-926a-c443a7bd0355",
      traps: [
        {
          title: "Not linear, not simple",
          body: "Socialization is complex and multidimensional. Options calling it 'a linear process' or 'the simple passing on of customs and rituals' are wrong.",
        },
        {
          title: "Not only in childhood, not the same everywhere",
          body: "Socialization goes on throughout life and is shaped by culture. 'Happens only during childhood' and 'culture-independent and context-neutral' are false.",
        },
        {
          title: "Peers are not the primary agents",
          body: "The family is the primary agency. Peers are secondary agents whose influence grows with age; it is neither absent nor always minor.",
        },
        {
          title: "Siblings are a relationship of their own",
          body: "Sibling ties are not the same as ties with parents or peers, and they shape social skills throughout childhood, not only in early childhood.",
        },
      ],
    },
  ],
};
