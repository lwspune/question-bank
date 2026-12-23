import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HH_ADOLESCENCE_NOTE: SubtopicNote = {
  subtopicName: "Adolescence",
  title: "Adolescence: its three stages and the mental disorders that begin in it",
  oneLineDefinition:
    "The ages and changes of early, middle and late adolescence, and the meaning of amnesia, bulimia, anorexia nervosa, anxiety and depression.",
  whyItMatters:
    "5 questions, all from the 2026 papers. Four ask what a mental disorder means (amnesia, bulimia, anorexia nervosa, depression), as a match (twice), an incorrect pair or a plain name, and one asks the age range of early adolescence. Two short tables answer every one of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhhad-stages",
      name: "Stages of adolescence",
      intuition:
        "Adolescence is the bridge from child to adult. It starts when the first signs of puberty appear and ends when the body stops growing. Split the 10 to 19 years into three pieces: the body changes fastest at the start, the mind catches up in the middle, and a settled adult identity forms at the end.",
      definition:
        "- **Adolescence** begins with the appearance of **secondary sexual characters** and ends when body growth stops. It runs from **10 to 19 years** of age. India's National Youth Policy takes it as 13 to 19 years.\n" +
        "- **Early adolescence (10 to 14 years):** secondary sexual characters begin; **rapid growth that reaches its peak**; concrete thinking; intense friendships; a new body image.\n" +
        "- **Middle adolescence (15 to 17 years):** secondary sexual characters almost complete; growth slows and **about 95% of adult height** is reached; more abstract thinking; a strong peer group.\n" +
        "- **Late adolescence (18 to 19 years):** full physical maturity; settled abstract thinking; an intellectual and working identity; the peer group gives way to individual relationships.\n" +
        "- Physical changes: a growth spurt in both sexes; in boys muscles, a broader chest and shoulders, a cracking voice, facial and body hair; in girls breasts, wider hips, and growth of the uterus and ovaries.",
      table: {
        columns: ["Stage", "Age", "Main feature"],
        rows: [
          { cells: ["Early", "10 to 14 years", "Puberty begins; growth reaches its peak"] },
          { cells: ["Middle", "15 to 17 years", "Growth slows; about 95% of adult height"] },
          { cells: ["Late", "18 to 19 years", "Full physical maturity; adult identity"] },
        ],
      },
      pyqExampleId: "f9bc455b-1937-4ae3-886c-dde431b94510",
      selfCheckExample: {
        prompt: "A 16 year old has almost finished developing secondary sexual characters, has nearly reached adult height and spends most time with a close peer group. Which stage of adolescence is this?",
        steps: [
          "16 years falls between 15 and 17.",
          "Nearly complete sexual characters and about 95% of adult height mark the middle stage.",
        ],
        answer: "Middle adolescence.",
      },
      practiceSet: [
        { prompt: "What marks the beginning of adolescence?", answer: "The appearance of secondary sexual characters" },
        { prompt: "Between which ages does late adolescence fall?", answer: "18 to 19 years" },
        { prompt: "In which stage does growth reach its peak?", answer: "Early adolescence" },
        { prompt: "What age range does India's National Youth Policy give for adolescents?", answer: "13 to 19 years" },
      ],
      traps: [
        {
          title: "Adolescence starts at 10, not 5",
          body: "The whole period is **10 to 19 years**. An option of 5 to 9 years is childhood. Learn the cut points **14, 17, 19** and the right range picks itself.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhhad-disorders",
      name: "Mental disorders: amnesia, bulimia, anorexia nervosa, depression",
      intuition:
        "Most adult mental illnesses first show in the teens. The papers ask only the one line meaning of each name, so learn each name with its meaning and with the name it is swapped with. The two food disorders are opposites: one cannot stop eating, the other cannot bear to eat.",
      definition:
        "- Mental illness shows as changes in thinking, feeling or behaviour. Teenagers may show confusion, moodiness, anger, poor concentration, **insomnia and loss of energy**.\n" +
        "- **Psychoses** include delusions, hallucinations and disturbed thinking, and lead to conditions such as Alzheimer's disease and schizophrenia.\n" +
        "- **Amnesia:** loss of memory.\n" +
        "- **Bulimia:** extreme over indulgence in food.\n" +
        "- **Anorexia nervosa:** emotional aversion to food.\n" +
        "- **Anxiety:** fear or apprehension.\n" +
        "- **Depression:** sadness, inactivity and a reduced interest in enjoying life.\n" +
        "- Treatment should first be **non drug (counselling and support)**, respecting the child's rights. WHO gives evidence based guidelines under its **mental health Gap Action Programme (mhGAP)**.",
      table: {
        columns: ["Disorder", "Meaning", "Usual swap"],
        rows: [
          { cells: ["Amnesia", "Loss of memory", "Illusion, a false perception"] },
          {
            cells: ["Bulimia", "Extreme over indulgence in food", "Loss of energy, anorexia"],
            pyqExampleId: "38fb37d8-f068-4e81-8f32-6abfd2c40fea",
            noteAmber: "21 April 2026, Shift II: \"Bulimia: loss of energy\" was the incorrect match; loss of energy is a sign of depression.",
          },
          {
            cells: ["Anorexia nervosa", "Emotional aversion to food", "Bulimia"],
            pyqExampleId: "da38a58d-2500-46b2-b48b-bc9d8b417361",
          },
          { cells: ["Anxiety", "Fear or apprehension", "Depression"] },
          { cells: ["Depression", "Sadness, reduced interest in life", "Amnesia"] },
        ],
      },
      pyqExampleId: "b07ee99e-f976-401f-b30b-741080760dac",
      selfCheckExample: {
        prompt: "A 15 year old girl worried about her weight refuses meals, feels disgust at the sight of food and grows very thin. Which disorder do these signs fit, and which disorder is its opposite?",
        steps: [
          "An emotional aversion to food is anorexia nervosa.",
          "The opposite, extreme over indulgence in food, is bulimia.",
        ],
        answer: "Anorexia nervosa; its opposite is bulimia.",
      },
      practiceSet: [
        { prompt: "Which disorder means fear or apprehension?", answer: "Anxiety" },
        { prompt: "Loss of memory is called what?", answer: "Amnesia" },
        { prompt: "Name two signs of depression.", answer: "Sadness and reduced interest in enjoying life (also inactivity)" },
        { prompt: "Which WHO programme gives guidelines for treating mental disorders?", answer: "The mental health Gap Action Programme (mhGAP)" },
      ],
      traps: [
        {
          title: "Bulimia overeats, anorexia refuses",
          body: "**Bulimia** = too much food; **anorexia nervosa** = aversion to food. The two are each other's distractor in every match, so fix which way each one goes.",
        },
        {
          title: "Loss of energy belongs to depression",
          body: "Insomnia and **loss of energy** are forms of **depression**. A pair linking bulimia or amnesia with loss of energy is the incorrect match.",
        },
      ],
    },
  ],
};
