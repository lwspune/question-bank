import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_IE_DIVERSE_NOTE: SubtopicNote = {
  subtopicName: "Learners from Diverse and Disadvantaged Backgrounds",
  title: "Learners from Diverse and Disadvantaged Backgrounds",
  oneLineDefinition:
    "Inclusion keeps every child, whatever their background or ability, in the same classroom and changes the curriculum, teaching and assessment to suit them, with a teacher who keeps checking her own bias.",
  whyItMatters:
    "29 questions: ten from Paper I and nineteen from Paper II, with at least one in every sitting from August 2023 to the February 2026 session. The papers ask what an inclusive classroom does and does not do, how curriculum, teaching and assessment are adapted (accommodation and modification, Universal Design for Learning, differentiated instruction), and why a teacher must examine her own bias and stereotypes. Many come as assertion and reason items or as 'which is not inclusive' items.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctetiedi-inclusion",
      name: "What inclusion means: the school adapts to the child",
      intuition:
        "Inclusion does not ask the child to fit the school. It changes the school so that every child fits.",
      definition:
        "- **Inclusive education** means all children, with and without disabilities and from every background, learn **together in the same classroom**, and the school **adapts its curriculum, teaching and assessment** to their needs.\n" +
        "- It **accepts differences** and works to **remove every form of exclusion**. Diversity is a **resource** for learning, never an obstacle. Working across differences improves teaching and learning.\n" +
        "- It is **not** a separate programme for 'special children', not segregation by ability or identity, not one uniform curriculum and pedagogy for all, and not an attempt to remove the differences among children.\n" +
        "- An inclusive school builds an **ethos of care and respect** and gives children chances to **learn together** (cooperative and collaborative learning). It does not expect a child to adjust totally to the school's culture.\n" +
        "- It avoids **competition, ranking and labelling**, because these sort children and push the weaker ones out.\n" +
        "- The **Right of Children to Free and Compulsory Education Act 2009 (RTE)** makes elementary education free and compulsory for children aged **6 to 14**, and asks private unaided schools to keep at least **25 per cent** of the seats in their entry class for children from **weaker sections and disadvantaged groups**.\n" +
        "- **NEP 2020** calls these learners **Socio-Economically Disadvantaged Groups (SEDGs)** and aims at equitable and inclusive education for every child.",
      authoredExample: {
        prompt:
          "Class 4 gets a new pupil, Meena, who uses a wheelchair, and two children who have just moved from Odisha and speak mostly Odia. The headmaster suggests a separate room for 'such children' until they catch up. What should the class teacher propose instead?",
        steps: [
          "Ask who is being made to change. A separate room makes the children change and leaves the school as it is: that is segregation, not inclusion.",
          "Change the school instead: a ramp, a seat Meena can reach easily, and desks moved so she can get around the room.",
          "Use the new children's language as a resource: let them share words in Odia, pair each with a friendly classmate, and use pictures beside the text.",
          "Keep all three in the same lessons and group work, with the support they need, so they learn with the class.",
        ],
        answer:
          "Keep all three children in the class and adapt the room, the materials and the grouping to them; do not separate them.",
      },
      selfCheckExample: {
        prompt:
          "Two plans for a Class 5 science period: Plan X sends the children who are slow to a remedial section during the lesson. Plan Y sets group tasks in which every child does a part they can manage. Which plan is inclusive, and why?",
        steps: [
          "Plan X separates children by ability, so it excludes them from the class lesson.",
          "Plan Y keeps everyone together and adapts the task to each child, which is how inclusion works.",
        ],
        answer: "Plan Y: it keeps all children together and adapts the work to them",
      },
      practiceSet: [
        {
          prompt: "In inclusive education, who does the adjusting: the child or the school?",
          answer: "The school adjusts its curriculum, teaching and assessment to the child.",
        },
        {
          prompt:
            "A school asks every new child to give up home customs and follow the school's culture fully. Is this inclusive?",
          answer: "No. An inclusive school adapts to its learners; it does not put the whole burden of adjusting on the child.",
        },
        {
          prompt: "Name two practices that push children out of a classroom.",
          answer: "Any two of: segregation by ability or identity, labelling, competition and ranking, one uniform curriculum for all.",
        },
        {
          prompt: "Under the RTE Act 2009, education is free and compulsory for children of which ages?",
          answer: "6 to 14 years.",
        },
      ],
      pyqExampleId: "6644eee9-12be-4a50-832d-3e778538f756",
      traps: [
        {
          title: "Inclusion is not a separate programme",
          body: "Options that give 'special children' their own curriculum, see them as needy and dependent, or call inclusion a programme for special children are wrong. Inclusion means every child takes part in the same class, with support.",
        },
        {
          title: "Competition is not the inclusive answer",
          body: "An option that promotes competitive spirit or a competitive ethos looks like motivation, but it ranks children and leaves some out. Inclusion builds cooperation and collaborative learning.",
        },
        {
          title: "Inclusion values differences; it does not remove them",
          body: "An option saying inclusion aims to make all children the same, or to have them learn at the same rate, is false. Inclusion accepts differences and adapts teaching to them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetiedi-adapting",
      name: "Adapting curriculum, teaching and assessment",
      intuition:
        "Same class, many routes: change how a child reaches the learning, and change what is learnt only when you must.",
      definition:
        "- An inclusive curriculum is **flexible**, and instruction is **differentiated**. A standardised curriculum with uniform teaching and one standard test leaves many children out.\n" +
        "- **Differentiated instruction**: the teacher varies the **content**, the **process** (how children learn) and the **product** (how they show what they learnt) to suit each child's readiness, interests and needs.\n" +
        "- **Universal Design for Learning (UDL)**: plan every lesson for all learners from the start, with **multiple means of representation** (many ways to take in information), **multiple means of action and expression** (many ways to show what they know) and **multiple means of engagement** (building on interests and giving the right challenge). UDL does not label or sort children.\n" +
        "- **Accommodation** changes **how** a child learns or is assessed (extra time, large print, oral answers); the **learning expectations stay the same** as for the class.\n" +
        "- **Modification** changes **what** the child is expected to learn; the **expectations are different**.\n" +
        "- **Reasonable accommodation**, a term in the Rights of Persons with Disabilities Act 2016, means the necessary and appropriate changes and adjustments that let a person with a disability enjoy their rights equally with others.\n" +
        "- An **Individualised Education Plan (IEP)** sets out goals and support for one child with special needs.\n" +
        "- Adaptations can be made in **learning goals, teaching-learning strategies, support** (aids, peer help, a resource teacher) **and assessment**, all four.\n" +
        "- **Multisensory materials** (seeing, hearing, touching, moving) give every child more than one way into the same idea.",
      table: {
        columns: ["Term", "What it changes"],
        rows: [
          {
            cells: ["Accommodation", "How the child learns or shows learning; the expectations stay the same"],
            pyqExampleId: "adbce935-6788-46a1-85dc-ffea7e2625b8",
            noteAmber: "Paper II, August 2023: expectations are the same in accommodation and different in modification.",
          },
          { cells: ["Modification", "What the child is expected to learn; the expectations are different"] },
          {
            cells: ["Universal Design for Learning", "Many ways to learn, to show learning and to engage, planned for every learner"],
            pyqExampleId: "133a09f4-b771-47e3-bda7-90cd9aa87faa",
            noteAmber: "Paper II, 14 December 2024: UDL does not involve labelling and categorising learners.",
          },
          {
            cells: ["Differentiated instruction", "Content, process and product, to suit each learner"],
            pyqExampleId: "1cef55ac-d381-439c-915f-d9b75d6c0795",
            noteAmber: "Paper II, 15 December 2024: an inclusive classroom does offer differentiated instruction.",
          },
          {
            cells: ["Individualised Education Plan", "Goals and support written for one child"],
            pyqExampleId: "071edaf6-1f4f-4f1c-a00c-f8ee95660b10",
            noteAmber: "Paper II, 8 February 2026: differentiated instruction and IEPs, not a standardised curriculum.",
          },
          {
            cells: ["Multisensory materials", "The ways a child can take in an idea: sight, sound, touch and movement"],
            pyqExampleId: "97b06e32-843e-473a-acef-b6c305c32a56",
            noteAmber: "Paper I, 15 December 2024: multisensory materials, yes; standardised materials and assessment, no.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Ravi has low vision. In the unit test he gets his paper in large print and fifteen extra minutes, and answers the same questions as the rest of the class. Is this an accommodation or a modification?",
        steps: [
          "Large print and extra time change how Ravi takes the test.",
          "The questions, and so the expectations, are the same as the class's.",
        ],
        answer: "An accommodation: the method changes, the expectations do not",
      },
      practiceSet: [
        {
          prompt:
            "A child with a learning disability learns ten spelling words while the class learns twenty. Accommodation or modification?",
          answer: "Modification: what the child is expected to learn has changed.",
        },
        {
          prompt: "Name the three 'multiple means' of Universal Design for Learning.",
          answer: "Representation, action and expression, and engagement.",
        },
        {
          prompt: "Name the three things a teacher can vary in differentiated instruction.",
          answer: "Content, process and product.",
        },
        {
          prompt:
            "Children may show what they learnt about plants by a drawing, a short talk or a written note. Which UDL principle is this?",
          answer: "Multiple means of action and expression.",
        },
      ],
      pyqExampleId: "7f1f9afa-b5e8-4611-8fea-b3583d48c4ed",
      traps: [
        {
          title: "Accommodation keeps the goal",
          body: "If only the method or the time changes, it is an accommodation. If the learning goal itself changes, it is a modification. The papers swap the two.",
        },
        {
          title: "'Standardised' is the wrong answer in an inclusion question",
          body: "An option or a Reason that calls for a standardised curriculum, uniform pedagogy or the same assessment for all is false. Equity needs flexible goals, strategies and assessment.",
        },
        {
          title: "Adapting is not lowering standards",
          body: "Adaptations give a child access to learning while keeping the expectations meaningful. They are not a way to lower the standard for children with special needs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetiedi-bias",
      name: "Bias, stereotypes and culturally responsive teaching",
      intuition:
        "Before a teacher can include every child, she has to notice the assumptions she carries about children.",
      definition:
        "- **Implicit bias**: hidden assumptions a teacher holds about children because of gender, caste, religion, language, region, money or disability. It shapes what she expects of a child and how she treats them, often without her noticing. Inclusive teachers **keep examining their own bias**.\n" +
        "- **Stereotype**: judging a child by a group label instead of as an individual, for example calling a child with poor handwriting 'intellectually disabled'. Teachers work to **break stereotypes**, and help students reflect critically on their own beliefs.\n" +
        "- **Culturally responsive teaching** links lessons to children's languages, homes and experiences. It is **intentional, adaptive and differentiated**, and it needs a **reflective** teacher. It is never standardised.\n" +
        "- Including children from **disadvantaged backgrounds** needs **awareness and sensitivity** towards their traditions and **attention to socio-cultural diversity**. Segregation by identity, same-ability grouping and exam-centred teaching all exclude.\n" +
        "- Conversations **across differences** build critical and creative thinking; they do not hinder it.\n" +
        "- **Person-first language** ('the student with a disability', not 'the disabled student') puts the person before the difference, because the words we use shape our attitudes.",
      table: {
        columns: ["Idea", "What the teacher does"],
        rows: [
          {
            cells: ["Implicit bias", "Keeps examining her own hidden assumptions about children"],
            pyqExampleId: "d7a545db-6501-4dd6-9c5f-e86125feb7e1",
            noteAmber: "Paper I, August 2023: inclusive teachers examine their own implicit bias.",
          },
          {
            cells: ["Stereotype", "Judges each child as an individual and helps students question group labels"],
            pyqExampleId: "95e62b1f-1d9d-4595-82f3-9f283fa5a7d6",
            noteAmber: "Paper II, 7 February 2026: a child with poor writing stereotyped as 'intellectually disabled'.",
          },
          {
            cells: ["Culturally responsive teaching", "Teaches in ways that are intentional, adaptive and differentiated"],
            pyqExampleId: "7145947f-5756-4af8-a7de-3c11b80f3327",
            noteAmber: "Paper II, July 2024: intentional, adaptive and differentiated, not standardised.",
          },
          {
            cells: ["Disadvantaged backgrounds", "Learns about children's traditions and plans for socio-cultural diversity"],
            pyqExampleId: "62be95dc-d990-486e-bdd5-54db7d6522a4",
            noteAmber: "Paper I, January 2024: awareness and sensitisation towards diverse traditions.",
          },
          { cells: ["Person-first language", "Says 'the student with a disability', not 'the disabled student'"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a class discussion on festivals, a teacher notices that she always asks the same few children, who share her own background, to speak first. What should she do?",
        steps: [
          "Name it: choosing children like herself is implicit bias at work.",
          "Reflect on it, and deliberately invite every child to share, so that all the class's festivals are heard and valued.",
        ],
        answer: "Recognise her bias and change her practice so every child's culture is included",
      },
      practiceSet: [
        {
          prompt: "What does a stereotype do to the way a teacher sees a child?",
          answer: "It judges the child by a group label instead of as an individual.",
        },
        {
          prompt: "Is a lesson plan that is the same for every class and every child culturally responsive?",
          answer: "No. Culturally responsive teaching is adaptive and differentiated.",
        },
        {
          prompt: "Rewrite 'the autistic boy' in person-first language.",
          answer: "The boy with autism.",
        },
        {
          prompt: "Do conversations across differences help or hinder children's critical thinking?",
          answer: "They help: meeting other viewpoints builds critical and creative thinking.",
        },
      ],
      pyqExampleId: "f7166a93-fa5e-436a-9542-cb7cdf3c60e0",
      traps: [
        {
          title: "Grouping by identity or ability is exclusion",
          body: "Isolating children by social affiliation, identity-based segregation and same-ability grouping all look orderly but exclude. Inclusion needs awareness of every child's background.",
        },
        {
          title: "The change starts with the teacher",
          body: "When a question asks what an inclusive teacher must do, the answer is often that she examines her own bias and assumptions, not that the child changes.",
        },
        {
          title: "'Only' and 'standardised' mark a false Reason",
          body: "A Reason such as 'equity can be ensured only through standardised curriculum and assessment' is false, even when the Assertion about culturally responsive teaching is true.",
        },
      ],
    },
  ],
};
