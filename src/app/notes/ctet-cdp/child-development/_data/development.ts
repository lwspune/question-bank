import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_DEVELOPMENT_NOTE: SubtopicNote = {
  subtopicName: "Development and Its Relationship with Learning",
  title: "Development and Its Relationship with Learning",
  oneLineDefinition:
    "Growth is change in size; development is change in quality across the physical, cognitive and psychosocial domains, and it moves through periods from infancy to adolescence that every society shapes in its own way.",
  whyItMatters:
    "16 questions: eight from Paper I and eight from Paper II. Paper I (August 2023, January, July and December 2024, and the 7 February and 1 March 2026 papers) asks whether a change is growth or development, which domain a skill belongs to, gross and fine motor skills, and the age range of middle childhood. Paper II (January, July and December 2024, and the February 2026 session) asks about the psychosocial domain, childhood as a social construction, and adolescence: puberty, the growth spurt, the search for identity and peer pressure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetcdde-growth-domains",
      name: "Growth, development and the domains",
      intuition:
        "Growth is how much bigger a child gets; development is how she changes in what she can do, think and feel.",
      definition:
        "- **Growth** is change in size and amount: height, weight and the size of body organs. It is a **quantitative** change, measured in numbers such as centimetres and kilograms.\n" +
        "- **Development** is change in kind or quality: new ways of moving, thinking, feeling and relating to people. It is a **qualitative** change, and it is broader than growth.\n" +
        "- Development is studied in **domains** (areas). The domains are separate only for study; in a real child they grow together and affect one another.\n" +
        "- **Physical** domain: growth of the body and brain, sensory capabilities (seeing, hearing, touch), motor skills and health.\n" +
        "- **Cognitive** domain: perceiving, remembering, reasoning, thinking and problem solving.\n" +
        "- **Psychosocial** (socio-emotional) domain: emotions, personality, self-perception, and relationships with family, peers and friends, taken together.\n" +
        "- **Language** grows with the others: understanding and speaking need a maturing brain and mouth, and they grow through thinking and talking with people.\n" +
        "- **Moral** development concerns judgements of right and wrong.",
      table: {
        columns: ["Domain or change", "What it covers"],
        rows: [
          {
            cells: ["Growth (quantitative)", "Increase in height, weight and body size, measured in numbers"],
            pyqExampleId: "25d3e266-ee82-48b1-99d3-0074429d5703",
            noteAmber: "Paper I, July 2024: growth in height and weight is a quantitative change.",
          },
          { cells: ["Physical development", "Body and brain growth, sensory capabilities, motor skills"] },
          {
            cells: ["Cognitive development", "Perceiving, remembering, reasoning, thinking, problem solving"],
            pyqExampleId: "8e83e0b9-bbc8-4bec-b72b-fe57f011eae2",
            noteAmber: "Paper I, January 2024: reasoning, thinking and problem-solving belong to cognitive development.",
          },
          {
            cells: ["Psychosocial development", "Emotions, personality, self-perception and relationships, together"],
            pyqExampleId: "53716367-c654-467a-a1c5-b23ccafdf094",
            noteAmber: "Paper II, 14 December 2024: emotion, self-perception and relationships are the psycho-social domain.",
          },
          { cells: ["Language development", "Understanding and speaking, resting on a maturing brain and mouth"] },
          { cells: ["Moral development", "Judgements of right and wrong"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Over one year, seven-year-old Riya grows 5 cm taller, learns to explain why she sorted her shells into groups, and starts waiting calmly for her turn in games. Sort each change into growth or development, and name the domain.",
        steps: [
          "Growing 5 cm is a change in amount that can be measured: growth, in the physical domain.",
          "Explaining her reason for sorting is a new way of thinking: development in the cognitive domain.",
          "Waiting calmly for her turn is a change in emotions and relationships: development in the psychosocial domain.",
        ],
        answer: "Height: growth (physical). Explaining her sorting: cognitive development. Waiting her turn: psychosocial development",
      },
      practiceSet: [
        { prompt: "Is an increase in a child's weight a quantitative or a qualitative change?", answer: "Quantitative: it is growth, measured in numbers" },
        { prompt: "A child learns to share toys and to make friends. Which domain of development is this?", answer: "Psychosocial (socio-emotional)" },
        { prompt: "A child finds a new way to solve a puzzle. Is this a quantitative or a qualitative change?", answer: "Qualitative: it is development (cognitive), not growth" },
        { prompt: "Which domain covers remembering, reasoning and solving problems?", answer: "Cognitive development" },
      ],
      pyqExampleId: "61ab4b47-6277-4f7d-8bfa-9bc7d602be51",
      traps: [
        {
          title: "Growth is not the same as development",
          body: "Growth is change in size and is quantitative; development is change in quality and is broader. An option saying development is 'synonymous with growth' is wrong.",
        },
        {
          title: "Emotions plus relationships make the psychosocial domain",
          body: "When a question groups emotions, personality, self and relationships, the answer is the psychosocial domain. 'Emotional development' or 'personality development' alone is only one part of it.",
        },
        {
          title: "'Sensory motor development' is not a domain",
          body: "Body, brain, senses and motor skills together form physical development. 'Sensory motor development' is a distractor built from a different idea.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetcdde-motor-readiness",
      name: "Motor skills and readiness",
      intuition:
        "Big muscles come first and small finger muscles later, so a good teacher waits for the hand to be ready.",
      definition:
        "- **Gross motor skills** use the large muscles of the arms, legs and trunk: running, jumping, climbing, swimming, kicking a ball.\n" +
        "- **Fine motor skills** use the small muscles of the hands and fingers, with eye-hand coordination: writing, knitting, cutting with scissors along a line, threading beads, buttoning.\n" +
        "- Children gain gross motor control before fine motor control.\n" +
        "- Control of the fingers for neat writing matures slowly and becomes reliable from about **5 to 6 years**. Pressing younger children to write 'properly' and 'within the lines' does not suit their stage and can make writing a source of fear.\n" +
        "- Some abilities develop most readily during a **critical period** (the papers also call it a **sensitive period**), a window of time when the child is especially responsive to a particular kind of experience.\n" +
        "- So the teacher matches tasks to readiness: plenty of play that builds the hand (clay, tearing paper, colouring, threading) before demands for neat writing.",
      authoredExample: {
        prompt:
          "A Class 1 teacher has five-year-olds whose letters wander outside the lines. A parent asks her to make them copy letters neatly within lines for an hour every day. What should the teacher do?",
        steps: [
          "Name the skill: writing within lines is a fine motor skill, using the small finger muscles and eye-hand coordination.",
          "Check readiness: fine motor control becomes reliable only from about 5 to 6 years, so many of these children are not ready yet.",
          "Reject drill and pressure: an hour of forced copying does not speed up maturing muscles and can make children fear writing.",
          "Choose activities that build the hand: clay, tearing and pasting paper, threading beads, colouring and free drawing.",
        ],
        answer:
          "Explain to the parent that the hand is still maturing, do not force neat writing, and give play that prepares the fingers for writing",
      },
      selfCheckExample: {
        prompt: "Sort into gross and fine motor skills: climbing a jungle gym, buttoning a shirt, kicking a football, cutting along a printed square.",
        steps: [
          "Climbing and kicking use the large muscles of the arms, legs and trunk.",
          "Buttoning and cutting along a line use the small muscles of the fingers with eye-hand coordination.",
        ],
        answer: "Gross: climbing, kicking. Fine: buttoning, cutting along the square",
      },
      practiceSet: [
        { prompt: "Is skipping with a rope a gross or a fine motor skill?", answer: "Gross motor skill" },
        { prompt: "Is threading beads on a string a gross or a fine motor skill?", answer: "Fine motor skill" },
        { prompt: "From about what age does finger control for neat writing become reliable?", answer: "About 5 to 6 years" },
        { prompt: "Which comes first in a young child: gross motor control or fine motor control?", answer: "Gross motor control" },
      ],
      pyqExampleId: "e5bf15ff-0776-4231-92cf-f00dfb0c7365",
      traps: [
        {
          title: "A big shape is still a fine motor task",
          body: "Cutting along a large rectangle needs the same small finger movements as cutting along a circle. Any scissors, needle or pencil task is a fine motor skill, whatever the size of the shape.",
        },
        {
          title: "Pressure and drill are not the answer",
          body: "Options that make young children write neatly through long drills, or that scold them for untidy letters, ignore readiness. The right choice matches the task to the child's stage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdde-childhood-adolescence",
      name: "Periods of childhood and adolescence",
      intuition:
        "The ages of childhood are a useful map, but every society draws that map a little differently.",
      definition:
        "- Development is described in **periods**. The ages are approximate: there is no exact moment when one period ends and the next begins.\n" +
        "- **Childhood is a social construction**: what childhood means, how long it lasts and what children are expected to do differ across cultures and times, and with gender, social class and ethnicity. Present-day thinkers see childhood as **variable and dynamic**, valuable in itself, not just a wait for adulthood.\n" +
        "- Treating childhood as one single category hides the differences between children of different gender, ethnicity and social class.\n" +
        "- **Adolescence** is the move from childhood to adulthood, with physical, cognitive and psychosocial changes. It usually begins with **puberty**, the process that leads to sexual maturity and the ability to reproduce. It is also a social construction: cultures mark it and live it in different ways.\n" +
        "- The **growth spurt** is the rapid increase in height and weight in adolescence that usually comes before sexual maturity.\n" +
        "- Physical and hormonal changes affect behaviour: adolescents may find it hard to control emotions and impulses, and they are open to **peer pressure**.\n" +
        "- A major task of adolescence is the **search for identity**: personal, sexual and occupational. Erik Erikson called this stage identity versus role confusion.",
      table: {
        columns: ["Period or idea", "What to remember"],
        rows: [
          { cells: ["Infancy and toddlerhood", "Birth to about 2 or 3 years"] },
          { cells: ["Early childhood", "About 3 to 6 years"] },
          { cells: ["Middle childhood", "About 6 to 11 years, the primary school years"] },
          {
            cells: ["Adolescence", "From about 11 or 12 years; begins with puberty; lived differently in different cultures"],
            pyqExampleId: "cb136c5d-51d3-451f-b2ea-636c72174602",
            noteAmber: "Paper II, January 2024: cultures do not usher in adolescence in a similar manner.",
          },
          { cells: ["Growth spurt", "Rapid rise in height and weight before sexual maturity"] },
          {
            cells: ["Adolescent behaviour", "Hormonal changes make emotions and impulses hard to control; peer pressure is strong"],
            pyqExampleId: "70df8918-1116-45ab-9c9d-a72635f1f214",
            noteAmber: "Paper II, 1 March 2026: hormonal changes explain weak impulse control and peer pressure.",
          },
          {
            cells: ["Search for identity", "Personal, sexual and occupational: the major task of adolescence"],
            pyqExampleId: "a2cc549d-9f70-4983-83ff-ebe0ffb18dbe",
            noteAmber: "Paper II, 7 February 2026: the search for identity belongs to adolescence.",
          },
          {
            cells: ["Childhood", "A social construction: variable and dynamic"],
            pyqExampleId: "58d852bc-5f7d-4188-9a38-e3693d387e6d",
            noteAmber: "Paper II, 1 March 2026: contemporary theorists see childhood as variable and dynamic.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two 14-year-olds: one studies in a city school, the other has left school to earn for his family in a village. A trainee teacher says their adolescence must be the same, because adolescence is purely biological. Is she right?",
        steps: [
          "Puberty brings similar bodily changes to both boys.",
          "But adolescence is also a social construction: society decides what is expected of a young person and how long the period lasts.",
          "Their roles, freedoms and responsibilities differ, so they experience adolescence differently.",
        ],
        answer: "No. Adolescence begins with puberty but is socially constructed, so the two boys live it differently",
      },
      practiceSet: [
        { prompt: "What is the major developmental task of adolescence?", answer: "The search for identity: personal, sexual and occupational" },
        { prompt: "Which process usually marks the beginning of adolescence?", answer: "Puberty" },
        { prompt: "What is the adolescent growth spurt?", answer: "A rapid increase in height and weight that usually comes before sexual maturity" },
        { prompt: "Why is childhood called a social construction?", answer: "Its meaning, length and expectations differ across cultures, times and social groups" },
      ],
      pyqExampleId: "5fd7da85-2ea4-450e-b179-0425bda3ba0c",
      traps: [
        {
          title: "Not the same everywhere",
          body: "Options saying children of all cultures experience childhood or adolescence 'in a similar manner' are wrong. Both are shaped by culture, gender, class and ethnicity.",
        },
        {
          title: "Childhood is not a waiting room",
          body: "'A stage awaiting adulthood', 'merely a transitional stage' and 'pure and divine' are older views. The current view is that childhood is variable and dynamic and valuable in itself.",
        },
        {
          title: "Growth spurt, puberty and menstruation are different words",
          body: "The growth spurt is the rapid rise in height and weight; puberty is the process leading to sexual maturity; menstruation is one sign of sexual maturity in girls.",
        },
      ],
    },
  ],
};
