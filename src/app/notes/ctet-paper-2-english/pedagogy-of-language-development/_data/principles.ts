import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_PL_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Principles of Language Teaching",
  title: "Principles of Language Teaching",
  oneLineDefinition:
    "Good language teaching starts from the child's interest, prior knowledge and home language, keeps every child talking and thinking, uses methods that put meaning first, and follows India's policy of mother tongue based multilingualism.",
  whyItMatters:
    "60 questions, all from Paper II, across the eight sittings from August 2023 to 1 March 2026: seven from 2023, thirty-five from the four 2024 papers and eighteen from the three 2026 papers. The papers ask you to name a teaching method from what the teacher does (grammar-translation, direct method, audiolingualism, communicative teaching), to state what NCF 2005, NEP 2020 and the Three Language Formula say about languages in school, to name a variety of language (dialect, idiolect, register), and to pick the teacher action that keeps every child included and thinking.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2eplpr-methods",
      name: "Methods and approaches of language teaching",
      intuition:
        "Watch what the teacher does with the mother tongue and with drills. Translation points to one method, drills to another, real talk to a third.",
      definition:
        "- **Grammar-Translation method**: the **mother tongue plays the central role**. Rules are explained, written literary texts are translated, and word meanings are memorised.\n" +
        "- **Direct method**: only the target language is used, with no translation. Grammar is taught **inductively** (from examples), and the main aim is **speaking**.\n" +
        "- **Audiolingualism**: rests on behaviourism. **Language is a habit**, built by **oral drilling** and mastery of the formal properties of language.\n" +
        "- **Communicative Language Teaching** (CLT): **meaning** is the most important element. Learners use socially acceptable, contextually appropriate language for real communication.\n" +
        "- **Lexical approach** (Michael Lewis): **words and word chunks** are the foundation of language learning.\n" +
        "- Michael **West's New Method** put reading first, with **silent reading**.\n" +
        "- **Reciprocal teaching**: a teacher and a small group take turns leading a dialogue on a text (predicting, questioning, clarifying, summarising). It works in the zone of proximal development and improves reading comprehension.\n" +
        "- **Form-oriented inputs** draw attention to vocabulary, pronunciation and grammar; **meaning-oriented** inputs focus on the information or message.",
      table: {
        columns: ["Method", "Core belief", "Sign in the classroom"],
        rows: [
          {
            cells: ["Grammar-Translation", "Learn rules and translate texts", "Mother tongue used; words translated and memorised"],
          },
          {
            cells: ["Direct method", "Learn through the target language only", "No translation; oral question and answer"],
            pyqExampleId: "5a81282b-565e-4c33-a6fb-1f3342ab5efc",
            noteAmber: "Paper II, 1 March 2026: the direct method is chosen to build speaking skills.",
          },
          {
            cells: ["Audiolingualism", "Language is a habit", "Oral pattern drills, repetition"],
            pyqExampleId: "b9e66e2b-ea4e-419b-be06-177e96028437",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["Communicative Language Teaching", "Meaning comes first", "Real tasks, appropriate language in context"],
            pyqExampleId: "49ca1501-3089-4427-87be-a8937a284958",
            noteAmber: "Paper II, 1 March 2026: the most important element in CLT is meaning.",
          },
          {
            cells: ["Lexical approach", "Words and chunks are the base", "Collocations and fixed expressions taught as wholes"],
            pyqExampleId: "a47d50d5-d303-40de-8af0-926a08fc3a26",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Reciprocal teaching", "Comprehension grows through shared dialogue", "Teacher and four students take roles on a text"],
            pyqExampleId: "0ef88963-da51-41b7-90af-39b879314d58",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher plays a sentence on tape, and the class repeats it again and again, changing one word each time: 'I go to school. I go to market. I go to the park.' Which method is this?",
        steps: [
          "The class repeats patterns orally until they become automatic.",
          "Oral pattern drills that treat language as a habit belong to audiolingualism.",
        ],
        answer: "Audiolingualism",
      },
      practiceSet: [
        { prompt: "In which method does the mother tongue play the central role?", answer: "The Grammar-Translation method" },
        { prompt: "Does the direct method teach grammar inductively or deductively?", answer: "Inductively, through examples" },
        { prompt: "Which approach treats words and word chunks as the foundation of learning?", answer: "The lexical approach" },
        { prompt: "Inputs that focus on vocabulary, pronunciation and grammar are called what?", answer: "Form-oriented inputs" },
      ],
      pyqExampleId: "128451e9-dc88-4c5c-ab21-607d2d291e91",
      traps: [
        {
          title: "Habit means audiolingual",
          body: "Whenever an option says 'language is a habit' or stresses oral drilling, the method is audiolingualism, not CLT, the natural approach or cooperative learning.",
        },
        {
          title: "Translation and memorising are not communicative",
          body: "A teacher who converts new words into the mother tongue and has them memorised is using grammar-translation, even if the class later talks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplpr-policy",
      name: "Multilingualism and language policy",
      intuition:
        "India's classrooms speak many languages. The policy is to build on them, starting from the child's own, never to wipe them out.",
      definition:
        "- **NCF 2005** treats **multilingualism as a resource**. Accepting the languages children bring **boosts their confidence**, imagination and creativity. A multilingual approach from the start protects children from **losing their own language**.\n" +
        "- **Three Language Formula**: the **first language** is the **mother tongue, home language or regional language**. All children begin school in it and add **at least two more** languages by the end of high school.\n" +
        "- **Mother tongue based multilingualism**: begin education in the mother tongue and add more languages as the child moves up.\n" +
        "- **NEP 2020**: the home language or mother tongue as the medium of instruction wherever possible, at least till Grade 5; at least two of the three languages native to India; **foreign languages** (such as French) offered as **options at the secondary level**, outside the three languages; classical languages offered as options.\n" +
        "- **NCF for the Foundational Stage (2022)**: multilingualism has **cognitive and social or cultural benefits**; young children pick up several languages easily.\n" +
        "- **Translanguaging**: a teaching practice that uses **more than one language as a resource** in the classroom, for example retelling an English story first in home languages, then in the class language.\n" +
        "- **English** is the **associate official language** of the Union (Official Languages Act, 1963); it is taught as a second language, not a foreign language. The **Eighth Schedule** lists 22 languages. **Hindi is not a classical language**; Tamil, Sanskrit and Telugu are among those declared classical.",
      table: {
        columns: ["Policy idea", "What it says"],
        rows: [
          {
            cells: ["Three Language Formula", "Mother tongue or regional language is the first language"],
            pyqExampleId: "1dcdf2e9-b848-4577-b408-f7b53c7a8339",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["NCF Foundational Stage 2022", "Multilingualism has cognitive and social benefits"],
            pyqExampleId: "95959306-93bf-4aee-9db2-8603c3e1bfbe",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["Foreign languages in NEP 2020", "Offered as options at the secondary stage, not in the three languages"],
            pyqExampleId: "a707de21-62ca-45e0-8354-24bad26e5090",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["Status of English", "Associate official language"],
            pyqExampleId: "cb82277b-0551-4e7c-853c-a1e2a962fb4f",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["Translanguaging", "Using learners' many languages as resources in class"],
            pyqExampleId: "42b652e1-879b-4188-a649-f3723b713165",
            noteAmber: "Paper II, January 2024: retelling a story in home languages, then in the class language.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class VI teacher in Assam lets her learners discuss a new science word first in Assamese and Bodo, then helps them say it in English. Which practice is she using?",
        steps: [
          "She uses the children's several languages as a resource to make meaning.",
          "That is translanguaging.",
        ],
        answer: "Translanguaging",
      },
      practiceSet: [
        { prompt: "According to NCF 2005, is a multilingual classroom a barrier or a resource?", answer: "A resource" },
        { prompt: "Under the Three Language Formula, what should the first language be?", answer: "The mother tongue, home language or regional language" },
        { prompt: "Is Hindi a classical language of India?", answer: "No. It is an official language but has not been declared classical." },
        { prompt: "How many languages does the Eighth Schedule of the Constitution list?", answer: "22" },
      ],
      pyqExampleId: "1d964a41-4fa3-4a90-bf75-8c93f412e931",
      traps: [
        {
          title: "Not English first, not Hindi first",
          body: "Options that make English, Hindi or the state language the first language for every child go against the formula. The child's own language comes first.",
        },
        {
          title: "Unlearning the home language is never the aim",
          body: "Any option asking children to give up their home language, or calling a multilingual class a barrier, contradicts NCF 2005, NEP 2020 and NCF-FS 2022.",
        },
        {
          title: "Classical is not modern",
          body: "Sanskrit is a classical language, so 'Sanskrit is a Modern Indian Language' is the false statement in such sets.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplpr-varieties",
      name: "Varieties of language: dialect, idiolect and register",
      intuition:
        "A language is a tree. Dialects are its branches, an idiolect is a single leaf, and a register is the dress the language wears for a subject or setting.",
      definition:
        "- A **dialect** is a variety of a language. Dialects most often **vary from region to region**. A language is the bigger category; dialects sit inside it.\n" +
        "- A **social dialect** belongs to a particular social group or community, even in the same place.\n" +
        "- An **idiolect** is one person's own special way of speaking.\n" +
        "- A **register** is the variety suited to a subject or setting: a passage on equality in the Constitution uses the **Social Science register**.\n" +
        "- **Sign language** is a natural language with its **own grammar**, and it has many varieties (Indian Sign Language is one).\n" +
        "- Every language can carry any idea. No language is better suited to science and engineering by nature. Language expresses identity, stores history and adds to human knowledge.",
      table: {
        columns: ["Term", "Whose speech", "Example"],
        rows: [
          {
            cells: ["Regional dialect", "People of one region", "Malayalam of the north differs from that of the south"],
          },
          {
            cells: ["Social dialect", "One social group in the same place", "A community's own Malayalam in Kozhikode"],
            pyqExampleId: "9aa2e904-457b-4ce5-98d4-1a0784459c68",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Idiolect", "One individual", "Each twin's own way of speaking a dialect"],
          },
          {
            cells: ["Register", "A subject or setting", "Social Science register in a civics text"],
            pyqExampleId: "3c0b4603-4fd1-4848-ad86-0235f088d722",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["Sign language", "Deaf communities", "Indian Sign Language, with its own grammar"],
            pyqExampleId: "6c6cfb8a-365c-44ee-8f5c-702da0d792d9",
            noteAmber: "Paper II, January 2024: 'sign language has no grammar' is the false statement.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Ravi always says 'you know, basically' before every point and drops the final 'g' in words, though his family speaks the same dialect without these habits. What is Ravi's personal way of speaking called?",
        steps: [
          "The habits belong to Ravi alone, not to his group or region.",
          "One person's own way of speaking is an idiolect.",
        ],
        answer: "His idiolect",
      },
      practiceSet: [
        { prompt: "Which is the bigger category: a language or a dialect?", answer: "A language. Dialects are varieties within it." },
        { prompt: "Does sign language have a grammar?", answer: "Yes. It is a natural language with its own grammar." },
        { prompt: "A chemistry textbook passage uses which kind of register?", answer: "A Science register" },
        { prompt: "Is it true that some languages can only convey science better?", answer: "No. Any language can express any idea when it is used and developed." },
      ],
      pyqExampleId: "b6e235f4-d24a-45e8-adaa-aa6bd9e558eb",
      traps: [
        {
          title: "Same place, different group",
          body: "When two groups in the same town speak a language differently, the difference is social, not regional. It is a social dialect, still one language.",
        },
        {
          title: "Registers are named by field",
          body: "A text about rights, revolutions or the Constitution is in the Social Science register. 'Revolution register' or 'Politic register' are not real names.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2eplpr-learner",
      name: "Child-centred principles: interest, prior knowledge and inclusion",
      intuition:
        "The right option almost always makes the child more interested, more included and more active, and almost never more afraid.",
      definition:
        "- **Start from what children know**: prompting them to recall earlier knowledge helps them connect the known to the new.\n" +
        "- **Arouse interest first**: a quiz, a warm-up or an **energizer** before a lesson motivates and prepares learners. Visual devices and **language games** apply the principle of **motivation and interest**.\n" +
        "- Children are motivated by activities **meaningful to them**, not to the teacher.\n" +
        "- **Maximum participation** comes from **discussion**, pair and group work. Group work builds **collaboration**, a core value of an inclusive classroom.\n" +
        "- **Inclusion**: a child with a disability belongs in the regular class, and the class gains a chance to help one another. A separate section is segregation.\n" +
        "- **Diversity**: learners differ, so the teacher plans for individual needs.\n" +
        "- **Discipline**: with a disruptive child, first **talk to the child** to understand the cause and find a remedy, before parents or authorities.\n" +
        "- Language is learnt through **use for communication**, not by memorising structures and rules. New words are best defined **in context**.\n" +
        "- **Learning outcomes** describe the **change in learners' behaviour and abilities**, not lessons covered.",
      authoredExample: {
        prompt:
          "Class VII is about to read a story about a lost kite. Many children look bored, and two are chatting. What should the teacher do first?",
        options: [
          "Warn the two chatting children that their marks will be cut",
          "Ask the class who has ever flown or lost a kite and let a few share, then ask them to guess what happens in the story",
          "Start reading the story aloud at once so that the syllabus is finished",
          "Ask the children to copy the new words and their meanings ten times",
        ],
        steps: [
          "Drop the option that threatens punishment (A): fear does not build interest.",
          "Drop the options that ignore the children (C, finishing the syllabus) or use rote (D, copying meanings).",
          "Keep the option that links the story to the children's own experience and invites them to predict (B).",
          "Recalling what they know and predicting raises interest and connects the known to the new.",
        ],
        answer: "(B) Link the story to the children's experience and invite predictions",
      },
      selfCheckExample: {
        prompt:
          "A teacher wants every child in a class of forty to take part in a lesson on keeping the school clean. Which method should she choose: a demonstration, model reading, recitation or a discussion?",
        steps: [
          "Demonstration and model reading are led by the teacher while children watch or listen.",
          "Recitation is repetition.",
          "In a discussion every child can share, ask and respond, so participation is widest.",
        ],
        answer: "A discussion",
      },
      practiceSet: [
        { prompt: "Why does a teacher begin with a short energizer activity?", answer: "To motivate learners and prepare them for the lesson." },
        { prompt: "Which value of an inclusive classroom do pair and group work build?", answer: "Collaboration" },
        { prompt: "Is 'language is learnt by memorising rules of grammar' a principle of language learning?", answer: "No. Language is learnt through meaningful use." },
        { prompt: "A child keeps disturbing the class. What is the first step?", answer: "Talk to the child to understand the cause and find a remedy together." },
      ],
      pyqExampleId: "af72e621-c9e6-4416-8d65-31d202cd96c0",
      traps: [
        {
          title: "Blame, threat and segregation are wrong",
          body: "Options that cut marks, report the child, separate children with disabilities or doubt that they can learn are CTET's standard wrong answers.",
        },
        {
          title: "Meaningful to whom?",
          body: "Activities motivate when they are meaningful to the children. 'Meaningful to teachers' or 'planned by an adult' miss the point.",
        },
        {
          title: "Outcomes are not coverage",
          body: "A learning outcome is a change in what learners can do, not completing all lessons or following the textbook content.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplpr-thinking",
      name: "Tasks that build thinking and creativity",
      intuition:
        "A task that has only one right answer trains memory. A task that asks why, from whose view, or in how many ways trains thinking.",
      definition:
        "- **Analyzing**: breaking something into parts and relating them, for example discussing why four musical instruments suit different contexts.\n" +
        "- **Critical literacy**: looking at a text or issue from **many viewpoints**, including the **opposite** one, and asking whose voice is heard.\n" +
        "- Asking learners to **frame their own questions** on a text builds **analytical and critical thinking**.\n" +
        "- **Creativity** in language education means **open-ended tasks** that allow different interpretations and answers.\n" +
        "- **Problem solving** works when the teacher **encourages divergent thinking**, many possible solutions.\n" +
        "- **Poetry** is for pleasure, imagination and working with language, **not for teaching grammar**.\n" +
        "- **Project work** follows an order: forming groups, identifying the topic, planning, collecting data, interpreting data, writing the draft, finalizing the report.",
      table: {
        columns: ["Task", "What it builds"],
        rows: [
          {
            cells: ["Reading a text from the opposite perspective", "Critical literacy"],
            pyqExampleId: "2b616137-e6bc-4ea9-8260-49c1fd073f7a",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Learners frame questions on short texts", "Analytical and critical thinking"],
            pyqExampleId: "49a0228f-d631-42d2-be7f-c5bd351851d4",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
          {
            cells: ["Open-ended tasks with many answers", "Creativity"],
            pyqExampleId: "56f9858f-9c42-4161-86a1-378b4fb05d29",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Discussing why instruments suit different contexts", "Analyzing"],
            pyqExampleId: "3794e8c6-e312-4e84-9933-1e8de32a2eca",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Reading a poem for its sounds and images", "Pleasure and imagination"],
            pyqExampleId: "87675f17-1358-489c-91a7-64bf0f85dcda",
            noteAmber: "Paper II, 8 February 2026: 'poetry is for teaching grammar' is the statement not to endorse.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a project on water use, a group has collected data from twenty homes. What should they do next, before writing the draft?",
        steps: [
          "The order is: groups, topic, planning, data collection, interpretation, draft, final report.",
          "After collecting data comes interpreting it.",
        ],
        answer: "Interpret the data",
      },
      practiceSet: [
        { prompt: "What does creativity in language education mean in a task?", answer: "Open-ended tasks that allow different interpretations and answers." },
        { prompt: "Learners compare a bicycle, a bus and a train and discuss which suits which journey. Which cognitive skill is this?", answer: "Analyzing" },
        { prompt: "Is a poem a good vehicle for teaching grammar?", answer: "No. Poetry is for pleasure, imagination and working with language." },
        { prompt: "A teacher asks learners to read a fable from the wolf's point of view. What is she promoting?", answer: "Critical literacy" },
      ],
      pyqExampleId: "db9463a7-429d-4c69-b83a-c224dbed2f75",
      traps: [
        {
          title: "Framing questions is not paper setting",
          body: "When learners frame questions, the aim is their own analytical and critical thinking, not training them as paper setters or sharing the teacher's work.",
        },
        {
          title: "The teacher does not take over",
          body: "In problem solving the teacher encourages many solutions. Participating actively herself, watching from a distance or sending children to parents are wrong.",
        },
      ],
    },
  ],
};
