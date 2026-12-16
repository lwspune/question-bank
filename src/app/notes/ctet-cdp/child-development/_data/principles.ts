import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Principles of Development",
  title: "Principles of Development",
  oneLineDefinition:
    "Development moves from head to toe and from the centre outwards; it is continuous, orderly, spiral, multidimensional and unified; every child follows it at her own rate; and some skills have sensitive periods.",
  whyItMatters:
    "19 questions: fourteen from Paper I and five from Paper II. Paper I has asked it in every sitting from August 2023 to the February 2026 session. Papers ask which principle a behaviour shows (cephalocaudal or proximodistal, set six times in Paper I from August 2023 to February 2026), which statement about development is correct (spiral, multidimensional and multidirectional, unified), assertion-reason items on individual differences and continuity, and what a sensitive period is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetcdpr-direction",
      name: "Direction of development: head to toe, centre outwards",
      intuition:
        "A baby controls its head before its legs, and its arms before its fingers.",
      definition:
        "- **Cephalocaudal principle** (head to tail): development proceeds from the **head downwards**. A baby controls the head and neck first, then the trunk (sitting up), then the legs (standing, walking). It shows that development follows an **orderly sequence**.\n" +
        "- **Proximodistal principle** (near to far): development proceeds from the **centre of the body outwards**: trunk and shoulders first, then arms and legs, then hands, feet and fingers. In infancy and early childhood the limbs grow faster than the hands and feet.\n" +
        "- Because control spreads from the centre outwards, children manage **gross motor skills** (large muscles) before **fine motor skills** (fingers): grasping a ball comes before threading beads.\n" +
        "- **General to specific**: a baby first reacts with the whole body and only later with one part. Specific movements are first separated out (**differentiation**) and then combined into bigger skills (**integration**).",
      table: {
        columns: ["Principle", "Direction", "Example"],
        rows: [
          {
            cells: ["Cephalocaudal", "Head to toe (top down)", "Head control, then sitting up, then standing and walking"],
            pyqExampleId: "e8de11e3-2da6-479b-9839-b6e29cdbc872",
            noteAmber: "Paper I, 8 February 2026: the cephalocaudal principle shows the orderly sequence of development.",
          },
          {
            cells: ["Proximodistal", "Centre outwards (inner to outer)", "Limbs grow faster than hands and feet"],
            pyqExampleId: "43f93c5b-4f91-4917-9a4f-215c894c6bd1",
            noteAmber: "Paper I, 8 February 2026: limbs growing faster than hands and feet is proximodistal.",
          },
          {
            cells: ["Proximodistal", "Centre outwards (inner to outer)", "Gross motor skills before fine motor skills"],
            pyqExampleId: "22d77d49-60ae-45d8-95e2-8856e400a23c",
            noteAmber: "Paper I, January 2024: gross motor skills before fine motor skills shows proximodistal development.",
          },
          {
            cells: ["General to specific", "Whole body to single parts", "A baby waves all its limbs at a toy before reaching with one hand"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A one-year-old can stand holding the furniture but cannot yet turn the pages of a book one at a time with her fingers. Which principle does each half of this show?",
        steps: [
          "Standing comes after head control and sitting: development moving from the head down to the legs is cephalocaudal.",
          "Finger control comes after control of the arms and hands: development moving from the centre outwards is proximodistal.",
        ],
        answer: "Standing after sitting: cephalocaudal. Fingers last: proximodistal",
      },
      practiceSet: [
        { prompt: "Which principle says development proceeds from head to toe?", answer: "The cephalocaudal principle" },
        { prompt: "A baby sits up before she stands. Which principle is this?", answer: "Cephalocaudal" },
        { prompt: "A baby controls her shoulders and arms well before her fingers. Which principle is this?", answer: "Proximodistal" },
        { prompt: "Which principle says development proceeds from the centre of the body outwards?", answer: "The proximodistal principle" },
      ],
      pyqExampleId: "e041c502-9e72-4993-bbed-587185a2685c",
      traps: [
        {
          title: "Do not swap the two names",
          body: "Cephalocaudal is head to toe (top down); proximodistal is centre outwards (inner to outer). Options often give the right names with the meanings swapped.",
        },
        {
          title: "Sitting before standing is head to toe",
          body: "Sitting before standing is cephalocaudal. Grasping a ball before threading beads, or gross before fine motor skills, is proximodistal.",
        },
        {
          title: "Orderly, not linear",
          body: "The cephalocaudal principle shows that development follows an orderly sequence. It does not mean development is linear or discontinuous.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdpr-nature",
      name: "What development is like",
      intuition:
        "Development is one whole child changing in many ways at once, step by step, but never in a straight line.",
      definition:
        "- **Continuous**: development goes on all the time, in small steps, from conception through life. So there is no exact moment when a child enters middle childhood or adolescence. What happens at one stage carries into the next, so a delay in one area can show up later in other areas.\n" +
        "- **Orderly and sequential**: it follows a pattern, and each stage builds on the earlier one. It is not random, disorderly or erratic.\n" +
        "- **Spiral, not linear**: children come back to earlier abilities at a higher level, and fast periods alternate with slow ones.\n" +
        "- **Multidimensional**: it happens in many domains at once, physical, cognitive, social and emotional. **Multidirectional**: some abilities grow while others decline.\n" +
        "- **Unified (holistic) and interrelated**: the domains affect one another. A child whose physical development is delayed may play less with others and lose confidence.\n" +
        "- **Complex**: it is not a simple or unitary process, it cannot be predicted very accurately, and it cannot always be measured precisely. It is also broader than growth.\n" +
        "- **It changes by period**: in early childhood growth is steady and thinking is somewhat egocentric (seen from the child's own point of view); in middle childhood growth slows and thinking becomes logical about concrete things.",
      table: {
        columns: ["Feature", "Correct statement", "Wrong option it beats"],
        rows: [
          {
            cells: ["Spiral", "Development occurs in a spiral manner", "Development is linear"],
            pyqExampleId: "92f50ddd-cfe7-4835-95af-40b53de877c0",
            noteAmber: "Paper I, July 2024: development occurs in a spiral manner, not linear.",
          },
          {
            cells: ["Unified", "Development is a unified process", "Development is a simple unitary process"],
            pyqExampleId: "6a92e9ea-05cd-4f3b-8041-91071a8a6677",
            noteAmber: "Paper I, 1 March 2026: development of children is a unified process.",
          },
          {
            cells: ["Multidimensional and multidirectional", "Many domains at once, with gains and losses", "Development is synonymous with growth"],
            pyqExampleId: "6f7b3d88-1c0b-49f3-b3da-219999abed65",
            noteAmber: "Paper I, 8 February 2026: development is multidimensional and multidirectional.",
          },
          {
            cells: ["Continuous", "No exact moment marks entry into a new period", "Development is discontinuous"],
            pyqExampleId: "48e39f65-be5d-49d4-9ff4-2b396c7274e3",
            noteAmber: "Paper II, January 2024: continuity explains why no moment marks entry into adolescence.",
          },
          { cells: ["Orderly", "Development follows a definite sequence", "Development is random, disorderly or erratic"] },
          {
            cells: ["Changes by period", "Early childhood: growth steady, thinking somewhat egocentric. Middle childhood: growth slows, thinking logical", "Growth slows in early childhood and is steady later"],
            pyqExampleId: "7d434ce0-7965-4832-8ef0-b393ab87d74e",
            noteAmber: "Paper I, August 2023: growth and thinking in early and middle childhood.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A trainee writes: 'Development is like climbing a straight ladder: one rung at a time, at the same speed in every area.' Name two features of development this picture misses.",
        steps: [
          "Development is spiral, not a straight line: children return to earlier abilities at higher levels.",
          "It is multidimensional and multidirectional: different domains move at different speeds, and some abilities even decline.",
        ],
        answer: "It is spiral, not linear; and it is multidimensional and multidirectional",
      },
      practiceSet: [
        { prompt: "Is development continuous or discontinuous?", answer: "Continuous" },
        { prompt: "Is development linear or spiral?", answer: "Spiral" },
        { prompt: "What does 'multidirectional' mean in development?", answer: "Some abilities grow while others decline" },
        { prompt: "Why can no one name the exact day a child enters adolescence?", answer: "Development is continuous, so the boundaries between periods are only approximate" },
      ],
      pyqExampleId: "6746c63b-6c66-4826-92e2-88ebd6f99c35",
      traps: [
        {
          title: "Unified is not unitary",
          body: "'A unified process' (the domains work together) is right. 'A simple and unitary process' is wrong: development is complex and multidimensional.",
        },
        {
          title: "Watch the absolute words",
          body: "'Predicted very accurately', 'always measured precisely' and 'random, without any pattern' are all wrong. Development is orderly but varies from child to child.",
        },
        {
          title: "A true Reason may not explain the Assertion",
          body: "In assertion-reason items, both statements can be true without one explaining the other. Ask whether R gives the cause of A: 'development is orderly and sequential' does not explain why real-life experiences give many pathways for learning.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetcdpr-individual",
      name: "Individual differences in development",
      intuition:
        "Every child follows the same broad road, but each walks it at her own speed.",
      definition:
        "- Children follow a broadly similar sequence, but the **rate** of development differs widely. Some babble and join two words at 12 months; others do so only at 20 months.\n" +
        "- **Developmental milestones** (the usual age for a skill) are only **suggestive**: an age range, not a deadline.\n" +
        "- Differences come from the complex **interaction of genes and experience**: each child has a unique genetic make-up and a unique set of experiences.\n" +
        "- Development is **not universal**: social and cultural context shapes it, so childhood is experienced differently across cultures.\n" +
        "- For the teacher: compare a child with her own earlier progress, not with other children; plan for different paces; never label a child from one late milestone.",
      authoredExample: {
        prompt:
          "In Class 2, Arjun reads short stories aloud, while Meena still sounds out each word. Meena's mother is worried and asks whether Meena is 'behind for her age'. What is the best response?",
        steps: [
          "Recall the principle: the sequence is broadly the same, but the rate differs from child to child.",
          "Milestones give an age range, not a deadline, so a gap between two children of the same age is normal.",
          "Reject responses that compare, rank or label: they judge Meena against Arjun instead of against her own progress.",
          "Plan support: give Meena books at her level, read aloud with her, and track her growth over the term.",
        ],
        answer:
          "Reassure the mother that children develop at different rates, and support Meena at her own pace while tracking her own progress",
      },
      selfCheckExample: {
        prompt:
          "A trainee reads that most children walk alone around their first birthday. She tells a mother that her 14-month-old, who still walks only when holding a hand, must have a problem. Correct her.",
        steps: [
          "Milestones are only suggestive age ranges, not a fixed date.",
          "The rate of development varies widely between children because genes and experience differ.",
          "So watch the child's progress over time instead of judging her by one date.",
        ],
        answer: "Milestones are a guide, not a deadline; children reach them at different ages, so one late milestone is not a disorder",
      },
      practiceSet: [
        { prompt: "Are developmental milestones fixed deadlines or approximate guides?", answer: "Approximate guides: they are only suggestive" },
        { prompt: "The interaction of which two things makes children develop at different rates?", answer: "Genes (heredity) and experience (environment)" },
        { prompt: "Is children's development universal across all cultures?", answer: "No: social and cultural context shapes it" },
        { prompt: "With whom should a teacher compare a child's progress?", answer: "With the child's own earlier progress" },
      ],
      pyqExampleId: "27ff5a20-67dd-495a-b1cf-ca0ecb59644d",
      traps: [
        {
          title: "Same sequence, different rate",
          body: "The broad order of development is shared, but the speed is not. Do not read a late milestone as a disorder.",
        },
        {
          title: "Do not rank or label",
          body: "Options that compare children with classmates, rank them or call them 'slow' are wrong. Compare a child with her own earlier progress.",
        },
        {
          title: "'Universal' is a trap word",
          body: "A statement that children's development is universal is false: culture and context shape how and when it happens.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdpr-sensitive",
      name: "Sensitive periods",
      intuition:
        "Some doors are open widest early in life: go through them then, and later it is harder.",
      definition:
        "- A **sensitive period** is a time when a child is most ready to acquire a particular skill and most responsive to the experiences that build it. The skill can still be learnt later, but it is harder, and a loss of opportunity is difficult to make up.\n" +
        "- A **critical period** is a stricter form of the same idea: a window when a particular experience is needed for normal development. The papers often use the two names for the same idea.\n" +
        "- **Language** is the common example: children who have little language around them in the early years have difficulty picking up language later.\n" +
        "- What matters in a sensitive period is the **environment**: rich talk, stories, play and care at the right time.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["Sensitive period", "Time of greatest readiness for a skill; hard to make up later"],
            pyqExampleId: "98e785b0-e034-43c7-88d5-0ef7b8f58ec6",
            noteAmber: "Paper II, August 2023: early lack of a language environment shows a sensitive period.",
          },
          { cells: ["Critical period", "A window when a particular experience is needed for normal development"] },
          { cells: ["Developmental milestone", "The usual age range at which most children reach a skill"] },
          { cells: ["Developmental task", "A skill or achievement society expects at a certain stage of life"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A school fills its Class 1 day with stories, songs, rhymes and conversation in the children's home languages. Which idea of development supports doing this early rather than waiting until later classes?",
        steps: [
          "Language has a sensitive period in the early years.",
          "Rich language input in that window helps language develop most readily; missing it makes learning harder later.",
        ],
        answer: "The sensitive period for language",
      },
      practiceSet: [
        { prompt: "Is a developmental task the same thing as a sensitive period?", answer: "No: a developmental task is what society expects at a stage; a sensitive period is the child's time of greatest readiness for a skill" },
        { prompt: "Which skill is the most common example of a sensitive period?", answer: "Language" },
        { prompt: "Is learning a skill after its sensitive period impossible?", answer: "No: it is possible but harder" },
        { prompt: "What is a developmental milestone?", answer: "The usual age range at which most children reach a skill" },
      ],
      pyqExampleId: "c3e95489-5a0d-40be-bc75-c25cc2eddd66",
      traps: [
        {
          title: "A sensitive period is about the environment",
          body: "The window is when the right experiences matter most. An option saying language development is 'totally dependent on genetics' is wrong.",
        },
        {
          title: "Know the neighbouring terms",
          body: "A sensitive period is the child's time of readiness; a milestone is the usual age for a skill; a developmental task is what society expects at a stage. Do not mix them up.",
        },
      ],
    },
  ],
};
